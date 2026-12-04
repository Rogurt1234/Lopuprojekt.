import { z } from 'zod';
import { provider, sourceJson } from '../maps/provider.js';
const definitions = [
  {
    id: 'brent' as const,
    symbol: 'BZ=F',
    name_et: 'Brenti toornafta futuur',
    name_en: 'Brent crude futures',
    name_ru: 'Фьючерсы на нефть Brent',
    currency: 'USD',
    unit: 'USD/barrel',
  },
  {
    id: 'ttf' as const,
    symbol: 'TTF=F',
    name_et: 'TTF maagaasi futuur',
    name_en: 'Dutch TTF natural gas futures',
    name_ru: 'Фьючерсы на природный газ TTF',
    currency: 'EUR',
    unit: 'EUR/MWh',
  },
  {
    id: 'gold' as const,
    symbol: 'GC=F',
    name_et: 'Kulla futuur',
    name_en: 'Gold futures',
    name_ru: 'Фьючерсы на золото',
    currency: 'USD',
    unit: 'USD/troy ounce',
  },
  {
    id: 'wheat' as const,
    symbol: 'ZW=F',
    name_et: 'Nisu futuur',
    name_en: 'Wheat futures',
    name_ru: 'Фьючерсы на пшеницу',
    currency: 'USD',
    unit: 'US cents/bushel',
  },
];
const quoteSchema = z.object({
  price: z.number().positive(),
  currency: z.string(),
  changePct: z.number().nullable(),
  observedAt: z.string(),
});
export function parseCommodity(value: unknown) {
  const raw = z
    .object({
      chart: z.object({
        result: z
          .array(
            z.object({
              meta: z.object({
                regularMarketPrice: z.number().positive(),
                regularMarketTime: z.number(),
                currency: z.string(),
                regularMarketChangePercent: z.number().optional(),
                previousClose: z.number().optional(),
                chartPreviousClose: z.number().optional(),
              }),
            }),
          )
          .nullable(),
      }),
    })
    .parse(value).chart.result?.[0]?.meta;
  if (!raw) throw new Error('NO_COMMODITY_QUOTE');
  const previous = raw.previousClose ?? raw.chartPreviousClose;
  return {
    price: raw.regularMarketPrice,
    currency: raw.currency,
    changePct:
      raw.regularMarketChangePercent ??
      (previous ? (raw.regularMarketPrice / previous - 1) * 100 : null),
    observedAt: new Date(raw.regularMarketTime * 1000).toISOString(),
  };
}
export async function commodities() {
  await (await import('../flags/index.js')).assertFeatureRule('data.signals');
  const items = await Promise.all(
    definitions.map(async (definition) => {
      const result = await provider(
        'commodities',
        `commodity:${definition.id}`,
        300000,
        quoteSchema.parse,
        () =>
          sourceJson(
            `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(definition.symbol)}?range=5d&interval=1d`,
          ).then(parseCommodity),
      );
      return {
        ...definition,
        price: result.data?.price ?? null,
        currency: result.data?.currency ?? definition.currency,
        changePct: result.data?.changePct ?? null,
        observedAt: result.data?.observedAt ?? null,
        source: 'Yahoo Finance',
        sourceUrl: `https://finance.yahoo.com/quote/${encodeURIComponent(definition.symbol)}/`,
        attribution: 'Yahoo Finance / underlying exchange; futures, personal/noncommercial use',
        available: result.available,
        updatedAt: result.updatedAt,
        stale: result.stale,
      };
    }),
  );
  return {
    items,
    available: items.some((item) => item.available),
    updatedAt: items.map((item) => item.updatedAt).sort()[0]!,
    stale: items.some((item) => item.stale),
  };
}
