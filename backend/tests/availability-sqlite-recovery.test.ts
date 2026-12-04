import { it, expect, vi, afterEach } from 'vitest';
import { db } from '../src/db/client.js';
import { config } from '../src/config.js';
import { checkDatabaseReadiness, databaseReadiness } from '../src/services/database-readiness.js';
import { healthStatus } from '../src/services/health.js';
const database = config.DATABASE_URL;
afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
  config.DATABASE_URL = database;
});
it.skipIf(!database.startsWith('file:'))(
  'joins the actual pending probe across caller timeouts and reopens only a repeatedly stalled SQLite connection',
  async () => {
    config.DATABASE_URL = 'file:isolated-recovery-test.db';
    vi.useFakeTimers();
    let release: (value: unknown) => void = () => {};
    const pending = new Promise((resolve) => {
        release = resolve;
      }),
      query = vi
        .spyOn(db, '$queryRaw')
        .mockReturnValueOnce(pending as ReturnType<typeof db.$queryRaw>),
      disconnect = vi.spyOn(db, '$disconnect').mockResolvedValue();
    try {
      for (let i = 0; i < 3; i++) {
        const result = checkDatabaseReadiness();
        await vi.advanceTimersByTimeAsync(2501);
        expect(await result).toBe(false);
        await vi.advanceTimersByTimeAsync(10000);
      }
      expect(query).toHaveBeenCalledTimes(1);
      expect(disconnect).toHaveBeenCalledTimes(1);
      expect(databaseReadiness.reason).toBe('DATABASE_UNAVAILABLE');
    } finally {
      query.mockRestore();
      config.DATABASE_URL = database;
      release([1]);
      vi.useRealTimers();
      await new Promise((resolve) => setTimeout(resolve, 30));
    }
    expect(await checkDatabaseReadiness()).toBe(true);
    expect(databaseReadiness.reason).toBe('ok');
  },
);
it('never attempts SQLite pool recovery for PostgreSQL or a pending migration', async () => {
  const disconnect = vi.spyOn(db, '$disconnect').mockResolvedValue(),
    query = vi.spyOn(db, '$queryRaw').mockRejectedValue(new Error('offline'));
  config.DATABASE_URL = 'postgresql://test:test@localhost:55433/test';
  for (let i = 0; i < 4; i++) expect(await checkDatabaseReadiness()).toBe(false);
  expect(disconnect).not.toHaveBeenCalled();
  config.DATABASE_URL = database;
  query.mockResolvedValueOnce([1]).mockResolvedValueOnce([]);
  expect(await checkDatabaseReadiness()).toBe(false);
  expect(databaseReadiness.reason).toBe('MIGRATIONS_PENDING');
  expect(disconnect).not.toHaveBeenCalled();
});
it('does not enqueue another health SELECT after a caller timeout while the earlier query is pending', async () => {
  vi.useFakeTimers();
  let reject: (error: Error) => void = () => {};
  const pending = new Promise((_, no) => {
      reject = no;
    }),
    query = vi
      .spyOn(db, '$queryRaw')
      .mockReturnValueOnce(pending as ReturnType<typeof db.$queryRaw>);
  for (let i = 0; i < 3; i++) {
    const result = healthStatus();
    await vi.advanceTimersByTimeAsync(2500);
    expect((await result).database).toBe('error');
  }
  expect(query).toHaveBeenCalledTimes(1);
  reject(new Error('test completed'));
  await vi.advanceTimersByTimeAsync(0);
});
