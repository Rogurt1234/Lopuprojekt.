import { DateTime } from 'luxon';
import { db } from '../db/client.js';
import { developmentClockNow } from '../lib/development-clock.js';
import { calendarNow, calendarZone, ZONE } from '../lib/time.js';
import { AppError } from '../lib/errors.js';
import { activeScenario, usesMockElectricity } from '../lib/development-controls.js';
import fixture from './data/v30-scenarios.json' with { type: 'json' };
type CurveSlot = { from: Date; to: Date; priceEurMwh: number };
export function replayDailyCurve(reference: readonly CurveSlot[], start: Date, end: Date) {
  const step = reference.some((row) => +row.to - +row.from === 900000) ? 15 : 60;
  const minutes = (date: Date) => {
    const time = DateTime.fromJSDate(date, { zone: calendarZone() });
    return time.hour * 60 + time.minute;
  };
  const prices = new Map(reference.map((row) => [minutes(row.from), row.priceEurMwh]));
  const rows: CurveSlot[] = [];
  for (let at = +start; at < +end && reference.length; at += step * 60000) {
    const from = new Date(at);
    rows.push({
      from,
      to: new Date(Math.min(+end, at + step * 60000)),
      priceEurMwh:
        prices.get(minutes(from)) ?? reference[rows.length % reference.length]!.priceEurMwh,
    });
  }
  return { rows, resolutionMinutes: step as 15 | 60 };
}
export async function controlledElectricity(day: 'today' | 'tomorrow', start: Date, end: Date) {
  if (!usesMockElectricity(day))
    throw new Error('An explicit mock electricity read is required for fixture replay.');
  const scenario = activeScenario();
  if (
    day === 'tomorrow' &&
    (scenario === 'no-tomorrow-prices' ||
      (developmentClockNow() !== undefined && calendarNow().setZone('Europe/Paris').hour < 14))
  )
    return { rows: [] as CurveSlot[], resolutionMinutes: 15 as const };
  const latest = await db.electricityPrice.findFirst({
    where: { area: 'ee' },
    orderBy: { from: 'desc' },
  });
  if (!latest) throw new AppError(503, 'NOT_CONFIGURED', 'No mock electricity curve is seeded.');
  const from = DateTime.fromJSDate(latest.from, { zone: ZONE }).startOf('day');
  const reference = await db.electricityPrice.findMany({
    where: { area: 'ee', from: { gte: from.toJSDate(), lt: from.plus({ days: 1 }).toJSDate() } },
    orderBy: { from: 'asc' },
  });
  const replay = replayDailyCurve(reference, start, end);
  if (scenario === 'negative-prices')
    for (const slot of replay.rows) slot.priceEurMwh = fixture.settings.negativeSpotEurMwh;
  return replay;
}
