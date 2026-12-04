import { z } from 'zod';
export const demoPersona = z.enum([
  'mari@hommik.example',
  'juri@hommik.example',
  'liis@hommik.example',
  'kati@hommik.example',
  'admin@hommik.example',
]);
const origin = z.url().transform((value, context) => {
  const parsed = new URL(value);
  if (
    !['http:', 'https:'].includes(parsed.protocol) ||
    parsed.username ||
    parsed.password ||
    parsed.pathname !== '/' ||
    parsed.search ||
    parsed.hash
  ) {
    context.addIssue({
      code: 'custom',
      message: 'An HTTP(S) origin without credentials is required.',
    });
    return z.NEVER;
  }
  return parsed.origin;
});
const optionsSchema = z.strictObject({
  base: origin,
  count: z.coerce.number().int().min(1).max(100).default(1),
  interval: z.coerce.number().int().min(5).max(3600).default(30),
  once: z.boolean().default(false),
  pair: demoPersona.nullable().default(null),
});
export type SimulatorOptions = z.infer<typeof optionsSchema>;
export function simulatorOptions(args: string[], defaultBase: string): SimulatorOptions {
  const values: Record<string, unknown> = { base: defaultBase };
  const seen = new Set<string>();
  for (const arg of args) {
    const match = /^--(base|count|interval|pair)=(.+)$/.exec(arg);
    const key = match?.[1] ?? (arg === '--once' ? 'once' : null);
    if (!key || seen.has(key)) throw new Error('Invalid or duplicate simulator argument.');
    seen.add(key);
    values[key] = key === 'once' ? true : match![2];
  }
  return optionsSchema.parse(values);
}
export function simulatorLoopback(base: string) {
  return ['localhost', '127.0.0.1', '[::1]'].includes(new URL(base).hostname);
}
