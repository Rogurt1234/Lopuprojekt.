import { randomUUID } from 'node:crypto';
import request from 'supertest';
import { afterAll, beforeAll, expect, it } from 'vitest';
import { createApp } from '../src/app.js';
import { config } from '../src/config.js';
import { db } from '../src/db/client.js';
import { seed } from '../src/db/seed.js';
import { demoCatalogueSchema, demoParcelStatusSchema } from '../src/api/demo-types.js';
import { CANONICAL_JSON, canonicalModel } from '../src/api/conventions/representation.js';
import { endpoints } from '../src/api/schemas.js';
import fixture from '../src/mocks/data/v28-demo-catalog.json' with { type: 'json' };
import sharp from 'sharp';
import { demoCatalogue } from '../src/services/demo-catalog.js';
const app = createApp();
const agent = request.agent(app).set('Origin', 'http://localhost:5173');
const initial = {
  MOCK_MODE: config.MOCK_MODE,
  DEMO_MODE: config.DEMO_MODE,
  NODE_ENV: config.NODE_ENV,
};
const prefix = 'demo-test-' + randomUUID();
let userId = '';
const endpoint = endpoints.find((row) => row.method === 'get' && row.path === '/demo/catalog')!;
beforeAll(async () => {
  await seed();
  const registered = await agent
    .post('/api/v1/auth/register')
    .send({
      email: prefix + '@hommik.test',
      displayName: 'Demo catalogue tests',
      password: 'Cedar_Delta!Safe_57921',
    })
    .expect(201);
  userId = String(registered.body.user.id);
  const payload = demoCatalogueSchema.parse({
    ...fixture.response,
    profile: { ...fixture.response.profile, userId },
  });
  await db.apiCache.create({
    data: {
      key: 'demo:catalog:' + userId,
      payload,
      origin: 'fixture',
      fetchedAt: new Date(),
      expiresAt: new Date(Date.now() + 60000),
    },
  });
  config.MOCK_MODE = true;
  config.DEMO_MODE = true;
});
afterAll(async () => {
  Object.assign(config, initial);
  await db.apiCache.deleteMany({ where: { key: 'demo:catalog:' + userId } });
  await db.user.deleteMany({ where: { id: userId } });
  await db.$disconnect();
});
it('validates exact native/canonical fixtures and a generated WebP without EXIF', async () => {
  const parsed = demoCatalogueSchema.parse(fixture.response);
  canonicalModel(endpoint).schema.parse(fixture.canonicalResponse);
  const photos = parsed.items.find((row) => row.id === 'photos')!;
  const image = photos.data.items[0]!;
  const metadata = await sharp(Buffer.from(image.dataUrl.split(',')[1]!, 'base64')).metadata();
  expect(metadata).toMatchObject({ format: 'webp', width: image.width, height: image.height });
  expect(metadata.exif).toBeUndefined();
  expect(
    parsed.items.every((row) => !row.actionable && row.unavailableReason === 'NOT_IMPLEMENTED'),
  ).toBe(true);
  const parcels = parsed.items.find((row) => row.id === 'parcels.tracking')!;
  expect(parcels.data.automaticTracking).toBe(false);
  expect(parcels.data.items.map((row) => row.status).sort()).toEqual(
    [...demoParcelStatusSchema.options].sort(),
  );
});
it('requires a user session and returns only its private immutable snapshot', async () => {
  await request(app).get('/api/v1/demo/catalog').expect(401);
  const result = await agent.get('/api/v1/demo/catalog').expect(200);
  expect(demoCatalogueSchema.parse(result.body).profile.userId).toBe(userId);
  expect(result.headers['cache-control']).toBe('private, no-store');
  const canonical = await agent
    .get('/api/v1/demo/catalog?lang=fi')
    .set('Accept', CANONICAL_JSON)
    .expect(200);
  expect(canonicalModel(endpoint).schema.parse(canonical.body)).toMatchObject({
    locale: 'fi',
    source: { type: 'mock' },
    data: { profile: { userId } },
  });
});
it('rejects a foreign snapshot even when its cache key matches the current user', async () => {
  const key = 'demo:catalog:' + userId;
  const row = await db.apiCache.findUniqueOrThrow({ where: { key } });
  try {
    await db.apiCache.update({ where: { key }, data: { payload: fixture.response } });
    await agent.get('/api/v1/demo/catalog').expect(404);
  } finally {
    await db.apiCache.update({ where: { key }, data: { payload: row.payload! } });
  }
});
it('rejects a preview cache row without explicit fixture provenance', async () => {
  const key = 'demo:catalog:' + userId;
  try {
    await db.apiCache.update({ where: { key }, data: { origin: 'real' } });
    await agent.get('/api/v1/demo/catalog').expect(404);
  } finally {
    await db.apiCache.update({ where: { key }, data: { origin: 'fixture' } });
  }
});
it('never exposes fixtures in a real, ordinary mock or production runtime', async () => {
  try {
    config.DEMO_MODE = false;
    await agent.get('/api/v1/demo/catalog').expect(404);
    await expect(demoCatalogue(userId)).rejects.toMatchObject({ code: 'NOT_FOUND' });
    config.DEMO_MODE = true;
    config.MOCK_MODE = false;
    await agent.get('/api/v1/demo/catalog').expect(404);
    await expect(demoCatalogue(userId)).rejects.toMatchObject({ code: 'NOT_FOUND' });
    config.MOCK_MODE = true;
    config.NODE_ENV = 'production';
    await agent.get('/api/v1/demo/catalog').expect(404);
    await expect(demoCatalogue(userId)).rejects.toMatchObject({ code: 'NOT_FOUND' });
  } finally {
    config.MOCK_MODE = true;
    config.DEMO_MODE = true;
    config.NODE_ENV = initial.NODE_ENV;
  }
});
