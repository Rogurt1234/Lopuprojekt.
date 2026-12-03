import 'dotenv/config';
import { readFile, mkdir, writeFile, statfs } from 'node:fs/promises';
import { createConnection } from 'node:net';
import { environmentSchema } from '../src/env-schema.js';
import { within } from '../src/lib/deadline.js';

type Row = { check: string; status: 'ok' | 'warn' | 'fail'; detail: string; fix: string };
const rows: Row[] = [];
const add = (check: string, status: Row['status'], detail: string, fix = '—') =>
  rows.push({ check, status, detail, fix });
const parsed = environmentSchema.safeParse(process.env);
add(
  'Node',
  Number(process.versions.node.split('.')[0]) >= 20 ? 'ok' : 'fail',
  process.version,
  'Install Node >=20.19',
);
if (!parsed.success) {
  for (const issue of parsed.error.issues)
    add(
      'env.' + issue.path.join('.'),
      'fail',
      issue.message,
      'Set this variable in backend/.env; see .env.example',
    );
} else {
  add('Required environment', 'ok', 'DATABASE_URL/default; SESSION_SECRET >=32 characters');
  const { config } = await import('../src/config.js');
  const { db } = await import('../src/db/client.js');
  const { checkDatabaseReadiness, databaseReadiness } = await import(
    '../src/services/database-readiness.js'
  );
  const { capabilities } = await import('../src/services/capabilities.js');
  const { SOURCES } = await import('../src/db/seed.js');
  try {
    const disk = await statfs(process.cwd());
    const bytes = disk.bavail * disk.bsize;
    add(
      'Free disk',
      bytes >= 2 * 1024 ** 3 ? 'ok' : 'warn',
      (bytes / 1024 ** 3).toFixed(2) + ' GiB',
      'Free 2 GiB before bulk GTFS import; retain the main database',
    );
    add(
      'Database + migration checksums',
      (await checkDatabaseReadiness()) ? 'ok' : 'fail',
      databaseReadiness.reason,
      'npm run db:migrate; check DATABASE_URL and disk space',
    );
    const listening = await new Promise<boolean>((resolve) => {
      const socket = createConnection({ port: config.PORT, host: config.HOST });
      socket.setTimeout(1500);
      const done = (ok: boolean) => {
        socket.destroy();
        resolve(ok);
      };
      socket.once('connect', () => done(true));
      socket.once('error', () => done(false));
      socket.once('timeout', () => done(false));
    });
    add(
      'Backend port ' + config.PORT,
      listening ? 'ok' : 'fail',
      listening ? 'Listening' : 'No listener',
      'Run npm run dev:all from the repository root',
    );
    const frontendEnv = await readFile('../frontend/.env', 'utf8').catch(() => '');
    const target =
      process.env.VITE_API_PROXY_TARGET ??
      /^VITE_API_PROXY_TARGET=(.*)$/m.exec(frontendEnv)?.[1]?.trim() ??
      'http://127.0.0.1:3001';
    const proxyPort = Number(new URL(target).port || 80);
    add(
      'Frontend proxy',
      proxyPort === config.PORT ? 'ok' : 'fail',
      new URL(target).origin,
      `Set VITE_API_PROXY_TARGET=http://127.0.0.1:${config.PORT} and restart Vite`,
    );
    for (const feature of capabilities())
      add(
        'Feature ' + feature.id,
        feature.enabled && !feature.missing.length ? 'ok' : 'warn',
        feature.enabled ? 'enabled' : 'disabled',
        feature.missing.length ? 'Optional: set ' + feature.missing.join(', ') : '—',
      );
    const probes: [string, string][] = [
      ...SOURCES.map((source) => ['RSS ' + source.id, source.feedUrl] as [string, string]),
      [
        'weather',
        'https://api.open-meteo.com/v1/forecast?latitude=59.437&longitude=24.754&current=temperature_2m',
      ],
      ['currency', 'https://api.frankfurter.dev/v1/latest?base=EUR'],
      ['electricity', 'https://dashboard.elering.ee/api/nps/price'],
      ['USGS', 'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson'],
      ['EONET', 'https://eonet.gsfc.nasa.gov/api/v3/events?limit=1'],
      ['GDACS', 'https://www.gdacs.org/gdacsapi/api/events/geteventlist/MAP?eventtype=EQ'],
      ['GDELT', 'https://data.gdeltproject.org/gdeltv2/lastupdate.txt'],
      ['Meteoalarm', 'https://feeds.meteoalarm.org/feeds/meteoalarm-legacy-atom-estonia'],
      ['Estonian warnings', 'https://www.ilmateenistus.ee/ilma_andmed/xml/hoiatus.php'],
      ['FIRMS documentation', 'https://firms.modaps.eosdis.nasa.gov/api/area/'],
      ['AIS documentation', 'https://aisstream.io/documentation'],
      ['OpenSky terms', 'https://opensky-network.org/about/terms-of-use'],
      ['Baltic grid', 'https://dashboard.elering.ee/api/transmission/cross-border/latest'],
      ['Countries', 'https://restcountries.com/v3.1/alpha/EE'],
      ['World Bank', 'https://api.worldbank.org/v2/country/EE?format=json'],
      ['Statistics Estonia', 'https://andmed.stat.ee/api/v1/en/stat'],
      ['Travel advisory', 'https://reisitargalt.vm.ee/'],
      [
        'ECB',
        'https://www.ecb.europa.eu/stats/policy_and_exchange_rates/key_ecb_interest_rates/html/index.en.html',
      ],
      ['Fed', 'https://www.federalreserve.gov/monetarypolicy/openmarket.htm'],
      ['BoE', 'https://www.bankofengland.co.uk/boeapps/database/Bank-Rate.asp'],
      [
        'Eurostat',
        'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/prc_hicp_manr?geo=EE&coicop=CP00&unit=RCH_A&lastTimePeriod=1',
      ],
      ['Manifold', 'https://api.manifold.markets/v0/markets?limit=1'],
      ['Polymarket', 'https://gamma-api.polymarket.com/markets?limit=1&active=true&closed=false'],
      ['National GTFS (range)', 'https://eu-gtfs.remix.com/estonia_unified_gtfs.zip'],
      ['Tallinn transit', 'https://transport.tallinn.ee/data/stops.txt'],
      ['Airport', 'https://airport.ee/wp-json/airport/v1/flights?id=18&type=&filter=&lang=en'],
      ['Roads', 'https://tarktee.ee/'],
      ['Radar', 'https://api.rainviewer.com/public/weather-maps.json'],
      [
        'Air quality',
        'https://air-quality-api.open-meteo.com/v1/air-quality?latitude=59.437&longitude=24.754&current=us_aqi',
      ],
      ['Aurora', 'https://services.swpc.noaa.gov/products/noaa-planetary-k-index.json'],
      ['Forecast service', config.FORECAST_SERVICE_URL + '/health'],
    ];
    if (!process.argv.includes('--offline')) {
      let next = 0;
      await Promise.all(
        Array.from({ length: 6 }, async () => {
          while (next < probes.length) {
            const [name, url] = probes[next++]!;
            try {
              const response = await fetch(url, {
                signal: AbortSignal.timeout(8000),
                headers: { Range: 'bytes=0-4095', 'User-Agent': 'Hommik doctor/10' },
              });
              await response.body?.cancel();
              add(
                'Source ' + name,
                response.ok ? 'ok' : 'warn',
                'HTTP ' + response.status,
                response.ok
                  ? '—'
                  : 'Inspect provider availability/terms; cached real data remains usable',
              );
            } catch {
              add(
                'Source ' + name,
                'warn',
                'Unreachable within 8s',
                'Check provider/network; API must remain available',
              );
            }
          }
        }),
      );
    }
  } finally {
    await within(db.$disconnect(), 3000).catch(() => undefined);
  }
}
const table =
  '| Check | Status | Detail | Fix |\n|---|---|---|---|\n' +
  rows
    .map(
      (row) =>
        '| ' +
        [row.check, row.status, row.detail, row.fix]
          .map((value) => value.replaceAll('|', '/').replaceAll('\n', ' '))
          .join(' | ') +
        ' |',
    )
    .join('\n') +
  '\n';
await mkdir('verification', { recursive: true });
await writeFile(
  'verification/doctor-incident.json',
  JSON.stringify({ checkedAt: new Date().toISOString(), rows }, null, 2) + '\n',
);
await writeFile('verification/doctor-incident.md', table);
console.log(table);
if (rows.some((row) => row.status === 'fail')) process.exitCode = 1;
