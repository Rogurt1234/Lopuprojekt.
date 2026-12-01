import { Prisma } from '@prisma/client';
import { db } from '../db/client.js';
import { databaseWrite } from '../db/write.js';

export async function privacyRetention(now = new Date()) {
  const ago = (days: number) => new Date(+now - days * 86400000);
  await databaseWrite(() =>
    db.$transaction(async (tx) => {
      await tx.deviceEngagement.deleteMany({ where: { occurredAt: { lt: ago(90) } } });
      await tx.deviceAction.deleteMany({ where: { createdAt: { lt: ago(14) } } });
      await tx.device.updateMany({
        where: { lastSeenAt: { lt: ago(14) } },
        data: { health: Prisma.DbNull },
      });
      await tx.notification.deleteMany({ where: { createdAt: { lt: ago(90) } } });
      await tx.apiCache.deleteMany({
        where: {
          expiresAt: { lte: now },
          OR: [
            { key: { startsWith: 'device:feed-revision:' } },
            { key: { startsWith: 'daily:radar-tile:' } },
          ],
        },
      });
      const active = (await tx.transitFeed.findMany({ select: { generation: true } })).map(
        (row) => row.generation,
      );
      await tx.transitDeparture.deleteMany({
        where: {
          createdAt: { lt: ago(1) },
          ...(active.length ? { generation: { notIn: active } } : {}),
        },
      });
    }),
  );
}
