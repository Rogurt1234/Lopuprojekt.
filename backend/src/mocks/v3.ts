import { DateTime } from 'luxon';
import { Prisma } from '@prisma/client';
import { db } from '../db/client.js';
import { config } from '../config.js';
import { writeCache } from '../services/cache.js';
import { GEOTAG_VERSION, geotagArticle, backfillGeotags } from '../services/geotagging.js';
import { clusterStories } from '../services/stories.js';
import { synchronizeEvents, eventById } from '../services/events.js';
import { publishStream, publishPriceTick } from '../services/stream.js';
import {
  aggregateCandles,
  rangeDays,
  type MarketRange,
  type CandleInterval,
} from '../services/market-candles.js';
export function mockFx(currency: string, date: string) {
  const base: Record<string, number> = {
    EUR: 1,
    USD: 1.08,
    GBP: 0.85,
    SEK: 11.1,
    NOK: 11.6,
    PLN: 4.3,
  };
  if (!base[currency]) throw new Error('Unknown fixture currency');
  return {
    rate:
      currency === 'EUR'
        ? 1
        : base[currency]! * (1 + Math.sin(Date.parse(date) / 86400_000 / 100) * 0.02),
    date,
  };
}
export async function mockChart(
  symbol: string,
  range: MarketRange,
  interval: CandleInterval,
  period?: { from: string; to: string },
) {
  const instrument = await db.instrument.findUniqueOrThrow({ where: { symbol } }),
    now = DateTime.utc(),
    start = period
      ? DateTime.fromISO(period.from, { zone: 'UTC' })
      : now.minus({ days: rangeDays[range] });
  const days = Math.min(21000, Math.max(1, Math.ceil(now.diff(start, 'days').days))),
    base =
      instrument.exchange === 'TLN'
        ? 1.5
        : instrument.kind === 'crypto'
          ? 55000
          : 150 + (symbol.charCodeAt(0) % 30) * 3;
  const daily = interval === '1d' || interval === '1wk' || interval === '1mo',
    size =
      interval === '1m'
        ? 1
        : interval === '5m'
          ? 5
          : interval === '15m'
            ? 15
            : interval === '30m'
              ? 30
              : 60;
  const stamps = daily
    ? Array.from({ length: days + 1 }, (_, i) =>
        start.plus({ days: i }).set({ hour: 14, minute: 30, second: 0, millisecond: 0 }),
      ).filter((date) => instrument.kind === 'crypto' || date.weekday <= 5)
    : Array.from({ length: Math.min(2500, Math.max(24, (days * 8 * 60) / size)) }, (_, i) =>
        now
          .minus({ minutes: (Math.min(2500, Math.max(24, (days * 8 * 60) / size)) - 1 - i) * size })
          .startOf('minute'),
      );
  const raw = stamps
    .filter((stamp) => stamp.toMillis() <= now.toMillis())
    .map((stamp, index) => {
      const close =
        base * (0.8 + (index / Math.max(1, stamps.length)) * 0.2 + Math.sin(index / 12) * 0.01);
      return {
        time: stamp.toISO()!,
        open: close * 0.998,
        high: close * 1.008,
        low: close * 0.992,
        close,
        volume: 50000 + index * 731,
      };
    });
  const candles = ['1wk', '1mo'].includes(interval) ? aggregateCandles(raw, interval) : raw;
  const last = candles.at(-1)!;
  return {
    meta: {
      currency: instrument.currency,
      regularMarketPrice: last.close,
      regularMarketTime: Date.parse(last.time) / 1000,
      previousClose: last.open,
      chartPreviousClose: candles[0]!.open,
      regularMarketChangePercent: 1.3,
      regularMarketVolume: last.volume,
      fiftyTwoWeekLow: base * 0.7,
      fiftyTwoWeekHigh: base * 1.2,
      longName: instrument.name,
    },
    candles,
    dividends:
      daily && candles.length > 10
        ? [{ time: candles[Math.floor(candles.length / 2)]!.time, amount: 0.2 }]
        : [],
    dividendsAvailable: daily,
    splits: [],
    provider: 'fixture',
  };
}
export async function loadV3Fixtures() {
  if (!config.MOCK_MODE && config.NODE_ENV !== 'test')
    throw new Error('V3 fixtures require explicit mock mode or an isolated test.');
  const now = DateTime.utc(),
    ttl = 24 * 3600_000;
  const groups = [
    {
      id: 'kyiv',
      title: 'Development example: Kyiv emergency teams respond after missile attack',
      summary:
        'Fictional development fixture: Kyiv emergency teams in Ukraine report a missile attack and begin rescue work.',
      category: 'conflict',
    },
    {
      id: 'paris',
      title: 'Development example: Paris opens a new railway connection',
      summary:
        'Fictional development fixture: Paris transport officials in France announce a new railway connection.',
      category: 'economy',
    },
    {
      id: 'old-kyiv',
      title: 'Development example: Kyiv council discusses emergency response funding',
      summary:
        'Fictional development fixture: Kyiv council in Ukraine discusses emergency response funding.',
      category: 'politics',
    },
  ];
  for (const [groupIndex, group] of groups.entries())
    for (const [index, sourceId] of ['err-en', 'bbc', 'npr'].entries()) {
      const id = `fixture-v3-${group.id}-${sourceId}`,
        geo = await geotagArticle(group.title, group.summary),
        publishedAt = now
          .minus(
            groupIndex === 2
              ? { days: 4, minutes: index }
              : { minutes: index * 9 + groupIndex * 7 },
          )
          .toJSDate(),
        data = {
          sourceId,
          guid: id,
          url: `https://example.com/hommik/${id}`,
          title: group.title,
          summary: group.summary,
          publishedAt,
          publishedAtEstimated: false,
          firstSeenAt: publishedAt,
          origin: 'fixture',
          category: group.category,
          region: 'world',
          countries: geo.countries,
          primaryCountry: geo.primaryCountry,
          mentionedCountries: geo.mentionedCountries,
          location: geo.location ?? Prisma.DbNull,
          geoVersion: GEOTAG_VERSION,
        };
      await db.article.upsert({ where: { id }, create: { id, ...data }, update: data });
    }
  const marketId = 'fixture-v3-aapl-news',
    geo = await geotagArticle(
      'Apple shares rise in the US',
      'Development fixture: Apple Inc. reports higher iPhone revenue.',
    );
  await db.article.upsert({
    where: { id: marketId },
    create: {
      id: marketId,
      guid: marketId,
      url: 'https://example.com/hommik/apple',
      sourceId: 'bbc-business',
      title: 'Development example: Apple shares rise in the US',
      summary: 'Fictional development fixture: Apple Inc. reports higher iPhone revenue.',
      publishedAt: now.minus({ minutes: 20 }).toJSDate(),
      origin: 'fixture',
      category: 'economy',
      region: 'world',
      countries: geo.countries,
      primaryCountry: geo.primaryCountry,
      mentionedCountries: geo.mentionedCountries,
      location: geo.location ?? Prisma.DbNull,
      geoVersion: GEOTAG_VERSION,
    },
    update: { publishedAt: now.minus({ minutes: 20 }).toJSDate() },
  });
  for (const [index, instrument] of (
    await db.instrument.findMany({ orderBy: { symbol: 'asc' } })
  ).entries()) {
    const base = instrument.exchange === 'TLN' ? 1.5 : 150 + index * 3;
    await writeCache(
      `v3:profile:${instrument.symbol}`,
      {
        symbol: instrument.symbol,
        name: instrument.name,
        exchange: instrument.exchange,
        currency: instrument.currency,
        sector: index % 2 ? 'Technology' : 'Financials',
        marketCap: base * (10000000 + index * 100000),
        fiftyTwoWeekLow: base * 0.7,
        fiftyTwoWeekHigh: base * 1.2,
        peRatio: 18 + index / 4,
        dividendYield: 0.015,
        provider: 'fixture',
      },
      ttl,
      'fixture',
    );
    for (const range of ['1D', '5D', '1M', '6M', '1Y', '5Y'] as const) {
      const interval = range === '1D' ? '5m' : range === '5D' ? '15m' : '1d';
      await writeCache(
        `v3:chart:${instrument.symbol}:${range}:${interval}`,
        await mockChart(instrument.symbol, range, interval),
        ttl,
        'fixture',
      );
    }
  }
  const baltic = (
    await db.instrument.findMany({ where: { exchange: { in: ['TLN', 'RIG', 'VLN'] } } })
  ).map((row, index) => ({
    symbol: row.symbol,
    price: 1.5 + index / 10,
    changePct: index % 2 ? -0.5 : 1.2,
    volume: 10000 + index * 1000,
    sector: index % 2 ? 'Financials' : 'Industrials',
  }));
  await writeCache('v3:baltic:daily', baltic, ttl, 'fixture');
  await writeCache(
    'v3:baltic:capitalization',
    {
      date: now.toISODate(),
      rows: baltic.map((row) => ({ symbol: row.symbol, marketCap: row.price * 100000000 })),
    },
    ttl,
    'fixture',
  );
  await backfillGeotags();
  await clusterStories();
  await db.eventOutlet.deleteMany({
    where: { story: { articles: { some: { id: { startsWith: 'fixture-v3-kyiv-' } } } } },
  });
  await synchronizeEvents();
  const historyId = 'fixture-v3-history',
    historic = await db.article.findMany({ where: { id: { startsWith: 'fixture-v3-old-kyiv-' } } });
  await db.story.upsert({
    where: { id: historyId },
    create: { id: historyId, title: groups[2]!.title },
    update: {},
  });
  await db.article.updateMany({
    where: { id: { in: historic.map((row) => row.id) } },
    data: { storyId: historyId },
  });
  const historicGeo = await geotagArticle(groups[2]!.title, groups[2]!.summary);
  const historicData = {
    storyId: historyId,
    title: groups[2]!.title,
    category: 'politics',
    importance: 40,
    isBreaking: false,
    location: historicGeo.location!,
    countries: historicGeo.countries,
    articleIds: historic.map((row) => row.id),
    outletCount: 3,
    startedAt: now.minus({ days: 4 }).toJSDate(),
    updatedAt: now.minus({ days: 4 }).toJSDate(),
    signature: 'fixture-history',
  };
  await db.worldEvent.upsert({
    where: { id: historyId },
    create: { id: historyId, ...historicData },
    update: historicData,
  });
  const existing = await db.streamMessage.findFirst({
      where: { origin: 'fixture' },
      orderBy: { id: 'desc' },
    }),
    breakingFrame = await db.streamMessage.findFirst({
      where: { origin: 'fixture', type: 'event.breaking' },
    }),
    events = await db.worldEvent.findMany({
      where: { story: { articles: { some: { id: { startsWith: 'fixture-v3-' } } } } },
      orderBy: { importance: 'desc' },
      take: 2,
    });
  for (const row of events) {
    const event = await eventById(row.id);
    await publishStream(
      event.isBreaking && !breakingFrame ? 'event.breaking' : 'event.updated',
      { event, updatedAt: event.updatedAt, stale: false },
      undefined,
      'fixture',
    );
  }
  const chart = await mockChart('AAPL', '1D', '5m');
  await publishPriceTick(
    {
      symbol: 'AAPL',
      price: chart.meta.regularMarketPrice,
      currency: 'USD',
      time: now.toISO()!,
      live: false,
      provider: 'fixture',
      updatedAt: now.toISO()!,
      stale: false,
    },
    'fixture',
  );
  if (!existing)
    await publishStream(
      'electricity.published',
      {
        area: 'ee',
        date: now.toISODate(),
        resolutionMinutes: 15,
        slotCount: 96,
        updatedAt: now.toISO()!,
        stale: false,
      },
      undefined,
      'fixture',
    );
}
