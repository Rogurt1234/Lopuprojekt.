import { config } from '../config.js';
import { logger } from '../logger.js';
import { jobContext } from '../lib/job-context.js';
let writes: Promise<unknown> = Promise.resolve();
let queued = 0;
// All SQLite ingestion transactions share one writer; network work stays concurrent.
export function databaseWrite<T>(work: () => Promise<T>): Promise<T> {
  if (!config.DATABASE_URL.startsWith('file:')) return work();
  const caller = new Error().stack?.split('\n').slice(2, 5).join('\n'),
    job = jobContext.getStore()?.name;
  queued++;
  const run = async () => {
    queued--;
    const timer = setTimeout(
      () =>
        logger.warn({ caller, job, queued }, 'SQLite writer has been occupied for five seconds'),
      5000,
    );
    timer.unref();
    try {
      return await work();
    } finally {
      clearTimeout(timer);
    }
  };
  const pending = writes.then(run, run);
  writes = pending.then(
    () => undefined,
    () => undefined,
  );
  return pending;
}
