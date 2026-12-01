import 'dotenv/config';
import { writeFile } from 'node:fs/promises';
import { setTimeout as delay } from 'node:timers/promises';
import { parseAirport } from '../src/services/daily/airport.js';
import { parseRoadSection } from '../src/services/daily/roads.js';
import { parseKp, parseNowcast } from '../src/services/daily/nature.js';
import { radarDocumentSchema } from '../src/services/daily/radar.js';
const definitions = [
  ['national-gtfs', 'https://eu-gtfs.remix.com/estonia_unified_gtfs.zip'],
  ['airport', 'https://airport.ee/wp-json/airport/v1/flights?id=18&type=&filter=&lang=en'],
  [
    'roads-weather',
    'https://tarktee.ee/tarktee/rest/services/tram/road_weather_stations/MapServer/0/query?f=json&where=1%3D1&outFields=*&outSpatialReference=4326',
  ],
  [
    'roads-warnings',
    'https://tarktee.ee/tarktee/rest/services/tram/emergency_events/MapServer/0/query?f=json&where=1%3D1&outFields=*&outSpatialReference=4326',
  ],
  [
    'roads-ice',
    'https://tarktee.ee/tarktee/rest/services/tram/ice_roads/MapServer/0/query?f=json&where=1%3D1&outFields=*&outSpatialReference=4326',
  ],
  ['radar', 'https://api.rainviewer.com/public/weather-maps.json'],
  ['kp-observed', 'https://services.swpc.noaa.gov/products/noaa-planetary-k-index.json'],
  ['kp-forecast', 'https://services.swpc.noaa.gov/products/noaa-planetary-k-index-forecast.json'],
  [
    'nowcast',
    'https://api.open-meteo.com/v1/forecast?latitude=59.437&longitude=24.754&minutely_15=precipitation&forecast_minutely_15=12&timezone=UTC',
  ],
  [
    'air',
    'https://air-quality-api.open-meteo.com/v1/air-quality?latitude=59.437&longitude=24.754&current=pm2_5,pm10,european_aqi,alder_pollen,birch_pollen,grass_pollen',
  ],
  ['holidays', 'https://www.riigiteataja.ee/akt/P%C3%9CTS'],
  ['radar-terms', 'https://www.rainviewer.com/api/transition-faq.html'],
  [
    'gtfs-terms',
    'https://agri.ee/regionaalareng-uhistransport/uhistransport-ja-reisimine/uhistranspordiregistri-avaandmed',
  ],
] as const;
const rows: {
    id: string;
    url: string;
    status: number;
    bytes: number;
    parsedCount: number | null;
    error: string | null;
  }[] = [],
  payloads = new Map<string, unknown>();
for (let offset = 0; offset < definitions.length; offset += 3) {
  const page = await Promise.all(
    definitions.slice(offset, offset + 3).map(async ([id, url]) => {
      let status = 0,
        error: string | null = null,
        bytes = 0,
        parsedCount: number | null = null;
      for (let attempt = 0; attempt < 2; attempt++)
        try {
          const response = await fetch(url, {
            headers: id === 'national-gtfs' ? { Range: 'bytes=0-2047' } : {},
            signal: AbortSignal.timeout(15000),
          });
          status = response.status;
          if (!response.ok) {
            await response.body?.cancel();
            throw new Error('HTTP_' + status);
          }
          const body = Buffer.from(await response.arrayBuffer());
          bytes = body.length;
          if (bytes > 5_000_000) throw new Error('PROBE_TOO_LARGE');
          if (id === 'national-gtfs') {
            if (body.subarray(0, 4).toString('hex') !== '504b0304') throw new Error('NOT_ZIP');
          } else if (response.headers.get('content-type')?.includes('json')) {
            const data: unknown = JSON.parse(body.toString('utf8'));
            payloads.set(id, data);
            if (id === 'airport') parsedCount = parseAirport(data).flights.length;
            if (id.startsWith('roads-')) {
              const kind =
                id === 'roads-weather' ? 'weather' : id === 'roads-ice' ? 'iceRoads' : 'warnings';
              parsedCount = parseRoadSection(data, kind)[kind].length;
            }
            if (id === 'radar') parsedCount = radarDocumentSchema.parse(data).radar.past.length;
            if (id === 'nowcast') parsedCount = parseNowcast(data).length;
          }
          error = null;
          break;
        } catch (cause) {
          error = cause instanceof Error ? cause.message : 'PROBE_FAILED';
          if (!attempt) await delay(300);
        }
      return { id, url, status, bytes, parsedCount, error };
    }),
  );
  rows.push(...page);
  for (const row of page) console.log(JSON.stringify(row));
}
const kp =
  payloads.has('kp-observed') && payloads.has('kp-forecast')
    ? parseKp(payloads.get('kp-observed'), payloads.get('kp-forecast'))
    : null;
const result = {
  verifiedAt: new Date().toISOString(),
  rows,
  kp: { currentAvailable: Boolean(kp?.current), forecastSlots: kp?.forecast.length ?? 0 },
  commercialLicenseGrantedByProbe: false,
};
await writeFile('verification/daily-sources-v10.json', JSON.stringify(result, null, 2) + '\n');
if (rows.some((row) => row.error)) process.exitCode = 1;
