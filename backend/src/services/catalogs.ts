import { db } from '../db/client.js';
import { panelSchema } from '../validation.js';
import { tariffCatalog, priceFinal, energySettings } from './energy.js';
import type { EnergySettings } from '../api/energy-types.js';
import { listLayers } from './maps/layers.js';
import { mapPresets } from './maps/presets.js';
import { INSTRUMENTS } from '../db/symbols.js';
const meta = () => ({ updatedAt: new Date().toISOString(), stale: false as const });
export const marketPresets = [
  {
    id: 'tallinn',
    name_et: 'Tallinna börs',
    name_en: 'Tallinn exchange',
    symbols: ['TAL1T', 'LHV1T', 'MRK1T', 'TSM1T'],
  },
  {
    id: 'baltic',
    name_et: 'Baltikumi börsid',
    name_en: 'Baltic exchanges',
    symbols: ['TAL1T', 'IGN1L', 'DGR1T'],
  },
  {
    id: 'us-tech',
    name_et: 'USA tehnoloogia',
    name_en: 'US technology',
    symbols: ['AAPL', 'MSFT', 'NVDA', 'GOOGL'],
  },
  {
    id: 'eu-large',
    name_et: 'Euroopa suurettevõtted',
    name_en: 'European large caps',
    symbols: ['SAP.DE', 'ASML.AS', 'SIE.DE', 'MC.PA'],
  },
  { id: 'indices', name_et: 'Indeksid', name_en: 'Indices', symbols: ['^GSPC', '^NDX', '^GDAXI'] },
  { id: 'crypto', name_et: 'Krüptovara', name_en: 'Crypto', symbols: ['BTC', 'ETH'] },
  {
    id: 'commodities',
    name_et: 'Toorained',
    name_en: 'Commodities',
    symbols: INSTRUMENTS.filter((i) => i.kind === 'commodity').map((i) => i.symbol),
  },
];
const labels = [
  [
    'Uudised',
    'News',
    'Olulised lood sinu valitud allikatest',
    'Important stories from your selected outlets',
  ],
  ['Ilm', 'Weather', 'Kohalik ilm ja prognoos', 'Local conditions and forecast'],
  ['Elekter', 'Electricity', 'Lõpphind ja soodsaim aeg', 'Final prices and cheapest windows'],
  ['Turud', 'Markets', 'Sinu jälgitavad väärtpaberid', 'Your watched instruments'],
  ['Valuutad', 'Currency', 'Euro võrdluskursid', 'Euro reference rates'],
  ['Maailmakaart', 'World map', 'Sündmused kaardil', 'Mapped events'],
  ['Läänemeri', 'Baltic Sea', 'Energia ja ühendused', 'Energy and connections'],
  ['Signaalid', 'Signals', 'Majandusnäitajad', 'Economic indicators'],
  ['Transport', 'Transport', 'Valitud peatuste väljumised', 'Selected stop departures'],
  ['Hommikukokkuvõte', 'Morning digest', 'Päeva alguse ülevaade', 'A briefing to start your day'],
];
export async function featureCatalog(userId?: string, guest?: EnergySettings) {
  const [article, prices, caches, event] = await Promise.all([
    db.article.findFirst({ orderBy: { publishedAt: 'desc' }, include: { source: true } }),
    db.electricityPrice.findFirst({ where: { from: { lte: new Date() }, to: { gt: new Date() } } }),
    db.apiCache.findMany({ orderBy: { fetchedAt: 'desc' }, take: 100 }),
    db.worldEvent.findFirst({ orderBy: { updatedAt: 'desc' } }),
  ]);
  const cachedSample = (prefix: string) =>
    caches.find((row) => row.key.startsWith(prefix))?.payload ?? null;
  const samples: Record<string, unknown> = {
    news: article
      ? {
          title: article.title,
          summary: article.summary,
          source: article.source.name,
          url: article.url,
          publishedAt: article.publishedAt.toISOString(),
        }
      : null,
    weather: cachedSample('weather:tallinn'),
    electricity: prices
      ? ((
          await priceFinal(
            [
              {
                from: prices.from.toISOString(),
                to: prices.to.toISOString(),
                price: prices.priceEurMwh,
              },
            ],
            await energySettings(userId, guest),
            prices.from,
          )
        ).prices[0] ?? null)
      : null,
    markets: cachedSample('market:v2:'),
    currency: cachedSample('currency:EUR'),
    map: event
      ? { title: event.title, location: event.location, importance: event.importance }
      : null,
    baltic: cachedSample('v4:baltic:system'),
    signals: cachedSample('v4:central-bank:'),
    transport: cachedSample('transport:departures:'),
  };
  return {
    features: panelSchema.options.map((id, i) => ({
      id,
      name_et: labels[i]![0]!,
      name_en: labels[i]![1]!,
      description_et: labels[i]![2]!,
      description_en: labels[i]![3]!,
      requirements:
        id === 'transport' ? ['favouriteStops'] : id === 'electricity' ? ['energy-settings'] : [],
      sample: samples[id] ?? null,
    })),
    ...meta(),
  };
}
export async function newsCatalog() {
  const sources = await db.newsSource.findMany({
      where: { active: true },
      orderBy: { name: 'asc' },
    }),
    counts = await db.article.groupBy({
      by: ['sourceId'],
      where: { firstSeenAt: { gte: new Date(Date.now() - 86400000) } },
      _count: true,
    }),
    headlines = await db.article.findMany({
      where: { publishedAt: { gte: new Date(Date.now() - 86400000) } },
      select: { title: true },
      take: 2000,
      orderBy: { publishedAt: 'desc' },
    });
  const words = new Map<string, number>(),
    common = new Set([
      'about',
      'after',
      'their',
      'there',
      'would',
      'which',
      'could',
      'these',
      'today',
      'years',
      'people',
      'against',
      'kuidas',
      'eesti',
      'täna',
      'selle',
      'kelle',
      'kõige',
      'pärast',
      'enne',
      'nende',
      'aasta',
    ]);
  for (const article of headlines)
    for (const word of new Set(article.title.toLocaleLowerCase().match(/\p{L}{5,}/gu) ?? []))
      if (!common.has(word)) words.set(word, (words.get(word) ?? 0) + 1);
  const categories = [
    ['politics', 'Poliitika', 'Politics'],
    ['economy', 'Majandus', 'Economy'],
    ['tech', 'Tehnoloogia', 'Technology'],
    ['science', 'Teadus', 'Science'],
    ['sport', 'Sport', 'Sport'],
    ['culture', 'Kultuur', 'Culture'],
    ['world', 'Maailm', 'World'],
  ];
  return {
    categories: categories.map(([id, name_et, name_en]) => ({
      id: id!,
      name_et: name_et!,
      name_en: name_en!,
    })),
    sources: sources.map((s) => ({
      id: s.id,
      name: s.name,
      region: s.region,
      language: s.language,
      initials: s.name
        .split(/\s+/)
        .slice(0, 2)
        .map((p) => p[0])
        .join('')
        .toUpperCase(),
      logoUrl: null,
      articlesPerDay: counts.find((c) => c.sourceId === s.id)?._count ?? 0,
    })),
    suggestedMutedTopics: [...words]
      .filter(([, count]) => count >= 3)
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, 10)
      .map(([keyword, count]) => ({ keyword, count })),
    ...meta(),
  };
}
export async function energyCatalog() {
  const t = await tariffCatalog();
  return {
    operators: [...new Set(t.networks.map((n) => n.operator))].map((id) => ({
      id,
      name: t.networks.find((n) => n.operator === id)!.operatorName,
      billHint_et:
        id === 'imatra'
          ? 'Arve päises: Imatra Elekter. Väikese tarbimise korral võib kehtida miinimumarve.'
          : 'Leia võrguettevõtja ja pakett oma võrguarvelt.',
      billHint_en:
        id === 'imatra'
          ? 'Imatra Elekter on your network invoice. A minimum invoice may apply at low consumption.'
          : 'Find the operator and package on your network invoice.',
      packages: t.networks.filter((n) => n.operator === id),
    })),
    components: t.components,
    updatedAt: t.updatedAt,
    stale: t.stale,
  };
}
export async function mapCatalog() {
  const l = await listLayers();
  return { layers: l.layers, presets: mapPresets, updatedAt: l.updatedAt, stale: l.stale };
}
