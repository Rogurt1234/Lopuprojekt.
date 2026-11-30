import { db } from '../db/client.js';
import { normalizePreferences, type getPreferences } from './preferences.js';
import { getNews } from './news.js';
import { priceFinal } from './energy.js';
export async function onboardingPreview(
  base: Awaited<ReturnType<typeof getPreferences>>,
  patch: Record<string, unknown>,
) {
  const preferences = await normalizePreferences(base, patch),
    enabled = preferences.features.enabled,
    now = new Date(),
    [news, weather, slot, markets] = await Promise.all([
      enabled.includes('news')
        ? getNews({ limit: 5, sort: 'top' }, undefined, { cacheOnly: true, preferences })
        : null,
      enabled.includes('weather')
        ? db.apiCache.findUnique({ where: { key: `weather:${preferences.city.id}` } })
        : null,
      enabled.includes('electricity')
        ? db.electricityPrice.findFirst({
            where: { area: 'ee', from: { lte: now }, to: { gt: now } },
          })
        : null,
      enabled.includes('markets')
        ? db.apiCache.findMany({
            where: {
              key: { in: preferences.watchlist.flatMap((s) => [`market:v2:${s}`, `quote:${s}`]) },
            },
          })
        : [],
    ]);
  let electricity = null;
  if (slot) {
    const { paysForElectricity: _, ...settings } = preferences.energy;
    try {
      electricity =
        (
          await priceFinal(
            [{ from: slot.from.toISOString(), to: slot.to.toISOString(), price: slot.priceEurMwh }],
            settings,
            slot.from,
          )
        ).prices[0] ?? null;
    } catch {
      electricity = null;
    }
  }
  return {
    news: { items: news?.items ?? [], available: Boolean(news?.items.length) },
    weather: weather?.payload ?? null,
    electricity,
    markets: markets.length
      ? preferences.watchlist.flatMap((symbol) => {
          const quote =
            markets.find((row) => row.key === `market:v2:${symbol}`) ??
            markets.find((row) => row.key === `quote:${symbol}`);
          return quote ? [quote.payload] : [];
        })
      : null,
    enabled,
    updatedAt:
      [weather?.fetchedAt.toISOString(), news?.updatedAt, slot?.from.toISOString()]
        .filter((x): x is string => Boolean(x))
        .sort()[0] ?? now.toISOString(),
    stale: Boolean(
      (weather && +weather.expiresAt < +now) ||
        markets.some((m) => +m.expiresAt < +now) ||
        news?.stale,
    ),
    cacheOnly: true as const,
  };
}
