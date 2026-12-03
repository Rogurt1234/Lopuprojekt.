import { z } from 'zod';
export const sectionSchema = z.union([
  z.object({ status: z.enum(['ok', 'stale']), data: z.json() }).strict(),
  z
    .object({
      status: z.literal('error'),
      error: z.object({ code: z.string(), message: z.string() }).strict(),
    })
    .strict(),
]);
export type Section = z.infer<typeof sectionSchema>;
