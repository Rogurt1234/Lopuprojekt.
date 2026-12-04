import { randomUUID } from 'node:crypto';
import { afterAll, beforeAll, expect, it } from 'vitest';
import { auditV7 } from '../scripts/audit-v7.js';
import { auditJsonShape } from '../scripts/lib/audit-response.js';
import { db } from '../src/db/client.js';
import { endpoints } from '../src/api/schemas.js';
import { apiExamples, exampleKey } from '../src/api/examples.js';
import { compileEndpointMatcher } from '../src/api/endpoint-matcher.js';
import tariffs from '../src/mocks/data/v5.json' with { type: 'json' };
const id = 'audit-continuation-' + randomUUID();
const match = compileEndpointMatcher(endpoints);
beforeAll(async () => {
  await db.user.create({
    data: {
      id,
      email: id + '@hommik.test',
      displayName: 'Audit continuation',
      passwordHash: 'no-login-test-account',
    },
  });
});
afterAll(async () => {
  await db.user.deleteMany({ where: { id } });
  await db.$disconnect();
});
it.each(['error', 'empty'] as const)(
  'continues after an %s feed without accepting it or inventing a scene',
  async (state) => {
    const calls: { path: string; expected: number; body: unknown; pass: boolean }[] = [];
    await auditV7({
      userId: id,
      email: id + '@hommik.test',
      responseFor: (method, path) => match(method, path)?.response,
      call: async (method, path, body, expected = 200, schema) => {
        const pathname = new URL(path, 'http://audit.test').pathname.replace('/api/v1', '');
        const endpoint = match(method, pathname);
        const key = endpoint ? exampleKey(endpoint) : '';
        const failedFeed = method === 'GET' && pathname.endsWith('/feed');
        const status = failedFeed && state === 'error' ? 503 : expected;
        const response = failedFeed
          ? state === 'error'
            ? { error: { code: 'UPSTREAM_UNAVAILABLE', message: 'Timed out.' } }
            : { scenes: [] }
          : key === 'POST /devices/register'
            ? { deviceId: id + '-device', deviceToken: 'isolated-audit-test-token' }
            : key === 'GET /electricity/tariffs'
              ? { components: tariffs.components, networks: [tariffs.network] }
              : expected >= 400
                ? { error: { code: 'VALIDATION_ERROR', message: 'Rejected test input.' } }
                : apiExamples.responses[key];
        calls.push({
          path,
          body,
          expected,
          pass: status === expected && auditJsonShape(status, response, schema),
        });
        return response;
      },
    });
    expect(calls.find((row) => row.path.endsWith('/feed'))?.pass).toBe(false);
    const engagement = calls.find((row) => row.path.endsWith('/events'));
    expect(engagement?.expected).toBe(400);
    expect(engagement?.body).toEqual({ events: [] });
    expect(calls.find((row) => row.path.endsWith('/heartbeat'))?.body).toMatchObject({
      currentScene: null,
    });
    expect(calls.some((row) => row.path.endsWith('/me/export'))).toBe(true);
    expect(calls.some((row) => row.path.endsWith('/auth/reset'))).toBe(true);
    expect(calls.at(-1)?.path).toBe('/api/v1/me');
  },
);
