# Fairshare API

Shared-expense backend and web dashboard for the Fairshare apps (iOS client: `fairshare-ios`).

```sh
npm install
npm run demo     # http://localhost:3000, dashboard signs in as demo user maya@fairshare.dev
npm start        # same server with demo sign-in disabled
npm run lint && npm run typecheck && npm test
```

Endpoints: `POST /api/session` (demo sign-in, see below), `GET /api/receipts`, `GET /api/receipts/:id`, `GET /api/admin/export-all` (admin).

`POST /api/session` takes only an email, with no password, so it is off by default and returns 401.
Set `FAIRSHARE_DEMO_SIGNIN=true` (as `npm run demo` does) to let seeded **member** accounts sign in by email.
Admin accounts can never use it.
