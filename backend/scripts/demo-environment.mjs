import path from 'node:path';
import { randomBytes } from 'node:crypto';
import { readFile, writeFile, mkdir, realpath, lstat } from 'node:fs/promises';
import { config as dotenv } from 'dotenv';
import { assertTestDatabase } from './test-environment.mjs';

async function readDemoSecrets(file) {
  const info = await lstat(file);
  if (!info.isFile() || info.isSymbolicLink()) throw new Error('Invalid demo secret file.');
  const text = await readFile(file, 'utf8');
  try {
    return JSON.parse(text);
  } catch {
    throw new Error('Invalid local demo secret file; existing data was preserved.');
  }
}

export function readDemoParent(backendRoot) {
  const parsed =
    dotenv({ path: path.join(backendRoot, '.env'), quiet: true, processEnv: {} }).parsed ?? {};
  return { ...parsed, ...process.env };
}

export function assertDemoDatabase(environment, backendRoot = process.cwd()) {
  if (environment.DEMO_MODE !== 'true') return;
  if (environment.NODE_ENV === 'production' || environment.MOCK_MODE !== 'true')
    throw new Error('Demo mode requires an explicit non-production mock runtime.');
  if (environment.NODE_ENV === 'test') return assertTestDatabase(environment);
  const expected = 'file:' + path.resolve(backendRoot, 'var/demo/demo.db').replaceAll('\\', '/');
  if (environment.DATABASE_URL !== expected)
    throw new Error('Demo mode requires its owned var/demo/demo.db database.');
}

export async function createDemoEnvironment(parent, backendRoot) {
  if (parent.NODE_ENV === 'production')
    throw new Error('Demo commands refuse production before database or client commands.');
  const directory = path.resolve(backendRoot, 'var/demo');
  await mkdir(directory, { recursive: true });
  const relative = path
    .relative(await realpath(backendRoot), await realpath(directory))
    .replaceAll('\\', '/');
  if (relative !== 'var/demo')
    throw new Error('Demo directory must remain inside the backend workspace.');
  const file = path.join(directory, 'local-secrets.json');
  let credentials;
  try {
    credentials = await readDemoSecrets(file);
  } catch (error) {
    if (!error || typeof error !== 'object' || !('code' in error) || error.code !== 'ENOENT')
      throw error;
    credentials = {
      sessionSecret: randomBytes(32).toString('hex'),
      integrationsKey: randomBytes(32).toString('base64'),
    };
    try {
      await writeFile(file, JSON.stringify(credentials) + '\n', { flag: 'wx', mode: 0o600 });
    } catch (error) {
      if (!error || typeof error !== 'object' || !('code' in error) || error.code !== 'EEXIST')
        throw error;
      credentials = await readDemoSecrets(file);
    }
  }
  if (
    !credentials ||
    !/^[a-f0-9]{64}$/.test(credentials.sessionSecret ?? '') ||
    typeof credentials.integrationsKey !== 'string' ||
    Buffer.from(credentials.integrationsKey, 'base64').length !== 32
  )
    throw new Error('Invalid local demo secrets; existing data was preserved.');
  const environment = {
    ...parent,
    NODE_ENV: 'development',
    MOCK_MODE: 'true',
    DEMO_MODE: 'true',
    DATABASE_URL: 'file:' + path.join(directory, 'demo.db').replaceAll('\\', '/'),
    SESSION_SECRET: credentials.sessionSecret,
    INTEGRATIONS_KEY: credentials.integrationsKey,
    JOBS_ENABLED: 'false',
    HOST: '127.0.0.1',
    PORT: parent.PORT ?? '3102',
    SMTP_HOST: '',
    SMTP_FROM: '',
    VAPID_PUBLIC_KEY: '',
    VAPID_PRIVATE_KEY: '',
    VAPID_SUBJECT: '',
    FINNHUB_KEY: '',
    ALPHAVANTAGE_KEY: '',
    TWELVE_DATA_KEY: '',
    AISSTREAM_KEY: '',
  };
  assertDemoDatabase(environment, backendRoot);
  return environment;
}
