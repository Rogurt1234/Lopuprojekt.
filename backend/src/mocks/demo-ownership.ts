import { db } from '../db/client.js';
import { openIntegration, sealIntegration } from '../services/integration-crypto.js';
import { credentialScope } from '../services/calendars/credentials.js';
import { assertFrontendDemo } from './demo-guard.js';

export async function transferDemoFixtures(fromId: string, toId: string) {
  assertFrontendDemo();
  if (fromId === toId) return;
  await db.$transaction(
    async (tx) => {
      for (const row of await tx.homeIntegration.findMany({
        where: { userId: fromId, origin: 'fixture' },
      }))
        await tx.homeIntegration.update({
          where: { id: row.id },
          data: {
            userId: toId,
            key: row.key.replace(fromId, toId),
            secret: sealIntegration(
              openIntegration(row.secret, `home:${fromId}:${row.id}`),
              `home:${toId}:${row.id}`,
            ),
          },
        });
      for (const row of await tx.calendarConnection.findMany({
        where: { userId: fromId, origin: 'fixture' },
      }))
        await tx.calendarConnection.update({
          where: { id: row.id },
          data: {
            userId: toId,
            secret: sealIntegration(
              openIntegration(row.secret, credentialScope(row)),
              credentialScope({ ...row, userId: toId }),
            ),
          },
        });
      for (const row of await tx.parcelBookmark.findMany({
        where: { userId: fromId, origin: 'fixture' },
      }))
        await tx.parcelBookmark.update({
          where: { id: row.id },
          data: {
            userId: toId,
            secret: sealIntegration(
              openIntegration(row.secret, `parcel:${fromId}:${row.id}`),
              `parcel:${toId}:${row.id}`,
            ),
          },
        });
      await tx.automationRule.updateMany({ where: { userId: fromId }, data: { userId: toId } });
      await tx.priceAlert.updateMany({ where: { userId: fromId }, data: { userId: toId } });
      await tx.alertRule.updateMany({ where: { userId: fromId }, data: { userId: toId } });
      await tx.notification.updateMany({ where: { userId: fromId }, data: { userId: toId } });
      await tx.household.updateMany({
        where: { ownerId: fromId, origin: 'fixture' },
        data: { ownerId: toId },
      });
      await tx.householdDevice.updateMany({ where: { userId: fromId }, data: { userId: toId } });
      await tx.sharedList.updateMany({ where: { authorId: fromId }, data: { authorId: toId } });
      await tx.sharedItem.updateMany({ where: { authorId: fromId }, data: { authorId: toId } });
      await tx.householdNote.updateMany({ where: { authorId: fromId }, data: { authorId: toId } });
      await tx.householdReminder.updateMany({
        where: { authorId: fromId },
        data: { authorId: toId },
      });
      await tx.householdInvite.updateMany({
        where: { inviterId: fromId },
        data: { inviterId: toId, acceptedAt: new Date() },
      });
      await tx.householdMember.deleteMany({
        where: { userId: fromId, household: { origin: 'fixture' } },
      });
      for (const row of await tx.savedArticle.findMany({ where: { userId: fromId } }))
        await tx.savedArticle.upsert({
          where: { userId_articleId: { userId: toId, articleId: row.articleId } },
          create: { userId: toId, articleId: row.articleId, savedAt: row.savedAt },
          update: {},
        });
      await tx.savedArticle.deleteMany({ where: { userId: fromId } });
    },
    { timeout: 30000 },
  );
}
