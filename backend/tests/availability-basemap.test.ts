import { afterEach, expect, it, vi } from 'vitest';
import request from 'supertest';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { createApp } from '../src/app.js';
import { db } from '../src/db/client.js';
import { lifecycle } from '../src/services/readiness.js';
import { basemapArchive } from '../src/services/basemap.js';
import { basemapInfoSchema, basemapStyleSchema } from '../src/api/basemap.js';
import metadata from '../assets/basemap.json' with { type: 'json' };
const app = createApp();
afterEach(() => {
  lifecycle.ready = true;
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});
it('serves all eleven static layer definitions with a dead DB and stale account cookie', async () => {
  lifecycle.ready = false;
  vi.spyOn(db.dataSourceState, 'findMany').mockRejectedValue(new Error('offline'));
  const auth = vi.spyOn(db.session, 'findUnique');
  const result = await request(app)
    .get('/api/v1/layers')
    .set('Cookie', 'hommik_session=' + 'a'.repeat(64))
    .expect(200);
  expect(result.body.layers).toHaveLength(11);
  expect(
    result.body.layers.every(
      (row: { available: boolean; reason: string | null }) => !row.available && row.reason,
    ),
  ).toBe(true);
  expect(auth).not.toHaveBeenCalled();
  await request(app).get('/api/v1/news').expect(503);
});
it('serves style, tiles and archive with no DB or external network dependency', async () => {
  lifecycle.ready = false;
  vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));
  basemapInfoSchema.parse((await request(app).get('/api/v1/map/basemap').expect(200)).body);
  const style = basemapStyleSchema.parse(
    (await request(app).get('/api/v1/map/style.json').expect(200)).body,
  );
  expect(JSON.stringify(style)).not.toMatch(/https?:/);
  const header = await basemapArchive.getHeader();
  expect(header.specVersion).toBe(3);
  expect(header.maxZoom).toBe(5);
  const tile = await basemapArchive.getZxy(0, 0, 0);
  expect(new Uint8Array(tile!.data)[0]).toBe(26);
  await request(app)
    .get('/api/v1/map/tiles/0/0/0.mvt')
    .expect(200)
    .expect('Content-Type', /mapbox-vector-tile/);
  const range = await request(app)
    .get('/api/v1/map/world.pmtiles')
    .set('Range', 'bytes=0-126')
    .expect(206);
  expect(range.headers['content-range']).toMatch(/^bytes 0-126\//);
  const file = await readFile('assets/world.pmtiles');
  expect(file.subarray(0, 7).toString()).toBe('PMTiles');
  expect(createHash('sha256').update(file).digest('hex')).toBe(metadata.archiveSha256);
});
it('rejects invalid coordinates and archive ranges as explicit client errors', async () => {
  await request(app).get('/api/v1/map/tiles/0/2/0.mvt').expect(400);
  await request(app).get('/api/v1/map/world.pmtiles').set('Range', 'bytes=999999999-').expect(416);
});
