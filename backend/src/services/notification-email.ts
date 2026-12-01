import { DateTime } from 'luxon';
import { db } from '../db/client.js';
import { databaseWrite } from '../db/write.js';
import { config } from '../config.js';
import { getPreferences } from './preferences.js';
import { sendEmail } from './delivery.js';
import { singleFlight } from './cache.js';
import { serializeNotification } from './notifications.js';

export function quietUntil(zone: string, quiet: { from: string; to: string }, now = new Date()) {
  const local = DateTime.fromJSDate(now).setZone(zone),
    time = local.toFormat('HH:mm');
  const active =
    quiet.from !== quiet.to &&
    (quiet.from > quiet.to
      ? time >= quiet.from || time < quiet.to
      : time >= quiet.from && time < quiet.to);
  if (!active) return null;
  const [hour, minute] = quiet.to.split(':').map(Number);
  let end = local.set({ hour: hour!, minute: minute!, second: 0, millisecond: 0 });
  if (+end <= +local) end = end.plus({ days: 1 });
  return end.toJSDate();
}
const configured = () => Boolean(!config.MOCK_MODE && config.SMTP_HOST && config.SMTP_FROM);
export async function queueNotificationEmail(notificationId: string) {
  if (!configured()) return;
  const row = await db.notification.findUnique({
    where: { id: notificationId },
    include: { user: true },
  });
  if (!row || row.readAt || row.type === 'digest' || !row.user.emailVerified) return;
  const preferences = await getPreferences(row.userId);
  if (!preferences.notifications.emailEnabled) return;
  await databaseWrite(() =>
    db.notificationDelivery.upsert({
      where: { notificationId },
      create: {
        notificationId,
        nextAttemptAt:
          quietUntil(preferences.location.timezone, preferences.notifications.quietHours) ??
          new Date(),
      },
      update: {},
    }),
  );
}
export async function deliverQueuedNotifications(now = new Date()) {
  if (!configured()) return { sent: 0, failed: 0 };
  return singleFlight('notification-email-delivery', async () => {
    const rows = await db.notificationDelivery.findMany({
      where: { status: { in: ['queued', 'sending'] }, nextAttemptAt: { lte: now } },
      orderBy: { nextAttemptAt: 'asc' },
      take: 100,
      include: { notification: { include: { user: true } } },
    });
    let sent = 0,
      failed = 0;
    for (const row of rows) {
      const notice = row.notification,
        preferences = await getPreferences(notice.userId),
        quiet = quietUntil(
          preferences.location.timezone,
          preferences.notifications.quietHours,
          now,
        );
      const cancelled = Boolean(
        notice.readAt || !notice.user.emailVerified || !preferences.notifications.emailEnabled,
      );
      const claimed = await databaseWrite(() =>
        db.notificationDelivery.updateMany({
          where: {
            notificationId: row.notificationId,
            status: row.status,
            nextAttemptAt: row.nextAttemptAt,
          },
          data: {
            status: cancelled ? 'cancelled' : quiet ? 'queued' : 'sending',
            nextAttemptAt: quiet ?? new Date(+now + 120000),
            ...(cancelled ? { completedAt: now } : {}),
          },
        }),
      );
      if (!claimed.count || cancelled || quiet) continue;
      const safe = serializeNotification(notice);
      const success = await sendEmail(
        notice.user.email,
        safe.title,
        safe.body,
        `<notification-${notice.id}@hommik.invalid>`,
      );
      const attempts = row.attempts + 1,
        status = success ? 'sent' : attempts >= 5 ? 'failed' : 'queued';
      await databaseWrite(() =>
        db.notificationDelivery.update({
          where: { notificationId: row.notificationId },
          data: {
            status,
            attempts,
            completedAt: status === 'queued' ? null : now,
            nextAttemptAt: new Date(+now + Math.min(3600, 60 * 2 ** attempts) * 1000),
          },
        }),
      );
      if (success) sent++;
      else failed++;
    }
    return { sent, failed };
  });
}
