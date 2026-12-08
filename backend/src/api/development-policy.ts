import { z } from 'zod';
import table from './development-policies.json' with { type: 'json' };
import { compileEndpointMatcher } from './endpoint-matcher.js';
import { retiredOperation } from './retired-operations.js';
import { clockPolicies, managedCalendarPolicies, phoneSetupPolicies, remoteDisplayPolicies, stopPickerPolicies } from './phone-setup-policies.js';
import { registrationDraftEndpoints } from './registration-drafts.js';
import { displaySceneEndpoints } from './display-scenes.js';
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
  .parse({ ...table, operations: [...table.operations, ...phoneSetupPolicies, ...remoteDisplayPolicies, ...clockPolicies, ...managedCalendarPolicies, ...stopPickerPolicies,
    ...registrationDraftEndpoints.map(({ method, path }) => ({
      operation: method.toUpperCase() + ' /api/v1' + path.replace(/:([A-Za-z][A-Za-z0-9_]*)/g, '{$1}'),
      scenarios: path.endsWith('/preview') ? ['slow', 'empty'] : method === 'get' ? ['slow'] : [],
      emptyFields: path.endsWith('/preview') ? ['agenda', 'news'] : [],
      unchangedReason: method === 'get' ? null : 'Draft changes depend on stored credentials and setup state.',
    })),
    ...displaySceneEndpoints.map(({ path }) => ({
      operation: 'GET /api/v1' + path.replace(/:([A-Za-z][A-Za-z0-9_]*)/g, '{$1}'),
      scenarios: [], emptyFields: [], unchangedReason: 'Display media represents the requested cached asset.',
    })),
    { operation: 'GET /api/v1/admin/stats/storage', scenarios: ['slow'], emptyFields: [], unchangedReason: null },
  ] });
const policies = new Map(document.operations.map((row) => [row.operation, row]));
const match = compileEndpointMatcher(
  document.operations
    .map((policy) => {
      const space = policy.operation.indexOf(' ');
      return {
        ...policy,
        method: policy.operation.slice(0, space).toLowerCase(),
        path: policy.operation.slice(space + 1).replace(/\{([A-Za-z][A-Za-z0-9_]*)\}/g, ':$1'),
      };
    })
    .sort(
      (left, right) =>
        (left.path.match(/:[A-Za-z][A-Za-z0-9_]*/g)?.length ?? 0) -
        (right.path.match(/:[A-Za-z][A-Za-z0-9_]*/g)?.length ?? 0),
    ),
);
export const developmentPolicyForPath = (method: string, path: string) =>
  retiredOperation(method, path) ? undefined : match(method, path);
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
export function annotateDevelopmentScenarios(paths: Record<string, Record<string, unknown>>) {
  assertDevelopmentPolicies(paths);
  for (const [path, methods] of Object.entries(paths))
    for (const [method, value] of Object.entries(methods)) {
      const policy = policies.get(method.toUpperCase() + ' ' + path);
      if (!policy) continue;
      const operation = value as {
        parameters?: Record<string, unknown>[];
        responses: Record<string, { headers?: Record<string, unknown> }>;
        'x-hommik-development'?: unknown;
      };
      operation['x-hommik-development'] = structuredClone(policy);
      if (method !== 'get' || !policy.scenarios.length) continue;
      operation.parameters ??= [];
      const schema = z.toJSONSchema(developmentScenarioSchema, { target: 'draft-2020-12' });
      operation.parameters.push({
        name: 'X-Hommik-Scenario',
        in: 'header',
        required: false,
        schema,
        description:
          'Explicit non-production mock/demo read state. See x-hommik-development for applicability. Real mode, production and mutations ignore controls; authorization and input checks remain authoritative.',
      });
      if (path === '/api/v1/stream')
        operation.parameters.push({
          name: 'scenario',
          in: 'query',
          required: false,
          schema,
          description:
            'Stream scenario; enabled header/query must agree. Ignored in real/production mode.',
        });
      for (const response of Object.values(operation.responses))
        response.headers = {
          ...response.headers,
          'X-Hommik-Scenario': {
            schema,
            description:
              'Accepted development selection; conditional applicability is declared by x-hommik-development.',
          },
        };
    }
}
