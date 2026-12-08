import 'dotenv/config';
import { mkdtemp, rm } from 'node:fs/promises';
import { spawn } from 'node:child_process';
import path from 'node:path';
import { isolatedTestEnvironment } from './test-environment.mjs';
import { provisionTestDatabases } from './test-postgres.mjs';
import policies from '../src/api/development-policies.json' with { type: 'json' };
if (process.env.NODE_ENV === 'production')
  throw new Error('Mock contract audits refuse production.');
const args = process.argv.slice(2);
if (args.length > 1 || args.some((arg) => !/^--scenario=/.test(arg)))
  throw new Error('Unknown scenario audit argument.');
const selected = args[0]?.slice('--scenario='.length);
if (selected && !['baseline', ...policies.scenarios].includes(selected))
  throw new Error('Unknown audit scenario.');
const root = process.cwd();
const directory = await mkdtemp(path.join(root, '.test-contract-scenarios-'));
if (
  path.dirname(directory) !== root ||
  !path.basename(directory).startsWith('.test-contract-scenarios-')
)
  throw new Error('Invalid owned contract-audit path.');
const database = await provisionTestDatabases(1, { e2e: true });
const env = isolatedTestEnvironment({
  ...process.env,
  NODE_ENV: 'test',
  MOCK_MODE: 'true',
  DEMO_MODE: 'true',
  DATABASE_URL: database.urls[0],
  SESSION_SECRET: 'isolated-contract-audit-session-secret-30',
  INTEGRATIONS_KEY: Buffer.alloc(32, 30).toString('base64'),
  JOBS_ENABLED: 'false',
  LOG_LEVEL: 'silent',
  HTTP_RETRIES: '0',
  HTTP_TIMEOUT_MS: '200',
  MARKET_MIN_INTERVAL_MS: '0',
  MEDIA_DIR: path.join(directory, 'media'),
  NARRATION_DIR: path.join(directory, 'narration'),
  SMTP_HOST: '',
  SMTP_FROM: '',
  VAPID_PUBLIC_KEY: '',
  VAPID_PRIVATE_KEY: '',
  VAPID_SUBJECT: '',
  FINNHUB_KEY: '',
  ALPHAVANTAGE_KEY: '',
  TWELVE_DATA_KEY: '',
  AISSTREAM_KEY: '',
});
let active,
  cancelled = false;
const stop = () => {
  cancelled = true;
  if (active?.connected) active.send({ kind: 'stop' });
  else active?.kill('SIGTERM');
  process.exitCode = 1;
};
process.once('SIGINT', stop);
process.once('SIGTERM', stop);
const run = (command) =>
  new Promise((resolve, reject) => {
    if (cancelled) return reject(new Error('Contract audit cancelled.'));
    active = spawn(process.execPath, command, {
      env,
      stdio: ['inherit', 'inherit', 'inherit', 'ipc'],
      windowsHide: true,
    });
    active.once('error', reject);
    active.once('exit', (code) => {
      active = undefined;
      code === 0 && !cancelled
        ? resolve()
        : reject(new Error('Contract audit command failed (' + code + ').'));
    });
  });
try {
  await run([
    '--import',
    'tsx',
    'scripts/scenario-audit.ts',
    ...(selected ? ['--scenario=' + selected] : []),
  ]);
} finally {
  process.off('SIGINT', stop);
  process.off('SIGTERM', stop);
  await database.cleanup();
  if (
    path.dirname(directory) !== root ||
    !path.basename(directory).startsWith('.test-contract-scenarios-')
  )
    throw new Error('Invalid owned contract-audit cleanup.');
  await rm(directory, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
}
