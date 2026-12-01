import type { Notification } from '@prisma/client';
import { db } from '../db/client.js';
import { databaseWrite } from '../db/write.js';
import { AppError } from '../lib/errors.js';
import { notificationSchema } from '../api/v4-types.js';
import { marketSafeNotification } from './market-policy.js';
export function serializeNotification(row: Notification) {
  return notificationSchema.parse(
    marketSafeNotification({
      id: row.id,
      type: row.type,
      title: row.title,
      body: row.body,
      createdAt: row.createdAt.toISOString(),
      readAt: row.readAt?.toISOString() ?? null,
      alertId: row.alertId,
      ruleId: row.ruleId,
      severity: row.severity,
      data: row.data,
    }),
  );
}
export async function readNotification(userId: string, id: string) {
  const row = await db.notification.findFirst({ where: { id, userId } });
  if (!row) throw new AppError(404, 'NOT_FOUND', 'Notification not found.');
  return serializeNotification(
    row.readAt
      ? row
      : await databaseWrite(() =>
          db.notification.update({ where: { id }, data: { readAt: new Date() } }),
        ),
  );
}
