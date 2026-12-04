import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import { auditJsonShape } from '../scripts/lib/audit-response.js';

const success = z.object({ items: z.array(z.string()) }).strict();
describe('audit response shape classification', () => {
  it('validates provider errors against the published error contract', () => {
    expect(
      auditJsonShape(
        503,
        { error: { code: 'UPSTREAM_UNAVAILABLE', message: 'Provider unavailable.' } },
        success,
      ),
    ).toBe(true);
    expect(auditJsonShape(503, { items: [] }, success)).toBe(false);
    expect(auditJsonShape(503, { error: { code: 'UPSTREAM_UNAVAILABLE' } }, success)).toBe(false);
  });
  it('does not treat an error body as a successful response', () => {
    expect(
      auditJsonShape(200, { error: { code: 'INTERNAL_ERROR', message: 'Failed.' } }, success),
    ).toBe(false);
    expect(auditJsonShape(200, { items: [] }, success)).toBe(true);
    expect(auditJsonShape(200, { items: [], unexpected: true }, success)).toBe(false);
  });
  it('requires an empty body and no response schema for empty successes', () => {
    expect(auditJsonShape(204, null)).toBe(true);
    expect(auditJsonShape(204, { items: [] })).toBe(false);
    expect(auditJsonShape(201, null, success)).toBe(false);
  });
});
