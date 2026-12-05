import { afterEach, expect, it, vi } from 'vitest';
import { db, reopenSqliteConnection } from '../src/db/client.js';
import { config } from '../src/config.js';
import { checkDatabaseReadiness } from '../src/services/database-readiness.js';

afterEach(() => vi.restoreAllMocks());

it.skipIf(!config.DATABASE_URL.startsWith('file:'))(
  'replaces a disconnected native engine through public Prisma APIs without losing committed data',
  async () => {
    const key = 'verification:disconnected-engine';
    await db.apiCache.create({
      data: {
        key,
        origin: 'real',
        payload: { committed: true },
        fetchedAt: new Date(),
        expiresAt: new Date(),
      },
    });
    const previous = db;
    // Test-only fault injection recreates the captured native/JS engine state mismatch.
    const engine = previous as unknown as {
      _engine: { engine: { disconnect(trace: string): Promise<void> } };
    };
    await engine._engine.engine.disconnect('{}');
    await expect(previous.$queryRaw`SELECT 1`).rejects.toThrow('Engine is not yet connected.');
    await expect(previous.$disconnect()).rejects.toThrow('Engine is not yet connected.');
    const first = reopenSqliteConnection(),
      second = reopenSqliteConnection();
    expect(first).toBe(second);
    await first;
    expect(db).not.toBe(previous);
    expect(await checkDatabaseReadiness()).toBe(true);
    expect((await db.apiCache.findUniqueOrThrow({ where: { key } })).payload).toEqual({
      committed: true,
    });
    await db.apiCache.delete({ where: { key } });
  },
);

it('does not replace a client for an unrelated disconnect failure', async () => {
  const previous = db,
    error = new Error('an unrelated native failure');
  vi.spyOn(previous, '$disconnect').mockRejectedValue(error);
  if (config.DATABASE_URL.startsWith('file:')) {
    await expect(reopenSqliteConnection()).rejects.toBe(error);
    expect(db).toBe(previous);
  } else {
    await expect(reopenSqliteConnection()).rejects.toThrow('cannot replace a PostgreSQL client');
    expect(previous.$disconnect).not.toHaveBeenCalled();
  }
});
it.skipIf(!config.DATABASE_URL.startsWith('file:'))(
  'automatically recovers a confirmed native disconnect during readiness',
  async () => {
    const previous = db;
    const engine = previous as unknown as {
      _engine: { engine: { disconnect(trace: string): Promise<void> } };
    };
    await previous.$queryRaw`SELECT 1`;
    await engine._engine.engine.disconnect('{}');
    expect(await checkDatabaseReadiness()).toBe(false);
    let ready = false;
    for (let i = 0; i < 20 && !ready; i++) {
      await new Promise((resolve) => setTimeout(resolve, 10));
      ready = await checkDatabaseReadiness();
    }
    expect(ready).toBe(true);
    expect(db).not.toBe(previous);
  },
);
