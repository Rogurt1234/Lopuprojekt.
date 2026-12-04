import { PrismaClient } from '@prisma/client';
import { config } from '../config.js';
import { assertTestDatabase } from '../../scripts/test-environment.mjs';
if (process.env.VITEST === 'true')
  assertTestDatabase({
    ...process.env,
    NODE_ENV: config.NODE_ENV,
    DATABASE_URL: config.DATABASE_URL,
  });
const databaseUrl = config.DATABASE_URL.startsWith('file:')
  ? config.DATABASE_URL + (config.DATABASE_URL.includes('?') ? '&' : '?') + 'connection_limit=1'
  : (() => {
      const url = new URL(config.DATABASE_URL);
      if (!url.searchParams.has('connection_limit'))
        url.searchParams.set('connection_limit', String(config.DB_POOL_SIZE));
      if (!url.searchParams.has('pool_timeout'))
        url.searchParams.set('pool_timeout', String(config.DB_POOL_TIMEOUT_SECONDS));
      return url.href;
    })();
export const db = new PrismaClient({ datasourceUrl: databaseUrl });
