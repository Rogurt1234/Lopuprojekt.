import { readdir, readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { db } from '../db/client.js';
import { config } from '../config.js';
import { within } from '../lib/deadline.js';
import { singleFlight } from './cache.js';

export const databaseReadiness = { reason: 'starting', checkedAt: null as string | null };
export async function checkDatabaseReadiness() {
  return singleFlight('database-readiness', async () => {
    try {
      await within(
        (async () => {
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
        })(),
        2500,
      );
      databaseReadiness.reason = 'ok';
      return true;
    } catch (error) {
      databaseReadiness.reason =
        error instanceof Error && error.message === 'MIGRATIONS_PENDING'
          ? error.message
          : 'DATABASE_UNAVAILABLE';
      return false;
    } finally {
      databaseReadiness.checkedAt = new Date().toISOString();
    }
  });
}
