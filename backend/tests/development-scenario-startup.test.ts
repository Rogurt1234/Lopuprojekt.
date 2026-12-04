import { afterEach, expect, it, vi } from 'vitest';
import { config } from '../src/config.js';
import { assertDatabaseMode } from '../src/services/runtime.js';
const state = vi.hoisted(() => ({ origin: 'real' }));
vi.mock('../src/db/client.js', () => ({
  db: {
    ...Object.fromEntries(
      [
        'article',
        'marketCandle',
        'geoEvent',
        'aisVessel',
        'shipPresence',
        'homeIntegration',
        'household',
        'calendarConnection',
        'parcelBookmark',
        'forecastSnapshot',
        'forecastObservation',
        'classifierModel',
        'classifierEvaluation',
      ].map((name) => [name, { findFirst: vi.fn(async () => null) }]),
    ),
    apiCache: { findUnique: vi.fn(async () => null), findFirst: vi.fn(async () => null) },
    streamMessage: {
      findFirst: vi.fn(async (input: { where: { origin: string | { startsWith: string } } }) => {
        const filter = input.where.origin;
        const matches =
          typeof filter === 'string'
            ? state.origin === filter
            : state.origin.startsWith(filter.startsWith);
        return matches ? { id: 7 } : null;
      }),
    },
  },
}));
const initial = config.MOCK_MODE;
afterEach(() => {
  config.MOCK_MODE = initial;
  state.origin = 'real';
});
it.each(['fixture', 'fixture:scenario:ab123'])(
  'refuses a real server with only %s stream data',
  async (origin) => {
    config.MOCK_MODE = false;
    state.origin = origin;
    await expect(assertDatabaseMode()).rejects.toThrow('fixture-backed');
  },
);
it('allows a real-only stream database and skips the check only in explicit mock mode', async () => {
  config.MOCK_MODE = false;
  await expect(assertDatabaseMode()).resolves.toBeUndefined();
  config.MOCK_MODE = true;
  state.origin = 'fixture:scenario:ab123';
  await expect(assertDatabaseMode()).resolves.toBeUndefined();
});
