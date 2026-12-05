import { readdir, readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { db, reopenSqliteConnection, disconnectedEngine } from '../db/client.js';
import { config } from '../config.js';
import { within } from '../lib/deadline.js';
import { singleFlight } from './cache.js';
import { logger } from '../logger.js';

export const databaseReadiness = { reason: 'starting', checkedAt: null as string | null };
let generation = 0,
  lastRecovery = -Infinity;
let recovery: Promise<void> | undefined;
export async function checkDatabaseReadiness() {
  return singleFlight('database-readiness', async () => {
    try {
      if (recovery) return false;
      await within(
        singleFlight('database-readiness-work:' + generation, async () => {
          await db.$queryRaw`SELECT 1`;
          const provider = config.DATABASE_URL.startsWith('file:') ? 'sqlite' : 'postgresql';
          const folder = new URL(`../../prisma/migrations/${provider}/`, import.meta.url);
          const base = await readdir(folder)
            .then(() => folder)
            .catch(() => new URL(`../../../prisma/migrations/${provider}/`, import.meta.url));
          const expected = (await readdir(base)).filter((name) => /^\d/.test(name));
          const rows = await db.$queryRaw<
            {
              migration_name: string;
              checksum: string;
              finished_at: unknown;
              rolled_back_at: unknown;
            }[]
          >`SELECT migration_name, checksum, finished_at, rolled_back_at FROM "_prisma_migrations"`;
          for (const name of expected) {
            const row = rows.find(
              (row) =>
                row.migration_name === name &&
                row.finished_at !== null &&
                row.rolled_back_at === null,
            );
            if (
              !row ||
              row.checksum !==
                createHash('sha256')
                  .update(await readFile(new URL(name + '/migration.sql', base)))
                  .digest('hex')
            )
              throw new Error('MIGRATIONS_PENDING');
          }
          if (rows.some((row) => row.finished_at === null && row.rolled_back_at === null))
            throw new Error('MIGRATIONS_PENDING');
        }),
        2500,
      );
      databaseReadiness.reason = 'ok';
      return true;
    } catch (error) {
      databaseReadiness.reason =
        error instanceof Error && error.message === 'MIGRATIONS_PENDING'
          ? error.message
          : 'DATABASE_UNAVAILABLE';
      if (
        disconnectedEngine(error) &&
        config.DATABASE_URL.startsWith('file:') &&
        Date.now() - lastRecovery >= 30000
      ) {
        lastRecovery = Date.now();
        // A caller timeout does not cancel the underlying SQLite query. Disconnecting
        // that busy client can corrupt Prisma's native/JS connection state.
        logger.warn('Reopening SQLite client after a confirmed disconnected native engine');
        recovery = Promise.resolve()
          .then(() => reopenSqliteConnection())
          .then(() => {
            generation++;
            // Prisma reconnects lazily; readiness must validate the schema again.
          })
          .catch((error: unknown) =>
            logger.error({ err: error }, 'SQLite connection recovery failed'),
          )
          .finally(() => {
            recovery = undefined;
          });
      }
      return false;
    } finally {
      databaseReadiness.checkedAt = new Date().toISOString();
    }
  });
}
