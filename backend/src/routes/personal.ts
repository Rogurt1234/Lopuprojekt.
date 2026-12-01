import { Router } from 'express';
import { z } from 'zod';
import { db } from '../db/client.js';
import { requireUser } from '../middleware/auth.js';
import { AppError } from '../lib/errors.js';
import { portfolio, checkInstrument } from '../services/portfolio.js';
import { currencyCodeSchema } from '../services/currency-history.js';
import { symbolSchema, dateSchema } from '../validation.js';
import { dailyDigest } from '../services/digest.js';
import { recordRead, readingHistory, recommendations } from '../services/reading.js';
import { pushEnabled } from '../services/delivery.js';
import { transportStops } from '../services/transport.js';
import { normalizeTitle } from '../lib/news-normalization.js';
import { categorySchema } from '../validation.js';
import { canonicalCategory } from '../lib/news-categories.js';
import {
  serializeNotification,
  unreadCount,
  readNotification,
  publishUnread,
} from '../services/notifications.js';
export const personalRouter = Router();
personalRouter.use(requireUser);
const filterShape = (filter: { id: string; kind: string; value: string; createdAt: Date }) => ({
  id: filter.id,
  kind: filter.kind,
  value: filter.value,
  createdAt: filter.createdAt.toISOString(),
});
personalRouter.get('/news-filters', async (req, res) => {
  res.json({
    filters: (
      await db.newsFilter.findMany({
        where: { userId: req.user!.id },
        orderBy: { createdAt: 'desc' },
      })
    ).map(filterShape),
  });
});
personalRouter.post('/news-filters', async (req, res) => {
  const input = z
      .object({
        kind: z.enum(['source', 'category', 'keyword']),
        value: z.string().trim().min(2).max(100),
      })
      .strict()
      .parse(req.body),
    userId = req.user!.id;
  const value =
    input.kind === 'category'
      ? canonicalCategory(categorySchema.parse(input.value.toLowerCase()))
      : input.kind === 'keyword'
        ? normalizeTitle(input.value)
        : input.value.toLowerCase();
  if (value.length < 2)
    throw new AppError(
      400,
      'INVALID_FILTER',
      'Filter must contain at least two letters or digits.',
    );
  if (input.kind === 'category') categorySchema.parse(value);
  if (
    input.kind === 'source' &&
    !(await db.newsSource.findFirst({ where: { id: value, active: true } }))
  )
    throw new AppError(400, 'INVALID_SOURCE', 'Unknown source.');
  const key = { userId, kind: input.kind, value };
  const existing = await db.newsFilter.findUnique({ where: { userId_kind_value: key } });
  if (!existing && (await db.newsFilter.count({ where: { userId } })) >= 100)
    throw new AppError(409, 'FILTER_LIMIT', 'Maximum 100 news filters.');
  const filter = await db.newsFilter.upsert({
    where: { userId_kind_value: key },
    create: key,
    update: {},
  });
  res.status(201).json({ filter: filterShape(filter) });
});
personalRouter.delete('/news-filters/:id', async (req, res) => {
  const filterId = z.string().min(1).max(100).parse(req.params.id);
  await db.newsFilter.deleteMany({ where: { id: filterId, userId: req.user!.id } });
  res.sendStatus(204);
});
const id = (value: unknown) => z.string().min(1).max(100).parse(value);
const alertPublic = (row: {
  id: string;
  thresholdCentsKwhWithVat: number;
  enabled: boolean;
  createdAt: Date;
}) => ({
  id: row.id,
  thresholdCentsKwhWithVat: row.thresholdCentsKwhWithVat,
  enabled: row.enabled,
  createdAt: row.createdAt.toISOString(),
});
const notificationPublic = serializeNotification;
personalRouter.get('/alerts', async (req, res) => {
  res.json({
    alerts: (
      await db.priceAlert.findMany({
        where: { userId: req.user!.id },
        orderBy: { createdAt: 'desc' },
      })
    ).map(alertPublic),
  });
});
personalRouter.post('/alerts', async (req, res) => {
  const input = z
    .object({
      thresholdCentsKwhWithVat: z.number().min(-1000).max(1000),
      enabled: z.boolean().default(true),
    })
    .strict()
    .parse(req.body);
  if ((await db.priceAlert.count({ where: { userId: req.user!.id } })) >= 20)
    throw new AppError(409, 'ALERT_LIMIT', 'Maximum 20 alerts.');
  res.status(201).json({
    alert: alertPublic(await db.priceAlert.create({ data: { userId: req.user!.id, ...input } })),
  });
});
personalRouter.delete('/alerts/:id', async (req, res) => {
  await db.priceAlert.deleteMany({ where: { id: id(req.params.id), userId: req.user!.id } });
  res.sendStatus(204);
});
personalRouter.get('/notifications', async (req, res) => {
  res.json({
    unreadCount: await unreadCount(req.user!.id),
    updatedAt: new Date().toISOString(),
    stale: false,
    notifications: (
      await db.notification.findMany({
        where: { userId: req.user!.id },
        orderBy: { createdAt: 'desc' },
        take: 100,
      })
    ).map(notificationPublic),
  });
});
personalRouter.patch('/notifications/:id', async (req, res) => {
  const { read } = z.object({ read: z.boolean() }).strict().parse(req.body),
    notification = await db.notification.findFirst({
      where: { id: id(req.params.id), userId: req.user!.id },
    });
  if (!notification) throw new AppError(404, 'NOTIFICATION_NOT_FOUND', 'Notification not found.');
  if (read) {
    res.json({ notification: await readNotification(req.user!.id, notification.id) });
    return;
  }
  const updated = await db.notification.update({
    where: { id: notification.id },
    data: { readAt: null },
  });
  await publishUnread(req.user!.id);
  res.json({
    notification: notificationPublic(updated),
  });
});
personalRouter.post('/push-subscriptions', async (req, res) => {
  const input = z
    .object({
      endpoint: z
        .url()
        .max(2000)
        .refine((value) => {
          const url = new URL(value);
          return (
            url.protocol === 'https:' &&
            /^(?:fcm\.googleapis\.com|(?:[a-z0-9-]+\.)?push\.services\.mozilla\.com|web\.push\.apple\.com|[a-z0-9.-]+\.notify\.windows\.com)$/.test(
              url.hostname,
            )
          );
        }, 'Unsupported push service'),
      keys: z
        .object({
          p256dh: z.string().regex(/^[\w-]{60,160}$/),
          auth: z.string().regex(/^[\w-]{16,64}$/),
        })
        .strict(),
    })
    .strict()
    .parse(req.body);
  if (!pushEnabled()) throw new AppError(503, 'PUSH_DISABLED', 'Web Push is not configured.');
  const existing = await db.pushSubscription.findUnique({ where: { endpoint: input.endpoint } });
  if (existing && existing.userId !== req.user!.id)
    throw new AppError(
      409,
      'SUBSCRIPTION_IN_USE',
      'Subscription already belongs to another account.',
    );
  const row = await db.pushSubscription.upsert({
    where: { endpoint: input.endpoint },
    create: { userId: req.user!.id, endpoint: input.endpoint, ...input.keys },
    update: input.keys,
  });
  res.status(201).json({ id: row.id });
});
personalRouter.delete('/push-subscriptions/:id', async (req, res) => {
  await db.pushSubscription.deleteMany({ where: { id: id(req.params.id), userId: req.user!.id } });
  res.sendStatus(204);
});
const holdingSchema = z
  .object({
    symbol: symbolSchema,
    quantity: z.number().positive().max(1e12),
    buyPrice: z.number().min(0).max(1e12),
    currency: currencyCodeSchema,
    boughtAt: dateSchema,
  })
  .strict();
