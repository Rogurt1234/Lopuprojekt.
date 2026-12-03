import { Router } from 'express';
import { z } from 'zod';
import { AppError } from '../lib/errors.js';
import { basemapInfo, basemapStyle, basemapFile, basemapArchive } from '../services/basemap.js';
export const basemapRouter = Router();
basemapRouter.get('/map/basemap', (_req, res) => res.json(basemapInfo));
basemapRouter.get('/map/style.json', (_req, res) => res.json(basemapStyle));
basemapRouter.get('/map/world.pmtiles', (_req, res, next) => {
  res
    .type('application/vnd.pmtiles')
    .sendFile(basemapFile, { maxAge: 86400000, immutable: true, acceptRanges: true }, (error) => {
      if (error) {
        res.removeHeader('Content-Type');
        next(
          new AppError(
            'statusCode' in error && error.statusCode === 416 ? 416 : 503,
            'statusCode' in error && error.statusCode === 416
              ? 'RANGE_NOT_SATISFIABLE'
              : 'BASEMAP_UNAVAILABLE',
            'Offline basemap range or file unavailable.',
          ),
        );
      }
    });
});
basemapRouter.get('/map/tiles/:z/:x/:y.mvt', async (req, res) => {
  const {
    z: zoom,
    x,
    y,
  } = z
    .object({
      z: z.coerce.number().int().min(0).max(5),
      x: z.coerce.number().int().nonnegative(),
      y: z.coerce.number().int().nonnegative(),
    })
    .refine((v) => v.x < 2 ** v.z && v.y < 2 ** v.z)
    .parse(req.params);
  const tile = await basemapArchive.getZxy(zoom, x, y);
  if (!tile) {
    res.status(204).end();
    return;
  }
  res
    .set('Cache-Control', 'public,max-age=86400')
    .type('application/vnd.mapbox-vector-tile')
    .send(Buffer.from(tile.data));
});
