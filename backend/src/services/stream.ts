import { databaseWrite } from '../db/write.js';
import { EventEmitter } from 'node:events';
import type { Request, Response } from 'express';
import type { StreamMessage } from '@prisma/client';
import { Prisma } from '@prisma/client';
import { z } from 'zod';
import { db } from '../db/client.js';
import { config } from '../config.js';
import { AppError } from '../lib/errors.js';
import { logger } from '../logger.js';
import { singleFlight } from './cache.js';
import { streamSchemas, tickSchema, type StreamType } from '../api/v3-schemas.js';
const bus = new EventEmitter();
bus.setMaxListeners(0);
let clients = 0;
const responses = new Set<Response>();
const recipients = new Map<Response, string>();
export function closeUserStreams(userId: string) {
  for (const [response, id] of recipients) if (id === userId) response.end();
}
export function closeStreams() {
  for (const response of responses) response.end();
}
export const streamOrigin = () =>
  config.MOCK_MODE || config.NODE_ENV === 'test' ? {} : { origin: 'real' };
export async function publishStream(
  type: StreamType,
  payload: unknown,
  symbol?: string,
  origin: 'real' | 'fixture' = config.MOCK_MODE ? 'fixture' : 'real',
  recipientUserId?: string,
) {
  if (type === 'alert.triggered' && !recipientUserId)
    throw new Error('Alert streams require a recipient.');
  const parsed = streamSchemas[type].parse(payload);
  const message = await databaseWrite(() =>
    db.streamMessage.create({
      data: {
        type,
        payload: parsed as Prisma.InputJsonValue,
        symbol: symbol ?? null,
        origin,
        recipientUserId: recipientUserId ?? null,
      },
    }),
  );
  bus.emit('message', message);
  return message;
}
export async function publishPriceTick(
  payload: z.infer<typeof tickSchema>,
  origin: 'real' | 'fixture' = config.MOCK_MODE ? 'fixture' : 'real',
) {
  tickSchema.parse(payload);
  return singleFlight(`stream-tick:${payload.symbol}`, async () => {
    const previous = await db.streamMessage.findFirst({
      where: { type: 'price.tick', symbol: payload.symbol, ...streamOrigin() },
      orderBy: { id: 'desc' },
    });
    if (previous) {
      const old = tickSchema.parse(previous.payload);
      if (
        Date.now() - previous.createdAt.getTime() < 1000 ||
        Date.parse(payload.time) <= Date.parse(old.time)
      )
        return null;
    }
    return publishStream('price.tick', payload, payload.symbol, origin);
  });
}
export async function trimStream() {
  return databaseWrite(() =>
    db.streamMessage.deleteMany({
      where: { createdAt: { lt: new Date(Date.now() - config.STREAM_RETENTION_HOURS * 3600_000) } },
    }),
  );
}
export async function serveStream(req: Request, res: Response, symbols: string[]) {
  if (clients >= config.STREAM_MAX_CLIENTS)
    throw new AppError(503, 'STREAM_CAPACITY', 'Stream connection limit reached.');
  const raw = req.get('Last-Event-ID') ?? req.query.lastEventId;
  const session = req.sessionId
    ? await db.session.findUnique({ where: { id: req.sessionId }, select: { expiresAt: true } })
    : null;
  if (req.sessionId && (!session || +session.expiresAt <= Date.now()))
    throw new AppError(401, 'SESSION_EXPIRED', 'Please sign in again.');
  const expires = session ? +session.expiresAt : Infinity;
  const cursor =
    raw === undefined
      ? undefined
      : Number(
          z
            .string()
            .regex(/^\d{1,10}$/)
            .parse(raw),
        );
  const pending: StreamMessage[] = [];
  let replaying = true,
    lastSent = 0,
    closed = false;
  const allowed = (message: StreamMessage) =>
    (message.recipientUserId === null ||
      (message.recipientUserId === req.user?.id && Date.now() < expires)) &&
    (message.symbol === null || symbols.includes(message.symbol));
  const send = (message: StreamMessage) => {
    if (closed || res.writableEnded || message.id <= lastSent || !allowed(message)) return;
    if (res.writableLength > 256 * 1024) {
      res.end();
      return;
    }
    const type = z
      .enum([
        'event.breaking',
        'event.updated',
        'price.tick',
        'electricity.published',
        'alert.triggered',
      ])
      .parse(message.type);
    const payload = streamSchemas[type].parse(message.payload);
    res.write(`id: ${message.id}\nevent: ${type}\ndata: ${JSON.stringify(payload)}\n\n`);
    lastSent = message.id;
  };
  const listener = (message: StreamMessage) => {
    if (!allowed(message)) return;
    if (replaying) {
      if (pending.length >= 1000) {
        closed = true;
        res.end();
      } else pending.push(message);
    } else {
      try {
        send(message);
      } catch {
        res.end();
      }
    }
  };
  bus.on('message', listener);
  clients++;
  responses.add(res);
  if (req.user) recipients.set(res, req.user.id);
  let heartbeat: ReturnType<typeof setInterval> | undefined;
  const close = () => {
    if (heartbeat) clearInterval(heartbeat);
    closed = true;
    bus.off('message', listener);
    responses.delete(res);
    recipients.delete(res);
    clients--;
  };
  res.once('close', close);
  try {
    const [first, last] = await Promise.all([
      db.streamMessage.findFirst({ where: streamOrigin(), orderBy: { id: 'asc' } }),
      db.streamMessage.findFirst({ where: streamOrigin(), orderBy: { id: 'desc' } }),
    ]);
    const high = last?.id ?? 0;
    const acknowledged =
      cursor === undefined || cursor === 0 || cursor > high
        ? true
        : Boolean(
            await db.streamMessage.findFirst({
              where: { id: cursor, ...streamOrigin() },
              select: { id: true },
            }),
          );
    if (
      cursor !== undefined &&
      cursor !== 0 &&
      (!acknowledged || cursor > high || !first || cursor < first.id - 1)
    )
      throw new AppError(
        409,
        'STREAM_CURSOR_EXPIRED',
        'Stream history expired; refresh snapshots and reconnect.',
      );
    lastSent = cursor ?? high;
    res.status(200).set({
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
      'X-Accel-Buffering': 'no',
    });
    res.flushHeaders();
    res.write(': connected\nretry: 3000\n\n');
    if (cursor !== undefined) {
      let scanned = cursor;
      while (!closed) {
        const rows = await db.streamMessage.findMany({
          where: {
            ...streamOrigin(),
            id: { gt: scanned, lte: high },
            AND: [
              {
                OR: [
                  { recipientUserId: null },
                  ...(req.user ? [{ recipientUserId: req.user.id }] : []),
                ],
              },
              { OR: [{ symbol: null }, { symbol: { in: symbols } }] },
            ],
          },
          orderBy: { id: 'asc' },
          take: 200,
        });
        if (!rows.length) break;
        for (const row of rows) send(row);
        scanned = rows.at(-1)!.id;
      }
    }
    replaying = false;
    for (const row of pending.sort((a, b) => a.id - b.id)) send(row);
    pending.length = 0;
    if (closed || res.writableEnded) return;
    heartbeat = setInterval(() => {
      if (Date.now() >= expires) {
        res.end();
        return;
      }
      if (!res.writableEnded) res.write(': heartbeat\n\n');
    }, 25000);
    heartbeat.unref();
  } catch (error) {
    bus.off('message', listener);
    if (res.headersSent) {
      logger.warn({ code: 'STREAM_INTERRUPTED' }, 'Stream replay interrupted');
      res.end();
    } else {
      res.off('close', close);
      responses.delete(res);
      recipients.delete(res);
      clients--;
      throw error;
    }
  }
}
