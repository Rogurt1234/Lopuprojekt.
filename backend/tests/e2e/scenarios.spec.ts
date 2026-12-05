import { test, expect, type BrowserContext } from '@playwright/test';
import { endpoints } from '../../src/api/schemas.js';
import {
  developmentScenarioIds,
  type DevelopmentScenario,
} from '../../src/api/development-types.js';
import { auditScenarioSchema } from '../../scripts/lib/audit-development.js';
import { CANONICAL_JSON } from '../../src/api/conventions/representation.js';

let cookies: Awaited<ReturnType<BrowserContext['cookies']>> = [];
const probes: Record<DevelopmentScenario, string> = {
  empty: '/news?limit=5',
  stale: '/weather?city=tallinn',
  'error-upstream': '/weather?city=tallinn',
  'error-not-configured': '/weather?city=tallinn',
  slow: '/weather?city=tallinn',
  'breaking-news': '/events',
  'negative-prices': '/electricity',
  'no-tomorrow-prices': '/electricity?day=tomorrow',
  'offline-device': '/me/devices',
  'subscription-lapsed': '/demo/catalog',
  'night-mode': '/devices/fixture-wall-display/display-settings',
};
test.beforeAll(async ({ playwright, baseURL }) => {
  const request = await playwright.request.newContext({ baseURL });
  try {
    const login = await request.post('/api/v1/auth/login', {
      headers: { Origin: 'http://127.0.0.1:4180' },
      data: { email: 'mari@hommik.example', password: 'Hommik-demo-2026!' },
    });
    expect(login.status(), await login.text()).toBe(200);
    cookies = (await request.storageState()).cookies;
  } finally {
    await request.dispose();
  }
});

for (const scenario of developmentScenarioIds) {
  test(`demo browser proxy carries ${scenario} and validates both JSON representations`, async ({
    page,
    context,
  }) => {
    await context.addCookies(cookies);
    await context.setExtraHTTPHeaders({ 'X-Hommik-Scenario': scenario });
    await page.goto('/uudised');
    await expect(page.locator('#main')).toBeVisible();
    const path = probes[scenario];
    const declaration = path.split('?')[0]!.replace('/fixture-wall-display/', '/:id/');
    const endpoint = endpoints.find((row) => row.method === 'get' && row.path === declaration)!;
    expect(endpoint).toBeDefined();
    for (const canonical of [false, true]) {
      const result = await page.evaluate(
        async ({ path, accept, clock }) => {
          const started = performance.now();
          const response = await fetch('/api/v1' + path, {
            headers: { Accept: accept, ...(clock ? { 'X-Hommik-Now': clock } : {}) },
          });
          return {
            status: response.status,
            body: (await response.json()) as unknown,
            scenario: response.headers.get('x-hommik-scenario'),
            elapsed: performance.now() - started,
          };
        },
        {
          path,
          accept: canonical ? CANONICAL_JSON : 'application/json',
          clock:
            scenario === 'negative-prices' || scenario === 'no-tomorrow-prices'
              ? '2026-12-24T16:30:00+02:00'
              : null,
        },
      );
      expect(result.scenario).toBe(scenario);
      expect(result.status).toBe(scenario.startsWith('error-') ? 503 : 200);
      auditScenarioSchema(endpoint, scenario, canonical, result.status).parse(result.body);
      if (scenario === 'slow') expect(result.elapsed).toBeGreaterThanOrEqual(2950);
      if (canonical) continue;
      expectScenario(scenario, result.body);
    }
    await context.setExtraHTTPHeaders({});
    const ordinary = await page.request.get('/api/v1/news?limit=1');
    expect(ordinary.status()).toBe(200);
    expect(ordinary.headers()['x-hommik-scenario']).toBeUndefined();
    expect(((await ordinary.json()) as { items: unknown[] }).items.length).toBeGreaterThan(0);
  });
}
function expectScenario(scenario: DevelopmentScenario, value: unknown) {
  const body = value as Record<string, unknown>;
  if (scenario === 'empty') expect(body).toMatchObject({ items: [], nextCursor: null });
  if (scenario === 'stale') expect(body.stale).toBe(true);
  if (scenario === 'no-tomorrow-prices')
    expect(body).toMatchObject({ available: false, prices: [] });
  if (scenario === 'negative-prices') {
    const prices = body.prices as { spotCentsKwh: number }[];
    expect(prices.length).toBeGreaterThan(0);
    expect(prices.every((slot) => slot.spotCentsKwh === -5)).toBe(true);
  }
  if (scenario === 'breaking-news') {
    expect(JSON.stringify(body)).toContain('"isBreaking":true');
    expect(JSON.stringify(body)).toContain('"importance":95');
  }
  if (scenario === 'offline-device') {
    const devices = body.devices as { id: string; offline: boolean }[];
    expect(devices.find((device) => device.id === 'fixture-wall-display')?.offline).toBe(true);
  }
  if (scenario === 'subscription-lapsed') {
    const items = body.items as {
      id: string;
      data: { status?: string; nextBillingAt?: string | null };
    }[];
    expect(items.find((item) => item.id === 'billing.subscription')?.data).toMatchObject({
      status: 'lapsed',
      nextBillingAt: null,
    });
  }
  if (scenario === 'night-mode') expect(JSON.stringify(body)).toContain('"brightness":10');
}
