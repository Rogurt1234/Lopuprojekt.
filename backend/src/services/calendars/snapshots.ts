import type { CalendarConnection } from '@prisma/client';
import { z } from 'zod';
import { db } from '../../db/client.js';
import { databaseWrite } from '../../db/write.js';
import { config } from '../../config.js';
import { AppError } from '../../lib/errors.js';
import { calendarSourceEventSchema } from '../../api/calendar-types.js';
import { singleFlight } from '../cache.js';
import { acquireJobLease, renewJobLease, releaseJobLease } from '../job-leases.js';
import { recordUpstream } from '../monitoring.js';
import { fetchCalendarEvents } from './providers.js';
import { developmentClockNow } from '../../lib/development-clock.js';
const snapshot = z.object({
  events: z.array(calendarSourceEventSchema).max(1000),
  truncated: z.boolean(),
});
export async function calendarSnapshot(
  row: CalendarConnection,
  from: Date,
  to: Date,
  timezone: string,
) {
  await (
    await import('../flags/index.js')
  ).assertFeatureRule('integration.' + (row.kind === 'ics' ? 'ics' : row.kind + '-calendar'));
  await (
    await import('../flags/index.js')
  ).assertFeatureRule('integration.' + (row.kind === 'ics' ? 'ics' : row.kind + '-calendar'), {
    userId: row.userId,
  });
  if (developmentClockNow() !== undefined)
    return {
      data: (await import('../../mocks/v8-household.js')).mockCalendarEvents(from, to, timezone),
      updatedAt: new Date().toISOString(),
      stale: false,
    };
  return singleFlight(
    'calendar:' + row.id + ':' + from.toISOString() + ':' + to.toISOString(),
    async () => {
      const stored = await db.calendarSnapshot.findFirst({
        where: { connectionId: row.id, from: { lte: from }, to: { gte: to } },
        orderBy: { fetchedAt: 'desc' },
      });
      const fallback = () => ({
        data: stored ? snapshot.parse(stored.payload) : null,
        updatedAt: stored?.fetchedAt.toISOString() ?? row.updatedAt.toISOString(),
        stale: true,
      });
      if (stored && stored.expiresAt > new Date())
        return {
          data: snapshot.parse(stored.payload),
          updatedAt: stored.fetchedAt.toISOString(),
          stale: false,
        };
      const lease = await acquireJobLease('calendar:' + row.id, 120000);
      if (!lease) return fallback();
      const timer = setInterval(() => {
        void renewJobLease(lease, 120000).catch(() => undefined);
      }, 30000);
      timer.unref();
      try {
        const current = await db.calendarConnection.findUnique({ where: { id: row.id } });
        if (!current) return { data: null, updatedAt: new Date().toISOString(), stale: true };
        const data = config.MOCK_MODE
            ? (await import('../../mocks/v8-household.js')).mockCalendarEvents(from, to, timezone)
            : await fetchCalendarEvents(
                current,
                new Date(+from - 86400000),
                new Date(+to + 86400000),
                timezone,
              ),
          fetchedAt = new Date(),
          expiresAt = new Date(+fetchedAt + 300000);
        await databaseWrite(() =>
          db.$transaction(async (tx) => {
            await tx.calendarSnapshot.upsert({
              where: { connectionId_from_to: { connectionId: row.id, from, to } },
              create: { connectionId: row.id, from, to, payload: data, fetchedAt, expiresAt },
              update: { payload: data, fetchedAt, expiresAt },
            });
            await tx.calendarConnection.update({
              where: { id: row.id },
              data: { connected: true, lastSuccessAt: fetchedAt, lastError: null },
            });
            const old = await tx.calendarSnapshot.findMany({
              where: { connectionId: row.id },
              orderBy: { fetchedAt: 'desc' },
              skip: 20,
              select: { id: true },
            });
            if (old.length)
              await tx.calendarSnapshot.deleteMany({ where: { id: { in: old.map((x) => x.id) } } });
          }),
        );
        if (!config.MOCK_MODE) await recordUpstream('calendar.' + row.kind, true);
        return { data, updatedAt: fetchedAt.toISOString(), stale: false };
      } catch (error) {
        const code =
          error instanceof AppError && error.code.startsWith('CALENDAR_')
            ? error.code
            : 'CALENDAR_PROVIDER_UNAVAILABLE';
        await databaseWrite(() =>
          db.calendarConnection.updateMany({
            where: { id: row.id },
            data: { connected: false, lastError: code },
          }),
        );
        if (!config.MOCK_MODE) await recordUpstream('calendar.' + row.kind, false);
        return fallback();
      } finally {
        clearInterval(timer);
        await releaseJobLease(lease);
      }
    },
  );
}
