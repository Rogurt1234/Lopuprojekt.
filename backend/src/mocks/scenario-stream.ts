import { createHash } from 'node:crypto';
import type { Request } from 'express';
import type { Prisma } from '@prisma/client';
import { db } from '../db/client.js';
import { activeScenario } from '../lib/development-controls.js';
import { developmentClockNow, developmentClockEnabled } from '../lib/development-clock.js';
import { calendarNow, calendarZone, ZONE } from '../lib/time.js';
import { SCENARIO_ORIGIN_PREFIX } from '../api/development-types.js';
import { streamSchemas, type StreamType } from '../api/v3-schemas.js';
import { singleFlight } from '../services/cache.js';
import { appendMessage } from '../services/stream-write.js';
import { getEvents } from '../services/events.js';
import { getElectricity } from '../services/electricity.js';
import type { queryBox } from '../services/maps/geo.js';
import fixture from './data/v30-scenarios.json' with { type: 'json' };
const streams = new Set(['empty', 'stale', 'breaking-news', 'negative-prices']);
export function scenarioStreamOrigin(
  req: Request,
  symbols: string[],
  viewport: ReturnType<typeof queryBox>,
  zoom: number,
) {
  const scenario = activeScenario();
  if (!scenario || !streams.has(scenario)) return null;
  return (
    SCENARIO_ORIGIN_PREFIX +
    createHash('sha256')
      .update(
        JSON.stringify({
          scenario,
          clock: developmentClockNow() ?? null,
          timezone: calendarZone(),
          userId: req.user?.id ?? null,
          deviceId: req.device?.id ?? null,
          ownerId: req.device?.ownerId ?? null,
          generation: req.device?.generation ?? null,
          symbols: [...symbols].sort(),
          viewport: viewport ?? null,
          zoom,
        }),
      )
      .digest('hex')
  );
}
export async function prepareScenarioStream(origin: string, req: Request, symbols: string[]) {
  const scenario = activeScenario();
  if (
    !developmentClockEnabled() ||
    !scenario ||
    !streams.has(scenario) ||
    !origin.startsWith(SCENARIO_ORIGIN_PREFIX)
  )
    throw new Error('An explicit scoped mock stream is required.');
  if (scenario === 'empty') return;
  return singleFlight('scenario-stream:' + origin, async () => {
    if (await db.streamMessage.findFirst({ where: { origin }, select: { id: true } })) return;
    const frames: { type: StreamType; payload: unknown; symbol?: string }[] = [];
    if (scenario === 'stale' && symbols.includes('AAPL'))
      frames.push({
        type: 'price.tick',
        payload: structuredClone(fixture.streams.stale[0]!.payload),
        symbol: 'AAPL',
      });
    if (scenario === 'breaking-news') {
      const visible = await getEvents({ limit: 1 }, req.device?.ownerId ?? req.user?.id);
      if (visible.events[0]) {
        const event = structuredClone(visible.events[0]);
        event.isBreaking = true;
        event.importance = fixture.settings.breakingImportance;
        event.articles = event.articles.map((article) => ({ ...article, saved: false }));
        frames.push({
          type: 'event.breaking',
          payload: { event, updatedAt: new Date().toISOString(), stale: visible.stale },
        });
      }
    }
    if (scenario === 'negative-prices') {
      const prices = await getElectricity('today', req.device?.ownerId ?? req.user?.id);
      if (prices.available)
        frames.push({
          type: 'electricity.published',
          payload: {
            area: 'ee',
            date: calendarNow().setZone(ZONE).toISODate(),
            resolutionMinutes: prices.resolutionMinutes,
            slotCount: prices.prices.length,
            updatedAt: prices.updatedAt,
            stale: false,
          },
        });
    }
    for (const frame of frames) {
      const payload = streamSchemas[frame.type].parse(frame.payload);
      await appendMessage({
        origin,
        type: frame.type,
        payload: payload as Prisma.InputJsonValue,
        symbol: frame.symbol ?? null,
        recipientUserId: req.user?.id ?? null,
        recipientDeviceId: req.device?.id ?? null,
        deviceGeneration: req.device?.generation ?? null,
      });
    }
  });
}
