import { DateTime } from 'luxon';
import { db } from '../db/client.js';
import { CITIES, SOURCES, DEFAULT_WATCHLIST } from '../db/seed.js';
import { writeCache } from '../services/cache.js';
import { dayRange, ZONE } from '../lib/time.js';

export async function loadFixtures() {
  const now = DateTime.now().setZone(ZONE),
    hour = now.startOf('hour');
  const ttl = 24 * 60 * 60_000;
  for (const source of SOURCES) {
    for (let index = 0; index < 5; index++) {
      const id = `fixture-${source.id}-${index}`;
      const data = {
        sourceId: source.id,
        guid: id,
        title: [
          `${source.name}: Eesti taastuvenergia tootmine kasvas`,
          `${source.name}: Tallinnas avatakse uus trammiliin`,
          `${source.name}: Euroopa turud alustasid päeva tõusuga`,
          `${source.name}: Tartu teadlased tutvustavad uut uuringut`,
          `${source.name}: Nädalavahetuse kultuurisündmused`,
        ][index]!,
        summary:
          'Arendusrežiimi näidisartikkel Hommiku uudisvoo, filtrite ja salvestamise katsetamiseks.',
        url: `https://example.com/hommik/${id}`,
        imageUrl: null,
        topic: ['business', 'estonia', 'business', 'science', 'culture'][index]!,
        publishedAt: now.minus({ minutes: index * 30 + SOURCES.indexOf(source) }).toJSDate(),
        fetchedAt: new Date(),
      };
      await db.article.upsert({ where: { id }, create: { id, ...data }, update: data });
    }
    await writeCache(`rss:${source.id}`, { count: 5 }, ttl);
  }
  for (const city of CITIES) {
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
  for (const [index, symbol] of [...DEFAULT_WATCHLIST, 'AAPL', 'MSFT', 'IBM'].entries()) {
    const price = [0.607, 3.165, 2.375, 225.8, 423.7, 245.62][index]!;
    const baltic = index < 3;
    await writeCache(
      `quote:${symbol}`,
      {
        symbol,
        name: [
          'Tallink Grupp',
          'LHV Group',
          'Coop Pank',
          'Apple Inc.',
          'Microsoft Corporation',
          'International Business Machines',
        ][index],
        exchange: baltic ? 'TLN' : 'NASDAQ',
        currency: baltic ? 'EUR' : 'USD',
        price,
        change: price * 0.012,
        changePct: 1.2146,
        sparkline: Array.from(
          { length: 24 },
          (_, i) => Math.round(price * (0.985 + (i * 0.015) / 23) * 10000) / 10000,
        ),
      },
      ttl,
    );
  }
}
