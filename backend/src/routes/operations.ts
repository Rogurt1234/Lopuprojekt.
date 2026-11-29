import { Router } from 'express';
import { z } from 'zod';
import { db } from '../db/client.js';
import { requireUser } from '../middleware/auth.js';
import { AppError } from '../lib/errors.js';
import { feedHealth } from '../services/feed-health.js';
export const operationsRouter = Router();
operationsRouter.get('/feeds', requireUser, async (req, res) => {
  if (req.role !== 'admin') throw new AppError(403, 'FORBIDDEN', 'Administrator role required.');
  z.object({}).strict().parse(req.query);
  res.json(await feedHealth());
});
operationsRouter.get('/jobs', requireUser, async (req, res) => {
  if (req.role !== 'admin') throw new AppError(403, 'FORBIDDEN', 'Administrator role required.');
  const { limit } = z
    .object({ limit: z.coerce.number().int().min(1).max(200).default(50) })
    .strict()
    .parse(req.query);
  const jobs = await db.jobRun.findMany({ orderBy: { startedAt: 'desc' }, take: limit });
  res.json({
    jobs: jobs.map((row) => ({
      ...row,
      startedAt: row.startedAt.toISOString(),
      finishedAt: row.finishedAt?.toISOString() ?? null,
    })),
  });
});
