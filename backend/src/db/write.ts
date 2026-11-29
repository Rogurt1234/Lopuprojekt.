import { config } from '../config.js';
let writes: Promise<unknown> = Promise.resolve();
// All SQLite ingestion transactions share one writer; network work stays concurrent.
export function databaseWrite<T>(work: () => Promise<T>): Promise<T> {
  if (!config.DATABASE_URL.startsWith('file:')) return work();
  const pending = writes.then(work, work);
  writes = pending.then(
    () => undefined,
    () => undefined,
  );
  return pending;
}
