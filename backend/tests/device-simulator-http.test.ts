import path from 'node:path';
import { mkdtemp, readdir, readFile, rm } from 'node:fs/promises';
import { once } from 'node:events';
import type { AddressInfo } from 'node:net';
import type { Server } from 'node:http';
import { afterAll, afterEach, beforeAll, expect, it, vi } from 'vitest';
import { z } from 'zod';
import bcrypt from 'bcryptjs';
import { createApp } from '../src/app.js';
import { config } from '../src/config.js';
import { db } from '../src/db/client.js';
import { seed } from '../src/db/seed.js';
import { loadFixtures } from '../src/mocks/fixtures.js';
import { defaultPreferences, persistPreferences } from '../src/services/preferences.js';
import { demoCatalogueSchema } from '../src/api/demo-types.js';
import catalogue from '../src/mocks/data/v28-demo-catalog.json' with { type: 'json' };
import { runDeviceSimulator } from '../scripts/lib/device-simulator.js';
import { simulatorOptions, type SimulatorOptions } from '../scripts/lib/simulator-options.js';
import { SimulatorState } from '../scripts/lib/simulator-state.js';
const initial = {
  MOCK_MODE: config.MOCK_MODE,
  DEMO_MODE: config.DEMO_MODE,
  NODE_ENV: config.NODE_ENV,
};
const roots: string[] = [],
  messages: string[] = [],
  existingSessions: string[] = [],
  ownedUsers: string[] = [],
  ownedCacheKeys: string[] = [];
let server: Server,
  base = '',
  root = '';
