import { z } from 'zod';
export const developmentNowSchema = z.iso
  .datetime({ offset: true })
  .max(40)
  .regex(/^(?:20\d{2}|2100)-/, 'Use a year from 2000 through 2100.');
export const developmentScenarioIds = [
  'empty',
  'stale',
  'error-upstream',
  'error-not-configured',
  'slow',
  'breaking-news',
  'negative-prices',
  'no-tomorrow-prices',
  'offline-device',
  'subscription-lapsed',
  'night-mode',
] as const;
export const developmentScenarioSchema = z.enum(developmentScenarioIds);
export type DevelopmentScenario = z.infer<typeof developmentScenarioSchema>;
export const SCENARIO_ORIGIN_PREFIX = 'fixture:scenario:';
export const developmentPolicySchema = z.strictObject({
  operation: z.string().min(1),
  scenarios: z.array(developmentScenarioSchema),
  emptyFields: z.array(z.string().min(1)),
  unchangedReason: z.string().nullable(),
});
