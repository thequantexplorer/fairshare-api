import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    env: {
      JWT_SECRET: process.env.JWT_SECRET ?? 'test-jwt-secret-000-0000000000000000',
    },
  },
});
