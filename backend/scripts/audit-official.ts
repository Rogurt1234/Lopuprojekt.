type Call = (
  method: string,
  path: string,
  contract?: string,
  body?: unknown,
  status?: number,
  headers?: Record<string, string>,
  note?: string,
) => Promise<unknown>;
export async function auditOfficialSources(invoke: Call) {
  await invoke(
    'GET',
    '/reference/official-sources',
    '/reference/official-sources',
    undefined,
    200,
    undefined,
    'Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim.',
  );
}
