import WebSocket from 'ws';
import { z } from 'zod';
import { db } from '../../db/client.js';
import { databaseWrite } from '../../db/write.js';
import { config } from '../../config.js';
import { logger } from '../../logger.js';
import { BALTIC, GULF, insideBox } from './geo.js';
import { saveObservations, type Observation } from './store.js';
import { recordSource } from './sources.js';
type AisUpdate = {
  mmsi: string;
  name: string | null;
  shipType: number | null;
  position: {
    lat: number;
    lon: number;
    speed: number | null;
    course: number | null;
    at: Date;
  } | null;
};
export function parseAis(value: unknown): AisUpdate | null {
  const parsed = z
    .object({
      MessageType: z.string(),
      MetaData: z.object({
        MMSI: z.coerce.string().optional(),
        mmsi: z.coerce.string().optional(),
        ShipName: z.string().optional(),
        latitude: z.number().optional(),
        longitude: z.number().optional(),
        time_utc: z.string().optional(),
      }),
      Message: z.record(z.string(), z.unknown()),
    })
    .safeParse(value);
  if (!parsed.success) return null;
  const { MetaData: meta, MessageType: type, Message: messages } = parsed.data,
    body = z.record(z.string(), z.unknown()).safeParse(messages[type]);
  if (!body.success) return null;
  const mmsi = meta.MMSI ?? meta.mmsi ?? String(body.data.UserID ?? '');
  if (!/^\d{9}$/.test(mmsi)) return null;
  const shipType =
    typeof body.data.Type === 'number'
      ? body.data.Type
      : typeof body.data.ShipType === 'number'
        ? body.data.ShipType
        : null;
  const lat = typeof body.data.Latitude === 'number' ? body.data.Latitude : meta.latitude,
    lon = typeof body.data.Longitude === 'number' ? body.data.Longitude : meta.longitude;
  let position: AisUpdate['position'] = null;
  if (
    type.toLowerCase().includes('position') &&
    lat !== undefined &&
    lon !== undefined &&
    insideBox([lon, lat], BALTIC)
  ) {
    const raw = meta.time_utc
        ?.replace(/ UTC$/, '')
        .replace(/ \+0000$/, 'Z')
        .replace(' ', 'T'),
      at = raw ? new Date(raw) : new Date();
    if (Number.isFinite(+at) && +at <= Date.now() + 60000 && +at >= Date.now() - 1800_000) {
      const speed = Number(body.data.Sog),
        course = Number(body.data.Cog);
      position = {
        lat,
        lon,
        at,
        speed: Number.isFinite(speed) && speed >= 0 && speed < 102.3 ? speed : null,
        course: Number.isFinite(course) && course >= 0 && course < 360 ? course : null,
      };
    }
  }
  if (!position && shipType === null) return null;
  return {
    mmsi,
    name:
      typeof body.data.Name === 'string' ? body.data.Name.trim() : (meta.ShipName?.trim() ?? null),
    shipType,
    position,
  };
}
export async function purgeAis(now = new Date()) {
  const cutoff = new Date(+now - 1800_000);
  return databaseWrite(() =>
    db.$transaction([
      db.geoEvent.deleteMany({ where: { layer: 'ships', updatedAt: { lt: cutoff } } }),
      db.aisVessel.deleteMany({
        where: {
          OR: [{ positionAt: { lt: cutoff } }, { positionAt: null, updatedAt: { lt: cutoff } }],
        },
      }),
      db.shipPresence.deleteMany({ where: { lastSeenAt: { lt: new Date(+now - 25 * 3600_000) } } }),
      db.geoEvent.deleteMany({
        where: { layer: 'flights', updatedAt: { lt: new Date(+now - 86400_000) } },
      }),
    ]),
  );
}
export class AisService {
  private socket: WebSocket | undefined;
  private stopped = true;
  private retry: ReturnType<typeof setTimeout> | undefined;
  private timer: ReturnType<typeof setInterval> | undefined;
  private pulse: ReturnType<typeof setInterval> | undefined;
  private backoff = 1000;
  private alive = true;
  private flushing = false;
  private pending = new Map<string, AisUpdate>();
  constructor(
    private readonly factory: () => WebSocket = () =>
      new WebSocket('wss://stream.aisstream.io/v0/stream', {
        handshakeTimeout: 10000,
        perMessageDeflate: true,
      }),
  ) {}
  accept(value: unknown) {
    const row = parseAis(value);
    if (!row) return false;
    const old = this.pending.get(row.mmsi);
    this.pending.set(row.mmsi, {
      ...row,
      shipType: row.shipType ?? old?.shipType ?? null,
      name: row.name ?? old?.name ?? null,
      position:
        row.position && (!old?.position || +row.position.at >= +old.position.at)
          ? row.position
          : (old?.position ?? null),
    });
    if (this.pending.size > 5000) this.pending.delete(this.pending.keys().next().value!);
    return true;
  }
  async flush() {
    if (this.flushing) return;
    this.flushing = true;
    try {
      const updates = [...this.pending.values()].slice(0, 200),
        existing = new Map(
          (
            await db.aisVessel.findMany({ where: { mmsi: { in: updates.map((row) => row.mmsi) } } })
          ).map((row) => [row.mmsi, row]),
        ),
        observations: Observation[] = [];
      await databaseWrite(() =>
        db.$transaction(
          async (tx) => {
            for (const update of updates) {
              const previous = existing.get(update.mmsi),
                position = update.position;
              if (position && previous?.positionAt && +position.at <= +previous.positionAt) {
                if (this.pending.get(update.mmsi) === update) this.pending.delete(update.mmsi);
                continue;
              }
              if (position && previous?.positionAt && +position.at - +previous.positionAt < 15000)
                continue;
              const type = update.shipType ?? previous?.shipType ?? null,
                name = update.name || previous?.name || null,
                data = {
                  name,
                  shipType: type,
                  ...(position
                    ? {
                        lat: position.lat,
                        lon: position.lon,
                        speedKnots: position.speed,
                        course: position.course,
                        positionAt: position.at,
                      }
                    : {}),
                  origin: config.MOCK_MODE ? 'fixture' : 'real',
                };
              await tx.aisVessel.upsert({
                where: { mmsi: update.mmsi },
                create: { mmsi: update.mmsi, ...data },
                update: data,
              });
              if (position) {
                observations.push({
                  externalId: update.mmsi,
                  title: name ?? `MMSI ${update.mmsi}`,
                  geometry: { type: 'Point', coordinates: [position.lon, position.lat] },
                  severity: 0,
                  startedAt: position.at,
                  endedAt: position.at,
                  updatedAt: position.at,
                  expiresAt: new Date(+position.at + 1800_000),
                  source: 'aisstream',
                  sourceUrl: 'https://aisstream.io/',
                  data: {
                    mmsi: update.mmsi,
                    name,
                    shipType: type,
                    speedKnots: position.speed,
                    course: position.course,
                  },
                });
                if (insideBox([position.lon, position.lat], GULF)) {
                  const hour = new Date(Math.floor(+position.at / 3600_000) * 3600_000);
                  await tx.shipPresence.upsert({
                    where: { mmsi_hour: { mmsi: update.mmsi, hour } },
                    create: {
                      mmsi: update.mmsi,
                      hour,
                      shipType: type,
                      lastSeenAt: position.at,
                      origin: config.MOCK_MODE ? 'fixture' : 'real',
                    },
                    update: { shipType: type, lastSeenAt: position.at },
                  });
                }
              }
              if (type !== null)
                await tx.shipPresence.updateMany({
                  where: { mmsi: update.mmsi, shipType: null },
                  data: { shipType: type },
                });
              if (this.pending.get(update.mmsi) === update) this.pending.delete(update.mmsi);
            }
          },
          { timeout: 30000, maxWait: 30000 },
        ),
      );
      if (observations.length) await saveObservations('ships', observations);
    } finally {
      this.flushing = false;
    }
  }
  private async connected(value: boolean) {
    const now = new Date().toISOString();
    await recordSource('aisstream', value, value ? null : 'STREAM_DISCONNECTED');
    await databaseWrite(() =>
      db.dataSourceState.update({
        where: { id: 'aisstream' },
        data: { stats: { connected: value, coverageSince: value ? now : null } },
      }),
    );
  }
  private connect() {
    if (this.stopped) return;
    const socket = this.factory();
    this.socket = socket;
    this.alive = true;
    socket.on('open', () => {
      socket.send(
        JSON.stringify({
          APIKey: config.AISSTREAM_KEY,
          BoundingBoxes: [
            [
              [BALTIC[1], BALTIC[0]],
              [BALTIC[3], BALTIC[2]],
            ],
          ],
          FilterMessageTypes: [
            'PositionReport',
            'StandardClassBPositionReport',
            'ExtendedClassBPositionReport',
            'ShipStaticData',
            'StaticDataReport',
          ],
        }),
      );
      void this.connected(true).catch(() =>
        logger.warn({ source: 'aisstream' }, 'AIS health update failed'),
      );
    });
    socket.on('message', (raw) => {
      try {
        const value = JSON.parse(raw.toString()) as unknown;
        if (typeof value === 'object' && value !== null && ('error' in value || 'Error' in value)) {
          this.stopped = true;
          void recordSource('aisstream', false, 'SUBSCRIPTION_REJECTED');
          socket.close();
          return;
        }
        if (this.accept(value)) this.backoff = 1000;
      } catch {
        logger.warn({ source: 'aisstream' }, 'Invalid AIS frame ignored');
      }
    });
    socket.on('pong', () => {
      this.alive = true;
    });
    socket.on('error', () => socket.terminate());
    socket.on('close', () => {
      void this.connected(false).catch(() => undefined);
      if (!this.stopped) {
        this.retry = setTimeout(() => this.connect(), this.backoff);
        this.retry.unref();
        this.backoff = Math.min(60000, this.backoff * 2);
      }
    });
  }
  async start() {
    if (!this.stopped || config.MOCK_MODE) return;
    if (!config.AISSTREAM_KEY) {
      await recordSource('aisstream', false, 'KEY_NOT_CONFIGURED');
      return;
    }
    this.stopped = false;
    await this.connected(false);
    this.connect();
    this.timer = setInterval(() => {
      void this.flush()
        .then(() => purgeAis())
        .catch(() => logger.warn({ source: 'aisstream' }, 'AIS persistence failed'));
    }, 5000);
    this.timer.unref();
    this.pulse = setInterval(() => {
      if (this.socket?.readyState === WebSocket.OPEN) {
        if (!this.alive) this.socket.terminate();
        else {
          this.alive = false;
          this.socket.ping();
        }
      }
    }, 25000);
    this.pulse.unref();
  }
  stop() {
    this.stopped = true;
    if (this.retry) clearTimeout(this.retry);
    if (this.timer) clearInterval(this.timer);
    if (this.pulse) clearInterval(this.pulse);
    this.socket?.terminate();
    this.pending.clear();
  }
}
export const ais = new AisService();
function vesselType(code: number | null) {
  if (code === null || code === 0) return ['Teadmata', 'Unknown'];
  if (code >= 80 && code < 90) return ['Tanker', 'Tanker'];
  if (code >= 70 && code < 80) return ['Kaubalaev', 'Cargo'];
  if (code >= 60 && code < 70) return ['Reisilaev', 'Passenger'];
  if (code === 30) return ['Kalalaev', 'Fishing'];
  if (code === 36 || code === 37) return ['Väikelaev', 'Sailing/pleasure'];
  if (code === 31 || code === 32) return ['Puksiir', 'Tug'];
  return ['Muu', 'Other'];
}
export async function shipStats() {
  const to = new Date(),
    from = new Date(+to - 86400_000),
    rows = await db.shipPresence.findMany({
      where: {
        lastSeenAt: { gte: from },
        ...(!config.MOCK_MODE && config.NODE_ENV !== 'test' ? { origin: 'real' } : {}),
      },
      orderBy: { lastSeenAt: 'asc' },
    }),
    vessels = new Map(rows.map((row) => [row.mmsi, row.shipType])),
    counts = new Map<number | null, number>();
  for (const type of vessels.values()) counts.set(type, (counts.get(type) ?? 0) + 1);
  const state = await db.dataSourceState.findUnique({ where: { id: 'aisstream' } }),
    stats = z
      .object({
        connected: z.boolean().optional(),
        coverageSince: z.string().nullable().optional(),
      })
      .safeParse(state?.stats),
    coverage = stats.success ? (stats.data.coverageSince ?? null) : null,
    connected = stats.success && Boolean(stats.data.connected);
  return {
    area: 'gulf-of-finland' as const,
    from: from.toISOString(),
    to: to.toISOString(),
    totalVessels: vessels.size,
    byType: [...counts]
      .map(([code, count]) => ({
        code,
        name_et: vesselType(code)[0]!,
        name_en: vesselType(code)[1]!,
        count,
      }))
      .sort((a, b) => b.count - a.count),
    coverageStartedAt: coverage,
    complete24h: Boolean(
      state?.available && connected && coverage && Date.parse(coverage) <= +from,
    ),
    available: Boolean(state?.available && connected),
    updatedAt: state?.lastSuccessAt?.toISOString() ?? to.toISOString(),
    stale: Boolean(state?.lastError && state.lastSuccessAt),
  };
}
