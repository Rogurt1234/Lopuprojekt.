import { randomBytes } from 'node:crypto';
import { readdir } from 'node:fs/promises';
import os from 'node:os';
import { z } from 'zod';
import { db } from '../src/db/client.js';
import { config } from '../src/config.js';
import { errorResponseSchema } from '../src/api/schemas.js';
import { secretToken, tokenHash } from '../src/services/account-security.js';
import { auditImages } from './audit-images.js';
type Call = (
  method: string,
  path: string,
  body?: unknown,
  expected?: number,
  schema?: z.ZodType,
  note?: string,
  headers?: Record<string, string>,
) => Promise<unknown>;
export async function auditV7({
  call,
  responseFor,
  userId,
  email,
}: {
  call: Call;
  responseFor: (method: string, path: string) => z.ZodType | undefined;
  userId: string;
  email: string;
}) {
  const invoke = (
      method: string,
      path: string,
      contract = path,
      body?: unknown,
      status = 200,
      headers?: Record<string, string>,
      note = '',
    ) =>
      call(
        method,
        '/api/v1' + path,
        body,
        status,
        status >= 400 ? errorResponseSchema : responseFor(method.toLowerCase(), contract),
        note,
        headers,
      ),
    record = (v: unknown) => z.record(z.string(), z.unknown()).parse(v);
  for (const path of [
    '/catalog/features',
    '/catalog/news',
    '/catalog/energy',
    '/catalog/markets/presets',
    '/catalog/map',
    '/presets',
    '/chokepoints',
  ])
    await invoke('GET', path);
  await invoke('GET', '/cities/nearest?lat=59.437&lon=24.754', '/cities/nearest');
  await invoke('GET', '/onboarding');
  for (const step of [
    'location',
    'features',
    'news',
    'energy',
    'markets',
    'map',
    'transport',
    'notifications',
    'display',
  ])
    await invoke('PUT', '/onboarding/steps/' + step, '/onboarding/steps/:stepId', {
      data:
        step === 'location'
          ? { cityId: 'tallinn' }
          : step === 'energy'
            ? { monthlyConsumptionKwh: 250 }
            : step === 'markets'
              ? { watchlist: ['TAL1T', 'AAPL'] }
              : {},
    });
  await invoke('POST', '/onboarding/preview', '/onboarding/preview', {
    preferences: {
      features: { enabled: ['news', 'weather', 'electricity', 'markets', 'currency'], hidden: [] },
    },
  });
  await invoke('POST', '/onboarding/complete', '/onboarding/complete', {});
  await invoke('POST', '/onboarding/skip', '/onboarding/skip', {});
  await invoke('GET', '/me/energy-settings');
  await invoke('PUT', '/me/energy-settings', '/me/energy-settings', { monthlyConsumptionKwh: 250 });
  await invoke('GET', '/electricity/monthly-estimate');
  const catalog = record(await invoke('GET', '/electricity/tariffs')),
    component = z.array(z.record(z.string(), z.unknown())).parse(catalog.components)[0]!,
    network = z.array(z.record(z.string(), z.unknown())).parse(catalog.networks)[0]!;
  const { id: _, ...componentBody } = component,
    { id: __, ...networkBody } = network;
  await invoke(
    'POST',
    '/admin/tariffs/components',
    '/admin/tariffs/components',
    componentBody,
    409,
    undefined,
    'Expected overlap; audit does not invent a production tax rate.',
  );
  await invoke(
    'POST',
    '/admin/tariffs/network',
    '/admin/tariffs/network',
    networkBody,
    409,
    undefined,
    'Expected overlap with the actual current published package.',
  );
  const registration = z.object({ deviceId: z.string(), deviceToken: z.string() }).parse(
      await invoke(
        'POST',
        '/devices/register',
        '/devices/register',
        {
          hardwareSerial: 'audit-' + randomBytes(12).toString('hex'),
          appVersion: 'api-audit',
          osVersion: os.platform() + ' ' + os.release(),
        },
        201,
      ),
    ),
    id = registration.deviceId,
    headers = { Authorization: 'Bearer ' + registration.deviceToken };
  try {
    const pairing = z
      .object({ code: z.string() })
      .parse(
        await invoke('POST', '/devices/pairing-code', '/devices/pairing-code', {}, 200, headers),
      );
    await invoke('POST', '/devices/pair', '/devices/pair', { code: pairing.code });
    await auditImages({ call, responseFor, deviceId: id, headers });
    const reportDevice = await db.device.findUniqueOrThrow({
      where: { id },
      select: { generation: true },
    });
    await invoke(
      'POST',
      '/client-errors',
      '/client-errors',
      { route: '/ekraan', version: 'dev', kind: 'render', deviceId: id },
      202,
      { ...headers, 'X-Hommik-Generation': String(reportDevice.generation) },
    );
    await invoke('GET', `/devices/${id}/status`, '/devices/:id/status', undefined, 200, headers);
    await invoke('GET', '/me/devices');
    await invoke('PATCH', '/me/devices/' + id, '/me/devices/:id', {
      name: 'Temporary API audit display',
      room: 'Audit',
    });
    await invoke(
      'GET',
      `/devices/${id}/display-settings`,
      '/devices/:id/display-settings',
      undefined,
      200,
      headers,
    );
    await invoke('PUT', `/devices/${id}/display-settings`, '/devices/:id/display-settings', {
      dayBrightness: 79,
    });
    const feedShape = z.object({
        scenes: z
          .array(
            z.object({
              id: z.string(),
              type: z.string(),
              articleIds: z.array(z.string()),
              data: z.unknown(),
            }),
          )
          .min(1),
      }),
      feedResult = feedShape.safeParse(
        await call(
          'GET',
          `/api/v1/devices/${id}/feed`,
          undefined,
          200,
          (responseFor('get', '/devices/:id/feed') ?? z.unknown()).and(feedShape),
          'A qualifying display feed must contain at least one validated real-data scene.',
          headers,
        ),
      ),
      feed = feedResult.success ? feedResult.data : null,
      scene = feed?.scenes[0];
    if (scene)
      await invoke(
        'POST',
        `/devices/${id}/events`,
        '/devices/:id/events',
        {
          events: [
            {
              id: randomBytes(16).toString('hex'),
              type: 'scene.shown',
              sceneId: scene.id,
              ...(scene.articleIds[0] ? { articleId: scene.articleIds[0] } : {}),
              occurredAt: new Date().toISOString(),
            },
            ...(['show-more', 'qr.shown'] as const).map((type) => ({
              id: randomBytes(16).toString('hex'),
              type,
              sceneId: scene.id,
              ...(scene.articleIds[0] ? { articleId: scene.articleIds[0] } : {}),
              occurredAt: new Date().toISOString(),
            })),
          ],
        },
        202,
        headers,
      );
    else
      await invoke(
        'POST',
        `/devices/${id}/events`,
        '/devices/:id/events',
        { events: [] },
        400,
        headers,
        'No validated feed scene; only empty-batch rejection is exercised. The failed feed row remains failed.',
      );
    await invoke(
      'POST',
      `/devices/${id}/heartbeat`,
      '/devices/:id/heartbeat',
      {
        appVersion: 'api-audit',
        osVersion: os.platform() + ' ' + os.release(),
        uptimeSec: os.uptime(),
        cpuTempC: null,
        freeDiskBytes: null,
        wifiSignalDbm: null,
        currentScene: scene?.id ?? null,
        lastError: null,
      },
      200,
      headers,
    );
    await invoke('GET', '/admin/devices');
    const action = z
      .object({ action: z.object({ id: z.string() }) })
      .parse(
        await invoke(
          'POST',
          `/devices/${id}/actions`,
          '/devices/:id/actions',
          { type: 'identify' },
          201,
        ),
      );
    await invoke('GET', `/devices/${id}/actions`, '/devices/:id/actions', undefined, 200, headers);
    await invoke(
      'POST',
      `/devices/${id}/actions/${action.action.id}/ack`,
      '/devices/:id/actions/:actionId/ack',
      { status: 'completed' },
      200,
      headers,
    );
    await invoke(
      'GET',
      `/devices/${id}/update?version=7.0.0&channel=stable`,
      '/devices/:id/update',
      undefined,
      200,
      headers,
    );
    const releases = z
      .object({ releases: z.array(z.object({ id: z.string(), active: z.boolean() })) })
      .parse(await invoke('GET', '/admin/device-releases'));
    await invoke(
      'POST',
      '/admin/device-releases',
      '/admin/device-releases',
      {
        version: 'invalid-audit-version',
        channel: 'stable',
        downloadUrl: 'https://example.invalid/no-artifact',
        sha256: '0'.repeat(64),
        sizeBytes: 1,
        rolloutPercent: 0,
      },
      400,
      undefined,
      'Expected invalid version; no nonexistent production release is registered.',
    );
    const release = releases.releases[0];
    await invoke(
      'PATCH',
      '/admin/device-releases/' + (release?.id ?? 'audit-missing-release'),
      '/admin/device-releases/:id',
      { active: release?.active ?? false },
      release ? 200 : 404,
      undefined,
      release
        ? 'Unchanged active state.'
        : 'Expected missing release; no real release artifact is configured.',
    );
    const news = feed?.scenes.find((s) => s.type === 'news');
    if (news) {
      const short = z.object({ shortUrl: z.url() }).parse(news.data).shortUrl;
      await invoke(
        'GET',
        new URL(short).pathname.replace('/api/v1', ''),
        '/s/:code',
        undefined,
        302,
      );
    } else
      await invoke(
        'GET',
        '/s/audit-missing-link',
        '/s/:code',
        undefined,
        404,
        undefined,
        'Expected missing article link: no validated news scene was returned.',
      );
    const images = await readdir(config.MEDIA_DIR).catch(() => []),
      image = images.find((n) => /^[a-f0-9]{64}\.webp$/.test(n));
    await invoke(
      'GET',
      '/media/' + (image ?? '0'.repeat(64) + '.webp'),
      '/media/:key.webp',
      undefined,
      image ? 200 : 404,
      undefined,
      image
        ? 'Real cached WebP signature verified.'
        : 'Expected missing image: no publisher image is cached.',
    );
    await invoke('GET', '/me/export');
    await invoke('DELETE', '/me/devices/' + id, '/me/devices/:id', undefined, 204);
  } finally {
    await db.device.deleteMany({ where: { id } });
  }
  for (const path of ['/auth/forgot', '/auth/resend-verification'])
    await invoke('POST', path, path, { email }, 202);
  const verify = secretToken();
  await db.accountToken.create({
    data: {
      id: tokenHash(verify),
      userId,
      kind: 'verify',
      expiresAt: new Date(Date.now() + 86400000),
    },
  });
  await invoke('POST', '/auth/verify-email', '/auth/verify-email', { token: verify });
  const reset = secretToken(),
    nextPassword = randomBytes(24).toString('hex');
  await db.accountToken.create({
    data: {
      id: tokenHash(reset),
      userId,
      kind: 'reset',
      expiresAt: new Date(Date.now() + 1800000),
    },
  });
  await invoke('POST', '/auth/reset', '/auth/reset', { token: reset, password: nextPassword });
  await invoke('POST', '/auth/login', '/auth/login', { email, password: nextPassword });
  await invoke('DELETE', '/me', '/me', { password: nextPassword }, 204);
}
