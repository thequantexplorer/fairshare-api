# Fairshare API

Shared-expense backend and web dashboard for the Fairshare apps (iOS client: `fairshare-ios`).

```sh
npm install
export JWT_SECRET="$(openssl rand -hex 32)"   # required: at least 32 bytes
npm start        # http://localhost:3000, demo user maya@fairshare.dev
npm run lint && npm run typecheck && npm test
```

`JWT_SECRET` signs every session token. The server refuses to start if it is unset or shorter than 32 bytes; there is no default. Provision a unique random value per environment and keep it out of the repo. Tests get a fake value from `vitest.config.ts` unless `JWT_SECRET` is already set.

Endpoints: `POST /api/session`, `GET /api/receipts`, `GET /api/receipts/:id`, `GET /api/admin/export-all` (admin).
