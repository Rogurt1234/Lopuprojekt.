import 'dotenv/config';
import { mkdtemp, rm } from 'node:fs/promises';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { isolatedTestEnvironment } from './test-environment.mjs';
const root = process.cwd();
const folder = await mkdtemp(path.join(root, '.test-'));
if (!path.resolve(folder).startsWith(path.join(root, '.test-')))
  throw new Error('Test database must stay within backend workspace');
const env = isolatedTestEnvironment({
  ...process.env,
  DATABASE_URL: `file:${path.join(folder, 'test.db').replaceAll('\\', '/')}`,
  MEDIA_DIR: path.join(folder, 'media'),
  NARRATION_DIR: path.join(folder, 'narration'),
  SESSION_SECRET: 'test-session-secret-with-more-than-32-characters',
  NODE_ENV: 'test',
  MOCK_MODE: 'false',
  JOBS_ENABLED: 'false',
  LOG_LEVEL: 'silent',
  HTTP_RETRIES: '0',
  HTTP_TIMEOUT_MS: '200',
  MARKET_MIN_INTERVAL_MS: '0',
});
let code = 0;
try {
  for (const args of [
    ['--test', 'scripts/test-environment.test.mjs'],
    ['scripts/database.mjs', 'generate'],
    ['scripts/database.mjs', 'migrate'],
    ['--import', 'tsx', 'scripts/prepare-database.ts'],
    ['node_modules/vitest/vitest.mjs', 'run', ...process.argv.slice(2)],
  ]) {
    const result = spawnSync(process.execPath, args, { stdio: 'inherit', env });
    if (result.status !== 0) {
      code = result.status ?? 1;
      break;
    }
  }
} finally {
  await rm(folder, { recursive: true, force: true });
  const restored = spawnSync(process.execPath, ['scripts/database.mjs', 'generate'], {
    stdio: 'inherit',
    env: process.env,
  });
  if (restored.status !== 0) code = restored.status ?? 1;
}
process.exit(code);
