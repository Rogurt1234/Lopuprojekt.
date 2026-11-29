import 'dotenv/config';
import { mkdir, writeFile } from 'node:fs/promises';
import { setTimeout as delay } from 'node:timers/promises';
const start = new Date();
start.setUTCHours(0, 0, 0, 0);
const end = new Date(start.getTime() + 2 * 86400_000);
const historyDate = new Date(start.getTime() - 7 * 86400_000).toISOString().slice(0, 10);
const endpoints = {
  weather:
    'https://api.open-meteo.com/v1/forecast?latitude=59.437&longitude=24.7536&current=temperature_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,wind_direction_10m&hourly=temperature_2m,precipitation_probability,weather_code&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,weather_code,sunrise,sunset&wind_speed_unit=ms&timezone=Europe%2FTallinn&forecast_days=7',
  electricity: `https://dashboard.elering.ee/api/nps/price?${new URLSearchParams({ start: start.toISOString(), end: end.toISOString() })}`,
  currency: 'https://api.frankfurter.dev/v1/latest?base=EUR&symbols=USD,GBP,SEK,NOK,PLN',
  errEn: 'https://news.err.ee/rss',
  errEt: 'https://www.err.ee/rss',
  currencyHistory: `https://api.frankfurter.dev/v1/${historyDate}?base=EUR&symbols=USD,GBP,SEK,NOK,PLN`,
  postimees: 'https://www.postimees.ee/rss',
  delfi:
    'https://api.delfi.ee/content-api-feed-exporter/v1/xml?channel[]=077cde60-2055-11ec-9724-0242c0a88502',
  delfiLegacy: 'https://www.delfi.ee/misc/export/rss.php',
  bbc: 'https://feeds.bbci.co.uk/news/world/rss.xml',
  finnhub: 'https://finnhub.io/api/v1/quote?symbol=AAPL',
  finnhubProfile: 'https://finnhub.io/api/v1/stock/profile2?symbol=AAPL',
  alphaVantage: 'https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=IBM&apikey=demo',
  baltic: 'https://nasdaqbaltic.com/statistics/en/shares',
  namedays: 'https://www.stat.ee/nimed/NIMEPAEVAD',
};
await mkdir('verification', { recursive: true });
const results = await Promise.all(
  Object.entries(endpoints).map(async ([name, url]) => {
    try {
      let response;
      for (let attempt = 0; attempt < 3; attempt++) {
        try {
          response = await fetch(url, {
            signal: AbortSignal.timeout(15000),
            headers: { 'User-Agent': 'Hommik/1.0 (+educational dashboard)' },
          });
          if (response.status < 500 || attempt === 2) break;
          await response.body?.cancel();
        } catch (error) {
          if (attempt === 2) throw error;
        }
        await delay(250 * 2 ** attempt);
      }
      const body = await response.text();
      return {
        name,
        url,
        status: response.status,
        contentType: response.headers.get('content-type'),
        bytes: body.length,
        sample: body.slice(0, 150),
      };
    } catch (error) {
      return { name, url, error: String(error) };
    }
  }),
);
const report = { checkedAt: new Date().toISOString(), results };
await writeFile('verification/upstreams.json', JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify(report, null, 2));
