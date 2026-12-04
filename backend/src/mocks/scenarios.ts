import { DateTime } from 'luxon';
import type { Endpoint } from '../api/schemas.js';
import type { DevelopmentScenario } from '../api/development-types.js';
import { developmentPolicy } from '../api/development-policy.js';
import { developmentClockEnabled } from '../lib/development-clock.js';
import fixture from './data/v30-scenarios.json' with { type: 'json' };
const object = (value: unknown): value is Record<string, unknown> =>
  value !== null && typeof value === 'object' && !Array.isArray(value);
function walk(
  value: unknown,
  visit: (row: Record<string, unknown>) => void,
  seen = new Set<object>(),
) {
  if (!value || typeof value !== 'object' || seen.has(value)) return;
  seen.add(value);
  if (object(value)) visit(value);
  for (const child of Object.values(value)) walk(child, visit, seen);
}
function emptyCollections(body: Record<string, unknown>, fields: string[]) {
  if (
    fields.includes('slots') &&
    Array.isArray(body.slots) &&
    Array.isArray(body.missingDates) &&
    typeof body.timezone === 'string'
  ) {
    const timezone = body.timezone;
    body.missingDates = [
      ...new Set([
        ...body.missingDates,
        ...body.slots.flatMap((slot) => {
          if (!object(slot) || typeof slot.from !== 'string') return [];
          const date = DateTime.fromISO(slot.from, { zone: timezone }).toISODate();
          return date ? [date] : [];
        }),
      ]),
    ].sort();
    if ('engine' in body) body.engine = 'unavailable';
    if ('resolutionMinutes' in body) body.resolutionMinutes = null;
  }
  for (const field of fields) if (Array.isArray(body[field])) body[field] = [];
  if ('nextCursor' in body) body.nextCursor = null;
  for (const field of ['total', 'unreadCount', 'count', 'totalCount'])
    if (typeof body[field] === 'number') body[field] = 0;
  if ('available' in body) body.available = false;
  if (fields.includes('prices')) {
    if ('current' in body) body.current = null;
    if ('cheapestWindow' in body) body.cheapestWindow = null;
  }
  if (object(body.groups))
    for (const group of Object.values(body.groups))
      if (object(group) && Array.isArray(group.items))
        Object.assign(group, { items: [], total: 0, totalExact: true, match: 'none' });
}
export function scenarioRead(
  endpoint: Endpoint,
  scenario: DevelopmentScenario,
  original: unknown,
  now = Date.now(),
): { body: unknown; status?: 503 } {
  const policy = developmentPolicy(endpoint.method, endpoint.path);
  if (
    !developmentClockEnabled() ||
    endpoint.method !== 'get' ||
    !policy?.scenarios.includes(scenario) ||
    !endpoint.response
  )
    return { body: original };
  if (scenario === 'error-upstream' || scenario === 'error-not-configured')
    return {
      status: 503,
      body: {
        error: {
          code: scenario === 'error-upstream' ? 'UPSTREAM_UNAVAILABLE' : 'NOT_CONFIGURED',
          message: 'The data provider is currently unavailable.',
        },
      },
    };
  if (!object(original) || ['slow', 'negative-prices', 'no-tomorrow-prices'].includes(scenario))
    return { body: original };
  const body = structuredClone(original);
  if (scenario === 'empty') emptyCollections(body, policy.emptyFields);
  if (scenario === 'stale') {
    if (typeof body.stale === 'boolean') body.stale = true;
    if (object(body.sections))
      for (const section of Object.values(body.sections))
        if (object(section) && section.status === 'ok') {
          section.status = 'stale';
          if (object(section.data) && typeof section.data.stale === 'boolean')
            section.data.stale = true;
        }
  }
  if (scenario === 'breaking-news') {
    let selected: string | null = null;
    walk(body, (row) => {
      if (typeof row.isBreaking !== 'boolean' || typeof row.importance !== 'number') return;
      const key =
        typeof row.id === 'string' ? row.id : typeof row.eventId === 'string' ? row.eventId : null;
      if (selected !== null && selected !== key) return;
      selected = key ?? '';
      row.isBreaking = true;
      row.importance = fixture.settings.breakingImportance;
    });
  }
  if (scenario === 'offline-device')
    walk(body, (row) => {
      if (
        typeof row.id === 'string' &&
        typeof row.paired === 'boolean' &&
        typeof row.offline === 'boolean' &&
        'lastSeenAt' in row &&
        object(row.displaySettings)
      ) {
        row.offline = true;
        row.lastSeenAt = new Date(now - fixture.settings.offlineAfterMinutes * 60000).toISOString();
      }
    });
  if (scenario === 'night-mode')
    walk(body, (row) => {
      if (!object(row.nightMode) || typeof row.dayBrightness !== 'number') return;
      Object.assign(row.nightMode, {
        enabled: true,
        from: '00:00',
        to: '23:59',
        behaviour: 'dim',
        brightness: fixture.settings.nightBrightness,
      });
      row.dayBrightness = fixture.settings.nightBrightness;
    });
  if (scenario === 'subscription-lapsed' && Array.isArray(body.items))
    for (const item of body.items)
      if (object(item) && item.id === 'billing.subscription' && object(item.data))
        Object.assign(item.data, { status: 'lapsed', nextBillingAt: null });
  endpoint.response.parse(body);
  return { body };
}
