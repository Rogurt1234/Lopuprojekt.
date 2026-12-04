import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { createDemoEnvironment, readDemoParent } from './demo-environment.mjs';
const backendRoot = fileURLToPath(new URL('../', import.meta.url));
const env = {
  ...(await createDemoEnvironment(readDemoParent(backendRoot), backendRoot)),
  LOG_LEVEL: 'silent',
};
for (const args of [
  ['scripts/demo.mjs'],
  ['node_modules/tsx/dist/cli.mjs', 'scripts/verify-demo-worker.ts'],
]) {
  const result = spawnSync(process.execPath, args, {
    env,
    cwd: backendRoot,
    stdio: 'inherit',
    windowsHide: true,
  });
  if (result.status !== 0) process.exit(result.status ?? 1);
}
