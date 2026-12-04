import type { z } from 'zod';
import { errorResponseSchema } from '../../src/api/schemas.js';

export function auditJsonShape(status: number, payload: unknown, successSchema?: z.ZodType) {
  if (status >= 400) return errorResponseSchema.safeParse(payload).success;
  if (status === 204 || (status === 201 && payload === null))
    return payload === null && !successSchema;
  return successSchema?.safeParse(payload).success ?? false;
}
