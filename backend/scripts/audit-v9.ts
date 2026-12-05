import { z } from 'zod';
import { errorResponseSchema } from '../src/api/schemas.js';
type Call = (
  method: string,
  path: string,
  body?: unknown,
  expected?: number,
  schema?: z.ZodType,
  note?: string,
  headers?: Record<string, string>,
) => Promise<unknown>;
export async function auditForecast({
  call,
  responseFor,
}: {
  call: Call;
  responseFor: (method: string, path: string) => z.ZodType | undefined;
}) {
  for (const [path, contract] of [
    ['/electricity/forecast?days=7', '/electricity/forecast'],
    ['/electricity/forecast/accuracy', '/electricity/forecast/accuracy'],
    ['/electricity/forecast/summary?language=et', '/electricity/forecast/summary'],
    ['/electricity/forecast/summary?language=en', '/electricity/forecast/summary'],
    ['/electricity/forecast/summary?language=en', '/electricity/forecast/summary'],
    ['/electricity/forecast/best-days?hours=3&kwh=6', '/electricity/forecast/best-days'],
    ['/admin/forecast', '/admin/forecast'],
    ['/me/forecast-settings', '/me/forecast-settings'],
  ])
    await call('GET', '/api/v1' + path, undefined, 200, responseFor('get', contract!));
  await call(
    'PUT',
    '/api/v1/me/forecast-settings',
    { notifyChanges: false, minChangeCentsKwh: 2, minChangePercent: 25 },
    200,
    responseFor('put', '/me/forecast-settings'),
  );
  await call(
    'GET',
    '/api/v1/electricity/forecast?days=8',
    undefined,
    400,
    errorResponseSchema,
    'Invalid horizon rejected',
  );
  await call(
    'GET',
    '/api/v1/electricity/forecast/best-days?hours=1.1',
    undefined,
    400,
    errorResponseSchema,
    'Invalid duration increment rejected',
  );
}
