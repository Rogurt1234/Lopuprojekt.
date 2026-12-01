import { createHash } from 'node:crypto';
import { createWriteStream } from 'node:fs';
import { mkdir, rename, writeFile } from 'node:fs/promises';
import { once } from 'node:events';
import { finished } from 'node:stream/promises';
import path from 'node:path';
import { db } from '../src/db/client.js';
import { config } from '../src/config.js';
export async function exportForecastDataset() {
  if (config.MOCK_MODE) throw new Error('Production training cannot export mock observations.');
  const dir = path.resolve('../forecast/var/datasets');
  await mkdir(dir, { recursive: true });
  const temporary = path.join(dir, `export-${process.pid}.jsonl`),
    output = createWriteStream(temporary, { encoding: 'utf8' }),
    hash = createHash('sha256');
  let cursor: string | undefined,
    count = 0;
  try {
    for (;;) {
      const rows = await db.forecastObservation.findMany({
        where: { kind: 'price', origin: 'real' },
        orderBy: { id: 'asc' },
        take: 3000,
        ...(cursor ? { cursor: { id: cursor }, skip: 1 } : {}),
      });
      if (!rows.length) break;
      for (const row of rows) {
        const line =
          JSON.stringify({
            kind: row.kind,
            area: row.area,
            from: row.validAt.toISOString(),
            to: row.to.toISOString(),
            availableAt: row.availableAt.toISOString(),
            provenance: row.provenance,
            values: row.values,
          }) + '\n';
        hash.update(line);
        if (!output.write(line)) await once(output, 'drain');
        count++;
      }
      cursor = rows.at(-1)!.id;
    }
    output.end();
    await finished(output);
    if (!count) throw new Error('No real price observations have been collected.');
    const id = hash.digest('hex');
    await rename(temporary, path.join(dir, id + '.jsonl'));
    await writeFile(
      path.join(dir, id + '.meta.json'),
      JSON.stringify(
        {
          id,
          rows: count,
          createdAt: new Date().toISOString(),
          weatherPolicy: 'as-issued-only',
          features: 'price-calendar-only',
          warnings: [
            'Historical Elering prices are final snapshots; an original price-revision archive is unavailable.',
            'No reconstructed weather hindcast or observed target weather is exported as a forecast feature.',
          ],
        },
        null,
        2,
      ) + '\n',
    );
    return { id, rows: count };
  } catch (error) {
    output.destroy();
    throw error;
  }
}
if (process.argv[1]?.replaceAll('\\', '/').match(/(?:^|\/)forecast-export\.(?:ts|js)$/))
  try {
    process.stdout.write(JSON.stringify(await exportForecastDataset()) + '\n');
  } finally {
    await db.$disconnect();
  }
