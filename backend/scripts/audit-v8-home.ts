import { randomUUID, randomBytes } from 'node:crypto';
import { z } from 'zod';
import { db } from '../src/db/client.js';
import { errorResponseSchema } from '../src/api/schemas.js';
import { integrationEncryptionAvailable } from '../src/services/integration-crypto.js';
type Call = (
  method: string,
  path: string,
  body?: unknown,
  expected?: number,
  schema?: z.ZodType,
  note?: string,
  headers?: Record<string, string>,
) => Promise<unknown>;
export async function auditHome({
  call,
  responseFor,
}: {
  call: Call;
  responseFor: (method: string, path: string) => z.ZodType | undefined;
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
  const registration = z
      .object({ deviceId: z.string(), deviceToken: z.string() })
      .parse(
        await invoke(
          'POST',
          '/devices/register',
          '/devices/register',
          { hardwareSerial: 'audit-home-' + randomBytes(8).toString('hex') },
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
    for (const path of [
      '/me/integrations',
      '/me/integrations/homeassistant',
      '/me/integrations/homeassistant/entities',
      '/me/integrations/indoor',
      '/me/integrations/shelly',
      '/me/automations',
      '/me/automations/savings',
    ])
      await invoke('GET', path);
    const configured = integrationEncryptionAvailable(),
      expected = configured ? 200 : 503,
      unconfigured =
        'No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability.';
    const connected = await invoke(
      'PUT',
      '/me/integrations/homeassistant',
      '/me/integrations/homeassistant',
      {
        url: 'http://192.168.254.254:8123/',
        transport: 'agent',
        deviceId: id,
        token: 'audit-never-valid-credential',
      },
      expected,
      undefined,
      'Audit-owned, offline bridge; queues only. No LAN call or fabricated observation.',
    );
    const record = z
      .object({ integration: z.object({ id: z.string() }), action: z.object({ id: z.string() }) })
      .safeParse(connected);
    const shelly = await invoke(
      'POST',
      '/me/integrations/shelly',
      '/me/integrations/shelly',
      { deviceId: id, url: 'http://192.168.254.253/', name: 'Audit pending connection' },
      configured ? 201 : 503,
      undefined,
      'Pending connection on the audit-owned offline bridge; no device state is invented.',
    );
    const plug = z
        .object({ integration: z.object({ id: z.string() }), action: z.object({ id: z.string() }) })
        .safeParse(shelly),
      plugId = plug.success ? plug.data.integration.id : 'audit-missing';
    await invoke(
      'GET',
      '/me/integrations/shelly/' + plugId,
      '/me/integrations/shelly/:id',
      undefined,
      plug.success ? 200 : 404,
      undefined,
      plug.success ? 'Pending connection; empty observed state.' : unconfigured,
    );
    await invoke(
      'GET',
      '/me/integrations/actions/' + (record.success ? record.data.action.id : 'audit-missing'),
      '/me/integrations/actions/:id',
      undefined,
      record.success ? 200 : 404,
      undefined,
      record.success ? 'Queued; no hardware observation.' : unconfigured,
    );
    const control = { requestId: randomUUID(), entityId: 'switch.boiler', action: 'on' };
    await invoke(
      'POST',
      '/me/integrations/homeassistant/services',
      '/me/integrations/homeassistant/services',
      control,
      record.success ? 409 : 404,
      undefined,
      unconfigured,
    );
    await invoke(
      'POST',
      '/me/integrations/shelly/' + plugId + '/switch',
      '/me/integrations/shelly/:id/switch',
      { ...control, requestId: randomUUID(), entityId: 'switch:0' },
      plug.success ? 409 : 404,
      undefined,
      unconfigured,
    );
    await invoke(
      'POST',
      '/me/automations',
      '/me/automations',
      {
        integrationId: record.success ? record.data.integration.id : 'audit-missing',
        entityId: 'switch.boiler',
        name: 'Audit guard',
        kind: 'cheapest_hours',
        params: { hours: 4, powerKw: 2 },
      },
      record.success ? 409 : 404,
      undefined,
      unconfigured,
    );
    for (const [method, path, body] of [
      ['GET', '', ''],
      ['PATCH', '', { name: 'Unavailable load' }],
      ['GET', '/schedule', ''],
      ['POST', '/override', { mode: 'auto' }],
      ['GET', '/actions', ''],
      ['DELETE', '', ''],
    ] as const)
      await invoke(
        method,
        '/me/automations/audit-missing' + path,
        '/me/automations/:id' + path,
        typeof body === 'object' ? body : undefined,
        404,
        undefined,
        unconfigured,
      );
    await invoke('GET', '/devices/' + id + '/home', '/devices/:id/home', undefined, 200, headers);
    await invoke(
      'POST',
      '/devices/' + id + '/home/actions',
      '/devices/:id/home/actions',
      {
        ...control,
        requestId: randomUUID(),
        integrationId: record.success ? record.data.integration.id : 'audit-missing',
      },
      record.success ? 409 : 404,
      headers,
      unconfigured,
    );
    await invoke(
      'POST',
      '/devices/' + id + '/automations/audit-missing/override',
      '/devices/:id/automations/:ruleId/override',
      { mode: 'auto' },
      404,
      headers,
      unconfigured,
    );
    await invoke(
      'POST',
      '/me/integrations/shelly/discover',
      '/me/integrations/shelly/discover',
      { deviceId: id },
      configured ? 202 : 503,
      undefined,
      'Discovery is queued for an offline audit bridge; no LAN scan is run.',
    );
    await invoke(
      'POST',
      '/devices/' + id + '/home-commands/claim',
      '/devices/:id/home-commands/claim',
      {},
      200,
      headers,
      'Claims schema/ownership only; audit never executes a hardware command.',
    );
    await invoke(
      'POST',
      '/devices/' + id + '/home-commands/audit-missing/result',
      '/devices/:id/home-commands/:commandId/result',
      { claimToken: randomUUID(), success: false, errorCode: 'HOME_PROVIDER_UNAVAILABLE' },
      404,
      headers,
      unconfigured,
    );
    await invoke(
      'DELETE',
      '/me/integrations/shelly/' + plugId,
      '/me/integrations/shelly/:id',
      undefined,
      plug.success ? 204 : 404,
      undefined,
      plug.success ? '' : 'Expected missing integration; encryption is unconfigured.',
    );
    await invoke(
      'DELETE',
      '/me/integrations/homeassistant',
      '/me/integrations/homeassistant',
      undefined,
      204,
    );
  } finally {
    await db.device.deleteMany({ where: { id } });
  }
}
