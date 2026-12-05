import { DateTime } from 'luxon';
import { db } from '../db/client.js';
import { loadImageFixtures } from './v35-images.js';
import { loadClientErrorFixtures } from './v36-client-errors.js';
import { assertFixtureDatabase } from '../../scripts/test-environment.mjs';
import { config } from '../config.js';
import { CITIES, SOURCES } from '../db/seed.js';
import { writeCache as saveCache } from '../services/cache.js';
const writeCache = (key: string, payload: unknown, ttl: number) =>
  saveCache(key, payload, ttl, 'fixture');
import { dayRange, ZONE } from '../lib/time.js';
import { INSTRUMENTS } from '../db/symbols.js';
import { loadV3Fixtures } from './v3.js';
import { loadV4Fixtures } from './v4.js';
import { loadV7Fixtures } from './v7.js';
import { loadV8Fixtures } from './v8.js';
import { loadForecastFixtures } from './v9-forecast.js';
import { precomputeNewsRankings } from '../services/news.js';
import { beginProjection, completeProjection } from '../services/story-projection-state.js';
import { loadDailyFixtures } from './v10-daily.js';
import { loadAdminFixtures } from './v11-admin.js';
import { loadQualityFixtures } from './v13-quality.js';
import { loadFeedbackFixtures } from './v14-feedback.js';
import { loadAnalyticsFixtures } from './v15-analytics.js';
import { loadEmailFixtures } from './v16-email.js';
import { loadPushFixtures } from './v17-push.js';
import { loadExperimentFixtures } from './v18-experiments.js';
import { loadReleaseFixtures } from './v19-releases.js';
import { loadTranslationFixtures } from './v20-translations.js';
import { loadNarrationFixtures } from './v21-narration.js';
import { loadCoverageFixtures } from './v22-coverage.js';
import { loadStorySummaryFixtures } from './v23-summary.js';
import { loadOfficialSourceFixtures } from './v24-official.js';
import { loadClassifierFixtures } from './v25-classifiers.js';
import {
  normalizeArticleUrl,
  normalizeTitle,
  categoryForTopic,
} from '../lib/news-normalization.js';

