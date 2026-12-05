import { randomUUID } from 'node:crypto';
import { once } from 'node:events';
import type { AddressInfo } from 'node:net';
import type { Server } from 'node:http';
import type { Prisma } from '@prisma/client';
import bcrypt from 'bcryptjs';
import request from 'supertest';
import { z } from 'zod';
import { afterAll, afterEach, beforeAll, expect, it } from 'vitest';
import { createApp } from '../src/app.js';
import { config } from '../src/config.js';
import { db } from '../src/db/client.js';
import { seed } from '../src/db/seed.js';
import { loadFixtures } from '../src/mocks/fixtures.js';
import { defaultPreferences, persistPreferences } from '../src/services/preferences.js';
import { registerDevice, pairingCode, pairDevice } from '../src/services/devices.js';
import {
  closeStreams,
  publishStream,
  publishDeviceStream,
  startStreamBroker,
} from '../src/services/stream.js';
import { appendMessage } from '../src/services/stream-write.js';
import { streamSchemas } from '../src/api/v3-schemas.js';
import { SCENARIO_ORIGIN_PREFIX } from '../src/api/development-types.js';
const app = createApp(),
  prefix = 'scenario-stream-' + randomUUID();
const initial = { MOCK_MODE: config.MOCK_MODE, NODE_ENV: config.NODE_ENV };
const controllers: AbortController[] = [];
const users: { id: string; cookie: string }[] = [];
let server: Server,
  base = '',
  stop = async () => {},
  deviceId = '',
  token = '',
  generation = 0;
