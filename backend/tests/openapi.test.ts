import { it, expect } from 'vitest';
import parser from '@apidevtools/swagger-parser';
import { openApiDocument } from '../src/api/schemas.js';
it('resolves every generated OpenAPI reference, including portable privacy records', async () => {
  const document = JSON.parse(JSON.stringify(openApiDocument()));
  await expect(parser.validate(document)).resolves.toMatchObject({ openapi: '3.1.0' });
});
