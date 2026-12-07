import jwt from 'jsonwebtoken';
import request from 'supertest';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { createApp } from '../src/app.js';

function unsignedToken(payload: object) {
  const encode = (part: object) => Buffer.from(JSON.stringify(part)).toString('base64url');
  return `${encode({ alg: 'none', typ: 'JWT' })}.${encode(payload)}.`;
}

describe('admin export auth', () => {
  let savedNodeEnv: string | undefined;

  beforeEach(() => {
    savedNodeEnv = process.env.NODE_ENV;
    delete process.env.NODE_ENV;
  });

  afterEach(() => {
    if (savedNodeEnv === undefined) delete process.env.NODE_ENV;
    else process.env.NODE_ENV = savedNodeEnv;
  });

  it('rejects an unsigned alg:none admin token', async () => {
    const token = unsignedToken({ sub: 'u_attacker', role: 'admin' });
    const res = await request(createApp()).get('/api/admin/export-all').set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(401);
  });

  it('rejects an admin token signed with the wrong secret', async () => {
    const token = jwt.sign({ sub: 'u_attacker', role: 'admin' }, 'not-the-server-secret');
    const res = await request(createApp()).get('/api/admin/export-all').set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(401);
  });
});
