import { z } from 'zod';
import { db } from '../src/db/client.js';
import { questionnaireSchema } from '../src/api/finalisation-types.js';
import { errorResponseSchema } from '../src/api/schemas.js';

type Context = {
  call: (
    method: string,
    path: string,
    body?: unknown,
    expected?: number,
    schema?: z.ZodType,
    note?: string,
  ) => Promise<unknown>;
  responseFor: (method: string, path: string) => z.ZodType | undefined;
};
export async function auditFinalisation({ call, responseFor }: Context) {
  const invoke = (method: string, path: string, body?: unknown, status = 200, contract = path) =>
    call(
      method,
      '/api/v1' + path,
      body,
      status,
      status >= 400 ? errorResponseSchema : responseFor(method.toLowerCase(), contract),
    );
  await invoke('GET', '/public/intro');
  await invoke('GET', '/me/admin-mode');
  await invoke('PUT', '/me/admin-mode', { adminModeEnabled: false });
  await invoke('GET', '/admin/stats/users', undefined, 403);
  await invoke('PUT', '/me/admin-mode', { adminModeEnabled: true });
  const questions = questionnaireSchema.parse(await invoke('GET', '/onboarding/questions'));
  const saved = questionnaireSchema.parse(
    await invoke(
      'PUT',
      '/onboarding/answers/name',
      { answer: 'Backend audit', revision: questions.revision },
      200,
      '/onboarding/answers/:questionId',
    ),
  );
  const stopsAvailable = (await db.transportStop.count()) > 0;
  await invoke(
    'POST',
    '/onboarding/address',
    {
      address: 'Vesilennuki 12, Tallinn',
      storeAddress: false,
      revision: saved.revision,
    },
    stopsAvailable ? 200 : 503,
  );
  await invoke('GET', '/me/loan');
  await invoke('PUT', '/me/loan', { enabled: false });
  await invoke('POST', '/me/usage', { module: 'settings', kind: 'open', count: 1 }, 202);
  for (const section of ['users', 'onboarding', 'usage', 'devices', 'system'])
    await invoke('GET', '/admin/stats/' + section);
}
