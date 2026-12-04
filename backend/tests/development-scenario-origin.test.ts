import type { Request } from 'express';
import { afterEach, beforeEach, expect, it } from 'vitest';
import { config } from '../src/config.js';
import { requestContext } from '../src/lib/request-context.js';
import { scenarioStreamOrigin } from '../src/mocks/scenario-stream.js';
import {
  brokerStreamOrigin,
  matchesStreamOrigin,
  streamOrigin,
} from '../src/services/stream-origin.js';
const initial = { MOCK_MODE: config.MOCK_MODE, NODE_ENV: config.NODE_ENV };
beforeEach(() => {
  config.MOCK_MODE = true;
  config.NODE_ENV = 'test';
});
afterEach(() => Object.assign(config, initial));
const request = {
  user: { id: 'alice', email: 'alice@example.test', displayName: 'Alice' },
  device: { id: 'screen', ownerId: 'alice', generation: 1 },
} as Request;
const context = { requestId: 'scope-test', developmentScenario: 'stale' as const };
it('makes equivalent subscriptions stable and binds every identity, viewport and time dimension', () => {
  const origin = () => scenarioStreamOrigin(request, ['AAPL', 'MSFT'], undefined, 5);
  requestContext.run(context, () => {
    const base = origin();
    expect(base).toMatch(/^fixture:scenario:[a-f0-9]{64}$/);
    expect(scenarioStreamOrigin(request, ['MSFT', 'AAPL'], undefined, 5)).toBe(base);
    for (const patch of [
      { user: { ...request.user!, id: 'bob' } },
      { device: { ...request.device!, id: 'other' } },
      { device: { ...request.device!, ownerId: 'bob' } },
      { device: { ...request.device!, generation: 2 } },
    ])
      expect(
        scenarioStreamOrigin({ ...request, ...patch } as Request, ['AAPL', 'MSFT'], undefined, 5),
      ).not.toBe(base);
    expect(scenarioStreamOrigin(request, ['AAPL'], undefined, 5)).not.toBe(base);
    expect(scenarioStreamOrigin(request, ['AAPL', 'MSFT'], [20, 55, 30, 65], 5)).not.toBe(base);
    expect(scenarioStreamOrigin(request, ['AAPL', 'MSFT'], undefined, 4)).not.toBe(base);
    requestContext.run({ ...context, developmentScenario: 'empty' }, () =>
      expect(origin()).not.toBe(base),
    );
    requestContext.run({ ...context, developmentClock: Date.parse('2026-12-24T05:30:00Z') }, () =>
      expect(origin()).not.toBe(base),
    );
    requestContext.run({ ...context, calendar: { timezone: 'Pacific/Honolulu' } }, () =>
      expect(origin()).not.toBe(base),
    );
  });
});
it('excludes scenario rows from ordinary streams while allowing only the exact explicit scope', () => {
  requestContext.run(context, () => {
    const scope = scenarioStreamOrigin(request, ['AAPL'], undefined, 5)!;
    expect(matchesStreamOrigin(scope)).toBe(false);
    expect(matchesStreamOrigin(scope, scope)).toBe(true);
    expect(matchesStreamOrigin(scope + 'other', scope)).toBe(false);
    expect(matchesStreamOrigin('real', scope)).toBe(false);
    expect(matchesStreamOrigin('fixture', scope)).toBe(false);
    expect(streamOrigin()).toEqual({ origin: { in: ['real', 'fixture'] } });
    expect(brokerStreamOrigin()).toHaveProperty('OR');
  });
});
it.each(['real', 'production'] as const)(
  'cannot select or replay scoped fixtures in %s mode',
  (mode) => {
    requestContext.run(context, () => {
      const scope = scenarioStreamOrigin(request, ['AAPL'], undefined, 5)!;
      if (mode === 'real') config.MOCK_MODE = false;
      else config.NODE_ENV = 'production';
      expect(scenarioStreamOrigin(request, ['AAPL'], undefined, 5)).toBeNull();
      expect(matchesStreamOrigin(scope, scope)).toBe(false);
      expect(brokerStreamOrigin()).toEqual(streamOrigin());
      if (mode === 'production') expect(streamOrigin()).toEqual({ origin: 'real' });
    });
  },
);
