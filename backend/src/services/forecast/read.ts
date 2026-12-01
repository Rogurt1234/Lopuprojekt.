import { DateTime } from 'luxon';
import { db } from '../../db/client.js';
import { config } from '../../config.js';
import { dataOrigin } from '../../lib/data.js';
import { getElectricity } from '../electricity.js';
import { energySettings, priceFinal } from '../energy.js';
import {
  forecastSchema,
  rawForecastSchema,
  forecastAccuracySchema,
  type ForecastMetric,
} from '../../api/forecast-types.js';
import { completeRange, mergeOfficialPrices } from './merge.js';
const ZONE = 'Europe/Tallinn';
export function forecastRange(days = 7, now = new Date()) {
  const start = DateTime.fromJSDate(now, { zone: ZONE }).startOf('day').plus({ days: 1 }),
    end = start.plus({ days });
  return { start, end };
}
export async function getElectricityForecast(days = 7, userId?: string, refreshOfficial = true) {
  const { start, end } = forecastRange(days);
  let officialStale = false;
  if (refreshOfficial)
    try {
      officialStale = (await getElectricity('tomorrow', userId)).stale;
    } catch {
      officialStale = true;
    }
  const [snapshot, market, collected, serviceStatus] = await Promise.all([
    db.forecastSnapshot.findFirst({
      where: { ...dataOrigin(), generatedAt: { lte: new Date() } },
      orderBy: { generatedAt: 'desc' },
    }),
    db.electricityPrice.findMany({
      where: { area: 'ee', from: { gte: start.toJSDate(), lt: end.toJSDate() } },
      orderBy: { from: 'asc' },
    }),
    db.forecastObservation.findMany({
      where: {
        ...dataOrigin(),
        kind: 'price',
        area: 'EE',
        provider: 'elering-prices',
        validAt: { gte: start.toJSDate(), lt: end.toJSDate() },
        availableAt: { lte: new Date() },
      },
      orderBy: { validAt: 'asc' },
    }),
    db.upstreamStatus.findUnique({ where: { name: 'forecast.service' } }),
  ]);
  const raw = snapshot ? rawForecastSchema.parse(snapshot.payload) : null,
    observed = new Map(
      collected.flatMap((row) => {
        const values = row.values;
        if (
          !values ||
          typeof values !== 'object' ||
          Array.isArray(values) ||
          typeof values.price !== 'number'
        )
          return [];
        return [
          [
            row.validAt.toISOString(),
            { from: row.validAt.toISOString(), to: row.to.toISOString(), price: values.price },
          ] as const,
        ];
      }),
    );
  for (const row of market)
    observed.set(row.from.toISOString(), {
      from: row.from.toISOString(),
      to: row.to.toISOString(),
      price: row.priceEurMwh,
    });
  const expired = Boolean(snapshot && +snapshot.expiresAt < Date.now()),
    refreshFailed = Boolean(
      snapshot &&
        serviceStatus?.status === 'stale' &&
        +serviceStatus.checkedAt > +snapshot.generatedAt,
    ),
    tooOld = Boolean(snapshot && Date.now() - +snapshot.generatedAt > 24 * 3600000),
    merged = mergeOfficialPrices(
      tooOld ? [] : (raw?.slots ?? []),
      [...observed.values()],
      start.toJSDate(),
      end.toJSDate(),
    ),
    warnings = [...(raw?.warnings ?? [])];
  if (!raw) warnings.push('NO_EVALUATED_FORECAST_AVAILABLE');
  if (expired) warnings.push('FORECAST_REFRESH_OVERDUE');
  if (tooOld) warnings.push('FORECAST_TOO_OLD_OMITTED');
  const final = merged.length
      ? (
          await priceFinal(
            merged.map((row) => ({ from: row.from, to: row.to, price: row.p50 })),
            await energySettings(userId),
            start.toJSDate(),
          )
        ).prices
      : [],
    slots = merged.map(({ engine: _, ...row }, index) => ({
      ...row,
      finalCentsKwhP50: final[index]!.finalCentsKwh,
    })),
    missingDates: string[] = [];
  for (let day = start; +day < +end; day = day.plus({ days: 1 })) {
    const next = day.plus({ days: 1 }),
      entries = slots.filter((row) => Date.parse(row.from) >= +day && Date.parse(row.to) <= +next);
    if (!completeRange(entries, day.toJSDate(), next.toJSDate()))
      missingDates.push(day.toISODate()!);
  }
  const engines = [
      ...new Set(
        merged
          .map((row) => row.engine)
          .filter((value): value is 'lightgbm' | 'baseline' => value !== null),
      ),
    ],
    resolutions = [
      ...new Set(slots.map((row) => (Date.parse(row.to) - Date.parse(row.from)) / 60000)),
    ];
  return forecastSchema.parse({
    area: 'ee',
    unit: 'EUR/MWh',
    timezone: ZONE,
    resolutionMinutes: resolutions.length === 1 ? resolutions[0] : null,
    modelVersion: raw?.modelVersion ?? null,
    engine: engines.length > 1 ? 'mixed' : (engines[0] ?? 'unavailable'),
    generatedAt: raw?.generatedAt ?? null,
    available: slots.length > 0,
    slots,
    missingDates,
    warnings: [...new Set(warnings)],
    updatedAt: raw?.generatedAt ?? new Date().toISOString(),
    stale: officialStale || expired || refreshFailed,
  });
}
export function emptyForecastMetrics(): ForecastMetric[] {
  return Array.from({ length: 7 }, (_, i) => ({
    horizon: i + 1,
    samples: 0,
    days: 0,
    mae: null,
    rmse: null,
    coverageP10P90: null,
    cheapest3hHitRate: null,
    yesterday: { mae: null, rmse: null, cheapest3hHitRate: null },
    lastWeek: { mae: null, rmse: null, cheapest3hHitRate: null },
    beatsBothBaselines: false,
    deployedEngine: 'unavailable',
  }));
}
export async function forecastAccuracy() {
  if (config.MOCK_MODE) {
    const { mockForecastAccuracy } = await import('../../mocks/v9-forecast.js');
    return mockForecastAccuracy();
  }
  const row = await db.forecastModel.findFirst({
      where: { status: 'active' },
      orderBy: { createdAt: 'desc' },
    }),
    report = row?.report;
  const data = report && typeof report === 'object' && !Array.isArray(report) ? report : null;
  return forecastAccuracySchema.parse({
    area: 'ee',
    unit: 'EUR/MWh',
    modelVersion: row?.version ?? null,
    evaluatedAt: data?.evaluatedAt ?? null,
    period: data?.period ?? null,
    method: 'walk-forward',
    originHourUtc: 8,
    weatherPolicy: 'as-issued-only',
    metrics: data?.metrics ?? emptyForecastMetrics(),
    available: row !== null,
    warnings: data?.warnings ?? ['NO_COMPLETED_BACKTEST'],
    updatedAt: row?.createdAt.toISOString() ?? new Date().toISOString(),
    stale: Boolean(row && Date.now() - +row.createdAt > 8 * 86400000),
  });
}
