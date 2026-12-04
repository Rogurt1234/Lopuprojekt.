import { randomBytes, randomUUID } from 'node:crypto';
import { DateTime } from 'luxon';
import { z } from 'zod';
import { db } from '../src/db/client.js';
import { config } from '../src/config.js';
import { errorResponseSchema } from '../src/api/schemas.js';
import { calendarProviderAvailable } from '../src/services/calendars/credentials.js';
type Call = (
  method: string,
  path: string,
  body?: unknown,
  expected?: number,
  schema?: z.ZodType,
  note?: string,
  headers?: Record<string, string>,
) => Promise<unknown>;
export async function auditHouseholds({
  call,
  responseFor,
  userId,
}: {
  call: Call;
  responseFor: (method: string, path: string) => z.ZodType | undefined;
  userId: string;
}) {
  if (config.SMTP_HOST || config.VAPID_PRIVATE_KEY)
    throw new Error('Audit requires outbound delivery disabled.');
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
    idOf = (body: unknown, key: string) =>
      z.object({ [key]: z.object({ id: z.string() }) }).parse(body)[key]!.id;
  const group = idOf(
    await invoke('POST', '/me/households', '/me/households', { name: 'Audit household' }, 201),
    'household',
  );
  const base = '/households/' + group,
    templ = '/households/:id';
  let deviceId: string | null = null,
    calendarId: string | null = null;
  try {
    await invoke('GET', '/me/households');
    await invoke('GET', base, templ);
    await invoke('PATCH', base, templ, { name: 'Audit shared space' });
    await invoke('GET', base + '/space', templ + '/space');
    await invoke('GET', base + '/invites', templ + '/invites');
    const verified = await db.user.findUniqueOrThrow({
      where: { id: userId },
      select: { emailVerified: true },
    });
    await invoke(
      'POST',
      base + '/invites',
      templ + '/invites',
      { email: 'unreachable-' + randomBytes(8).toString('hex') + '@hommik.invalid' },
      verified.emailVerified ? (config.MOCK_MODE ? 202 : 503) : 403,
      undefined,
      config.MOCK_MODE
        ? 'Mock-only queued invitation; no external email delivery.'
        : 'Configuration guard only; outbound household email is not qualified by this audit.',
    );
    await invoke(
      'DELETE',
      base + '/invites/missing',
      templ + '/invites/:inviteId',
      undefined,
      204,
      undefined,
      'Revoking an absent invitation is idempotent.',
    );
    await invoke(
      'POST',
      '/me/household-invites/accept',
      '/me/household-invites/accept',
      { token: '0'.repeat(64) },
      verified.emailVerified ? 404 : 403,
    );
    await invoke(
      'POST',
      base + '/transfer',
      templ + '/transfer',
      { userId: 'missing-member' },
      400,
    );
    await invoke('DELETE', base + '/members/missing', templ + '/members/:userId', undefined, 404);
    const list = idOf(
      await invoke(
        'POST',
        base + '/lists',
        templ + '/lists',
        { name: 'Audit list', kind: 'shopping' },
        201,
      ),
      'list',
    );
    await invoke('PATCH', base + '/lists/' + list, templ + '/lists/:listId', {
      name: 'Audit renamed',
      version: 1,
    });
    const item = idOf(
      await invoke(
        'POST',
        base + '/lists/' + list + '/items',
        templ + '/lists/:listId/items',
        { text: 'Audit item', quantity: '1' },
        201,
      ),
      'item',
    );
    await invoke(
      'PATCH',
      base + '/lists/' + list + '/items/' + item,
      templ + '/lists/:listId/items/:itemId',
      { version: 1, done: true },
    );
    const note = idOf(
      await invoke(
        'POST',
        base + '/notes',
        templ + '/notes',
        { text: 'Audit note', pinned: false },
        201,
      ),
      'note',
    );
    await invoke('PATCH', base + '/notes/' + note, templ + '/notes/:noteId', {
      version: 1,
      pinned: true,
    });
    const reminder = idOf(
      await invoke(
        'POST',
        base + '/reminders',
        templ + '/reminders',
        {
          title: 'Audit disabled reminder',
          enabled: false,
          schedule: {
            startDate: DateTime.now().setZone('Europe/Tallinn').toISODate(),
            time: '08:00',
            timezone: 'Europe/Tallinn',
            repeat: 'daily',
            weekdays: [],
            monthDay: null,
          },
        },
        201,
      ),
      'reminder',
    );
    await invoke('PATCH', base + '/reminders/' + reminder, templ + '/reminders/:reminderId', {
      version: 1,
      title: 'Audit reminder renamed',
    });
    await invoke(
      'POST',
      base + '/notices/missing/read',
      templ + '/notices/:noticeId/read',
      {},
      404,
    );
    const registration = z
        .object({ deviceId: z.string(), deviceToken: z.string() })
        .parse(
          await invoke(
            'POST',
            '/devices/register',
            '/devices/register',
            { hardwareSerial: 'audit-family-' + randomBytes(8).toString('hex') },
            201,
          ),
        ),
      headers = { Authorization: 'Bearer ' + registration.deviceToken };
    deviceId = registration.deviceId;
    const pairing = z
      .object({ code: z.string() })
      .parse(
        await invoke('POST', '/devices/pairing-code', '/devices/pairing-code', {}, 200, headers),
      );
    await invoke('POST', '/devices/pair', '/devices/pair', { code: pairing.code });
    await invoke('PUT', base + '/devices/' + deviceId, templ + '/devices/:deviceId', {});
    await invoke(
      'GET',
      '/devices/' + deviceId + '/household',
      '/devices/:id/household',
      undefined,
      200,
      headers,
    );
    await invoke(
      'GET',
      '/devices/' + deviceId + '/agenda',
      '/devices/:id/agenda',
      undefined,
      200,
      headers,
    );
    await invoke(
      'POST',
      '/devices/' + deviceId + '/household/actions',
      '/devices/:id/household/actions',
      { kind: 'item.update', listId: list, itemId: item, version: 2, done: false },
      200,
      headers,
    );
    await invoke(
      'DELETE',
      base + '/devices/' + deviceId,
      templ + '/devices/:deviceId',
      undefined,
      204,
    );
    await invoke('GET', '/parcels/carriers');
    await invoke('GET', '/me/parcels');
    const parcel = idOf(
      await invoke(
        'POST',
        '/me/parcels',
        '/me/parcels',
        {
          carrier: 'omniva',
          label: 'Audit manual bookmark',
          trackingCode: 'AUDIT' + randomBytes(6).toString('hex'),
          householdId: group,
        },
        201,
      ),
      'parcel',
    );
    await invoke('DELETE', '/me/parcels/' + parcel, '/me/parcels/:id', undefined, 204);
    await invoke('GET', '/me/calendars/connections');
    await invoke('GET', '/me/agenda');
    const calendar = await invoke(
      'POST',
      '/me/calendars/ics',
      '/me/calendars/ics',
      {
        name: 'Audit official public ICS',
        url: 'https://www.gov.uk/bank-holidays/england-and-wales.ics',
        color: '#123456',
      },
      calendarProviderAvailable('ics') ? 201 : 503,
      undefined,
      'Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback.',
    );
    const parsed = z.object({ connection: z.object({ id: z.string() }) }).safeParse(calendar);
    if (parsed.success) {
      calendarId = parsed.data.connection.id;
      await invoke('GET', '/me/agenda?date=2026-12-25&days=7', '/me/agenda');
      await invoke(
        'PATCH',
        '/me/calendars/connections/' + calendarId,
        '/me/calendars/connections/:id',
        { name: 'Audit ICS renamed' },
      );
    } else
      await invoke(
        'PATCH',
        '/me/calendars/connections/missing',
        '/me/calendars/connections/:id',
        { name: 'Audit' },
        404,
      );
    await invoke(
      'POST',
      '/me/calendars/connections/' + (calendarId ?? 'missing') + '/events',
      '/me/calendars/connections/:id/events',
      {
        requestId: randomUUID(),
        title: 'Audit never creates upstream events',
        from: new Date().toISOString(),
        to: new Date(Date.now() + 3600000).toISOString(),
      },
      config.CALENDAR_WRITES_ENABLED ? (calendarId ? 403 : 404) : 503,
    );
    for (const provider of ['google', 'outlook'] as const) {
      if (calendarProviderAvailable(provider))
        await invoke(
          'POST',
          '/me/calendars/oauth/' + provider + '/start',
          '/me/calendars/oauth/:provider/start',
          { name: 'Audit OAuth guard', color: '#123456' },
          200,
          undefined,
          'Authorization URL only; no provider consent or live account access is claimed.',
        );
      else
        await invoke(
          'POST',
          '/me/calendars/oauth/' + provider + '/start',
          '/me/calendars/oauth/:provider/start',
          { name: 'Audit OAuth guard', color: '#123456' },
          503,
          undefined,
          'Provider credentials absent; explicit configuration error, no fixture substitute.',
        );
      await invoke(
        'POST',
        '/me/calendars/oauth/' + provider + '/complete',
        '/me/calendars/oauth/:provider/complete',
        { code: 'audit-invalid-code', state: '0'.repeat(64) },
        409,
        undefined,
        'Single-use state rejection; authenticated provider interoperability remains unverified.',
      );
    }
    await invoke(
      'DELETE',
      '/me/calendars/connections/' + (calendarId ?? 'missing'),
      '/me/calendars/connections/:id',
      undefined,
      calendarId ? 204 : 404,
    );
    calendarId = null;
    await invoke(
      'DELETE',
      base + '/lists/' + list + '/items/' + item,
      templ + '/lists/:listId/items/:itemId',
      undefined,
      204,
    );
    await invoke('DELETE', base + '/lists/' + list, templ + '/lists/:listId', undefined, 204);
    await invoke('DELETE', base + '/notes/' + note, templ + '/notes/:noteId', undefined, 204);
    await invoke(
      'DELETE',
      base + '/reminders/' + reminder,
      templ + '/reminders/:reminderId',
      undefined,
      204,
    );
    await invoke('DELETE', base, templ, undefined, 204);
  } finally {
    if (calendarId) await db.calendarConnection.deleteMany({ where: { id: calendarId, userId } });
    if (deviceId) await db.device.deleteMany({ where: { id: deviceId, ownerId: userId } });
    await db.household.deleteMany({ where: { id: group, ownerId: userId } });
  }
}
