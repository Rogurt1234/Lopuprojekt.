import { readFile, writeFile } from 'node:fs/promises';
import sanitize from 'sanitize-html';
const html = await readFile('verification/v2-raw/baltic.txt', 'utf8');
const rows = [...html.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)]
  .map((row) =>
    [...row[1].matchAll(/<td\b[^>]*>([\s\S]*?)<\/td>/gi)].map((cell) =>
      sanitize(cell[1], { allowedTags: [], allowedAttributes: {} }).replace(/\s+/g, ' ').trim(),
    ),
  )
  .filter((c) => /^[A-Z0-9]+[TLR]$/.test(c[1] ?? ''));
console.log(
  JSON.stringify(
    rows.map((c) => ({ symbol: c[1], name: c[0].replace(/ LP$/, ''), exchange: c[13] })),
    null,
    2,
  ),
);
await writeFile(
  'verification/baltic-symbols.json',
  JSON.stringify(
    rows.map((c) => ({ symbol: c[1], name: c[0].replace(/ LP$/, ''), exchange: c[13] })),
    null,
    2,
  ) + '\n',
);
