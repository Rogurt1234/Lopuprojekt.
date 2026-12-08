import { mkdtemp, readFile, rm, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { afterEach, expect, it } from 'vitest';
import { createDemoEnvironment, assertDemoDatabase } from '../scripts/demo-environment.mjs';
import { isolatedTestEnvironment } from '../scripts/test-environment.mjs';
const directories: string[] = [];
async function workspace() {
  const directory = await mkdtemp(path.resolve('.test-demo-environment-'));
  directories.push(directory);
  return directory;
}
afterEach(async () => {
  for (const directory of directories.splice(0)) {
    if (
      path.dirname(directory) !== process.cwd() ||
      !path.basename(directory).startsWith('.test-demo-environment-')
    )
      throw new Error('Unexpected temporary demo workspace.');
    await rm(directory, { recursive: true, force: true });
  }
});
it('refuses production before creating secrets or a database directory', async () => {
  const root = await workspace();
  await expect(createDemoEnvironment({ NODE_ENV: 'production' }, root)).rejects.toThrow(
    'refuse production',
  );
  await expect(stat(path.join(root, 'var'))).rejects.toMatchObject({ code: 'ENOENT' });
});
it('pins an isolated offline runtime and preserves independent secrets across restarts', async () => {
  const root = await workspace();
  const parent = {
    DATABASE_URL: 'file:./real.db',
    SESSION_SECRET: 'operator-secret',
    SMTP_HOST: 'mail.example.com',
    FINNHUB_KEY: 'operator-key',
  };
  const first = await createDemoEnvironment(parent, root);
  const second = await createDemoEnvironment(parent, root);
  expect(second).toEqual(first);
  expect(first).toMatchObject({
    MOCK_MODE: 'true',
    DEMO_MODE: 'true',
    JOBS_ENABLED: 'false',
    PORT: '3102',
    SMTP_HOST: '',
    FINNHUB_KEY: '',
  });
  expect(new URL(first.DATABASE_URL!).pathname).toBe('/hommik_demo');
  expect(first.SESSION_SECRET).not.toBe(parent.SESSION_SECRET);
  expect(parent.DATABASE_URL).toBe('file:./real.db');
});
it('preserves a malformed secret file and refuses to replace it silently', async () => {
  const root = await workspace();
  await createDemoEnvironment({}, root);
  const file = path.join(root, 'var/demo/local-secrets.json');
  await writeFile(file, '{"sessionSecret":"broken"}');
  await expect(createDemoEnvironment({}, root)).rejects.toThrow('Invalid local demo secrets');
  expect(await readFile(file, 'utf8')).toBe('{"sessionSecret":"broken"}');
});
it('does not disclose secret-file contents in a JSON syntax error', async () => {
  const root = await workspace();
  await createDemoEnvironment({}, root);
  const file = path.join(root, 'var/demo/local-secrets.json');
  await writeFile(file, '{"sessionSecret":"sensitive-value');
  await expect(createDemoEnvironment({}, root)).rejects.toThrow('Invalid local demo secret file');
  await expect(createDemoEnvironment({}, root)).rejects.not.toThrow('sensitive-value');
});
it('refuses real and foreign demo databases and requires the bound test marker', () => {
  const runtime = {
    DEMO_MODE: 'true',
    MOCK_MODE: 'true',
    NODE_ENV: 'development',
    DATABASE_URL: 'file:./dev.db',
  };
  expect(() => assertDemoDatabase(runtime)).toThrow('FIXTURE_DATABASE_FORBIDDEN');
  expect(() => assertDemoDatabase({ ...runtime, MOCK_MODE: 'false' })).toThrow('non-production');
  expect(() => assertDemoDatabase({ ...runtime, NODE_ENV: 'test' })).toThrow('NOT_ISOLATED');
  expect(() =>
    assertDemoDatabase(
      isolatedTestEnvironment({
        ...runtime,
        NODE_ENV: 'test',
        DATABASE_URL: 'postgresql://test@localhost/hommik_test',
      }),
    ),
  ).not.toThrow();
});
