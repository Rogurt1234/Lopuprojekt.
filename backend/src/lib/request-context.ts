import { AsyncLocalStorage } from 'node:async_hooks';
import type { DevelopmentScenario } from '../api/development-types.js';
import type { UiLocale } from './ui-locale.js';
export const requestContext = new AsyncLocalStorage<{
  requestId: string;
  deadlineAt?: number;
  signal?: AbortSignal;
  developmentClock?: number;
  developmentScenario?: DevelopmentScenario;
  locale?: UiLocale;
  featureSubject?: { userId?: string; deviceId?: string; orgId?: string };
  calendar?: { timezone: string; now?: number };
  catalogue?: {
    operation: string;
    field: string;
    cursor?: string;
    pageSize: number;
    scope: string;
  };
  history?: {
    operation: string;
    cursor?: string;
    pageSize: number;
    scope: string;
    nextCursor?: string | null;
  };
  view?: {
    operation: string;
    cursor?: string;
    pageSize: number;
    collection?: string;
    scopes: Record<string, string>;
  };
}>();
