import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
const name = process.argv[2];
if (!/^\d{14}_[a-z0-9_]+$/.test(name ?? '')) throw new Error('Pass timestamp_name');
const previous = spawnSync('git', ['show', 'HEAD:backend/prisma/schema.prisma'], {
  encoding: 'utf8',
});
if (previous.status) throw new Error(previous.stderr);
const next = await readFile('prisma/schema.prisma', 'utf8');
await mkdir('prisma/.generated', { recursive: true });
for (const provider of ['sqlite', 'postgresql']) {
  const replace = (text) => text.replace('provider = "sqlite"', `provider = "${provider}"`);
  await writeFile('prisma/.generated/before.prisma', replace(previous.stdout));
  await writeFile('prisma/.generated/after.prisma', replace(next));
  const result = spawnSync(
    process.execPath,
    [
      'node_modules/prisma/build/index.js',
      'migrate',
      'diff',
      '--from-schema-datamodel',
      'prisma/.generated/before.prisma',
      '--to-schema-datamodel',
      'prisma/.generated/after.prisma',
      '--script',
    ],
    {
      encoding: 'utf8',
      env: {
        ...process.env,
        DATABASE_URL:
          provider === 'sqlite'
            ? 'file:./unused.db'
            : 'postgresql://unused:unused@localhost/unused',
      },
    },
  );
  if (result.status) throw new Error(result.stderr);
  await mkdir(`prisma/migrations/${provider}/${name}`, { recursive: true });
  await writeFile(`prisma/migrations/${provider}/${name}/migration.sql`, result.stdout);
}
