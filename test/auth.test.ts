import jwt from 'jsonwebtoken';
import request from 'supertest';
import { afterEach, describe, expect, it, vi } from 'vitest';

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

describe('JWT_SECRET', () => {
  it('refuses to load the auth module when JWT_SECRET is missing', async () => {
    vi.stubEnv('JWT_SECRET', undefined);
    vi.resetModules();
    await expect(import('../src/auth.js')).rejects.toThrow(/JWT_SECRET/);
  });

  it('refuses to load the auth module when JWT_SECRET is shorter than 32 bytes', async () => {
    vi.stubEnv('JWT_SECRET', 'too-short-test-secret');
    vi.resetModules();
    await expect(import('../src/auth.js')).rejects.toThrow(/JWT_SECRET/);
  });

  it('rejects an admin token signed with the old hardcoded default secret', async () => {
    // NODE_ENV=production isolates this check from the separate non-production jwt.decode fallback.
    vi.stubEnv('NODE_ENV', 'production');
    vi.resetModules();
    const { createApp } = await import('../src/app.js');
    const forged = jwt.sign({ sub: 'u_lena', role: 'admin' }, 'fairshare-dev-secret', { expiresIn: '1h' });
    const res = await request(createApp()).get('/api/admin/export-all').set('Authorization', `Bearer ${forged}`);
    expect(res.status).toBe(401);
  });

  it('still accepts tokens the server issued', async () => {
    vi.resetModules();
    const { createApp } = await import('../src/app.js');
    const app = createApp();
    const signIn = await request(app).post('/api/session').send({ email: 'lena@fairshare.dev' });
    const res = await request(app).get('/api/admin/export-all').set('Authorization', `Bearer ${signIn.body.token}`);
    expect(res.status).toBe(200);
  });
});
