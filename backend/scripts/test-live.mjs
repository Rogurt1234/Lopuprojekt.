import { spawnSync } from 'node:child_process';
const env = { ...process.env, LIVE_UPSTREAM_TESTS: 'true' };
const result = spawnSync(
  process.execPath,
  ['node_modules/vitest/vitest.mjs', 'run', 'tests/live-electricity.test.ts'],
  { stdio: 'inherit', env },
);
process.exit(result.status ?? 1);
