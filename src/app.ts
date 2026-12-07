import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { issueToken, requireAdmin, requireUser } from './auth.js';
import { adminRouter } from './routes/admin.js';
import { receiptsRouter } from './routes/receipts.js';
import { users } from './store.js';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));

export interface AppOptions {
  /** Email-only sign-in for seeded member accounts. Off unless explicitly enabled; never applies to admins. */
  demoSignIn?: boolean;
}

export function createApp({ demoSignIn = false }: AppOptions = {}) {
  const app = express();
  app.use(express.json());
  app.use(express.static(path.join(root, 'public')));

  app.get('/api/health', (_req, res) => res.json({ ok: true }));

  // Demo sign-in: the dashboard signs in as the seeded user. There is no credential check,
  // so it only works when demo mode is opted into, and never for admin accounts.
  app.post('/api/session', (req, res) => {
    const user = demoSignIn ? users.find((u) => u.email === req.body?.email) : undefined;
    if (!user || user.role !== 'member') return res.status(401).json({ error: 'sign-in failed' });
    res.json({ token: issueToken(user), user: { id: user.id, name: user.name } });
  });

  app.use('/api/receipts', requireUser, receiptsRouter);
  app.use('/api/admin', requireUser, requireAdmin, adminRouter);
  return app;
}
