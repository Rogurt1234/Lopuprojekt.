import { afterEach, beforeEach, expect, it } from 'vitest';
import { config } from '../src/config.js';
import { scenarioRead, scenarioResourceRead } from '../src/mocks/scenarios.js';
import {
  canonicalModel,
  canonicalErrorSchema,
  supportsCanonical,
} from '../src/api/conventions/representation.js';
import { canonicalExamples } from '../src/api/conventions/openapi.js';
import { apiExamples, exampleKey } from '../src/api/examples.js';
import { endpoints, errorResponseSchema, openApiDocument } from '../src/api/schemas.js';
import { developmentScenarioIds, type DevelopmentScenario } from '../src/api/development-types.js';
import { developmentPolicy, assertDevelopmentPolicies } from '../src/api/development-policy.js';
import { articleSchema } from '../src/api/article.js';
import { NEWS_CATEGORIES } from '../src/lib/news-categories.js';
import { streamSchemas } from '../src/api/v3-schemas.js';
import { finalSlotSchema } from '../src/api/energy-types.js';
import fixture from '../src/mocks/data/v30-scenarios.json' with { type: 'json' };
import v7 from '../src/mocks/data/v7.json' with { type: 'json' };
import resources from '../src/mocks/data/v30-scenario-resources.json' with { type: 'json' };
const initial = { MOCK_MODE: config.MOCK_MODE, NODE_ENV: config.NODE_ENV };
beforeEach(() => {
  config.MOCK_MODE = true;
  config.NODE_ENV = 'test';
});
afterEach(() => Object.assign(config, initial));
const endpoint = (key: string) => endpoints.find((row) => exampleKey(row) === key)!;
const sample = (key: string) => structuredClone(apiExamples.responses[key]);
it('covers every OpenAPI operation with the committed policy matrix', () => {
  const paths = openApiDocument().paths;
  assertDevelopmentPolicies(paths);
  expect(() =>
    assertDevelopmentPolicies({ ...paths, '/api/v1/undocumented-operation': { get: {} } }),
  ).toThrow('coverage drift');
});
const scenarioEndpoints =
  process.env.HOMMIK_TEST_TIER === 'slow'
    ? endpoints
    : [
        ...new Set(fixture.cases.map((entry) => endpoint(entry.operation))),
        endpoint('POST /auth/register'),
      ];
