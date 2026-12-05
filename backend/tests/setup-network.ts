import { beforeEach, afterEach, vi } from 'vitest';
import { flushActivity } from '../src/services/activity-sketch.js';
import { clearCircuitState } from '../src/lib/circuit.js';
import { assertTestDatabase } from '../scripts/test-environment.mjs';
assertTestDatabase(process.env);
vi.mock('undici', async (importOriginal) => ({
  ...(await importOriginal<typeof import('undici')>()),
  fetch: (...args: Parameters<typeof fetch>) => globalThis.fetch(...args),
}));
vi.mock('node:dns/promises', async (importOriginal) => ({
  ...(await importOriginal<typeof import('node:dns/promises')>()),
  lookup: vi.fn(async () => [{ address: '8.8.8.8', family: 4 }]),
}));
beforeEach(() => clearCircuitState());
// Drain the same durable aggregate batch before a file disconnects its isolated client.
afterEach(async () => {
  await flushActivity();
});
