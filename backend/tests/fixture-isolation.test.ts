import { afterEach, expect, it, vi } from 'vitest';
import { config } from '../src/config.js';
import { db } from '../src/db/client.js';
import { loadFixtures } from '../src/mocks/fixtures.js';
const previous = {
  NODE_ENV: config.NODE_ENV,
  MOCK_MODE: config.MOCK_MODE,
  DATABASE_URL: config.DATABASE_URL,
};
afterEach(() => {
  Object.assign(config, previous);
  vi.restoreAllMocks();
  vi.unstubAllEnvs();
});
it('refuses real-mode fixture setup before its first write', async () => {
  config.NODE_ENV = 'development';
  config.MOCK_MODE = false;
  const write = vi.spyOn(db.apiCache, 'upsert');
  await expect(loadFixtures()).rejects.toThrow('FIXTURE_DATABASE_FORBIDDEN');
  expect(write).not.toHaveBeenCalled();
});
it('binds fixture permission to the already configured connection instead of mutable environment', async () => {
  config.NODE_ENV = 'development';
  config.MOCK_MODE = true;
  config.DATABASE_URL = 'file:./dev.db';
  vi.stubEnv('MOCK_MODE', 'true');
  vi.stubEnv('DATABASE_URL', 'file:./mock.db');
  const write = vi.spyOn(db.apiCache, 'upsert');
  await expect(loadFixtures()).rejects.toThrow('FIXTURE_DATABASE_FORBIDDEN');
  expect(write).not.toHaveBeenCalled();
});
it('refuses a connection change after the test marker was issued', async () => {
  config.DATABASE_URL = 'file:./unapproved.db';
  const write = vi.spyOn(db.apiCache, 'upsert');
  await expect(loadFixtures()).rejects.toThrow('TEST_DATABASE_NOT_ISOLATED');
  expect(write).not.toHaveBeenCalled();
});