it.each(
  scenarioEndpoints.flatMap((row) =>
    (process.env.HOMMIK_TEST_TIER === 'slow'
      ? developmentScenarioIds
      : [
          ...new Set([
            ...fixture.cases
              .filter((entry) => entry.operation === exampleKey(row))
              .map((entry) => entry.scenario as DevelopmentScenario),
            'empty' as const,
          ]),
        ]
    ).map((scenario) => ({ row, scenario, key: exampleKey(row) })),
  ),
)('$scenario keeps $key within its published schema', ({ row, scenario, key }) => {
  const body = apiExamples.responses[key];
  const before = JSON.stringify(body);
  const response = scenarioRead(row, scenario, body, Date.parse('2026-12-04T20:00:00Z'));
  if (response.status) errorResponseSchema.parse(response.body);
  else row.response?.parse(response.body);
  expect(JSON.stringify(body)).toBe(before);
  if (
    row.method !== 'get' ||
    !developmentPolicy(row.method, row.path)?.scenarios.includes(scenario)
  )
    expect(response.body).toBe(body);
});
it('validates all eleven exact native fixtures and four stream fixture states', () => {
  expect(new Set(fixture.cases.map((row) => row.scenario))).toEqual(
    new Set(developmentScenarioIds),
  );
  for (const row of fixture.cases) {
    (row.status >= 400 ? errorResponseSchema : endpoint(row.operation).response!).parse(
      row.response,
    );
  }
  for (const frames of Object.values(fixture.streams))
    for (const frame of frames)
      streamSchemas[frame.type as keyof typeof streamSchemas].parse(frame.payload);
});
it.each(
  scenarioEndpoints
    .filter(supportsCanonical)
    .flatMap((row) =>
      (process.env.HOMMIK_TEST_TIER === 'slow'
        ? developmentScenarioIds
        : developmentScenarioIds.filter((scenario) =>
            resources.cases.some(
              (entry) => entry.operation === exampleKey(row) && entry.scenario === scenario,
            ),
          )
      ).map((scenario) => ({ row, scenario, key: exampleKey(row) })),
    ),
)('$scenario keeps canonical $key within its published schema', ({ row, scenario, key }) => {
  const body = canonicalExamples[key];
  const before = JSON.stringify(body);
  const response = scenarioResourceRead(
    row,
    scenario,
    body,
    apiExamples.responses[key],
    Date.parse('2026-12-04T20:00:00Z'),
  );
  (response.status ? canonicalErrorSchema : canonicalModel(row).schema).parse(response.body);
  expect(JSON.stringify(body)).toBe(before);
});
it.each(
  resources.cases.filter(
    (row) => !['slow', 'negative-prices', 'no-tomorrow-prices'].includes(row.scenario),
  ),
)('preserves the exact canonical $scenario example on reapplication', (entry) => {
  const row = endpoint(entry.operation);
  const native = fixture.cases.find(
    (item) => item.operation === entry.operation && item.scenario === entry.scenario,
  )!.response;
  const response = scenarioResourceRead(
    row,
    entry.scenario as DevelopmentScenario,
    entry.response,
    native,
    Date.parse('2026-12-04T20:00:00Z'),
  );
  expect(response.body).toEqual(entry.response);
});
it('empties a populated news page without retaining a cursor or mutating the source', () => {
  const article = articleSchema.parse({
    id: 'test-article',
    title: 'Synthetic test headline',
    summary: 'Synthetic test summary.',
    url: 'https://example.test/article',
    source: 'err-news',
    sourceName: 'ERR',
    topic: null,
    publishedAt: '2026-12-04T18:00:00Z',
    publishedAtEstimated: false,
    imageUrl: null,
    saved: false,
    region: 'world',
    category: NEWS_CATEGORIES[0],
    storyId: null,
    countries: [],
    primaryCountry: null,
    mentionedCountries: [],
    location: null,
  });
  const body = {
    items: [article],
    nextCursor: 'opaque-test-cursor',
    updatedAt: '2026-12-04T20:00:00Z',
    stale: false,
  };
  const response = scenarioRead(endpoint('GET /news'), 'empty', body);
  expect(response.body).toEqual({ ...body, items: [], nextCursor: null });
  expect(body.items).toHaveLength(1);
  expect(body.nextCursor).toBe('opaque-test-cursor');
});
it('marks stale without replacing observations or source timestamps', () => {
  const before = sample('GET /weather');
  const response = scenarioRead(endpoint('GET /weather'), 'stale', before);
  expect(response.body).toEqual({ ...(before as object), stale: true });
  expect(response.body).not.toBe(before);
});
it('preserves ownership/generation and settings revisions in device previews', () => {
  const offline = scenarioRead(
    endpoint('GET /devices/:id/status'),
    'offline-device',
    v7.status,
    Date.parse('2026-12-04T20:00:00Z'),
  );
  expect(offline.body).toEqual(
    fixture.cases.find((row) => row.scenario === 'offline-device')!.response,
  );
  const night = scenarioRead(
    endpoint('GET /devices/:id/display-settings'),
    'night-mode',
    v7.settings,
  );
  expect(night.body).toEqual(fixture.cases.find((row) => row.scenario === 'night-mode')!.response);
});
it('keeps unavailable billing capability metadata in the lapsed preview', () => {
  const original = sample('GET /demo/catalog');
  const response = scenarioRead(endpoint('GET /demo/catalog'), 'subscription-lapsed', original);
  expect(response.body).toEqual(
    fixture.cases.find((row) => row.scenario === 'subscription-lapsed')!.response,
  );
});
it.each(['real', 'production'] as const)('never applies a view in %s mode', (mode) => {
  if (mode === 'real') config.MOCK_MODE = false;
  else config.NODE_ENV = 'production';
  const row = endpoint('GET /weather'),
    body = sample('GET /weather');
  for (const scenario of developmentScenarioIds)
    expect(scenarioRead(row, scenario, body).body).toBe(body);
});
it.each(
  fixture.cases.filter((row) =>
    [
      'empty',
      'stale',
      'error-upstream',
      'error-not-configured',
      'breaking-news',
      'offline-device',
      'subscription-lapsed',
      'night-mode',
    ].includes(row.scenario),
  ),
)('keeps the declared $scenario example stable on reapplication', (entry) => {
  const response = scenarioRead(
    endpoint(entry.operation),
    entry.scenario as DevelopmentScenario,
    entry.response,
    Date.parse('2026-12-04T20:00:00Z'),
  );
  expect(response.body).toEqual(entry.response);
});
it('documents a negative spot fixture whose dated component sum remains positive', () => {
  const entry = fixture.cases.find((row) => row.scenario === 'negative-prices')!;
  const prices = (entry.response as { prices: unknown[] }).prices;
  const slot = finalSlotSchema.parse(prices[0]);
  expect(slot.spotCentsKwh).toBe(-5);
  expect(slot.breakdown.vat).toBeCloseTo(0.78024, 8);
  expect(slot.finalCentsKwh).toBeCloseTo(4.03124, 8);
});
