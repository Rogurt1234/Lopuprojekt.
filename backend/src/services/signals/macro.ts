import { provider, sourceJson } from '../maps/provider.js';
import { jsonStatSchema, jsonStatRows } from './json-stat.js';
const datasets = [
  {
    id: 'inflation' as const,
    name_et: 'Inflatsioon',
    name_en: 'Inflation',
    name_ru: 'Инфляция',
    frequency: 'month' as const,
    dataset: 'TEICP000',
    query: { unit: 'PCH_M12' },
    periods: 12,
  },
  {
    id: 'unemployment' as const,
    name_et: 'Töötus',
    name_en: 'Unemployment',
    name_ru: 'Безработица',
    frequency: 'month' as const,
    dataset: 'UNE_RT_M',
    query: { unit: 'PC_ACT', sex: 'T', age: 'TOTAL', s_adj: 'SA' },
    periods: 12,
  },
  {
    id: 'gdp-growth' as const,
    name_et: 'SKP kasv',
    name_en: 'GDP growth',
    name_ru: 'Рост ВВП',
    frequency: 'quarter' as const,
    dataset: 'NAMQ_10_GDP',
    query: { unit: 'CLV_PCH_PRE', na_item: 'B1GQ', s_adj: 'SCA' },
    periods: 8,
  },
];
export async function macro(region: 'ee' | 'eu') {
  await (await import('../flags/index.js')).assertFeatureRule('data.signals');
  const geo = region === 'ee' ? ('EE' as const) : ('EU27_2020' as const);
  const indicators = await Promise.all(
    datasets.map(async (definition) => {
      const params = new URLSearchParams({
        format: 'JSON',
        lang: 'EN',
        geo,
        lastTimePeriod: String(definition.periods),
      });
      for (const [key, value] of Object.entries(definition.query))
        if (value !== undefined) params.set(key, value);
      const sourceUrl = `https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/${definition.dataset}?${params}`,
        parseSeries = (value: unknown) => {
          const data = jsonStatSchema.parse(value);
          if (
            data.size.some(
              (size, index) => !['time', 'TIME'].includes(data.id[index]!) && size !== 1,
            )
          )
            throw new Error('MACRO_QUERY_NOT_SINGLE_SERIES');
          return data;
        },
        result = await provider(
          'eurostat',
          `macro:${region}:${definition.id}:v3`,
          6 * 3600_000,
          parseSeries,
          () => sourceJson(sourceUrl).then(parseSeries),
        );
      const rows = result.data ? jsonStatRows(result.data) : [];
      return {
        id: definition.id,
        name_et: definition.name_et,
        name_en: definition.name_en,
        name_ru: definition.name_ru,
        unit: '%',
        frequency: definition.frequency,
        values: rows.map((row) => ({
          period: row.dimensions.time ?? row.dimensions.TIME!,
          value: row.value,
        })),
        available: result.available,
        updatedAt: result.updatedAt,
        stale: result.stale,
      };
    }),
  );
  return {
    region,
    geo,
    indicators,
    source: 'Eurostat' as const,
    sourceUrl: 'https://ec.europa.eu/eurostat/',
    available: indicators.some((item) => item.available),
    updatedAt: indicators.map((item) => item.updatedAt).sort()[0]!,
    stale: indicators.some((item) => item.stale),
  };
}
