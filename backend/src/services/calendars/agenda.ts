import { createHash } from 'node:crypto';
import { DateTime } from 'luxon';
import { z } from 'zod';
import type { CalendarConnection, Device } from '@prisma/client';
import { db } from '../../db/client.js';
import { dataOrigin } from '../../lib/data.js';
import {
  agendaSchema,
  agendaEventSchema,
  type CalendarSourceEvent,
} from '../../api/calendar-types.js';
import { deviceHousehold } from '../households/access.js';
import { getPreferences } from '../preferences.js';
import { calendarSnapshot } from './snapshots.js';
import { calendarNow } from '../../lib/time.js';
export async function accountCalendars(userId: string) {
  return db.calendarConnection.findMany({
    where: { ...dataOrigin(), OR: [{ userId }, { household: { members: { some: { userId } } } }] },
    include: { user: { select: { displayName: true } } },
    orderBy: { createdAt: 'asc' },
  });
}
export async function displayCalendars(device: Device) {
  if (!device.ownerId) return [];
  const link = await deviceHousehold(device);
  return db.calendarConnection.findMany({
    where: {
      ...dataOrigin(),
      OR: [
        { userId: device.ownerId, displayOnDevices: true },
        ...(link ? [{ householdId: link.householdId }] : []),
      ],
    },
    include: { user: { select: { displayName: true } } },
    orderBy: { createdAt: 'asc' },
  });
}
type VisibleCalendar = CalendarConnection & { user: { displayName: string } };
export function agendaItem(event: CalendarSourceEvent, calendarId: string, timezone: string) {
  const from =
      event.allDay && event.dateFrom
        ? DateTime.fromISO(event.dateFrom, { zone: timezone }).toUTC().toISO()!
        : event.from,
    to =
      event.allDay && event.dateTo
        ? DateTime.fromISO(event.dateTo, { zone: timezone }).toUTC().toISO()!
        : event.to,
    id = createHash('sha256')
      .update(
        [event.uid, from, to, event.title.normalize('NFKC').toLocaleLowerCase().trim()].join('\n'),
      )
      .digest('hex');
  return agendaEventSchema.parse({
    id,
    calendarIds: [calendarId],
    title: event.title,
    description: event.description,
    from,
    to,
    allDay: event.allDay,
    location: event.location,
    url: event.url,
  });
}
export async function mergedAgenda(
  ownerId: string,
  query: { date?: string; days: number },
  visible: () => Promise<VisibleCalendar[]>,
) {
  const preferences = await getPreferences(ownerId),
    timezone = preferences.location.timezone,
    from = DateTime.fromISO(query.date ?? calendarNow().setZone(timezone).toISODate()!, {
      zone: timezone,
    }).startOf('day'),
    to = from.plus({ days: query.days }),
    rows = await visible(),
    zones = new Map<string, Promise<string>>([[ownerId, Promise.resolve(timezone)]]),
    results = await Promise.all(
      rows.map(async (row) => {
        if (!zones.has(row.userId))
          zones.set(
            row.userId,
            getPreferences(row.userId).then((p) => p.location.timezone),
          );
        return {
          row,
          result: await calendarSnapshot(
            row,
            from.toJSDate(),
            to.toJSDate(),
            await zones.get(row.userId)!,
          ),
        };
      }),
    ),
    stillAllowed = new Set((await visible()).map((r) => r.id)),
    items = new Map<string, z.infer<typeof agendaEventSchema>>();
  let stale = false,
    truncated = false,
    available = false;
  const unavailableConnectionIds: string[] = [],
    timestamps: string[] = [];
  for (const { row, result } of results) {
    if (!stillAllowed.has(row.id)) continue;
    stale ||= result.stale;
    truncated ||= result.data?.truncated ?? false;
    timestamps.push(result.updatedAt);
    if (result.stale || !result.data) unavailableConnectionIds.push(row.id);
    if (!result.data) continue;
    available = true;
    for (const source of result.data.events) {
      const event = agendaItem(source, row.id, timezone);
      const begin = Date.parse(event.from),
        end = Date.parse(event.to);
      if (begin >= +to || (end <= +from && !(begin === end && begin >= +from))) continue;
      const existing = items.get(event.id);
      if (existing) {
        if (!existing.calendarIds.includes(row.id)) existing.calendarIds.push(row.id);
      } else items.set(event.id, event);
    }
  }
  const sorted = [...items.values()].sort(
    (a, b) => a.from.localeCompare(b.from) || a.title.localeCompare(b.title),
  );
  return agendaSchema.parse({
    from: from.toUTC().toISO(),
    to: to.toUTC().toISO(),
    timezone,
    calendars: rows
      .filter((r) => stillAllowed.has(r.id))
      .map((r) => ({
        id: r.id,
        name: r.name,
        color: r.color,
        ownerId: r.userId,
        ownerName: r.user.displayName,
      })),
    items: sorted.slice(0, 1000),
    available,
    truncated: truncated || sorted.length > 1000,
    unavailableConnectionIds,
    updatedAt: timestamps.sort()[0] ?? new Date().toISOString(),
    stale,
  });
}
