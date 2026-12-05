import { Prisma, PrismaClient } from '@prisma/client';
import { config } from '../config.js';
import { logger } from '../logger.js';
import { assertTestDatabase } from '../../scripts/test-environment.mjs';
if (process.env.VITEST === 'true')
  assertTestDatabase({
    ...process.env,
    NODE_ENV: config.NODE_ENV,
    DATABASE_URL: config.DATABASE_URL,
  });
const databaseUrl = config.DATABASE_URL.startsWith('file:')
  ? (() => {
      const separator = config.DATABASE_URL.indexOf('?'),
        file = separator < 0 ? config.DATABASE_URL : config.DATABASE_URL.slice(0, separator),
        parameters = new URLSearchParams(
          separator < 0 ? '' : config.DATABASE_URL.slice(separator + 1),
        );
      if (!parameters.has('connection_limit')) parameters.set('connection_limit', '4');
      return file + '?' + parameters.toString();
    })()
  : (() => {
      const url = new URL(config.DATABASE_URL);
      if (!url.searchParams.has('connection_limit'))
        url.searchParams.set('connection_limit', String(config.DB_POOL_SIZE));
      if (!url.searchParams.has('pool_timeout'))
        url.searchParams.set('pool_timeout', String(config.DB_POOL_TIMEOUT_SECONDS));
      return url.href;
    })();
const createClient = () => new PrismaClient({ datasourceUrl: databaseUrl });
export let db = createClient();
let reconnect: Promise<void> | undefined;
let preparation: Promise<void> | undefined;
export function prepareSqliteDatabase(): Promise<void> {
  if (!databaseUrl.startsWith('file:')) return Promise.resolve();
  preparation ??= db.$queryRaw<{ journal_mode: string }[]>`PRAGMA journal_mode = WAL`
    .then((rows) => {
      if (rows[0]?.journal_mode.toLowerCase() !== 'wal')
        throw new Error('SQLite WAL could not be enabled');
    })
    .catch((error) => {
      preparation = undefined;
      throw error;
    });
  return preparation;
}

export function disconnectedEngine(error: unknown) {
  if (!(error instanceof Error)) return false;
  if (error instanceof Prisma.PrismaClientUnknownRequestError)
    return error.message.includes('Engine is not yet connected.');
  try {
    const native: unknown = JSON.parse(error.message);
    return (
      native !== null &&
      typeof native === 'object' &&
      'is_panic' in native &&
      native.is_panic === false &&
      'message' in native &&
      native.message === 'Engine is not yet connected.'
    );
  } catch {
    return false;
  }
}

export function reopenSqliteConnection(): Promise<void> {
  if (!databaseUrl.startsWith('file:'))
    return Promise.reject(new Error('SQLite recovery cannot replace a PostgreSQL client'));
  if (reconnect) return reconnect;
  reconnect = (async () => {
    const previous = db;
    try {
      await previous.$disconnect();
    } catch (error) {
      if (!disconnectedEngine(error)) throw error;
      // Prisma stop() awaits the failed native query before resetting its connection flags.
      // A new public client avoids changing engine internals or replaying application writes.
      db = createClient();
      logger.warn('Replaced disconnected SQLite client after public disconnect failed');
    }
  })().finally(() => {
    reconnect = undefined;
  });
  return reconnect;
}
