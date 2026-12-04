import type { Prisma } from '@prisma/client';
import { config } from '../config.js';
import { SCENARIO_ORIGIN_PREFIX } from '../api/development-types.js';
import { developmentClockEnabled } from '../lib/development-clock.js';
export function streamOrigin(): Prisma.StreamMessageWhereInput {
  return config.NODE_ENV !== 'production' && (config.MOCK_MODE || config.NODE_ENV === 'test')
    ? { origin: { in: ['real', 'fixture'] } }
    : { origin: 'real' };
}
export function brokerStreamOrigin(): Prisma.StreamMessageWhereInput {
  return developmentClockEnabled()
    ? { OR: [streamOrigin(), { origin: { startsWith: SCENARIO_ORIGIN_PREFIX } }] }
    : streamOrigin();
}
export function matchesStreamOrigin(origin: string, scope?: string | null) {
  if (scope)
    return (
      developmentClockEnabled() && scope.startsWith(SCENARIO_ORIGIN_PREFIX) && origin === scope
    );
  return (
    origin === 'real' ||
    (config.NODE_ENV !== 'production' &&
      (config.MOCK_MODE || config.NODE_ENV === 'test') &&
      origin === 'fixture')
  );
}
