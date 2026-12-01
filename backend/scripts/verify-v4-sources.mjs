import 'dotenv/config';
import { mkdir, writeFile } from 'node:fs/promises';
import { unzipSync } from 'fflate';
const now = new Date(),
  start = new Date(+now - 2 * 3600_000).toISOString(),
  end = now.toISOString();
const euro = 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/';
const probes = [
  [
    'capital-weather',
    'https://api.open-meteo.com/v1/forecast?latitude=60.17&longitude=24.94&current=temperature_2m,wind_speed_10m,weather_code&wind_speed_unit=ms&timeformat=unixtime&timezone=UTC',
    'weather',
  ],
  ['ecb-fx', 'https://api.frankfurter.dev/v1/latest?base=EUR', 'fx'],
  ['usgs', 'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson', 'geojson'],
  ['eonet', 'https://eonet.gsfc.nasa.gov/api/v3/events?status=open&limit=300', 'eonet'],
  ...['EQ', 'TC', 'FL', 'VO', 'WF', 'DR'].map((type) => [
    'gdacs-' + type,
    'https://www.gdacs.org/gdacsapi/api/events/geteventlist/MAP?eventtype=' + type,
    'geojson',
  ]),
  ['firms-documentation', 'https://firms.modaps.eosdis.nasa.gov/api/area/', 'html'],
  ['gdelt-manifest', 'https://data.gdeltproject.org/gdeltv2/lastupdate.txt', 'manifest'],
  [
    'meteoalarm-estonia',
    'https://feeds.meteoalarm.org/feeds/meteoalarm-legacy-atom-estonia',
    'xml',
  ],
  [
    'meteoalarm-finland',
    'https://feeds.meteoalarm.org/feeds/meteoalarm-legacy-atom-finland',
    'xml',
  ],
  ['estonia-warnings', 'https://www.ilmateenistus.ee/ilma_andmed/xml/hoiatus.php', 'xml'],
  ['opensky-global', 'https://opensky-network.org/api/states/all?extended=1', 'opensky'],
  ['opensky-license', 'https://opensky-network.org/about/terms-of-use', 'html'],
  ['ais-documentation', 'https://aisstream.io/documentation', 'html'],
  ['elering-flows', 'https://dashboard.elering.ee/api/transmission/cross-border/latest', 'elering'],
  [
    'elering-system',
    `https://dashboard.elering.ee/api/system/with-plan?start=${start}&end=${end}`,
    'elering',
  ],
  ...['fi', 'lv'].map((iso) => [
    'elering-capacity-' + iso,
    `https://dashboard.elering.ee/api/transmission/cross-border-capacity/${iso}?start=${start}&end=${end}`,
    'elering',
  ]),
  [
    'countries-data',
    'https://raw.githubusercontent.com/mledoze/countries/master/countries.json',
    'countries',
  ],
  [
    'country-boundaries',
    'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_admin_0_countries.geojson',
    'geojson',
  ],
  ['geonames-crosswalk', 'https://download.geonames.org/export/dump/countryInfo.txt', 'text'],
  [
    'worldbank',
    'https://api.worldbank.org/v2/country/FI/indicator/NY.GDP.MKTP.CD;NY.GDP.MKTP.KD.ZG;FP.CPI.TOTL.ZG;SL.UEM.TOTL.ZS;SP.POP.TOTL?source=2&format=json&date=2021:2025&per_page=100',
    'worldbank',
  ],
  [
    'stat-trade',
    'https://andmed.stat.ee/api/v1/en/statsql/majandus/valiskaubandus/kaupade_vk/VKK12',
    'pxweb',
  ],
  ['mfa', 'https://reisitargalt.vm.ee/sihtkoht/soome/', 'html'],
  ...['DFR', 'MRR_FR', 'MLFR'].map((code) => [
    'ecb-rate-' + code,
    `https://data-api.ecb.europa.eu/service/data/FM/D.U2.EUR.4F.KR.${code}.LEV?format=csvdata&lastNObservations=1`,
    'csv',
  ]),
  ['ecb-meetings', 'https://www.ecb.europa.eu/press/calendars/mgcgc/html/index.en.html', 'html'],
  ['fed-rates', 'https://www.federalreserve.gov/monetarypolicy/openmarket.htm', 'html'],
  ['fed-meetings', 'https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm', 'html'],
  ['boe-rates', 'https://www.bankofengland.co.uk/boeapps/database/Bank-Rate.asp', 'html'],
  ['boe-meetings', 'https://www.bankofengland.co.uk/monetary-policy/upcoming-mpc-dates', 'html'],
  ...['BZ=F', 'TTF=F', 'GC=F', 'ZW=F'].map((symbol) => [
    'commodity-' + symbol,
    `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?range=5d&interval=1d`,
    'chart',
  ]),
  [
    'manifold',
    'https://api.manifold.markets/v0/search-markets?term=Ukraine&filter=open&contractType=BINARY&limit=5',
    'markets',
  ],
  [
    'manifold-history',
    `https://api.manifold.markets/v0/bets?contractId=RiB3ECnJ48CXPeRVKKu7&beforeTime=${Date.now() - 7 * 86400_000}&limit=1`,
    'history',
  ],
  [
    'polymarket-optional',
    'https://gamma-api.polymarket.com/markets?active=true&closed=false&limit=5',
    'markets',
  ],
  [
    'eurostat-inflation',
    euro + 'TEICP000?format=JSON&lang=EN&geo=EE&unit=PCH_M12&lastTimePeriod=12',
    'jsonstat',
  ],
  [
    'eurostat-unemployment',
    euro +
      'UNE_RT_M?format=JSON&lang=EN&geo=EE&age=TOTAL&sex=T&unit=PC_ACT&s_adj=SA&lastTimePeriod=12',
    'jsonstat',
  ],
  [
    'eurostat-gdp',
    euro +
      'NAMQ_10_GDP?format=JSON&lang=EN&geo=EE&na_item=B1GQ&unit=CLV_PCH_PRE&s_adj=SCA&lastTimePeriod=8',
    'jsonstat',
  ],
];
function valid(body, kind) {
  if (kind === 'html') return /<html|<!doctype/i.test(body);
  if (kind === 'xml') return /<(?:\?xml|feed|warnings)/i.test(body);
  if (kind === 'manifest') return /\d{14}\.export\.CSV\.zip/.test(body);
  if (kind === 'csv') return body.includes('OBS_VALUE') && body.includes('TIME_PERIOD');
  if (kind === 'text') return body.length > 100;
  const j = JSON.parse(body);
  if (kind === 'weather') return typeof j.current?.temperature_2m === 'number';
  if (kind === 'fx') return j.base === 'EUR' && typeof j.rates?.JPY === 'number';
  if (kind === 'geojson') return j.type === 'FeatureCollection' && Array.isArray(j.features);
  if (kind === 'eonet') return Array.isArray(j.events);
  if (kind === 'elering') return j.success === true && j.data !== undefined;
  if (kind === 'opensky') return Array.isArray(j.states) && typeof j.time === 'number';
  if (kind === 'countries') return Array.isArray(j) && j.length > 200 && j[0].cca2;
  if (kind === 'worldbank') return Array.isArray(j?.[1]) && j[1].length > 0;
  if (kind === 'pxweb') return Array.isArray(j.variables);
  if (kind === 'jsonstat') return j.class === 'dataset' && j.size?.every((n) => n > 0);
  if (kind === 'chart') return j.chart?.result?.[0]?.meta?.regularMarketPrice > 0;
  return Array.isArray(j);
}
await mkdir('.verification-tools/v10-raw', { recursive: true });
await mkdir('verification', { recursive: true });
const results = [];
let manifest = '';
for (let i = 0; i < probes.length; i += 5)
  await Promise.all(
    probes
      .slice(i, i + 5)
      .filter(([, , kind]) => kind !== 'chart' || process.env.MARKET_DATA_COMMERCIAL !== 'true')
      .map(async ([id, url, kind]) => {
        const began = Date.now();
        let row;
        for (let attempt = 0; attempt < 2; attempt++)
          try {
            const r = await fetch(url, {
                signal: AbortSignal.timeout(8000),
                headers: { 'User-Agent': 'Hommik/10.0 educational source verification' },
              }),
              body = await r.text();
            await writeFile(
              `.verification-tools/v10-raw/${id.replace(/[^a-z0-9-]/gi, '-')}.txt`,
              body,
            );
            let shape = false;
            try {
              shape = Boolean(valid(body, kind));
            } catch {}
            row = {
              id,
              url,
              status: r.status,
              bytes: Buffer.byteLength(body),
              shape,
              available: r.ok && shape,
              milliseconds: Date.now() - began,
            };
            if (id === 'gdelt-manifest' && shape) manifest = body;
            if (r.status < 500) break;
          } catch (e) {
            row = {
              id,
              url,
              status: null,
              shape: false,
              available: false,
              error: e.name,
              milliseconds: Date.now() - began,
            };
          }
        results.push(row);
        console.log(JSON.stringify(row));
      }),
  );
