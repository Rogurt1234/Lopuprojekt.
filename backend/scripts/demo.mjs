import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { createDemoEnvironment, readDemoParent } from './demo-environment.mjs';
const backendRoot = fileURLToPath(new URL('../', import.meta.url));
const env = await createDemoEnvironment(readDemoParent(backendRoot), backendRoot);
for (const args of [
  ['scripts/database.mjs', 'generate'],
  ['scripts/database.mjs', 'migrate'],
  ['node_modules/tsx/dist/cli.mjs', 'prisma/demo.ts'],
]) {
  const result = spawnSync(process.execPath, args, {
    stdio: 'inherit',
    env,
    cwd: backendRoot,
    windowsHide: true,
  });
  if (result.status !== 0) process.exit(result.status ?? 1);
}
