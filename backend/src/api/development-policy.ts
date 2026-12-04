import { z } from 'zod';
import table from './development-policies.json' with { type: 'json' };
import { compileEndpointMatcher } from './endpoint-matcher.js';
import {
  developmentPolicySchema,
  developmentScenarioSchema,
  developmentScenarioIds,
} from './development-types.js';
const document = z
  .strictObject({
    version: z.literal(30),
    scenarios: z.array(developmentScenarioSchema),
    operations: z.array(developmentPolicySchema),
  })
  .parse(table);
const policies = new Map(document.operations.map((row) => [row.operation, row]));
const match = compileEndpointMatcher(
  document.operations.map((policy) => {
    const space = policy.operation.indexOf(' ');
    return {
      ...policy,
      method: policy.operation.slice(0, space).toLowerCase(),
      path: policy.operation.slice(space + 1).replace(/\{([A-Za-z][A-Za-z0-9_]*)\}/g, ':$1'),
    };
  }),
);
export const developmentPolicyForPath = (method: string, path: string) => match(method, path);
export const developmentPolicy = (method: string, path: string) =>
  policies.get(
    method.toUpperCase() + ' /api/v1' + path.replace(/:([A-Za-z][A-Za-z0-9_]*)/g, '{$1}'),
  );
export function assertDevelopmentPolicies(paths: Record<string, Record<string, unknown>>) {
  if (
    document.scenarios.length !== developmentScenarioIds.length ||
    new Set(document.scenarios).size !== developmentScenarioIds.length
  )
    throw new Error('Development scenario catalogue drift.');
  const expected = Object.entries(paths).flatMap(([path, methods]) =>
    Object.keys(methods)
      .filter((method) =>
        ['get', 'post', 'put', 'patch', 'delete', 'head', 'options'].includes(method),
      )
      .map((method) => method.toUpperCase() + ' ' + path),
  );
  if (
    policies.size !== document.operations.length ||
    policies.size !== expected.length ||
    expected.some((key) => !policies.has(key))
  )
    throw new Error('Development policy coverage drift.');
  for (const policy of policies.values()) {
    if (
      new Set(policy.scenarios).size !== policy.scenarios.length ||
      new Set(policy.emptyFields).size !== policy.emptyFields.length ||
      (policy.emptyFields.length > 0 && !policy.scenarios.includes('empty'))
    )
      throw new Error('Invalid development policy: ' + policy.operation);
  }
}