const listed = manifest
  .split(/\r?\n/)
  .map((line) => line.trim().split(/\s+/)[2])
  .find((url) => url?.endsWith('.export.CSV.zip'))
  ?.replace(/^http:/, 'https:');
if (listed) {
  const digits = listed.match(/\/(\d{14})\./)?.[1];
  if (digits) {
    const date = new Date(
      `${digits.slice(0, 4)}-${digits.slice(4, 6)}-${digits.slice(6, 8)}T${digits.slice(8, 10)}:${digits.slice(10, 12)}:${digits.slice(12, 14)}Z`,
    );
    for (let i = 0; i <= 8; i++) {
      const time = new Date(+date - i * 900000).toISOString().replace(/[-:T]/g, '').slice(0, 14),
        url = listed.replace(digits, time);
      try {
        const r = await fetch(url, { signal: AbortSignal.timeout(8000) });
        if (r.status === 404) continue;
        const data = new Uint8Array(await r.arrayBuffer()),
          files = unzipSync(data),
          shape = Object.keys(files).some((name) => name.endsWith('.CSV'));
        results.push({
          id: 'gdelt-export',
          url,
          status: r.status,
          shape,
          available: r.ok && shape,
          bytes: data.length,
        });
        break;
      } catch {}
    }
  }
}
results.push(
  {
    id: 'firms-authenticated-data',
    available: false,
    status: null,
    shape: null,
    reason:
      'FIRMS_MAP_KEY not supplied; documentation verified, authenticated live ingestion remains unverified.',
  },
  {
    id: 'ais-authenticated-websocket',
    available: false,
    status: null,
    shape: null,
    reason:
      'AISSTREAM_KEY not supplied; documentation verified, authenticated live ingestion remains unverified.',
  },
);
const summary = {
  verifiedAt: new Date().toISOString(),
  licenseRequirements:
    'See CONTRACT.md v10, DATA-SOURCES.md and prisma/data/v4-reference-sources.json',
  notes: [
    'NASA failures use an explicitly credited GDACS natural-event fallback when no real NASA cache exists.',
    'Prediction-provider availability is measured per probe; only the configured provider is used by the app.',
    'REST Countries v3 deprecated: mledoze/GeoNames/World Bank reference replacement.',
    'Global OpenSky replaces the old regional ADS-B probe. Operational use still requires written permission; this diagnostic does not grant it.',
    'Commercial mode omits Yahoo commodity probes. FIRMS/AIS authenticated observations remain unverified without keys.',
  ],
  probes: results.sort((a, b) => a.id.localeCompare(b.id)),
};
await writeFile('verification/upstreams-v10.json', JSON.stringify(summary, null, 2) + '\n');
console.log(`Recorded ${results.length} source/content/access checks.`);
