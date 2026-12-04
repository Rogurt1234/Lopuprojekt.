import { Router } from 'express';
import { z } from 'zod';
import { db } from '../db/client.js';
import { requireUser } from '../middleware/auth.js';
import { preferencesPatchSchema } from '../api/preferences-types.js';
import { getPreferences, updatePreferences } from '../services/preferences.js';
import { serializeArticle } from '../services/news.js';
import { AppError } from '../lib/errors.js';
import { visibleArticleWhere } from '../services/admin/curation.js';

export const meRouter = Router({ caseSensitive: true });
meRouter.use(requireUser);
meRouter.get('/preferences', async (req, res) => {
  z.object({}).strict().parse(req.query);
  res.json(await getPreferences(req.user!.id));
});
meRouter.put('/preferences', async (req, res) => {
  const patch = preferencesPatchSchema.parse(req.body);
  res.json(await updatePreferences(req.user!.id, patch));
});
meRouter.get('/saved', async (req, res) => {
  z.object({}).strict().parse(req.query);
  const rows = await db.savedArticle.findMany({
    where: { userId: req.user!.id, article: visibleArticleWhere() },
    orderBy: { savedAt: 'desc' },
    include: {
      article: {
        include: {
          source: true,
          saved: { where: { userId: req.user!.id }, select: { userId: true } },
        },
      },
    },
  });
  res.json({ items: rows.map((row) => serializeArticle(row.article)) });
});
meRouter.post('/saved', async (req, res) => {
  const { articleId } = z
    .object({ articleId: z.string().min(1).max(100) })
    .strict()
    .parse(req.body);
  if (!(await db.article.findUnique({ where: { id: articleId } })))
    throw new AppError(404, 'ARTICLE_NOT_FOUND', 'Article not found.');
  const userId = req.user!.id;
  await db.savedArticle.upsert({
    where: { userId_articleId: { userId, articleId } },
    create: { userId, articleId },
    update: {},
  });
  res.status(201).end();
});
meRouter.delete('/saved/:articleId', async (req, res) => {
  const { articleId } = z.object({ articleId: z.string().min(1).max(100) }).parse(req.params);
  await db.savedArticle.deleteMany({ where: { userId: req.user!.id, articleId } });
  res.sendStatus(204);
});
