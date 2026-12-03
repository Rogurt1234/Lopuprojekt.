import type { RequestHandler } from 'express';
import { db } from '../db/client.js';
import { databaseWrite } from '../db/write.js';
import { endpoints } from '../api/schemas.js';
import { resourceId } from '../api/admin-types.js';
import { finalizeAdminAudit } from '../services/admin/audit.js';
import { logger } from '../logger.js';

declare global {
  namespace Express {
    interface Request {
      adminAuditId?: string;
    }
  }
}
const templates = endpoints
  .filter((endpoint) => endpoint.admin)
  .map((endpoint) => ({
    ...endpoint,
    matcher: new RegExp('^' + endpoint.path.replace(/:[A-Za-z][A-Za-z0-9_]*/g, '[^/]+') + '/?$'),
  }));
export const adminAudit: RequestHandler = async (req, res, next) => {
  const path = '/admin' + req.path;
  const template = templates.find(
    (item) =>
      item.method === (req.method === 'HEAD' ? 'get' : req.method.toLowerCase()) &&
      item.matcher.test(path),
  );
  const parts = template?.path.split('/').filter(Boolean) ?? [];
  const dynamicIndex = parts.findIndex((part) => part.startsWith(':'));
  let targetId: string | null = null;
  if (dynamicIndex >= 0) {
    try {
      const parsed = resourceId.safeParse(
        decodeURIComponent(path.split('/').filter(Boolean)[dynamicIndex] ?? ''),
      );
      if (parsed.success) targetId = parsed.data;
    } catch {
      targetId = null;
    }
  }
  const row = await databaseWrite(() =>
    db.adminAudit.create({
      data: {
        actorId: req.user!.id,
        method: req.method,
        action: req.method + ' ' + (template?.path ?? '/admin/unknown'),
        targetType: parts[1] ?? null,
        targetId,
        requestId: String(res.get('X-Request-ID') ?? ''),
      },
    }),
  );
  req.adminAuditId = row.id;
  let errorCode: string | null = null;
  const json = res.json.bind(res);
  res.json = (body: unknown) => {
    if (body && typeof body === 'object' && 'error' in body) {
      const error = body.error;
      if (
        error &&
        typeof error === 'object' &&
        'code' in error &&
        typeof error.code === 'string' &&
        /^[A-Z0-9_]{1,80}$/.test(error.code)
      )
        errorCode = error.code;
    }
    return json(body);
  };
  res.once('finish', () => {
    void finalizeAdminAudit(row.id, res.statusCode, errorCode).catch((error: unknown) => {
      logger.error(
        { auditId: row.id, err: error },
        'Could not finalize administrator audit; durable attempt remains',
      );
    });
  });
  next();
};
