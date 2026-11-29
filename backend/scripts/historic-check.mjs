import { readFile, writeFile, mkdir } from 'node:fs/promises';
const response = JSON.parse(await readFile('verification/v2-raw/historicElectricity.txt', 'utf8'));
const csv = await readFile('verification/v2-raw/historicElectricityCsv.txt', 'utf8');
const csvRows = csv
  .trim()
  .split('\n')
  .slice(1)
  .map((line) => {
    const cells = line.replaceAll('"', '').split(';');
    return {
      timestamp: Number(cells[0]),
      localTime: cells[1],
      price: Number(cells[2].replace(',', '.')),
    };
  });
const start = Date.parse('2026-11-26T22:00:00Z') / 1000,
  end = Date.parse('2026-11-27T22:00:00Z') / 1000;
const slots = response.data.ee.filter((row) => row.timestamp >= start && row.timestamp < end);
for (const slot of slots) {
  const row = csvRows.find((item) => item.timestamp === slot.timestamp);
  if (!row || Math.abs(row.price - slot.price) > 1e-9) throw new Error('Dashboard CSV mismatch');
}
await mkdir('tests/fixtures', { recursive: true });
await writeFile(
  'tests/fixtures/electricity-2026-11-27.json',
  JSON.stringify(
    {
      date: '2026-11-27',
      start: '2026-11-26T22:00:00.000Z',
      end: '2026-11-27T22:00:00.000Z',
      verifiedAgainst:
        'Elering dashboard CSV export; first four local rows manually inspected: 208.22,188.09,176.93,167.90 EUR/MWh',
      slots,
    },
    null,
    2,
  ) + '\n',
);
console.log({
  slots: slots.length,
  first: slots.slice(0, 4),
  average: slots.reduce((sum, item) => sum + item.price, 0) / slots.length,
});