let priorIds: number[] = [];
beforeAll(async () => {
  config.MOCK_MODE = true;
  config.NODE_ENV = 'test';
  await seed();
  await loadFixtures();
  priorIds = (
    await db.streamMessage.findMany({
      where: { origin: { startsWith: SCENARIO_ORIGIN_PREFIX } },
      select: { id: true },
    })
  ).map((row) => row.id);
  const password = 'Scenario-stream-17!',
    passwordHash = await bcrypt.hash(password, 4);
  for (let i = 0; i < 2; i++) {
    const user = await db.user.create({
      data: {
        email: prefix + i + '@hommik.test',
        displayName: 'Scenario stream',
        passwordHash,
        emailVerified: true,
      },
    });
    await persistPreferences(user.id, await defaultPreferences());
    const response = await request(app)
      .post('/api/v1/auth/login')
      .send({ email: user.email, password })
      .expect(200);
    const cookie = z
      .array(z.string())
      .min(1)
      .parse(response.headers['set-cookie'])[0]!
      .split(';')[0]!;
    users.push({ id: user.id, cookie });
  }
  const device = await registerDevice(prefix);
  deviceId = device.deviceId;
  token = device.deviceToken;
  await pairDevice((await pairingCode(deviceId)).code, users[0]!.id);
  generation = (await db.device.findUniqueOrThrow({ where: { id: deviceId } })).generation;
  server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  base = 'http://127.0.0.1:' + (server.address() as AddressInfo).port;
  stop = await startStreamBroker();
}, 60000);
afterEach(async () => {
  for (const controller of controllers.splice(0)) controller.abort();
  closeStreams();
  if (deviceId)
    await db.device.update({
      where: { id: deviceId },
      data: { ownerId: users[0]!.id, generation },
    });
});
afterAll(async () => {
  closeStreams();
  await stop();
  if (server) {
    server.closeAllConnections();
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
  await db.streamMessage.deleteMany({
    where: { origin: { startsWith: SCENARIO_ORIGIN_PREFIX }, id: { notIn: priorIds } },
  });
  if (deviceId) await db.device.deleteMany({ where: { id: deviceId } });
  await db.user.deleteMany({ where: { id: { in: users.map((user) => user.id) } } });
  Object.assign(config, initial);
  await db.$disconnect();
});
async function open(query: string, headers: Record<string, string> = {}) {
  const controller = new AbortController();
  controllers.push(controller);
  const response = await fetch(base + '/api/v1/stream?' + query, {
    headers: { Cookie: users[0]!.cookie, ...headers },
    signal: AbortSignal.any([controller.signal, AbortSignal.timeout(8000)]),
  });
  return response;
}
async function until(
  reader: ReadableStreamDefaultReader<Uint8Array>,
  predicate: (text: string) => boolean,
) {
  let text = '';
  const decoder = new TextDecoder();
  for (;;) {
    const boundary = text.lastIndexOf('\n\n');
    if (boundary >= 0) {
      const complete = text.slice(0, boundary + 2);
      if (predicate(complete)) return complete;
    }
    const chunk = await reader.read();
    if (chunk.done) throw new Error('Stream closed before the expected frame.');
    text += decoder.decode(chunk.value, { stream: true });
  }
}
function frame(text: string) {
  const id = /^id: (\d+)$/m.exec(text)?.[1],
    type = /^event: ([\w.]+)$/m.exec(text)?.[1],
    data = /^data: (.+)$/m.exec(text)?.[1];
  if (!id || !type || !data) throw new Error('Missing complete SSE frame.');
  return { id: Number(id), type, payload: JSON.parse(data) as unknown };
}
it('waits for a complete SSE frame across split JSON and UTF-8 bytes', async () => {
  const bytes = new TextEncoder().encode(
    ': connected\n\nid: 7\nevent: price.tick\ndata: {"label":"Pärnu"}\n\n',
  );
  const split = bytes.indexOf(0xc3) + 1;
  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      controller.enqueue(bytes.slice(0, split));
      controller.enqueue(bytes.slice(split, -2));
      controller.enqueue(bytes.slice(-2));
      controller.close();
    },
  });
  const text = await until(stream.getReader(), (value) => value.includes('event: price.tick\n'));
  expect(frame(text)).toEqual({ id: 7, type: 'price.tick', payload: { label: 'Pärnu' } });
});
const marker = () => ({
  area: 'ee',
  date: new Date().toISOString().slice(0, 10),
  resolutionMinutes: 15,
  slotCount: 96,
  updatedAt: new Date().toISOString(),
  stale: false,
});
async function scopedTick(cookie = users[0]!.cookie) {
  const response = await open('scenario=stale&symbols=AAPL', { Cookie: cookie });
  expect(response.status).toBe(200);
  const reader = response.body!.getReader();
  const result = frame(await until(reader, (text) => text.includes('event: price.tick\n')));
  return { reader, ...result };
}
it('serves a typed stale fixture only for the selected symbol and scope', async () => {
  const message = await scopedTick();
  expect(streamSchemas['price.tick'].parse(message.payload)).toMatchObject({
    symbol: 'AAPL',
    price: 193.5,
    currency: 'USD',
    provider: 'mock',
    stale: true,
    live: false,
  });
  const stored = await db.streamMessage.findUniqueOrThrow({ where: { id: message.id } });
  expect(stored.origin).toMatch(/^fixture:scenario:[a-f0-9]{64}$/);
  expect(stored.recipientUserId).toBe(users[0]!.id);
  await message.reader.cancel();
});
it('replays only later ids on reconnect without reseeding the scope', async () => {
  const first = await scopedTick();
  await first.reader.cancel();
  const stored = await db.streamMessage.findUniqueOrThrow({ where: { id: first.id } });
  const next = await appendMessage({
    origin: stored.origin,
    type: stored.type,
    payload: stored.payload as Prisma.InputJsonValue,
    symbol: stored.symbol,
    recipientUserId: stored.recipientUserId,
  });
  const before = await db.streamMessage.count({ where: { origin: stored.origin } });
  const response = await open('scenario=stale&symbols=AAPL', {
    Cookie: users[0]!.cookie,
    'Last-Event-ID': String(first.id),
  });
  expect(response.status).toBe(200);
  const text = await until(response.body!.getReader(), (value) =>
    value.includes(`id: ${next.id}\n`),
  );
  expect(text).not.toContain(`id: ${first.id}\n`);
  expect(await db.streamMessage.count({ where: { origin: stored.origin } })).toBe(before);
});
it.each(['scenario', 'clock', 'viewport', 'actor'])(
  'rejects a checkpoint from another %s',
  async (part) => {
    const first = await scopedTick();
    await first.reader.cancel();
    const query =
      part === 'scenario'
        ? 'scenario=negative-prices&symbols=AAPL'
        : 'scenario=stale&symbols=AAPL' + (part === 'viewport' ? '&bbox=20,55,30,65' : '');
    const response = await open(query, {
      Cookie: users[part === 'actor' ? 1 : 0]!.cookie,
      'Last-Event-ID': String(first.id),
      ...(part === 'clock' ? { 'X-Hommik-Now': '2026-12-24T16:30:00+02:00' } : {}),
    });
    expect(response.status).toBe(409);
    expect(await response.json()).toMatchObject({ error: { code: 'STREAM_CURSOR_EXPIRED' } });
  },
);
it('keeps normal replay free of every scoped fixture', async () => {
  const scoped = await scopedTick();
  await scoped.reader.cancel();
  const checkpoint = await publishStream('electricity.published', marker());
  const another = await scopedTick(users[1]!.cookie);
  await another.reader.cancel();
  const through = await publishStream('electricity.published', marker());
  const response = await open('symbols=AAPL', { 'Last-Event-ID': String(checkpoint.id) });
  const text = await until(response.body!.getReader(), (value) =>
    value.includes(`id: ${through.id}\n`),
  );
  expect(text).not.toContain(`id: ${another.id}\n`);
  expect(text).not.toContain('"provider":"mock"');
});
it('keeps empty streams comment-only while the broker delivers normal events elsewhere', async () => {
  const empty = await open('scenario=empty&symbols=AAPL&bbox=20,55,30,65', {
    Cookie: users[0]!.cookie,
  });
  expect(empty.status).toBe(200);
  const emptyReader = empty.body!.getReader();
  let emptyText = '';
  const draining = (async () => {
    for (;;) {
      const chunk = await emptyReader.read();
      if (chunk.done) return;
      emptyText += new TextDecoder().decode(chunk.value);
    }
  })();
  const normal = await open('symbols=AAPL');
  const normalReader = normal.body!.getReader();
  await until(normalReader, (text) => text.includes(': connected'));
  const through = await publishStream('electricity.published', marker());
  await until(normalReader, (text) => text.includes(`id: ${through.id}\n`));
  await emptyReader.cancel();
  await draining;
  expect(emptyText).toContain(': connected');
  expect(emptyText).not.toContain('event:');
});
it('references visible stored articles in the breaking fixture', async () => {
  const response = await open('scenario=breaking-news');
  expect(response.status).toBe(200);
  const text = await until(response.body!.getReader(), (value) =>
    value.includes('event: event.breaking\n'),
  );
  const payload = streamSchemas['event.breaking'].parse(frame(text).payload);
  expect(payload.event).toMatchObject({ importance: 95, isBreaking: true });
  expect(await db.worldEvent.count({ where: { id: payload.event.id } })).toBe(1);
  expect(payload.event.articles.length).toBeGreaterThan(0);
  for (const article of payload.event.articles) {
    expect(await db.article.count({ where: { id: article.id } })).toBe(1);
    expect(article.saved).toBe(false);
  }
});
it('emits a typed negative-price publication for the selected delivery day', async () => {
  const response = await open('scenario=negative-prices', {
    'X-Hommik-Now': '2026-12-24T16:30:00+02:00',
  });
  expect(response.status).toBe(200);
  const text = await until(response.body!.getReader(), (value) =>
    value.includes('event: electricity.published\n'),
  );
  expect(streamSchemas['electricity.published'].parse(frame(text).payload)).toMatchObject({
    area: 'ee',
    date: '2026-12-24',
    slotCount: 96,
    stale: false,
  });
});
it('ends an old device stream before a queued scoped frame after ownership changes', async () => {
  const response = await open('scenario=stale&symbols=AAPL', { Authorization: 'Bearer ' + token });
  expect(response.status).toBe(200);
  const reader = response.body!.getReader();
  const first = frame(await until(reader, (text) => text.includes('event: price.tick\n')));
  const stored = await db.streamMessage.findUniqueOrThrow({ where: { id: first.id } });
  await db.device.update({
    where: { id: deviceId },
    data: { ownerId: users[1]!.id, generation: generation + 1 },
  });
  await appendMessage({
    origin: stored.origin,
    type: stored.type,
    payload: stored.payload as Prisma.InputJsonValue,
    symbol: stored.symbol,
    recipientDeviceId: deviceId,
    deviceGeneration: generation,
  });
  expect((await reader.read()).done).toBe(true);
});
it('closes an empty device stream on authoritative unpair control', async () => {
  const response = await open('scenario=empty', { Authorization: 'Bearer ' + token });
  const reader = response.body!.getReader();
  await until(reader, (text) => text.includes(': connected'));
  await publishDeviceStream(
    'device.unpaired',
    { deviceId, generation: generation + 1, paired: false, updatedAt: new Date().toISOString() },
    deviceId,
    generation + 1,
  );
  expect((await reader.read()).done).toBe(true);
});
it('validates actual cursors before simulated stream errors and never sends SSE headers on failure', async () => {
  const invalid = await open('scenario=error-upstream', { 'Last-Event-ID': 'invalid' });
  expect(invalid.status).toBe(400);
  const future = await open('scenario=error-upstream', { 'Last-Event-ID': '2147483647' });
  expect(future.status).toBe(409);
  for (const scenario of ['error-upstream', 'error-not-configured']) {
    const response = await open('scenario=' + scenario);
    expect(response.status).toBe(503);
    expect(response.headers.get('content-type')).toContain('application/json');
    expect(await response.json()).toMatchObject({
      error: { code: scenario === 'error-upstream' ? 'UPSTREAM_UNAVAILABLE' : 'NOT_CONFIGURED' },
    });
  }
});
