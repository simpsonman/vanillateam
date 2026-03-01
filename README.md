# vanillawork (Docker Dev)

## 구조
- frontend/: Nuxt 3
- backend/: NestJS
- db/: Postgres init scripts

## 실행
1) `.env.example` -> `.env` 복사
2) 실행
```bash
docker compose up -d --build
```

## 접속
- Frontend: http://localhost:3000
- Backend:  http://localhost:4000
- DB:       localhost:5432

## 메모
- dev 환경은 컨테이너 시작 시 `npm install`을 수행(단순성 우선).
- 운영용은 멀티스테이지 빌드(Dockerfile.prod) 분리 권장.
