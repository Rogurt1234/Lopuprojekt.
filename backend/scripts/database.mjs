import 'dotenv/config';
import { readFile, writeFile, mkdir, cp, open, rm, access } from 'node:fs/promises';
import { createHash } from 'node:crypto';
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
let schema = (await readFile('prisma/schema.prisma', 'utf8')).replace(
  'provider = "sqlite"',
  `provider = "${provider}"`,
);
const command = process.argv[2];
const clientName = `hommik-${provider}-${createHash('sha256').update(schema).digest('hex').slice(0, 16)}`;
const clientDirectory = path.resolve('node_modules/.prisma', clientName).replaceAll('\\', '/');
schema = schema.replace(
  'provider = "prisma-client-js"',
  `provider = "prisma-client-js"\n  output = "${clientDirectory}"`,
);
await mkdir('prisma/.generated', { recursive: true });
await writeFile('prisma/.generated/schema.prisma', schema);
async function activateClient() {
  await mkdir('node_modules/.prisma/client', { recursive: true });
  await writeFile(
    'node_modules/.prisma/client/default.js',
    `module.exports = require('../${clientName}/index.js');\n`,
  );
  await writeFile(
    'node_modules/.prisma/client/default.d.ts',
    `export * from '../${clientName}/index';\n`,
  );
}
if (command === 'generate') {
  const exists = await access(`${clientDirectory}/index.js`).then(
    () => true,
    () => false,
  );
  if (exists) {
    await activateClient();
    process.exit(0);
  }
}
const args =
  command === 'generate'
    ? ['generate']
    : command === 'migrate'
      ? ['migrate', 'deploy']
      : command === 'status'
        ? ['migrate', 'status']
        : null;
if (!args) throw new Error('Use generate, migrate or status');
if (command === 'migrate' && provider === 'sqlite') {
  const filename = process.env.DATABASE_URL.slice(5);
  await mkdir(path.dirname(filename), { recursive: true });
  const handle = await open(filename, 'a');
  await handle.close();
}
if (command === 'migrate' || command === 'status') {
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
if (command === 'generate' && result.status === 0) await activateClient();
process.exit(result.status ?? 1);
