import { mkdir, writeFile } from 'node:fs/promises';
const endpoints = {
  guardian: 'https://www.theguardian.com/world/rss',
  aljazeera: 'https://www.aljazeera.com/xml/rss/all.xml',
  dw: 'https://rss.dw.com/rdf/rss-en-all',
  france24: 'https://www.france24.com/en/rss',
  npr: 'https://feeds.npr.org/1004/rss.xml',
  ars: 'https://feeds.arstechnica.com/arstechnica/index',
  verge: 'https://www.theverge.com/rss/index.xml',
  bbcBusiness: 'https://feeds.bbci.co.uk/news/business/rss.xml',
  yahoo: 'https://query1.finance.yahoo.com/v8/finance/chart/AAPL?range=1mo&interval=1d',
  yahooCrypto: 'https://query1.finance.yahoo.com/v8/finance/chart/BTC-USD?range=1mo&interval=1d',
  yahooGold: 'https://query1.finance.yahoo.com/v8/finance/chart/GC%3DF?range=1mo&interval=1d',
  coingecko:
    'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=eur&include_24hr_change=true',
  stops: 'https://transport.tallinn.ee/data/stops.xml',
  departures: 'https://transport.tallinn.ee/siri-stop-departures.php?stopid=1627',
  gtfs: 'https://transport.tallinn.ee/data/gtfs.zip',
  airQuality:
    'https://air-quality-api.open-meteo.com/v1/air-quality?latitude=59.437&longitude=24.7536&current=pm2_5,pm10,european_aqi,alder_pollen,birch_pollen,grass_pollen',
  uv: 'https://api.open-meteo.com/v1/forecast?latitude=59.437&longitude=24.7536&daily=uv_index_max,sunrise,sunset&timezone=Europe%2FTallinn&forecast_days=1',
  warnings: 'https://www.ilmateenistus.ee/ilma_andmed/xml/hoiatus.php',
  meteoalarm: 'https://feeds.meteoalarm.org/feeds/meteoalarm-legacy-rss-estonia',
  historicElectricity:
    'https://dashboard.elering.ee/api/nps/price?start=2026-11-26T22%3A00%3A00Z&end=2026-11-27T22%3A00%3A00Z',
  historicElectricityCsv:
    'https://dashboard.elering.ee/api/nps/price/csv?fields=ee&start=2026-11-26T22%3A00%3A00Z&end=2026-11-27T22%3A00%3A00Z',
  currencyHistory:
    'https://api.frankfurter.dev/v1/2026-10-30..2026-11-29?base=EUR&symbols=USD,GBP,SEK,NOK,PLN',
  baltic: 'https://nasdaqbaltic.com/statistics/en/shares',
};
await mkdir('verification/v2-raw', { recursive: true });
const results = await Promise.all(
  Object.entries(endpoints).map(async ([name, url]) => {
    try {
      const r = await fetch(url, {
        signal: AbortSignal.timeout(15000),
        headers: { 'User-Agent': 'Hommik/2.0' },
      });
      const body =
        name === 'gtfs' ? `binary ${(await r.arrayBuffer()).byteLength} bytes` : await r.text();
      await writeFile(`verification/v2-raw/${name}.txt`, body);
      return {
        name,
        url,
        status: r.status,
        contentType: r.headers.get('content-type'),
        bytes: body.length,
        sample: body.slice(0, 220),
      };
    } catch (error) {
      return { name, url, error: String(error) };
    }
  }),
);
await writeFile(
  'verification/upstreams-v2.json',
  JSON.stringify({ checkedAt: new Date().toISOString(), results }, null, 2) + '\n',
);
console.log(JSON.stringify(results, null, 2));
