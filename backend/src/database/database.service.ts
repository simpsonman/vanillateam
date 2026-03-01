import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { Pool } from 'pg';

@Injectable()
export class DatabaseService implements OnModuleInit, OnModuleDestroy {
    private pool: Pool;

    constructor() {
        this.pool = new Pool({
            connectionString: process.env.DATABASE_URL,
        });
    }

    async onModuleInit() {
        try {
            await this.pool.connect();
            console.log('Successfully connected to PostgreSQL');
        } catch (error) {
            console.error('Failed to connect to PostgreSQL', error);
            throw error;
        }
    }

    async onModuleDestroy() {
        await this.pool.end();
    }

    async query(text: string, params?: any[]) {
        return this.pool.query(text, params);
    }
}
