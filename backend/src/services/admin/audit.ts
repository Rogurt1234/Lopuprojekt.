import type { AdminAudit, Prisma } from '@prisma/client';
import { z } from 'zod';
import { db } from '../../db/client.js';
import { databaseWrite } from '../../db/write.js';
import { AppError } from '../../lib/errors.js';
import { adminAuditSchema } from '../../api/admin-types.js';

export const auditDto = (row: AdminAudit) =>
  adminAuditSchema.parse({
    id: row.id,
    actorId: row.actorId,
    method: row.method,
    action: row.action,
    targetType: row.targetType,
    targetId: row.targetId,
    requestId: row.requestId,
    status: row.status,
    errorCode: row.errorCode,
    createdAt: row.createdAt.toISOString(),
    finishedAt: row.finishedAt?.toISOString() ?? null,
  });

export async function finishAdminAudit(
  tx: Prisma.TransactionClient,
  auditId: string | undefined,
  status: 200 | 201 | 202 | 204,
  action?: string,
) {
  if (!auditId) return;
  await tx.adminAudit.update({
    where: { id: auditId },
    data: { status, errorCode: null, finishedAt: new Date(), ...(action ? { action } : {}) },
  });
}

const query = z
  .object({
    cursor: z.string().max(200).optional(),
    limit: z.coerce.number().int().min(1).max(100).default(50),
    actorId: z.string().max(100).optional(),
    action: z.string().max(160).optional(),
  })
  .strict();
export async function adminAuditLog(input: unknown) {
  const parsed = query.parse(input);
  const cursor = parsed.cursor
    ? await db.adminAudit.findUnique({ where: { id: parsed.cursor } })
    : null;
  if (parsed.cursor && !cursor) throw new AppError(400, 'INVALID_CURSOR', 'Unknown audit cursor.');
  const rows = await db.adminAudit.findMany({
    where: {
      ...(parsed.actorId ? { actorId: parsed.actorId } : {}),
      ...(parsed.action ? { action: parsed.action } : {}),
      ...(cursor
        ? {
            OR: [
              { createdAt: { lt: cursor.createdAt } },
              { createdAt: cursor.createdAt, id: { lt: cursor.id } },
            ],
          }
        : {}),
    },
    orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
    take: parsed.limit + 1,
  });
  return {
    items: rows.slice(0, parsed.limit).map(auditDto),
    nextCursor: rows.length > parsed.limit ? rows[parsed.limit - 1]!.id : null,
    updatedAt: new Date().toISOString(),
    stale: false,
  };
}

export async function finalizeAdminAudit(id: string, status: number, errorCode: string | null) {
  await databaseWrite(() =>
    db.adminAudit.updateMany({
      where: { id },
      data: { status, errorCode, finishedAt: new Date() },
    }),
  );
}
