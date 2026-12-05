import { expect, it } from 'vitest';
import { performance } from 'node:perf_hooks';
import { db } from '../src/db/client.js';
import { databaseWrite } from '../src/db/write.js';
import { checkDatabaseReadiness } from '../src/services/database-readiness.js';
import { config } from '../src/config.js';

it.skipIf(!config.DATABASE_URL.startsWith('file:'))(
  'serves readiness while an application writer holds its transaction',
  async () => {
    let acquired: () => void = () => {},
      release: () => void = () => {};
    const held = new Promise<void>((resolve) => {
        acquired = resolve;
      }),
      gate = new Promise<void>((resolve) => {
        release = resolve;
      });
    const writer = databaseWrite(() =>
      db.$transaction(
        async (tx) => {
          await tx.administrationLock.upsert({
            where: { id: 'read-concurrency' },
            create: { id: 'read-concurrency', revision: 1 },
            update: { revision: { increment: 1 } },
          });
          acquired();
          await gate;
        },
        { timeout: 10000 },
      ),
    );
    try {
      await held;
      const start = performance.now();
      expect(await checkDatabaseReadiness()).toBe(true);
      expect(performance.now() - start).toBeLessThan(1500);
    } finally {
      release();
      await writer;
      await db.administrationLock.delete({ where: { id: 'read-concurrency' } });
    }
  },
);
