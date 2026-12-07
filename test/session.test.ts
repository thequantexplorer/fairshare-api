import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { createApp } from '../src/app.js';

describe('POST /api/session', () => {
  it('rejects email-only sign-in for the admin by default', async () => {
    const res = await request(createApp()).post('/api/session').send({ email: 'lena@fairshare.dev' });
    expect(res.status).toBe(401);
    expect(res.body.token).toBeUndefined();
  });

  it('rejects email-only sign-in for members by default', async () => {
    const res = await request(createApp()).post('/api/session').send({ email: 'maya@fairshare.dev' });
    expect(res.status).toBe(401);
    expect(res.body.token).toBeUndefined();
  });

  it('never signs in an admin, even in demo mode', async () => {
    const app = createApp({ demoSignIn: true });
    const res = await request(app).post('/api/session').send({ email: 'lena@fairshare.dev' });
    expect(res.status).toBe(401);
    expect(res.body.token).toBeUndefined();
  });

  it('gives the same response for unknown and refused emails', async () => {
    const app = createApp({ demoSignIn: true });
    const unknown = await request(app).post('/api/session').send({ email: 'nobody@fairshare.dev' });
    const admin = await request(app).post('/api/session').send({ email: 'lena@fairshare.dev' });
    expect(unknown.status).toBe(401);
    expect(unknown.body).toEqual(admin.body);
  });

  it('signs in a seeded member in demo mode', async () => {
    const app = createApp({ demoSignIn: true });
    const res = await request(app).post('/api/session').send({ email: 'maya@fairshare.dev' });
    expect(res.status).toBe(200);
    expect(res.body.user).toEqual({ id: 'u_maya', name: 'Maya Chen' });
    expect(typeof res.body.token).toBe('string');
  });
});
