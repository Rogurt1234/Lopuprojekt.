import { Prisma } from '@prisma/client';
import { config } from '../../config.js';

export async function eraseBroadcastReplay(tx: Prisma.TransactionClient, authorId: string) {
  const identifier = config.DATABASE_URL.startsWith('file:')
    ? Prisma.sql`json_extract("payload",'$.broadcast.id')`
    : Prisma.sql`"payload"->'broadcast'->>'id'`;
  await tx.$executeRaw`DELETE FROM "StreamMessage" WHERE "type"='device.broadcast' AND ${identifier} IN (SELECT "id" FROM "AdminBroadcast" WHERE "authorId"=${authorId})`;
}
