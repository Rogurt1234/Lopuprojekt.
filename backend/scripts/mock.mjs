import { randomBytes } from 'node:crypto';
import { spawn, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { createDemoEnvironment, readDemoParent } from './demo-environment.mjs';
import { fixtureDatabaseUrl, localPostgres } from './test-environment.mjs';
const backendRoot = fileURLToPath(new URL('../', import.meta.url));
if (process.argv.slice(2).some((argument) => argument !== '--demo'))
  throw new Error('Unknown mock launcher argument.');
const parent = readDemoParent(backendRoot);
if (parent.NODE_ENV === 'production') throw new Error('Mock commands refuse production.');
const env = process.argv.includes('--demo')
  ? await createDemoEnvironment(parent, backendRoot)
  : {
      ...parent,
      MOCK_MODE: 'true',
      DEMO_MODE: 'false',
      NODE_ENV: 'development',
      DATABASE_URL: fixtureDatabaseUrl(parent.LOCAL_POSTGRES_URL ?? localPostgres, 'hommik_mock'),
      SESSION_SECRET: randomBytes(32).toString('hex'),
      JOBS_ENABLED: 'false',
    };
for (const action of ['generate', 'migrate']) {
  const result = spawnSync(process.execPath, ['scripts/database.mjs', action], {
    stdio: 'inherit',
    env,
    cwd: backendRoot,
    windowsHide: true,
  });
  if (result.status !== 0) process.exit(result.status ?? 1);
}
const child = spawn(
  process.execPath,
  ['node_modules/tsx/dist/cli.mjs', 'watch', 'src/server.ts', '--mock'],
  {
    stdio: 'inherit',
    env,
    cwd: backendRoot,
    windowsHide: true,
  },
);
child.on('exit', (code) => process.exit(code ?? 1));
