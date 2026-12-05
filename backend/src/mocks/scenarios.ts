import { DateTime } from 'luxon';
import type { Endpoint } from '../api/schemas.js';
import type { DevelopmentScenario } from '../api/development-types.js';
import { developmentPolicy } from '../api/development-policy.js';
import { developmentClockEnabled } from '../lib/development-clock.js';
import fixture from './data/v30-scenarios.json' with { type: 'json' };
import { canonicalModel } from '../api/conventions/representation.js';
import { ZONE } from '../lib/time.js';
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
function emptyCollections(
  body: Record<string, unknown>,
  fields: string[],
  reference = body,
  canonical = false,
) {
  if (
    fields.includes('slots') &&
    Array.isArray(reference.slots) &&
    Array.isArray(body.missingDates)
  ) {
    const timezone = typeof reference.timezone === 'string' ? reference.timezone : ZONE;
    body.missingDates = [
      ...new Set([
        ...(Array.isArray(reference.missingDates) ? reference.missingDates : body.missingDates),
        ...reference.slots.flatMap((slot) => {
          if (!object(slot) || typeof slot.from !== 'string') return [];
          const date = DateTime.fromISO(slot.from, { zone: timezone }).toISODate();
          return date ? [date] : [];
        }),
      ]),
    ].sort();
    if ('engine' in body) body.engine = 'unavailable';
    if ('resolutionMinutes' in body) body.resolutionMinutes = null;
  }
  for (const field of fields) {
    if (Array.isArray(body[field])) body[field] = [];
    else if (object(body[field]) && Array.isArray(body[field].items)) {
      body[field].items = [];
      if ('nextCursor' in body[field]) body[field].nextCursor = null;
      if ('total' in body[field]) body[field].total = 0;
      const selection = body[field].selection;
      if (object(selection) && selection.kind === 'current-view') selection.size = 0;
    }
  }
  if (canonical && Array.isArray(body.items)) body.items = [];
  if ('nextCursor' in body) body.nextCursor = null;
  for (const field of ['total', 'unreadCount', 'count', 'totalCount'])
    if (typeof body[field] === 'number') body[field] = 0;
  if ('available' in body) body.available = false;
  if (
    fields.some((field) => ['slots', 'windows', 'days'].includes(field)) &&
    'forecastAvailable' in body
  )
    body.forecastAvailable = false;
  if (fields.includes('windows') && 'best' in body) body.best = null;
  if (fields.includes('prices')) {
    if ('current' in body) body.current = null;
    if ('cheapestWindow' in body) body.cheapestWindow = null;
  }
  if (object(body.groups))
    for (const group of Object.values(body.groups))
      if (object(group) && Array.isArray(group.items))
        Object.assign(group, { items: [], total: 0, totalExact: true, match: 'none' });
}
function mutateView(
  body: Record<string, unknown>,
  scenario: DevelopmentScenario,
  fields: string[],
  now: number,
  reference = body,
  canonical = false,
) {
  if (scenario === 'empty') emptyCollections(body, fields, reference, canonical);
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
}
function policyFor(endpoint: Endpoint, scenario: DevelopmentScenario) {
  const policy = developmentPolicy(endpoint.method, endpoint.path);
  return developmentClockEnabled() &&
    endpoint.method === 'get' &&
    endpoint.response &&
    policy?.scenarios.includes(scenario)
    ? policy
    : null;
}
function failure(scenario: DevelopmentScenario): { body: unknown; status: 503 } | null {
  return scenario === 'error-upstream' || scenario === 'error-not-configured'
    ? {
        status: 503,
        body: {
          error: {
            code: scenario === 'error-upstream' ? 'UPSTREAM_UNAVAILABLE' : 'NOT_CONFIGURED',
            message: 'The data provider is currently unavailable.',
          },
        },
      }
    : null;
}
export function scenarioRead(
  endpoint: Endpoint,
  scenario: DevelopmentScenario,
  original: unknown,
  now = Date.now(),
): { body: unknown; status?: 503 } {
  const policy = policyFor(endpoint, scenario);
  if (!policy) return { body: original };
  const error = failure(scenario);
  if (error) return error;
  if (!object(original) || ['slow', 'negative-prices', 'no-tomorrow-prices'].includes(scenario))
    return { body: original };
  const body = structuredClone(original);
  mutateView(
    body,
    scenario,
    endpoint.path === '/transport/departures' && Array.isArray(body.stops)
      ? ['stops']
      : policy.emptyFields,
    now,
  );
  endpoint.response!.parse(body);
  return { body };
}
export function scenarioResourceRead(
  endpoint: Endpoint,
  scenario: DevelopmentScenario,
  original: unknown,
  native: unknown,
  now = Date.now(),
): { body: unknown; status?: 503 } {
  const policy = policyFor(endpoint, scenario);
  if (!policy) return { body: original };
  const error = failure(scenario);
  if (error) return error;
  if (
    !object(original) ||
    !object(original.data) ||
    ['slow', 'negative-prices', 'no-tomorrow-prices'].includes(scenario)
  )
    return { body: original };
  const body = structuredClone(original);
  const data = body.data as Record<string, unknown>;
  mutateView(
    data,
    scenario,
    endpoint.path === '/transport/departures' && object(native) && Array.isArray(native.stops)
      ? ['stops']
      : policy.emptyFields,
    now,
    object(native) ? native : data,
    true,
  );
  if (scenario === 'stale') body.stale = true;
  canonicalModel(endpoint).schema.parse(body);
  return { body };
}