export async function loadFixtures() {
  assertFixtureDatabase({
    ...process.env,
    NODE_ENV: config.NODE_ENV,
    MOCK_MODE: String(config.MOCK_MODE),
    DATABASE_URL: config.DATABASE_URL,
  });
  await writeCache('system:fixtures', { mode: 'fixtures' }, 365 * 86400_000);
  const now = DateTime.now().setZone(ZONE),
    hour = now.startOf('hour');
  const ttl = 24 * 60 * 60_000;
  for (const source of SOURCES) {
    for (let index = 0; index < 5; index++) {
      const id = `fixture-${source.id}-${index}`;
      const data = {
        sourceId: source.id,
        guid: id,
        title:
          source.language === 'ru'
            ? `${source.name}: ${['В Эстонии выросло производство возобновляемой энергии', 'В Таллине откроют новую трамвайную линию', 'Европейские рынки начали день ростом', 'Учёные Тарту представили новое исследование', 'Культурные события выходных'][index]}`
            : [
                `${source.name}: Eesti taastuvenergia tootmine kasvas`,
                `${source.name}: Tallinnas avatakse uus trammiliin`,
                `${source.name}: Euroopa turud alustasid päeva tõusuga`,
                `${source.name}: Tartu teadlased tutvustavad uut uuringut`,
                `${source.name}: Nädalavahetuse kultuurisündmused`,
              ][index]!,
        summary:
          source.language === 'ru'
            ? 'Пример статьи для проверки ленты, фильтров и сохранения в режиме разработки.'
            : 'Arendusrežiimi näidisartikkel Hommiku uudisvoo, filtrite ja salvestamise katsetamiseks.',
        url: `https://example.com/hommik/${id}`,
        imageUrl: null,
        topic: ['business', 'estonia', 'business', 'science', 'culture'][index]!,
        publishedAt: now.minus({ minutes: index * 30 + SOURCES.indexOf(source) }).toJSDate(),
        publishedAtEstimated: false,
        fetchedAt: new Date(),
      };
      Object.assign(data, {
        origin: 'fixture',
        normalizedUrl: normalizeArticleUrl(data.url),
        normalizedTitle: normalizeTitle(data.title),
        region: source.region ?? 'ee',
        category: categoryForTopic(data.topic),
      });
      await db.article.upsert({ where: { id }, create: { id, ...data }, update: data });
    }
    await writeCache(`rss:${source.id}`, { count: 5 }, ttl);
  }
  for (const city of CITIES) {
    await writeCache(
      `air:${city.id}`,
      { pm25: 5.2, pm10: 9.8, europeanAqi: 22, alderPollen: 0, birchPollen: 0, grassPollen: 0 },
      ttl,
    );
    await writeCache(`uv:${city.id}`, { uvIndexMax: 0.8 }, ttl);
    await writeCache(
      `weather:${city.id}`,
      {
        current: {
          tempC: 2.4,
          feelsLikeC: -1.2,
          windMs: 5.3,
          windDir: 240,
          precipMm: 0.1,
          code: 3,
        },
        hourly: Array.from({ length: 48 }, (_, i) => ({
          time: hour.plus({ hours: i }).toUTC().toISO(),
          tempC: Math.round((2 + 3 * Math.sin(i / 5)) * 10) / 10,
          precipProb: (i % 6) * 10,
          code: i % 4 === 0 ? 61 : 3,
        })),
        daily: Array.from({ length: 7 }, (_, i) => {
          const date = now.startOf('day').plus({ days: i });
          return {
            date: date.toISODate(),
            minC: -2 + i / 2,
            maxC: 4 + i / 2,
            precipMm: i % 3,
            code: i % 2 ? 3 : 61,
            sunrise: date.plus({ hours: 8, minutes: 30 }).toISO(),
            sunset: date.plus({ hours: 16, minutes: 5 }).toISO(),
          };
        }),
      },
      ttl,
    );
  }
  for (const language of ['et', 'en']) await writeCache(`warnings:${language}`, [], ttl);
  const stop = { id: '1627', name: 'Estonia', lat: 59.4329, lon: 24.7503, code: '21201-1' };
  await db.transportStop.upsert({ where: { id: stop.id }, create: stop, update: stop });
  await writeCache('transport:stops', { count: 1 }, ttl);
  await writeCache(
    'transport:departures:1627',
    [
      {
        route: '18',
        mode: 'bus',
        destination: 'Viru keskus',
        scheduledAt: now.plus({ minutes: 4 }).toUTC().toISO(),
        expectedAt: now.plus({ minutes: 5 }).toUTC().toISO(),
        delaySeconds: 60,
        realtime: true,
      },
    ],
    ttl,
  );
  for (const day of ['today', 'tomorrow'] as const) {
    const { start, end } = dayRange(day);
    const slots = Array.from({ length: (end.getTime() - start.getTime()) / 900_000 }, (_, i) => ({
      from: new Date(start.getTime() + i * 900_000),
      to: new Date(start.getTime() + (i + 1) * 900_000),
      price: Math.round((45 + 35 * Math.sin((i - 20) / 15)) * 100) / 100,
    }));
    await db.$transaction(
      slots.map((slot) =>
        db.electricityPrice.upsert({
          where: { area_from: { area: 'ee', from: slot.from } },
          create: { area: 'ee', from: slot.from, to: slot.to, priceEurMwh: slot.price },
          update: { to: slot.to, priceEurMwh: slot.price },
        }),
      ),
    );
    await writeCache(`electricity:${start.toISOString()}`, { resolutionMinutes: 15 }, ttl);
  }
  await writeCache(
    'currency:EUR',
    {
      base: 'EUR',
      date: now.toISODate(),
      rates: [
        { code: 'USD', rate: 1.0957, changePct: -0.164 },
        { code: 'GBP', rate: 0.83504, changePct: -0.3 },
        { code: 'SEK', rate: 11.208, changePct: 0.049 },
        { code: 'NOK', rate: 10.685, changePct: -0.308 },
        { code: 'PLN', rate: 4.4678, changePct: -0.357 },
      ],
    },
    ttl,
  );
  const rateHistory: Record<string, Record<string, number>> = {};
  for (let i = 29; i >= 0; i--) {
    const date = now.minus({ days: i });
    if (date.weekday > 5) continue;
    const key = date.toISODate()!;
    rateHistory[key] = {
      USD: 1.09 + i / 10000,
      GBP: 0.83 + i / 10000,
      SEK: 11.2 + i / 1000,
      NOK: 10.6 + i / 1000,
      PLN: 4.4 + i / 1000,
    };
  }
  for (const [date, rates] of Object.entries(rateHistory))
    await db.$transaction(
      Object.entries(rates).map(([code, rate]) =>
        db.currencyRate.upsert({
          where: { date_code: { date, code } },
          create: { date, code, rate },
          update: { rate },
        }),
      ),
    );
  for (const code of ['USD', 'GBP', 'SEK', 'NOK', 'PLN'])
    for (const days of [7, 30, 365, 1826])
      await writeCache(
        `currency:history:${code}:${days}:${now.toISODate()}`,
        {
          rates: Object.fromEntries(
            Object.entries(rateHistory)
              .slice(-days)
              .map(([date, rates]) => [date, { [code]: rates[code] }]),
          ),
        },
        ttl,
      );
  for (const [index, instrument] of INSTRUMENTS.entries()) {
    const price = instrument.kind === 'crypto' ? [55000, 1800, 80][index % 3]! : 20 + index * 3.17;
    const quote = {
      symbol: instrument.symbol,
      name: instrument.name,
      exchange: instrument.exchange,
      currency: instrument.currency,
      price,
      change: price * 0.01,
      changePct: 1,
      sparkline: Array.from({ length: 24 }, (_, i) => price * (0.98 + i / 1200)),
    };
    await writeCache(`quote:${instrument.symbol}`, quote, ttl);
    await writeCache(`market:v2:${instrument.symbol}`, quote, ttl);
    const history = Array.from({ length: 30 }, (_, i) => ({
      time: now
        .minus({ days: 29 - i })
        .toUTC()
        .toISO(),
      open: price * (0.97 + i / 1000),
      high: price * (1 + i / 1000),
      low: price * (0.95 + i / 1000),
      close: price * (0.98 + i / 1000),
      volume: 10000 + i * 100,
    }));
    for (const range of ['intraday', '1M', '6M', '1Y', '5Y'])
      await writeCache(`history:${instrument.symbol}:${range}`, history, ttl);
  }
  await loadV3Fixtures();
  await loadV4Fixtures();
  await loadV7Fixtures();
  await loadV8Fixtures();
  if ((await import('../config.js')).config.MOCK_MODE) await loadForecastFixtures();
  if ((await import('../config.js')).config.MOCK_MODE) await loadDailyFixtures();
  if ((await import('../config.js')).config.MOCK_MODE) await loadAdminFixtures();
  if ((await import('../config.js')).config.MOCK_MODE) await loadQualityFixtures();
  if ((await import('../config.js')).config.MOCK_MODE) await loadFeedbackFixtures();
  if ((await import('../config.js')).config.MOCK_MODE) await loadAnalyticsFixtures();
  if ((await import('../config.js')).config.MOCK_MODE) await loadEmailFixtures();
  if ((await import('../config.js')).config.MOCK_MODE) await loadPushFixtures();
  if ((await import('../config.js')).config.MOCK_MODE) await loadExperimentFixtures();
  if ((await import('../config.js')).config.MOCK_MODE) await loadReleaseFixtures();
  if ((await import('../config.js')).config.MOCK_MODE) await loadTranslationFixtures();
  if ((await import('../config.js')).config.MOCK_MODE) await loadNarrationFixtures();
  if ((await import('../config.js')).config.MOCK_MODE) await loadCoverageFixtures();
  if ((await import('../config.js')).config.MOCK_MODE) await loadStorySummaryFixtures();
  if ((await import('../config.js')).config.MOCK_MODE) await loadOfficialSourceFixtures();
  if ((await import('../config.js')).config.MOCK_MODE) await loadClassifierFixtures();
  if (config.MOCK_MODE) await loadImageFixtures();
  if (config.MOCK_MODE) await loadClientErrorFixtures();
  if (config.MOCK_MODE) await (await import('./v38-transport.js')).loadTransportFixtures();
  if (config.MOCK_MODE)
    for (const kind of ['stories', 'events'] as const)
      await completeProjection(kind, await beginProjection(kind, new Date()));
  await precomputeNewsRankings();
}
