import 'dotenv/config';
import { mkdtemp, rm } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { isolatedTestEnvironment } from './test-environment.mjs';
const root = process.cwd(),
  dir = await mkdtemp(path.join(root, '.test-device-load-'));
if (!path.resolve(dir).startsWith(path.join(root, '.test-device-load-')))
  throw new Error('Invalid load database path');
const env = isolatedTestEnvironment({
  ...process.env,
  DATABASE_URL: `file:${path.join(dir, 'load.db').replaceAll('\\', '/')}`,
  SESSION_SECRET: 'isolated-device-load-secret-32-characters-minimum',
  NODE_ENV: 'test',
  MOCK_MODE: 'false',
  JOBS_ENABLED: 'false',
  MAP_JOBS_ENABLED: 'false',
  LOG_LEVEL: 'silent',
  STREAM_MAX_CLIENTS: '2000',
  FINNHUB_WS_ENABLED: 'false',
  FINNHUB_KEY: '',
  AISSTREAM_KEY: '',
  FIRMS_MAP_KEY: '',
});
let code = 0;
try {
  for (const args of [
    ['scripts/database.mjs', 'generate'],
    ['scripts/database.mjs', 'migrate'],
    ['node_modules/tsx/dist/cli.mjs', 'scripts/load-device-worker.ts'],
  ]) {
    const result = spawnSync(process.execPath, args, { env, stdio: 'inherit' });
    if (result.status !== 0) {
      code = result.status ?? 1;
      break;
    }
  }
} finally {
  await rm(dir, { recursive: true, force: true });
  spawnSync(process.execPath, ['scripts/database.mjs', 'generate'], {
    env: process.env,
    stdio: 'inherit',
  });
}
process.exitCode = code;
