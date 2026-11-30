import { z } from 'zod';
import { db } from '../../db/client.js';
import { databaseWrite } from '../../db/write.js';
import { config } from '../../config.js';
import { provider, sourceJson } from './provider.js';
import { observationsSchema } from './hazards.js';
import { flightBox, insideBox } from './geo.js';
import type { BBox } from '../../api/v4-types.js';
import type { Observation } from './store.js';
export function parseFlights(value: unknown, box: BBox): Observation[] {
  const data = z
      .object({
        now: z.number(),
        ac: z.array(
          z.object({
            hex: z.string(),
            flight: z.string().optional(),
            lat: z.number().optional(),
            lon: z.number().optional(),
            seen_pos: z.number().optional(),
            alt_baro: z.union([z.number(), z.string()]).optional(),
            gs: z.number().optional(),
            track: z.number().optional(),
            squawk: z.string().optional(),
            emergency: z.string().optional(),
            r: z.string().optional(),
          }),
        ),
      })
      .parse(value),
    now = data.now > 1e12 ? data.now : data.now * 1000;
  return data.ac.flatMap((ac) => {
    if (
      ac.lat === undefined ||
      ac.lon === undefined ||
      !insideBox([ac.lon, ac.lat], box) ||
      (ac.seen_pos ?? 0) > 300
    )
      return [];
    const observed = new Date(now - (ac.seen_pos ?? 0) * 1000);
    return [
      {
        externalId: `${ac.hex}:${observed.toISOString()}`,
        title: ac.flight?.trim() || ac.r || ac.hex,
        geometry: { type: 'Point' as const, coordinates: [ac.lon, ac.lat] as [number, number] },
        severity: ['7500', '7600', '7700'].includes(ac.squawk ?? '') ? 90 : 0,
        startedAt: observed,
        endedAt: observed,
        updatedAt: observed,
        expiresAt: new Date(+observed + 300_000),
        source: 'adsb-lol',
        sourceUrl: 'https://www.adsb.lol/',
        data: {
          icao24: ac.hex,
          callsign: ac.flight?.trim() ?? null,
          registration: ac.r ?? null,
          altitudeFeet: typeof ac.alt_baro === 'number' ? ac.alt_baro : null,
          speedKnots: ac.gs ?? null,
          track: ac.track ?? null,
          squawk: ac.squawk ?? null,
          live: true,
          coverage:
            'Volunteer receiver network; one bounded query circle, not complete airspace coverage',
        },
      },
    ];
  });
}
export async function reserveFlightRequest(now = new Date()) {
  const day = now.toISOString().slice(0, 10);
  return databaseWrite(() =>
    db.$transaction(async (tx) => {
      const state = await tx.dataSourceState.findUnique({ where: { id: 'adsb-lol' } });
      if (!state) throw new Error('SOURCE_NOT_INITIALIZED');
      await tx.dataSourceState.updateMany({
        where: { id: 'adsb-lol', OR: [{ requestDay: null }, { requestDay: { not: day } }] },
        data: { requestDay: day, requestCount: 0 },
      });
      const claimed = await tx.dataSourceState.updateMany({
        where: {
          id: 'adsb-lol',
          requestDay: day,
          requestCount: { lt: config.ADSB_DAILY_REQUEST_LIMIT },
          OR: [{ nextRequestAt: null }, { nextRequestAt: { lte: now } }],
        },
        data: {
          requestCount: { increment: 1 },
          nextRequestAt: new Date(+now + config.ADSB_MIN_INTERVAL_SECONDS * 1000),
        },
      });
      return claimed.count === 1;
    }),
  );
}
export async function flights(input?: BBox) {
  const box = flightBox(input),
    lat = (box[1] + box[3]) / 2,
    lon = (box[0] + box[2]) / 2,
    radius = Math.min(
      250,
      Math.max(
        1,
        Math.ceil(
          Math.hypot(
            (box[3] - box[1]) * 30,
            (box[2] - box[0]) * 30 * Math.cos((lat * Math.PI) / 180),
          ),
        ),
      ),
    );
  return provider(
    'adsb-lol',
    `layer:flights:${box.join(',')}`,
    30000,
    observationsSchema.parse,
    async () => {
      if (!(await reserveFlightRequest())) throw new Error('RATE_BUDGET');
      return parseFlights(
        await sourceJson(
          `https://api.adsb.lol/v2/point/${lat.toFixed(3)}/${lon.toFixed(3)}/${radius}`,
          { headers: config.ADSB_LOL_KEY ? { 'x-api-key': config.ADSB_LOL_KEY } : {} },
        ),
        box,
      );
    },
  );
}
