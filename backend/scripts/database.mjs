import 'dotenv/config';
import { readFile, writeFile, mkdir, cp, open, rm } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
const url = process.env.DATABASE_URL ?? 'file:./dev.db';
const provider = url.startsWith('file:')
  ? 'sqlite'
  : /^postgres(ql)?:/.test(url)
    ? 'postgresql'
    : null;
if (!provider) throw new Error('DATABASE_URL must be file: or postgresql://');
process.env.DATABASE_URL = url.startsWith('file:')
  ? `file:${path.resolve(url.slice(5)).replaceAll('\\', '/')}`
  : url;
const schema = (await readFile('prisma/schema.prisma', 'utf8')).replace(
  'provider = "sqlite"',
  `provider = "${provider}"`,
);
await mkdir('prisma/.generated', { recursive: true });
await writeFile('prisma/.generated/schema.prisma', schema);
const command = process.argv[2];
const args =
  command === 'generate' ? ['generate'] : command === 'migrate' ? ['migrate', 'deploy'] : null;
if (!args) throw new Error('Use generate or migrate');
if (command === 'migrate' && provider === 'sqlite') {
  const filename = process.env.DATABASE_URL.slice(5);
  await mkdir(path.dirname(filename), { recursive: true });
  const handle = await open(filename, 'a');
  await handle.close();
}
if (command === 'migrate') {
  const migrationTarget = path.resolve('prisma/.generated/migrations');
  const generatedRoot = path.resolve('prisma/.generated') + path.sep;
  if (!migrationTarget.startsWith(generatedRoot))
    throw new Error('Migration staging must stay inside prisma/.generated');
  await rm(migrationTarget, { recursive: true, force: true });
  await cp(`prisma/migrations/${provider}`, 'prisma/.generated/migrations', {
    recursive: true,
    force: true,
  });
}
const result = spawnSync(
  process.execPath,
  ['node_modules/prisma/build/index.js', ...args, '--schema', 'prisma/.generated/schema.prisma'],
  { stdio: 'inherit', env: process.env },
);
process.exit(result.status ?? 1);
