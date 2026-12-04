import { z } from 'zod';
import type { Endpoint } from '../schemas.js';
import { canonicalInputDocumentation } from './inputs.js';
import { CANONICAL_JSON } from './negotiation.js';
import fixtures from '../../mocks/data/v27-inputs.json' with { type: 'json' };

type Operation = {
  parameters?: { name?: unknown; in?: unknown; schema?: unknown }[];
  requestBody?: { content: Record<string, unknown> };
  'x-hommik-body-by-path'?: unknown;
};
export function annotateCanonicalInputs(
  paths: Record<string, Record<string, unknown>>,
  endpoints: Endpoint[],
) {
  const components: Record<string, unknown> = {};
  for (const endpoint of endpoints) {
    const doc = canonicalInputDocumentation(endpoint);
    if (!doc) continue;
    const path = '/api/v1' + endpoint.path.replace(/:([A-Za-z][A-Za-z0-9_]*)/g, '{$1}'),
      operation = paths[path]?.[endpoint.method] as Operation | undefined;
    if (!operation?.requestBody)
      throw new Error('Missing canonical request body operation: ' + path);
    if (doc.steps) {
      const schemas = Object.fromEntries(
        Object.entries(doc.steps).map(([step, model]) => {
          const name = 'CanonicalOnboarding' + step[0]!.toUpperCase() + step.slice(1) + 'Input';
          components[name] = z.toJSONSchema(model.schema, { target: 'draft-2020-12' });
          return [step, { $ref: '#/components/schemas/' + name }];
        }),
      );
      operation['x-hommik-body-by-path'] = { parameter: doc.parameter, schemas };
      const parameter = operation.parameters?.find(
        (row) => row.in === 'path' && row.name === doc.parameter,
      );
      if (parameter) parameter.schema = { type: 'string', enum: Object.keys(schemas) };
      operation.requestBody.content[CANONICAL_JSON] = {
        schema: { anyOf: Object.values(schemas) },
        examples: Object.fromEntries(
          fixtures.steps.map((row) => [row.step, { summary: row.path, value: row.canonical }]),
        ),
      };
    } else {
      const key = endpoint.method.toUpperCase() + ' ' + endpoint.path,
        fixture = [...fixtures.direct, ...fixtures.preferences].find(
          (row) => row.operation === key,
        );
      if (!fixture) throw new Error('Missing canonical input example: ' + key);
      operation.requestBody.content[CANONICAL_JSON] = {
        schema: z.toJSONSchema(doc.schema, { target: 'draft-2020-12' }),
        example: fixture.canonical,
      };
    }
  }
  return components;
}