const publicHolding = (row: {
  id: string;
  symbol: string;
  quantity: number;
  buyPrice: number;
  currency: string;
  boughtAt: string;
}) => ({
  id: row.id,
  symbol: row.symbol,
  quantity: row.quantity,
  buyPrice: row.buyPrice,
  currency: row.currency,
  boughtAt: row.boughtAt,
});
personalRouter.get('/portfolio', async (req, res) => {
  res.json(await portfolio(req.user!.id));
});
personalRouter.post('/portfolio', async (req, res) => {
  const input = holdingSchema.parse(req.body);
  await checkInstrument(input.symbol);
  res.status(201).json({
    holding: publicHolding(await db.holding.create({ data: { userId: req.user!.id, ...input } })),
  });
});
personalRouter.put('/portfolio/:id', async (req, res) => {
  const input = holdingSchema.partial().parse(req.body),
    row = await db.holding.findFirst({ where: { id: id(req.params.id), userId: req.user!.id } });
  if (!row) throw new AppError(404, 'HOLDING_NOT_FOUND', 'Holding not found.');
  if (input.symbol) await checkInstrument(input.symbol);
  res.json({
    holding: publicHolding(await db.holding.update({ where: { id: row.id }, data: input })),
  });
});
personalRouter.delete('/portfolio/:id', async (req, res) => {
  await db.holding.deleteMany({ where: { id: id(req.params.id), userId: req.user!.id } });
  res.sendStatus(204);
});
personalRouter.get('/stops', async (req, res) => {
  const rows = await db.favoriteStop.findMany({
    where: { userId: req.user!.id },
    include: { stop: true },
  });
  res.json({ stops: rows.map((row) => row.stop) });
});
personalRouter.post('/stops', async (req, res) => {
  const { stopId } = z
    .object({ stopId: z.string().regex(/^\d{1,12}$/) })
    .strict()
    .parse(req.body);
  if (!(await db.transportStop.findUnique({ where: { id: stopId } }))) await transportStops('');
  if (!(await db.transportStop.findUnique({ where: { id: stopId } })))
    throw new AppError(404, 'STOP_NOT_FOUND', 'Unknown stop.');
  const userId = req.user!.id;
  await db.favoriteStop.upsert({
    where: { userId_stopId: { userId, stopId } },
    create: { userId, stopId },
    update: {},
  });
  res.status(201).end();
});
personalRouter.delete('/stops/:stopId', async (req, res) => {
  await db.favoriteStop.deleteMany({
    where: { userId: req.user!.id, stopId: id(req.params.stopId) },
  });
  res.sendStatus(204);
});
personalRouter.get('/digest/today', async (req, res) => {
  res.json(await dailyDigest(req.user!.id));
});
personalRouter.post('/history', async (req, res) => {
  const { articleId } = z
    .object({ articleId: z.string().min(1).max(100) })
    .strict()
    .parse(req.body);
  res.status((await recordRead(req.user!.id, articleId)) ? 201 : 204).end();
});
personalRouter.get('/history', async (req, res) => {
  res.json(await readingHistory(req.user!.id));
});
personalRouter.delete('/history', async (req, res) => {
  await db.readingHistory.deleteMany({ where: { userId: req.user!.id } });
  res.sendStatus(204);
});
personalRouter.get('/recommendations', async (req, res) => {
  res.json(await recommendations(req.user!.id));
});
