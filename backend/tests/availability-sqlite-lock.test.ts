import { it, expect, vi } from 'vitest';
import { DatabaseSync } from 'node:sqlite';
import { setTimeout as delay } from 'node:timers/promises';
import { db } from '../src/db/client.js';
import { config } from '../src/config.js';
import { checkDatabaseReadiness, databaseReadiness } from '../src/services/database-readiness.js';
it.skipIf(!config.DATABASE_URL.startsWith('file:'))(
  'recovers the same Prisma client after an actual external SQLite lock without losing committed data',
  async () => {
    const name = 'verification:sqlite-recovery-lock',
      now = new Date(),
      before = await db.$queryRaw<{ n: bigint }[]>`SELECT COUNT(*) AS n FROM "_prisma_migrations"`;
    await db.apiCache.create({
      data: {
        key: name,
        payload: { preserved: true },
        origin: 'real',
        fetchedAt: now,
        expiresAt: now,
      },
    });
    const lock = new DatabaseSync(config.DATABASE_URL.slice(5)),
      disconnect = vi.spyOn(db, '$disconnect');
    try {
      expect(await checkDatabaseReadiness()).toBe(true);
      lock.exec('BEGIN EXCLUSIVE');
      for (let i = 0; i < 3; i++) expect(await checkDatabaseReadiness()).toBe(false);
      expect(databaseReadiness.reason).toBe('DATABASE_UNAVAILABLE');
      await Promise.resolve();
      expect(disconnect).toHaveBeenCalledTimes(1);
    } finally {
      if (lock.isTransaction) lock.exec('ROLLBACK');
      lock.close();
      disconnect.mockRestore();
    }
    let ready = false;
    for (let i = 0; i < 30 && !ready; i++) {
      await delay(200);
      ready = await checkDatabaseReadiness();
    }
    expect(ready).toBe(true);
    expect((await db.apiCache.findUniqueOrThrow({ where: { key: name } })).payload).toEqual({
      preserved: true,
    });
    expect(await db.$queryRaw`SELECT COUNT(*) AS n FROM "_prisma_migrations"`).toEqual(before);
    await db.apiCache.delete({ where: { key: name } });
  },
  45000,
);
