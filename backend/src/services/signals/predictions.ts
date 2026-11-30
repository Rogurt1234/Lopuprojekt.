import { z } from 'zod';
import { provider, sourceJson } from '../maps/provider.js';
import { config } from '../../config.js';
const market = z.object({
  id: z.string(),
  provider: z.enum(['polymarket', 'manifold']),
  title: z.string(),
  probability: z.number().min(0).max(1),
  change7d: z.number().nullable(),
  observedAt: z.string(),
});
const marketsSchema = z.array(market);
export function parsePolymarket(value: unknown) {
  const rows = z
    .array(
      z.object({
        id: z.coerce.string(),
        question: z.string(),
        outcomes: z.string(),
        outcomePrices: z.string(),
        oneWeekPriceChange: z.number().optional(),
        active: z.boolean().optional(),
        closed: z.boolean().optional(),
        updatedAt: z.string().optional(),
      }),
    )
    .parse(value);
  return rows
    .flatMap((row) => {
      if (
        row.closed ||
        !/ukrain|russia|election|ceasefire|climate|war\b|europe|central bank|inflation|president/i.test(
          row.question,
        )
      )
        return [];
      const outcomes = z.array(z.string()).safeParse(JSON.parse(row.outcomes)),
        prices = z.array(z.coerce.number()).safeParse(JSON.parse(row.outcomePrices));
      if (!outcomes.success || !prices.success) return [];
      const index = outcomes.data.findIndex((item) => item.toLowerCase() === 'yes'),
        probability = prices.data[index];
      if (index < 0 || probability === undefined || probability < 0 || probability > 1) return [];
      return [
        {
          id: row.id,
          provider: 'polymarket' as const,
          title: row.question,
          probability,
          change7d: row.oneWeekPriceChange ?? null,
          observedAt:
            row.updatedAt && Number.isFinite(Date.parse(row.updatedAt))
              ? new Date(row.updatedAt).toISOString()
              : new Date().toISOString(),
        },
      ];
    })
    .slice(0, 12);
}
export function parseManifold(value: unknown) {
  const rows = z
    .array(
      z.object({
        id: z.string(),
        question: z.string(),
        probability: z.number().optional(),
        outcomeType: z.string().optional(),
        isResolved: z.boolean().optional(),
        probChanges: z.object({ week: z.number().optional() }).optional(),
        lastUpdatedTime: z.number().optional(),
      }),
    )
    .parse(value);
  return rows.flatMap((row) =>
    row.isResolved ||
    row.probability === undefined ||
    row.probability < 0 ||
    row.probability > 1 ||
    !/ukrain|russia|election|ceasefire|climate|war\b|europe|central bank|inflation|president/i.test(
      row.question,
    )
      ? []
      : [
          {
            id: row.id,
            provider: 'manifold' as const,
            title: row.question,
            probability: row.probability,
            change7d: row.probChanges?.week ?? null,
            observedAt: row.lastUpdatedTime
              ? new Date(row.lastUpdatedTime).toISOString()
              : new Date().toISOString(),
          },
        ],
  );
}
export async function predictions() {
  const primary =
    config.PREDICTIONS_PROVIDER === 'polymarket'
      ? await provider('polymarket', 'predictions:polymarket', 900000, marketsSchema.parse, () =>
          sourceJson(
            'https://gamma-api.polymarket.com/markets?active=true&closed=false&limit=100&order=volume&ascending=false',
          ).then(parsePolymarket),
        )
      : { data: null, available: false, updatedAt: new Date().toISOString(), stale: false };
  let result = primary;
  if (!primary.data?.length) {
    result = await provider(
      'manifold',
      'predictions:manifold',
      900000,
      marketsSchema.parse,
      async () => {
        const lists = await Promise.all(
          ['Ukraine', 'election', 'Europe', 'climate'].map((term) =>
            sourceJson(
              `https://api.manifold.markets/v0/search-markets?term=${term}&filter=open&contractType=BINARY&limit=10`,
            ).then(parseManifold),
          ),
        );
        const selected = [...new Map(lists.flat().map((row) => [row.id, row])).values()].slice(
          0,
          12,
        );
        const beforeTime = Date.now() - 7 * 86400_000;
        for (let i = 0; i < selected.length; i += 4)
          await Promise.all(
            selected.slice(i, i + 4).map(async (row) => {
              if (row.change7d !== null) return;
              try {
                const bets = z
                  .array(z.object({ createdTime: z.number(), probAfter: z.number().min(0).max(1) }))
                  .parse(
                    await sourceJson(
                      `https://api.manifold.markets/v0/bets?contractId=${encodeURIComponent(row.id)}&beforeTime=${beforeTime}&limit=1`,
                    ),
                  );
                const previous = bets.find((bet) => bet.createdTime <= beforeTime);
                if (previous) row.change7d = row.probability - previous.probAfter;
              } catch {
                row.change7d = null;
              }
            }),
          );
        return selected;
      },
    );
  }
  return {
    markets: result.data ?? [],
    informationalOnly: true as const,
    attribution:
      result.data?.[0]?.provider === 'manifold'
        ? 'Manifold — read-only informational data; personal/noncommercial API terms'
        : 'Polymarket — read-only public market observations',
    available: result.available,
    updatedAt: result.updatedAt,
    stale: result.stale,
  };
}
