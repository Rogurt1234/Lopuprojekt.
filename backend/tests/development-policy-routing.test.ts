import { expect, it } from 'vitest';
import { developmentPolicyForPath } from '../src/api/development-policy.js';
import policies from '../src/api/development-policies.json' with { type: 'json' };
import fixture from '../src/mocks/data/v30-scenario-routing.json' with { type: 'json' };
it.each(fixture.cases)('resolves $path to its own policy', ({ path, operation }) =>
  expect(developmentPolicyForPath('GET', path)?.operation ?? null).toBe(operation),
);
it.each(fixture.sessionReads)(
  'keeps upstream errors away from local reads at $path',
  ({ path, scenarios, unchangedReason }) =>
    expect(developmentPolicyForPath('GET', path)).toMatchObject({ scenarios, unchangedReason }),
);
it.each(policies.operations)('keeps policy resolution faithful for $operation', ({ operation }) => {
  const [method, path] = operation.split(' ');
  expect(
    developmentPolicyForPath(method!, path!.replace(/\{[A-Za-z][A-Za-z0-9_]*\}/g, 'mock-id'))
      ?.operation,
  ).toBe(operation);
});
