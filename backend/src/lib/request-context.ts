import { AsyncLocalStorage } from 'node:async_hooks';
export const requestContext = new AsyncLocalStorage<{
  requestId: string;
  deadlineAt?: number;
  signal?: AbortSignal;
  featureSubject?: { userId?: string; deviceId?: string; orgId?: string };
  calendar?: { timezone: string; now?: number };
}>();
