import { z } from 'zod';
import { assertTestDatabase } from '../test-environment.mjs';
import {
  developmentScenarioSchema,
  type DevelopmentScenario,
} from '../../src/api/development-types.js';
import { developmentPolicy } from '../../src/api/development-policy.js';
import type { Endpoint } from '../../src/api/schemas.js';
import { canonicalModel, canonicalErrorSchema } from '../../src/api/conventions/representation.js';
import { errorResponseSchema } from '../../src/api/error-types.js';
export function auditDevelopmentOptions(args: string[], environment: NodeJS.ProcessEnv) {
  const option = (name: string) =>
    args.find((item) => item.startsWith('--' + name + '='))?.slice(name.length + 3);
  const mode = z.enum(['real', 'mock']).parse(option('mode') ?? 'real');
  const scenario = developmentScenarioSchema.optional().parse(option('scenario'));
  if (scenario && mode !== 'mock')
    throw new Error('Scenario audits require explicit isolated mock mode.');
  if (mode === 'mock') {
    assertTestDatabase(environment);
    if (environment.MOCK_MODE !== 'true') throw new Error('Mock audit requires MOCK_MODE=true.');
  }
  return { mode, scenario };
}
export function auditScenarioExpectation(
  endpoint: Endpoint,
  scenario: DevelopmentScenario,
  status: number,
) {
  const supported =
    developmentPolicy(endpoint.method, endpoint.path)?.scenarios.includes(scenario) ?? false;
  return supported && status < 400 && ['error-upstream', 'error-not-configured'].includes(scenario)
    ? 503
    : status;
}
export function auditScenarioSchema(
  endpoint: Endpoint,
  scenario: DevelopmentScenario,
  canonical: boolean,
  status: number,
  baselineStatus = 200,
) {
  if (status >= 400) {
    const schema: z.ZodType<z.infer<typeof errorResponseSchema>> = canonical
      ? canonicalErrorSchema
      : errorResponseSchema;
    return baselineStatus < 400 && ['error-upstream', 'error-not-configured'].includes(scenario)
      ? schema.refine(
          (value) =>
            value.error.code ===
            (scenario === 'error-upstream' ? 'UPSTREAM_UNAVAILABLE' : 'NOT_CONFIGURED'),
          'The simulated error code must match the selected state.',
        )
      : schema;
  }
  const schema = canonical ? canonicalModel(endpoint).schema : endpoint.response!;
  const policy = developmentPolicy(endpoint.method, endpoint.path);
  if (!policy?.scenarios.includes(scenario)) return schema;
  return schema.superRefine((value, context) => {
    const root = object(value) ? value : {};
    const body = canonical && object(root.data) ? root.data : root;
    const fail = (message: string) => context.addIssue({ code: 'custom', message });
    if (scenario === 'stale' && root.stale !== true) fail('The selected state must be stale.');
    if (scenario === 'empty') {
      for (const field of [...policy.emptyFields, ...(canonical ? ['items'] : [])]) {
        const collection = body[field];
        if (Array.isArray(collection) && collection.length)
          fail('Selected collection must be empty.');
        if (object(collection) && Array.isArray(collection.items) && collection.items.length)
          fail('Selected page must be empty.');
      }
      if ('nextCursor' in body && body.nextCursor !== null)
        fail('An empty page must have a null cursor.');
    }
    if (scenario === 'subscription-lapsed')
      walk(body, (row) => {
        if (
          row.id === 'billing.subscription' &&
          object(row.data) &&
          (row.data.status !== 'lapsed' || row.data.nextBillingAt !== null)
        )
          fail('Demo billing preview must be lapsed.');
      });
    if (scenario === 'negative-prices')
      walk(body, (row) => {
        if ('spotCentsKwh' in row && row.spotCentsKwh !== -5)
          fail('Scenario spot price must be -5 c/kWh.');
      });
  });
}
const object = (value: unknown): value is Record<string, unknown> =>
  value !== null && typeof value === 'object' && !Array.isArray(value);
function walk(value: unknown, visit: (row: Record<string, unknown>) => void) {
  if (!value || typeof value !== 'object') return;
  if (object(value)) visit(value);
  for (const child of Object.values(value)) walk(child, visit);
}
