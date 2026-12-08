import { expect, it } from 'vitest';
import { isolatedTestEnvironment } from '../scripts/test-environment.mjs';
import {
  auditDevelopmentOptions,
  auditScenarioExpectation,
  auditScenarioSchema,
} from '../scripts/lib/audit-development.js';
import { endpoints } from '../src/api/schemas.js';
import fixture from '../src/mocks/data/v30-scenarios.json' with { type: 'json' };
import canonical from '../src/mocks/data/v30-scenario-resources.json' with { type: 'json' };
import { developmentScenarioSchema } from '../src/api/development-types.js';
const environment = isolatedTestEnvironment({
  NODE_ENV: 'test',
  DATABASE_URL: 'postgresql://test@localhost/hommik_test',
  MOCK_MODE: 'true',
});
it('retains the real-only default and requires an explicit isolated matching mock environment', () => {
  expect(auditDevelopmentOptions([], {})).toEqual({ mode: 'real', scenario: undefined });
  expect(() => auditDevelopmentOptions(['--scenario=empty'], environment)).toThrow('isolated mock');
  expect(() => auditDevelopmentOptions(['--mode=mock'], {})).toThrow('TEST_DATABASE_NOT_ISOLATED');
  expect(() =>
    auditDevelopmentOptions(['--mode=mock'], { ...environment, DATABASE_URL: 'file:another.db' }),
  ).toThrow('TEST_DATABASE_NOT_ISOLATED');
  expect(() =>
    auditDevelopmentOptions(['--mode=mock'], { ...environment, NODE_ENV: 'production' }),
  ).toThrow('TEST_DATABASE_NOT_ISOLATED');
  expect(() =>
    auditDevelopmentOptions(['--mode=mock'], { ...environment, MOCK_MODE: 'false' }),
  ).toThrow('MOCK_MODE');
  expect(auditDevelopmentOptions(['--mode=mock', '--scenario=empty'], environment)).toEqual({
    mode: 'mock',
    scenario: 'empty',
  });
});
it('preserves actual auth errors, unsupported combinations and all write statuses', () => {
  const news = endpoints.find((row) => row.method === 'get' && row.path === '/news')!;
  const register = endpoints.find((row) => row.method === 'post' && row.path === '/auth/register')!;
  expect(auditScenarioExpectation(news, 'error-upstream', 200)).toBe(503);
  expect(auditScenarioExpectation(news, 'error-upstream', 401)).toBe(401);
  expect(auditScenarioExpectation(news, 'night-mode', 200)).toBe(200);
  expect(auditScenarioExpectation(register, 'error-upstream', 201)).toBe(201);
});
it.each(fixture.cases)('validates the native $scenario example using the audit schema', (row) => {
  const [method, path] = row.operation.split(' ');
  const endpoint = endpoints.find(
    (item) => item.method === method!.toLowerCase() && item.path === path,
  )!;
  auditScenarioSchema(
    endpoint,
    developmentScenarioSchema.parse(row.scenario),
    false,
    row.status,
  ).parse(row.response);
});
it.each(canonical.cases)(
  'validates the canonical $scenario example using the audit schema',
  (row) => {
    const [method, path] = row.operation.split(' ');
    const endpoint = endpoints.find(
      (item) => item.method === method!.toLowerCase() && item.path === path,
    )!;
    auditScenarioSchema(
      endpoint,
      developmentScenarioSchema.parse(row.scenario),
      true,
      row.status,
    ).parse(row.response);
  },
);
it('rejects a schema-valid empty view with a cursor and a stale view without stale=true', () => {
  const empty = fixture.cases.find((row) => row.scenario === 'empty')!;
  const news = endpoints.find((row) => row.method === 'get' && row.path === '/news')!;
  expect(
    auditScenarioSchema(news, 'empty', false, 200).safeParse({
      ...empty.response,
      nextCursor: 'retained',
    }).success,
  ).toBe(false);
  const stale = fixture.cases.find((row) => row.scenario === 'stale')!;
  const weather = endpoints.find((row) => row.method === 'get' && row.path === '/weather')!;
  expect(
    auditScenarioSchema(weather, 'stale', false, 200).safeParse({ ...stale.response, stale: false })
      .success,
  ).toBe(false);
});
it('distinguishes a simulated upstream code from a genuine pre-existing configuration failure', () => {
  const news = endpoints.find((row) => row.method === 'get' && row.path === '/news')!;
  const body = { error: { code: 'NOT_CONFIGURED', message: 'Unavailable.' } };
  expect(auditScenarioSchema(news, 'error-upstream', false, 503, 200).safeParse(body).success).toBe(
    false,
  );
  expect(auditScenarioSchema(news, 'error-upstream', false, 503, 503).safeParse(body).success).toBe(
    true,
  );
});
