import { DateTime } from 'luxon';
export const ZONE = 'Europe/Tallinn';
export function dayRange(day: 'today' | 'tomorrow', now: DateTime = DateTime.now()) {
  const start = now
    .setZone(ZONE)
    .startOf('day')
    .plus({ days: day === 'tomorrow' ? 1 : 0 });
  return { start: start.toJSDate(), end: start.plus({ days: 1 }).toJSDate() };
}
export function localDate() {
  return DateTime.now().setZone(ZONE).toISODate()!;
}