beforeAll(async () => {
  config.MOCK_MODE = true;
  config.DEMO_MODE = true;
  config.NODE_ENV = 'test';
  await seed();
  await loadFixtures();
  const passwordHash = await bcrypt.hash('Hommik-demo-2026!', 4);
  for (const [email, displayName] of [
    ['mari@hommik.example', 'Mari'],
    ['juri@hommik.example', 'Jüri'],
  ]) {
    if (!(await db.user.findUnique({ where: { email: email! } }))) {
      const user = await db.user.create({
        data: { email: email!, displayName: displayName!, passwordHash, emailVerified: true },
      });
      ownedUsers.push(user.id);
      await persistPreferences(user.id, await defaultPreferences());
    }
  }
  const persona = await db.user.findUniqueOrThrow({ where: { email: 'mari@hommik.example' } });
  const key = 'demo:catalog:' + persona.id;
  if (!(await db.apiCache.findUnique({ where: { key } }))) {
    await db.apiCache.create({
      data: {
        key,
        origin: 'fixture',
        payload: demoCatalogueSchema.parse({
          ...catalogue.response,
          profile: { ...catalogue.response.profile, userId: persona.id },
        }),
        fetchedAt: new Date(),
        expiresAt: new Date(Date.now() + 3600000),
      },
    });
    ownedCacheKeys.push(key);
  }
  existingSessions.push(
    ...(
      await db.session.findMany({
        where: { user: { email: 'mari@hommik.example' } },
        select: { id: true },
      })
    ).map((row) => row.id),
  );
  root = await mkdtemp(path.join(process.cwd(), '.test-device-simulator-'));
  roots.push(root);
  server = createApp().listen(0, '127.0.0.1');
  await once(server, 'listening');
  base = 'http://127.0.0.1:' + (server.address() as AddressInfo).port;
}, 90000);
afterEach(() => {
  vi.restoreAllMocks();
  config.MOCK_MODE = true;
  config.DEMO_MODE = true;
  config.NODE_ENV = 'test';
});
afterAll(async () => {
  if (server) {
    server.closeAllConnections();
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
  for (const owned of roots) {
    if (
      path.dirname(owned) !== process.cwd() ||
      !path.basename(owned).startsWith('.test-device-simulator-')
    )
      throw new Error('Invalid owned simulator test directory.');
    const ids = await credentials(owned);
    await db.device.deleteMany({ where: { id: { in: ids } } });
    await rm(owned, { recursive: true, force: true });
  }
  await db.apiCache.deleteMany({ where: { key: { in: ownedCacheKeys } } });
  await db.user.deleteMany({ where: { id: { in: ownedUsers } } });
  Object.assign(config, initial);
  await db.$disconnect();
});
async function credentials(directory = root) {
  const folder = path.join(directory, 'var/device-simulators');
  const names = await readdir(folder).catch(() => []);
  return (
    await Promise.all(
      names
        .filter((name) => /^[a-f0-9]{24}\.json$/.test(name))
        .map(async (name) =>
          z
            .object({ devices: z.array(z.object({ deviceId: z.string() })) })
            .parse(JSON.parse(await readFile(path.join(folder, name), 'utf8')))
            .devices.map((item) => item.deviceId),
        ),
    )
  ).flat();
}
function run(patch: Partial<SimulatorOptions> = {}, signal = new AbortController().signal) {
  return runDeviceSimulator(
    { ...simulatorOptions(['--once', '--count=3', '--pair=mari@hommik.example'], base), ...patch },
    {
      root,
      origin: new URL(config.PUBLIC_APP_URL).origin,
      signal,
      nodeEnv: 'test',
      log: (message) => messages.push(message),
    },
  );
}
it('registers/pairs three persistent displays, sends real heartbeats/feeds/events, and reuses them after restart', async () => {
  const first = await run();
  expect(first).toMatchObject({ devices: 3, heartbeats: 3, feeds: 3, engagement: 3, errors: 0 });
  const ids = await credentials();
  expect(ids).toHaveLength(3);
  const owner = await db.user.findUniqueOrThrow({ where: { email: 'mari@hommik.example' } });
  const devices = await db.device.findMany({ where: { id: { in: ids } } });
  expect(devices.every((device) => device.ownerId === owner.id && device.lastSeenAt !== null)).toBe(
    true,
  );
  expect(
    devices.every(
      (device) =>
        z
          .object({ cpuTempC: z.null(), freeDiskBytes: z.null(), wifiSignalDbm: z.null() })
          .safeParse(device.health).success,
    ),
  ).toBe(true);
  expect(
    await db.deviceEngagement.count({ where: { deviceId: { in: ids }, type: 'scene.shown' } }),
  ).toBe(3);
  const second = await run();
  expect(second).toMatchObject({ engagement: 3, errors: 0 });
  expect(await credentials()).toEqual(ids);
  expect(
    await db.deviceEngagement.count({ where: { deviceId: { in: ids }, type: 'scene.shown' } }),
  ).toBe(6);
  expect(
    await db.session.count({ where: { userId: owner.id, id: { notIn: existingSessions } } }),
  ).toBe(0);
  for (const device of devices) expect(messages.join('\n')).not.toContain(device.tokenHash);
  expect(messages.join('\n')).not.toContain('Hommik-demo-2026!');
}, 60000);
it('preserves extra displays when count is reduced', async () => {
  const before = await credentials();
  expect(await run({ count: 2 })).toMatchObject({
    devices: 2,
    heartbeats: 2,
    engagement: 2,
    errors: 0,
  });
  expect(await credentials()).toEqual(before);
});
it('refuses real and ordinary mock servers before registering anything', async () => {
  const before = await db.device.count();
  config.MOCK_MODE = false;
  await expect(run()).rejects.toThrow('real server');
  expect(await db.device.count()).toBe(before);
  config.MOCK_MODE = true;
  config.DEMO_MODE = false;
  await expect(run()).rejects.toMatchObject({ status: 404 });
  expect(await db.device.count()).toBe(before);
  const owner = await db.user.findUniqueOrThrow({ where: { email: 'mari@hommik.example' } });
  expect(
    await db.session.count({ where: { userId: owner.id, id: { notIn: existingSessions } } }),
  ).toBe(0);
});
it('refuses production or a remote auto-pair target before making any request', async () => {
  const outbound = vi.spyOn(globalThis, 'fetch');
  const options = simulatorOptions(['--pair=mari@hommik.example', '--once'], base);
  await expect(
    runDeviceSimulator(options, {
      root,
      origin: base,
      signal: new AbortController().signal,
      nodeEnv: 'production',
      log: () => {},
    }),
  ).rejects.toThrow('production');
  await expect(run({ base: 'https://example.com' })).rejects.toThrow('loopback');
  expect(outbound).not.toHaveBeenCalled();
});
it('skips engagement when the feed and current ownership generations differ', async () => {
  const original = globalThis.fetch;
  vi.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
    const response = await original(input, init);
    if (String(input).endsWith('/feed') && response.ok) {
      const body = (await response.json()) as { generation: number };
      return Response.json({ ...body, generation: body.generation + 1 });
    }
    return response;
  });
  const result = await run({ count: 1 });
  expect(result).toMatchObject({ heartbeats: 1, feeds: 1, engagement: 0, skipped: 1, errors: 0 });
});
it('aborts the continuous loop and revokes its owned session', async () => {
  const controller = new AbortController();
  const result = await runDeviceSimulator(
    { ...simulatorOptions(['--pair=mari@hommik.example', '--count=1'], base) },
    {
      root,
      origin: new URL(config.PUBLIC_APP_URL).origin,
      signal: controller.signal,
      nodeEnv: 'test',
      log: (message) => {
        if (message.startsWith('Cycle 1:')) controller.abort();
      },
    },
  );
  expect(result).toMatchObject({ cycles: 1, errors: 0 });
  const owner = await db.user.findUniqueOrThrow({ where: { email: 'mari@hommik.example' } });
  expect(
    await db.session.count({ where: { userId: owner.id, id: { notIn: existingSessions } } }),
  ).toBe(0);
});
it('does not invent engagement for an empty authorized feed', async () => {
  const original = globalThis.fetch;
  vi.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
    const response = await original(input, init);
    if (String(input).endsWith('/feed') && response.ok) {
      const body = (await response.json()) as Record<string, unknown>;
      return Response.json({ ...body, available: false, scenes: [] });
    }
    return response;
  });
  expect(await run({ count: 1 })).toMatchObject({
    heartbeats: 1,
    feeds: 1,
    engagement: 0,
    skipped: 1,
    errors: 0,
  });
});
it('keeps a manually paired simulator unpaired until a person uses its expiring code', async () => {
  expect(await run({ count: 1, pair: null })).toMatchObject({
    heartbeats: 1,
    feeds: 0,
    engagement: 0,
    skipped: 1,
    errors: 0,
  });
  const ids = await credentials();
  expect(await db.device.count({ where: { id: { in: ids }, ownerId: null } })).toBe(1);
  expect(messages.some((message) => message.includes(': pair '))).toBe(true);
  expect(messages.some((message) => /[a-f0-9]{64}/.test(message))).toBe(false);
});
it('cannot reuse a transferred display under the previous demo persona', async () => {
  const state = await SimulatorState.open(
    root,
    simulatorOptions(['--pair=mari@hommik.example'], base),
  );
  const id = state.devices[0]!.deviceId;
  const before = await db.device.findUniqueOrThrow({ where: { id } });
  const next = await db.user.findUniqueOrThrow({ where: { email: 'juri@hommik.example' } });
  try {
    await db.device.update({
      where: { id },
      data: { ownerId: next.id, generation: before.generation + 1 },
    });
    await expect(run({ count: 1 })).rejects.toMatchObject({ status: 404 });
  } finally {
    await db.device.update({
      where: { id },
      data: { ownerId: before.ownerId, generation: before.generation },
    });
  }
});
it('preserves the enabled ordinary fixture account and its automation ownership', async () => {
  const technical = await db.user.findUniqueOrThrow({ where: { email: 'maps@hommik.example' } });
  expect(technical.disabledAt).toBeNull();
  expect(
    (await db.automationRule.findUniqueOrThrow({ where: { id: 'fixture-boiler-rule' } })).userId,
  ).toBe(technical.id);
});
