import { randomBytes, randomUUID } from 'node:crypto';
import { z } from 'zod';
import { db } from '../src/db/client.js';
import { errorResponseSchema } from '../src/api/schemas.js';
import { unpairDevice } from '../src/services/devices.js';
import { unsubscribeToken } from '../src/services/email/policy.js';
import { bounceSignature } from '../src/services/email/bounces.js';
import { config } from '../src/config.js';
import { auditExperiments } from './audit-experiments.js';
import { auditReleases } from './audit-releases.js';
import { auditTranslations } from './audit-translations.js';
import { auditNarration } from './audit-narration.js';
import { auditCoverage } from './audit-coverage.js';
import { auditStorySummary } from './audit-summary.js';
import { auditOfficialSources } from './audit-official.js';
import { auditClassifiers } from './audit-classifiers.js';

type Call = (
  method: string,
  path: string,
  body?: unknown,
  expected?: number,
  schema?: z.ZodType,
  note?: string,
  headers?: Record<string, string>,
) => Promise<unknown>;
export async function auditAdmin({
  call,
  responseFor,
  userId,
}: {
  call: Call;
  responseFor: (method: string, path: string) => z.ZodType | undefined;
  userId: string;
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
    );
  const idFrom = (body: unknown, key: string, field = 'id') =>
    z.object({ [key]: z.object({ [field]: z.string() }) }).parse(body)[key]![field]!;
  const suffix = randomBytes(10).toString('hex'),
    expiresAt = new Date(Date.now() + 10 * 60000).toISOString();
  const target = await db.user.create({
    data: {
      email: 'admin-audit-target-' + suffix + '@hommik.invalid',
      displayName: 'Temporary audit target',
      passwordHash: 'no-login-audit-account',
    },
  });
  const story = await db.story.create({
    data: { title: 'Temporary empty audit story; never projected without articles' },
  });
  const report = await db.feedbackReport.create({
    data: {
      reporterKind: 'user',
      reporterUserId: userId,
      itemType: 'other',
      itemId: 'audit-' + suffix,
      issue: 'other',
      comment: 'Temporary API audit report.',
      context: {
        title: null,
        sourceId: null,
        expectedCategory: null,
        expectedCountry: null,
        expectedPriceCentsKwh: null,
      },
    },
  });
  let deviceId: string | undefined, flagId: string | undefined, broadcastId: string | undefined;
  try {
    await invoke('GET', '/me/admin-access');
    await invoke('GET', '/me/feature-flags');
    await invoke('GET', '/me/analytics-settings');
    await invoke('PUT', '/me/analytics-settings', '/me/analytics-settings', { enabled: false });
    const analyticsProbe = {
      batchId: randomUUID(),
      consented: true,
      events: [
        {
          kind: 'scene.view',
          feature: 'electricity',
          scene: 'electricity',
          occurredAt: new Date().toISOString(),
          count: 1,
        },
      ],
    };
    await invoke(
      'POST',
      '/analytics/events',
      '/analytics/events',
      analyticsProbe,
      202,
      undefined,
      'Authenticated consent-off probe; no production analytics counters or batch ledger are written.',
    );
    await invoke('GET', '/admin/analytics');
    await invoke('GET', '/me/email-settings');
    await invoke('GET', '/me/push-settings');
    await invoke('PUT', '/me/push-settings', '/me/push-settings', {
      categories: { electricity: false },
    });
    await invoke('GET', '/me/push-subscriptions');
    await invoke('PUT', '/me/email-settings', '/me/email-settings', {
      categories: { alerts: false },
    });
    const auditRecipient = await db.user.findUniqueOrThrow({
      where: { id: userId },
      select: { email: true },
    });
    const emailLink =
      '/email/unsubscribe?token=' + unsubscribeToken(auditRecipient.email, 'alerts');
    await invoke('GET', emailLink, '/email/unsubscribe');
    await invoke('POST', emailLink, '/email/unsubscribe', { confirm: true });
    const bounceProbe = {
        eventId: randomUUID(),
        deliveryId: randomUUID(),
        type: 'hard',
        occurredAt: new Date().toISOString(),
      },
      bounceStamp = String(Math.floor(Date.now() / 1000));
    await invoke(
      'POST',
      '/email/bounces',
      '/email/bounces',
      bounceProbe,
      config.SMTP_BOUNCE_SECRET.length >= 32 ? 202 : 503,
      {
        'X-Hommik-Timestamp': bounceStamp,
        'X-Hommik-Signature': bounceSignature(bounceStamp, bounceProbe),
      },
      'Unknown-delivery bounce probe; no real recipient is suppressed or contacted.',
    );
    await invoke('GET', '/admin/email/deliveries');
    await invoke('GET', '/admin/email/suppressions');
    await invoke(
      'DELETE',
      '/admin/email/suppressions/' + randomUUID(),
      '/admin/email/suppressions/:id',
      undefined,
      204,
    );
    const submission = {
      requestId: randomUUID(),
      itemType: 'other',
      itemId: 'audit-feedback-' + suffix,
      issue: 'other',
      comment: 'Temporary API protocol audit; not classifier training data.',
      context: {
        title: null,
        sourceId: null,
        expectedCategory: null,
        expectedCountry: null,
        expectedPriceCentsKwh: null,
      },
    };
    const submitted = await invoke('POST', '/me/feedback', '/me/feedback', submission, 201);
    await invoke('GET', '/me/feedback');
    await invoke(
      'PUT',
      '/admin/feedback/' + idFrom(submitted, 'feedback') + '/label',
      '/admin/feedback/:id/label',
      { clear: true },
      200,
      undefined,
      'Idempotent clear only; no production classifier example is created.',
    );
    await invoke('GET', '/admin/classifier-examples');
    await invoke(
      'GET',
      '/admin/feature-flags/evaluate?key=device.broadcasts&userId=' + userId,
      '/admin/feature-flags/evaluate',
    );
    await invoke('GET', '/admin/users?search=admin-audit-target-' + suffix, '/admin/users');
    for (const disabled of [true, false])
      await invoke('PATCH', '/admin/users/' + target.id, '/admin/users/:id', {
        disabled,
        reason: 'other',
      });
    await invoke('GET', '/admin/data-sources');
    await invoke('GET', '/admin/data-quality');
    await invoke('GET', '/admin/data-quality/alerts');
    await invoke(
      'POST',
      '/admin/data-quality/alerts/audit-missing-quality/ack',
      '/admin/data-quality/alerts/:id/ack',
      {},
      404,
      undefined,
      'Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests.',
    );
    await invoke('GET', '/admin/job-catalog');
    await invoke(
      'POST',
      '/admin/jobs/currency/runs',
      '/admin/jobs/:name/runs',
      {},
      202,
      undefined,
      'Durable safe ingestion request; its outcome is recorded asynchronously.',
    );
    await invoke('GET', '/admin/job-requests');
    await invoke('GET', '/admin/audit-log?actorId=' + userId, '/admin/audit-log');
    await invoke('GET', '/admin/feature-flags/catalog');
    const registration = z.object({ deviceId: z.string(), deviceToken: z.string() }).parse(
      await invoke(
        'POST',
        '/devices/register',
        '/devices/register',
        {
          hardwareSerial: 'admin-audit-' + suffix,
          appVersion: '7.2.0',
          osVersion: 'API audit virtual device',
        },
        201,
      ),
    );
    deviceId = registration.deviceId;
    const headers = { Authorization: 'Bearer ' + registration.deviceToken };
    const code = z
      .object({ code: z.string() })
      .parse(
        await invoke('POST', '/devices/pairing-code', '/devices/pairing-code', {}, 200, headers),
      ).code;
    await invoke('POST', '/devices/pair', '/devices/pair', { code });
    await auditExperiments(invoke, deviceId, headers);
    await auditReleases(invoke, deviceId, headers);
    await auditTranslations(invoke, deviceId, headers);
    await auditNarration(invoke, deviceId, headers);
    await auditCoverage(invoke, deviceId, headers);
    await auditStorySummary(invoke, deviceId, headers);
    await auditOfficialSources(invoke);
    await auditClassifiers(invoke);
    await invoke(
      'GET',
      `/devices/${deviceId}/analytics-settings`,
      '/devices/:id/analytics-settings',
      undefined,
      200,
      headers,
    );
    await invoke(
      'POST',
      `/devices/${deviceId}/analytics/events`,
      '/devices/:id/analytics/events',
      { ...analyticsProbe, batchId: randomUUID() },
      202,
      {
        ...headers,
        'X-Hommik-Generation': String(
          (await db.device.findUniqueOrThrow({ where: { id: deviceId } })).generation,
        ),
      },
      'Virtual device consent-off probe; no production analytics are collected.',
    );
    await invoke(
      'POST',
      `/devices/${deviceId}/feedback`,
      '/devices/:id/feedback',
      { ...submission, requestId: randomUUID() },
      201,
      {
        ...headers,
        'X-Hommik-Generation': String(
          (await db.device.findUniqueOrThrow({ where: { id: deviceId } })).generation,
        ),
      },
      'Virtual device report; removed with its temporary audit owner.',
    );
    await invoke(
      'GET',
      `/devices/${deviceId}/feature-flags`,
      '/devices/:id/feature-flags',
      undefined,
      200,
      headers,
    );
    await invoke(
      'POST',
      `/devices/${deviceId}/heartbeat`,
      '/devices/:id/heartbeat',
      {
        appVersion: '7.2.0',
        agentVersion: '7.2.0',
        osVersion: 'API audit virtual device',
        uptimeSec: 1,
        cpuTempC: null,
        freeDiskBytes: null,
        wifiSignalDbm: null,
        currentScene: null,
        lastError: null,
      },
      200,
      headers,
    );
    await invoke(
      'GET',
      '/admin/devices?ownerId=' + userId + '&paired=true&online=true',
      '/admin/devices',
    );
    await invoke('GET', '/admin/devices/' + deviceId, '/admin/devices/:id');
    const flag = {
      key: 'device.broadcasts',
      environment: 'audit-' + suffix.slice(0, 10),
      scopeType: 'device',
      scopeId: deviceId,
      enabled: true,
      rolloutPercent: 100,
    };
    flagId = idFrom(
      await invoke('POST', '/admin/feature-flags', '/admin/feature-flags', flag, 201),
      'flag',
    );
    await invoke('PUT', '/admin/feature-flags/' + flagId, '/admin/feature-flags/:id', {
      ...flag,
      rolloutPercent: 50,
    });
    await invoke(
      'GET',
      '/admin/feature-flags?scopeType=device&scopeId=' + deviceId,
      '/admin/feature-flags',
    );
    await invoke(
      'DELETE',
      '/admin/feature-flags/' + flagId,
      '/admin/feature-flags/:id',
      undefined,
      204,
    );
    flagId = undefined;
    broadcastId = idFrom(
      await invoke(
        'POST',
        '/admin/broadcasts',
        '/admin/broadcasts',
        {
          target: { kind: 'selected', deviceIds: [deviceId] },
          text: {
            et: 'Ajutise auditseadme test.',
            en: 'Temporary audit device test.',
            ru: 'Проверка временного тестового устройства.',
          },
          expiresAt,
        },
        201,
        undefined,
        'Targets only this disposable virtual device; no fleet message.',
      ),
      'broadcast',
    );
    await invoke('GET', '/admin/broadcasts');
    await invoke(
      'GET',
      `/devices/${deviceId}/broadcasts`,
      '/devices/:id/broadcasts',
      undefined,
      200,
      headers,
    );
    await invoke(
      'DELETE',
      '/admin/broadcasts/' + broadcastId,
      '/admin/broadcasts/:id',
      undefined,
      204,
    );
    await invoke('PUT', '/admin/curated-stories/' + story.id, '/admin/curated-stories/:storyId', {
      mode: 'pin',
      priority: 1,
      expiresAt,
    });
    await invoke('GET', '/admin/curated-stories');
    await invoke(
      'DELETE',
      '/admin/curated-stories/' + story.id,
      '/admin/curated-stories/:storyId',
      undefined,
      204,
    );
    await invoke('GET', '/admin/feedback');
    await invoke('PATCH', '/admin/feedback/' + report.id, '/admin/feedback/:id', {
      status: 'reviewed',
    });
    await invoke('GET', `/me/devices/${deviceId}/log-consents`, '/me/devices/:id/log-consents');
    const consentId = idFrom(
      await invoke(
        'POST',
        `/me/devices/${deviceId}/log-consents`,
        '/me/devices/:id/log-consents',
        { durationMinutes: 10 },
        201,
      ),
      'consent',
    );
    const requestId = idFrom(
      await invoke(
        'POST',
        `/admin/devices/${deviceId}/log-requests`,
        '/admin/devices/:id/log-requests',
        { consentId },
        202,
      ),
      'request',
    );
    await invoke(
      'GET',
      `/admin/devices/${deviceId}/log-requests`,
      '/admin/devices/:id/log-requests',
    );
    await invoke(
      'GET',
      `/devices/${deviceId}/log-requests`,
      '/devices/:id/log-requests',
      undefined,
      200,
      headers,
    );
    await invoke(
      'POST',
      `/devices/${deviceId}/log-requests/${requestId}/result`,
      '/devices/:id/log-requests/:requestId/result',
      {
        status: 'completed',
        reason: null,
        records: [
          {
            at: new Date().toISOString(),
            level: 'info',
            component: 'agent',
            event: 'diagnostics.snapshot',
            code: 'API_AUDIT_VIRTUAL_DEVICE',
          },
        ],
      },
      200,
      headers,
      'Virtual agent protocol probe; no physical hardware or raw logs.',
    );
    await invoke(
      'GET',
      `/admin/devices/${deviceId}/log-requests/${requestId}`,
      '/admin/devices/:id/log-requests/:requestId',
    );
    await invoke(
      'DELETE',
      `/me/devices/${deviceId}/log-consents/${consentId}`,
      '/me/devices/:id/log-consents/:consentId',
      undefined,
      204,
    );
  } finally {
    if (deviceId) {
      await unpairDevice(deviceId, userId);
      await db.device.deleteMany({ where: { id: deviceId } });
    }
    if (flagId) await db.featureFlag.deleteMany({ where: { id: flagId } });
    if (broadcastId) await db.adminBroadcast.deleteMany({ where: { id: broadcastId } });
    await db.story.deleteMany({ where: { id: story.id } });
    await db.feedbackReport.deleteMany({ where: { id: report.id } });
    await db.adminAudit.updateMany({
      where: { targetType: 'users', targetId: target.id },
      data: { targetId: null },
    });
    await db.user.deleteMany({ where: { id: target.id } });
  }
}
