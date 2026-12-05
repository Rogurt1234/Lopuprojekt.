import { expect, it } from 'vitest';
import { developmentPolicyForPath } from '../src/api/development-policy.js';
import policies from '../src/api/development-policies.json' with { type: 'json' };
import fixture from '../src/mocks/data/v30-scenario-routing.json' with { type: 'json' };
it.each(fixture.cases)('resolves $path to its own policy', ({ path, operation }) =>
  expect(developmentPolicyForPath('GET', path)?.operation ?? null).toBe(operation),
);
it.each(policies.operations)('keeps policy resolution faithful for $operation', ({ operation }) => {
  const [method, path] = operation.split(' ');
  expect(
    developmentPolicyForPath(method!, path!.replace(/\{[A-Za-z][A-Za-z0-9_]*\}/g, 'mock-id'))
      ?.operation,
  ).toBe(operation);
});
