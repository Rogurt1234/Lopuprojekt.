import { DateTime } from 'luxon';
import type { Prisma } from '@prisma/client';
import { db } from '../db/client.js';
import { assertFrontendDemo } from './demo-guard.js';
import { priceFinal, finalWindow, energySettings } from '../services/energy.js';

export async function seedDemoHistory(deviceId: string, now: DateTime) {
  assertFrontendDemo();
  const device = await db.device.findUniqueOrThrow({ where: { id: deviceId } });
  const snapshot = await db.forecastSnapshot.findUniqueOrThrow({
    where: { id: 'fixture-forecast-snapshot' },
  });
  const rule = await db.automationRule.findUniqueOrThrow({ where: { id: 'fixture-boiler-rule' } });
  const settings = await energySettings(rule.userId);
  for (let offset = 29; offset >= 0; offset--) {
    const day = now.startOf('day').minus({ days: offset });
    const date = day.toISODate()!;
    const id = 'demo-forecast-' + date;
    const shift = (value: Prisma.JsonValue): Prisma.InputJsonValue | null => {
      if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}T/.test(value)) {
        const parsed = DateTime.fromISO(value);
        if (parsed.isValid) return parsed.minus({ days: offset }).toUTC().toISO();
      }
      if (Array.isArray(value)) return value.map(shift);
      if (value !== null && typeof value === 'object')
        return Object.fromEntries(
          Object.entries(value)
            .filter((entry) => entry[1] !== undefined)
            .map(([key, child]) => [key, shift(child!)]),
        );
      return value;
    };
    const generatedAt = now.minus({ days: offset }).toJSDate();
    const forecast = {
      modelVersion: snapshot.modelVersion,
      generatedAt,
      expiresAt: new Date(+generatedAt + 86400000),
      origin: 'fixture',
      payload: shift(snapshot.payload) as Prisma.InputJsonValue,
    };
    await db.forecastSnapshot.upsert({
      where: { id },
      create: { id, ...forecast },
      update: forecast,
    });
    await db.analyticsCounter.upsert({
      where: {
        origin_day_kind_feature_scene: {
          origin: 'fixture',
          day: date,
          kind: 'scene.view',
          feature: 'news',
          scene: 'news',
        },
      },
      create: {
        origin: 'fixture',
        day: date,
        kind: 'scene.view',
        feature: 'news',
        scene: 'news',
        count: BigInt(60 + (offset % 17)),
      },
      update: { count: BigInt(60 + (offset % 17)) },
    });
    const eventId = 'demo-engagement-' + date;
    const engagement = {
      deviceId,
      generation: device.generation,
      type: 'tap',
      sceneId: 'news',
      occurredAt: day.plus({ hours: 8 }).toJSDate(),
    };
    await db.deviceEngagement.upsert({
      where: { id: eventId },
      create: { id: eventId, ...engagement },
      update: engagement,
    });
    const stored = await db.electricityPrice.findMany({
      where: { area: 'ee', from: { gte: day.toJSDate(), lt: day.plus({ days: 1 }).toJSDate() } },
      orderBy: { from: 'asc' },
    });
    const { prices } = await priceFinal(
      stored.map((row) => ({
        from: row.from.toISOString(),
        to: row.to.toISOString(),
        price: row.priceEurMwh,
      })),
      settings,
      day.toJSDate(),
    );
    const window = finalWindow(prices, 2);
    if (!window) throw new Error('Demo history is missing its consecutive price window.');
    const duration = (row: (typeof prices)[number]) => Date.parse(row.to) - Date.parse(row.from);
    const average =
      prices.reduce((sum, row) => sum + row.finalCentsKwh * duration(row), 0) /
      prices.reduce((sum, row) => sum + duration(row), 0);
    const energy = {
      kwh: 4.2,
      shiftedKwh: 2.8,
      costEur: (4.2 * window.avgFinalCentsKwh) / 100,
      uniformCostEur: (4.2 * average) / 100,
      unpricedKwh: 0,
      unbaselinedKwh: 0,
      meterReadings: 9,
      powerReadings: 0,
      coverageMinutes: 120,
    };
    await db.automationEnergyDay.upsert({
      where: { ruleId_date: { ruleId: rule.id, date } },
      create: { ruleId: rule.id, date, ...energy },
      update: energy,
    });
    await db.automationRuntimeDay.upsert({
      where: { ruleId_date: { ruleId: rule.id, date } },
      create: { ruleId: rule.id, date, minutes: 120 },
      update: { minutes: 120 },
    });
  }
}
