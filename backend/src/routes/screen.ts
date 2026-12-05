import { Router } from 'express';
import { db } from '../db/client.js';
import { AppError } from '../lib/errors.js';
import { screenQuerySchema } from '../api/screen-types.js';
import { getScreen } from '../services/screen.js';
export const screenRouter = Router({ caseSensitive: true });
screenRouter.get('/screen', async (req, res) => {
  const { layout } = screenQuerySchema.parse(req.query),
    ownerId = req.user?.id ?? req.device?.ownerId;
  if (!ownerId) throw new AppError(401, 'AUTH_REQUIRED', 'Please sign in.');
  const value = await getScreen(ownerId, layout, {
    revision:
      typeof res.locals.preferencesRevision === 'number'
        ? res.locals.preferencesRevision
        : undefined,
    preferences: res.locals.formatDocument,
    displayName:
      req.user?.displayName ??
      (typeof res.locals.ownerName === 'string' ? res.locals.ownerName : undefined),
    deviceId: req.device?.id,
    generation: req.device?.generation,
  });
  if (req.device) {
    const current = await db.device.findUnique({
      where: { id: req.device.id },
      select: { ownerId: true, generation: true },
    });
    if (!current || current.ownerId !== ownerId || current.generation !== req.device.generation)
      throw new AppError(409, 'OWNERSHIP_CHANGED', 'Display ownership changed.');
  }
  res.set('Cache-Control', 'private, no-cache');
  res.json(value);
});
