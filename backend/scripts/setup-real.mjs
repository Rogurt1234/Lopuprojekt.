import { randomBytes } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
const existing = await readFile('.env', 'utf8').catch(() => null);
if (existing === null)
  await writeFile(
    '.env',
    `DATABASE_URL=file:./dev.db\nSESSION_SECRET=${randomBytes(48).toString('hex')}\nMOCK_MODE=false\nJOBS_ENABLED=true\nPORT=3001\nHOST=127.0.0.1\nVITE_ORIGIN=http://localhost:5173\nADMIN_EMAILS=\nLOG_LEVEL=info\n`,
    { flag: 'wx' },
  );
for (const action of ['generate', 'migrate']) {
  const result = spawnSync(process.execPath, ['scripts/database.mjs', action], {
    stdio: 'inherit',
  });
  if (result.status) process.exit(result.status);
}
const seed = spawnSync(process.execPath, ['node_modules/tsx/dist/cli.mjs', 'prisma/seed.ts'], {
  stdio: 'inherit',
});
process.exit(seed.status ?? 1);
