import { randomBytes } from 'node:crypto';
import { spawnSync } from 'node:child_process';
const env = {
  ...process.env,
  DATABASE_URL: 'file:./demo.db',
  SESSION_SECRET: process.env.SESSION_SECRET ?? randomBytes(32).toString('hex'),
};
for (const args of [
  ['scripts/database.mjs', 'generate'],
  ['scripts/database.mjs', 'migrate'],
  ['node_modules/tsx/dist/cli.mjs', 'prisma/demo.ts'],
]) {
  const result = spawnSync(process.execPath, args, { stdio: 'inherit', env });
  if (result.status) process.exit(result.status);
}
