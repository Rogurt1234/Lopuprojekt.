import { expect, it } from 'vitest';
import { z } from 'zod';
import {
  clientErrorInputSchema,
  clientErrorHeadersSchema,
  clientErrorAcceptedSchema,
  clientErrorPageSchema,
  clientErrorQuerySchema,
  clientErrorSchema,
} from '../src/api/client-error-types.js';
import { canonicalModel } from '../src/api/conventions/representation.js';
import { additionalExportSchema, exportKinds } from '../src/api/privacy-types.js';
import fixture from '../src/mocks/data/v36-client-errors.json' with { type: 'json' };
it('validates every exact native/canonical/empty Contract36 example before route activation', () => {
  for (const [operation, row] of Object.entries(fixture.operations)) {
    const schema = operation.startsWith('POST') ? clientErrorAcceptedSchema : clientErrorPageSchema;
    schema.parse(row.response);
    const space = operation.indexOf(' ');
    canonicalModel({
      method: operation.startsWith('POST') ? 'post' : 'get',
      path: operation.slice(space + 1),
      response: schema,
    }).schema.parse(row.canonicalResponse);
  }
  clientErrorInputSchema.parse(fixture.operations['POST /client-errors'].request.body);
  clientErrorHeadersSchema.parse(fixture.operations['POST /client-errors'].request.headers);
  clientErrorQuerySchema.parse(fixture.operations['GET /admin/client-errors'].request.query);
  clientErrorPageSchema.parse(fixture.emptyPage);
  clientErrorInputSchema.parse(fixture.deviceInput);
  clientErrorHeadersSchema.parse(fixture.deviceHeaders);
});
it('specifies bounded intake, strict safe outputs and nondecreasing filter times', () => {
  const body = fixture.operations['POST /client-errors'].request.body;
  for (const patch of [
    { version: 'email@private.test' },
    { version: '1.2.3?token=secret' },
    { frames: Array(11).fill(body.frames[0]) },
    { stack: 'x'.repeat(8193) },
    { route: 'x'.repeat(2049) },
    { frames: [{ file: 'f', line: 0, column: 0 }] },
  ])
    expect(clientErrorInputSchema.safeParse({ ...body, ...patch }).success).toBe(false);
  expect(
    clientErrorQuerySchema.safeParse({ from: '2026-12-05T00:00:00Z', to: '2026-12-04T00:00:00Z' })
      .success,
  ).toBe(false);
  expect(clientErrorHeadersSchema.safeParse({ 'x-hommik-generation': 0 }).success).toBe(true);
  const item = fixture.operations['GET /admin/client-errors'].response.items[0]!;
  for (const key of ['message', 'stack', 'url', 'ip', 'userAgent', 'token'])
    expect(clientErrorSchema.safeParse({ ...item, [key]: 'private' }).success).toBe(false);
});
it('includes the future owner-only export group exactly once', () => {
  const kinds = [...exportKinds, 'clientErrors'] as const;
  additionalExportSchema
    .extend({
      schemaVersion: z.literal(21),
      records: z
        .array(z.object({ kind: z.enum(kinds), items: z.array(z.unknown()) }).strict())
        .length(59),
    })
    .parse(fixture.exportExample);
  expect(new Set(fixture.exportExample.records.map((row) => row.kind)).size).toBe(59);
});
