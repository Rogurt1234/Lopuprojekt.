import { randomBytes } from 'node:crypto';
import { spawn, spawnSync } from 'node:child_process';
const env = {
  ...process.env,
  MOCK_MODE: 'true',
  DATABASE_URL: 'file:./mock.db',
  SESSION_SECRET: randomBytes(32).toString('hex'),
  JOBS_ENABLED: 'false',
};
for (const action of ['generate', 'migrate']) {
  const result = spawnSync(process.execPath, ['scripts/database.mjs', action], {
    stdio: 'inherit',
    env,
  });
  if (result.status !== 0) process.exit(result.status ?? 1);
}
const child = spawn(
  process.execPath,
  ['node_modules/tsx/dist/cli.mjs', 'watch', 'src/server.ts', '--mock'],
  {
    stdio: 'inherit',
    env,
  },
);
child.on('exit', (code) => process.exit(code ?? 1));
