type Call = (
  method: string,
  path: string,
  contract?: string,
  body?: unknown,
  status?: number,
  headers?: Record<string, string>,
  note?: string,
) => Promise<unknown>;
export async function auditClassifiers(invoke: Call) {
  await invoke(
    'GET',
    '/admin/classifiers/status',
    '/admin/classifiers/status',
    undefined,
    200,
    undefined,
    'Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy.',
  );
  await invoke('GET', '/admin/classifiers/accuracy?limit=20', '/admin/classifiers/accuracy');
  await invoke(
    'POST',
    '/admin/classifiers/retrain',
    '/admin/classifiers/retrain',
    { mode: 'evaluate' },
    202,
    undefined,
    'Audited evaluation only; never activates a classifier or sends a notification.',
  );
}
