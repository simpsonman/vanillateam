import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
    constructor(
        private readonly db: DatabaseService,
        private readonly jwtService: JwtService,
    ) { }

    async googleLogin(req: any) {
        if (!req.user) {
            return { message: 'No user from google' };
        }

        const { email, name, googleId } = req.user;

        // Check if user exists
        const res = await this.db.query('SELECT * FROM users WHERE email = $1', [email]);
        let user = res.rows[0];

        if (!user) {
            // Upsert new user
            const insertRes = await this.db.query(
                'INSERT INTO users (email, name, google_id) VALUES ($1, $2, $3) RETURNING *',
                [email, name, googleId]
            );
            user = insertRes.rows[0];
        } else if (!user.google_id) {
            // update existing user without google id
            await this.db.query('UPDATE users SET google_id = $1 WHERE id = $2', [googleId, user.id]);
        }

        const payload = { email: user.email, sub: user.id, name: user.name };
        const accessToken = this.jwtService.sign(payload);

        return {
            access_token: accessToken,
            user: {
                id: user.id,
                email: user.email,
                name: user.name
            }
        };
    }
}
