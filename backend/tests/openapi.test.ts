import { it, expect } from 'vitest';
import parser from '@apidevtools/swagger-parser';
import { openApiDocument } from '../src/api/schemas.js';
import { endpoints, errorResponseSchema } from '../src/api/schemas.js';
import { apiExamples, assertApiExamples, exampleKey } from '../src/api/examples.js';
import { assertRouteCoverage } from '../src/api/route-inventory.js';
import { openApiResponseSchema, streamComponentName } from '../src/api/documentation-types.js';
import { streamSchemas } from '../src/api/v3-schemas.js';
import { createApp } from '../src/app.js';
import request from 'supertest';
it('resolves every generated OpenAPI reference, including portable privacy records', async () => {
  const document = JSON.parse(JSON.stringify(openApiDocument()));
  await expect(parser.validate(document)).resolves.toMatchObject({ openapi: '3.1.0' });
});
it('covers every mounted owned route with a unique operationId', () => {
  const document = openApiDocument();
  const routes = assertRouteCoverage(createApp().router, document);
  const operations = Object.values(document.paths).flatMap((methods) => Object.values(methods)),
    ids = operations.map((operation) => (operation as { operationId: string }).operationId);
  expect(routes.length).toBe(operations.length);
  expect(ids.every((id) => typeof id === 'string' && id.length > 0)).toBe(true);
  expect(new Set(ids).size).toBe(ids.length);
  expect(() => assertApiExamples(endpoints, streamSchemas)).not.toThrow();
});
for (const endpoint of endpoints.filter((endpoint) => endpoint.response))
  it('publishes a valid JSON example: ' + exampleKey(endpoint), () => {
    expect(endpoint.response!.safeParse(apiExamples.responses[exampleKey(endpoint)]).success).toBe(
      true,
    );
  });
it('publishes every typed SSE payload and its valid example', () => {
  const document = openApiDocument();
  expect(Object.keys(document['x-hommik-sse'].events).sort()).toEqual(
    Object.keys(streamSchemas).sort(),
  );
  for (const [name, schema] of Object.entries(streamSchemas)) {
    expect(schema.safeParse(apiExamples.events[name]).success).toBe(true);
    expect(document.components.schemas).toHaveProperty(streamComponentName(name));
  }
  expect(document.paths['/ready']!.get).not.toBe(document.paths['/health/ready']!.get);
});
it('serves the generated contract through its published schema without database access', async () => {
  const response = await request(createApp()).get('/api/openapi.json');
  expect(response.status).toBe(200);
  expect(openApiResponseSchema.safeParse(response.body).success).toBe(true);
});
it('provides an example for every response media type and preserves operational error shapes', () => {
  const document = openApiDocument();
  for (const [path, methods] of Object.entries(document.paths))
    for (const operation of Object.values(methods)) {
      const responses = (
        operation as {
          responses: Record<
            string,
            {
              content?: Record<
                string,
                { schema?: { $ref?: string }; example?: unknown; examples?: unknown }
              >;
              'x-hommik-example'?: unknown;
            }
          >;
        }
      ).responses;
      for (const response of Object.values(responses)) {
        if (!response.content) expect(response['x-hommik-example'], path).toBeDefined();
        for (const media of Object.values(response.content ?? {})) {
          expect('example' in media || 'examples' in media, path).toBe(true);
          if (media.schema?.$ref === '#/components/schemas/Error')
            expect(errorResponseSchema.safeParse(media.example).success, path).toBe(true);
        }
      }
    }
  const health = document.paths['/health']!.get as {
    responses: Record<
      string,
      {
        content: { 'application/json': { example: { database: string }; schema?: unknown } };
      }
    >;
  };
  expect(health.responses['200']!.content['application/json'].example.database).toBe('ok');
  expect(health.responses['503']!.content['application/json'].example.database).toBe('error');
  const apiHealth = document.paths['/api/v1/health']!.get as typeof health;
  expect(apiHealth.responses['503']!.content['application/json'].schema).toEqual(
    health.responses['503']!.content['application/json'].schema,
  );
});
