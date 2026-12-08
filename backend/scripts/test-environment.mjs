import { createHash, timingSafeEqual } from 'node:crypto';
const token = (url) => createHash('sha256').update(url).digest('hex');
export const localPostgres = 'postgresql://hommik:hommik-local@127.0.0.1:5432/hommik';
export function postgresUrl(value) {
  const url = new URL(value);
  if (!['postgres:', 'postgresql:'].includes(url.protocol))
    throw new Error('A PostgreSQL URL is required.');
  return url;
}
export function fixtureDatabaseUrl(value, name) {
  const url = postgresUrl(value);
  if (!['127.0.0.1', 'localhost', '[::1]'].includes(url.hostname))
    throw new Error('Development fixtures require a loopback PostgreSQL server.');
  url.pathname = '/' + name;
  url.searchParams.delete('schema');
  return url.href;
}
export function isolatedTestEnvironment(environment) {
  if (environment.NODE_ENV !== 'test' || !isTestUrl(environment.DATABASE_URL))
    throw new Error('An explicit isolated test database and NODE_ENV=test are required.');
  return { ...environment, TEST_DATABASE_ISOLATED: token(environment.DATABASE_URL) };
}
function isTestUrl(value) {
  try {
    return /^\/(?:hommik_test(?:_[0-9a-f]{12}(?:_\d+)?)?|hommik_e2e_[0-9a-f]{12})$/.test(
      postgresUrl(value).pathname,
    );
  } catch {
    return false;
  }
}
export function assertTestDatabase(environment) {
  const supplied = environment.TEST_DATABASE_ISOLATED;
  if (
    environment.NODE_ENV !== 'test' ||
    !isTestUrl(environment.DATABASE_URL) ||
    !supplied ||
    !/^[a-f0-9]{64}$/.test(supplied) ||
    !timingSafeEqual(Buffer.from(supplied), Buffer.from(token(environment.DATABASE_URL)))
  )
    throw new Error(
      'TEST_DATABASE_NOT_ISOLATED: use npm test, or the documented isolated PostgreSQL harness. Direct Vitest execution is refused.',
    );
}
export function assertFixtureDatabase(environment) {
  if (environment.NODE_ENV === 'test') return assertTestDatabase(environment);
  if (environment.NODE_ENV === 'development' && environment.MOCK_MODE === 'true') {
    try {
      const url = postgresUrl(environment.DATABASE_URL);
      const name = environment.DEMO_MODE === 'true' ? 'hommik_demo' : 'hommik_mock';
      if (url.pathname === '/' + name && url.href === fixtureDatabaseUrl(url.href, name)) return;
    } catch {
      /* Reject unexpected database targets below. */
    }
  }
  throw new Error(
    'FIXTURE_DATABASE_FORBIDDEN: fixtures require the isolated test harness or dev:mock/demo database.',
  );
}
