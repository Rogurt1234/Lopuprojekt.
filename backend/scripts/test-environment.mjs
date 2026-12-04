import { createHash, timingSafeEqual } from 'node:crypto';
import path from 'node:path';
const token = (url) =>
  createHash('sha256')
    .update(
      url.startsWith('file:') ? 'file:' + path.resolve(url.slice(5)).replaceAll('\\', '/') : url,
    )
    .digest('hex');
export function isolatedTestEnvironment(environment) {
  if (environment.NODE_ENV !== 'test' || !environment.DATABASE_URL)
    throw new Error('An explicit isolated test database and NODE_ENV=test are required.');
  return { ...environment, TEST_DATABASE_ISOLATED: token(environment.DATABASE_URL) };
}
export function assertTestDatabase(environment) {
  const supplied = environment.TEST_DATABASE_ISOLATED;
  if (
    environment.NODE_ENV !== 'test' ||
    !environment.DATABASE_URL ||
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
  if (
    environment.NODE_ENV !== 'production' &&
    environment.MOCK_MODE === 'true' &&
    /^file:(?:.*[\\/])?(?:mock|demo)\.db$/i.test(environment.DATABASE_URL ?? '')
  )
    return;
  throw new Error(
    'FIXTURE_DATABASE_FORBIDDEN: fixtures require the isolated test harness or dev:mock/demo database.',
  );
}
