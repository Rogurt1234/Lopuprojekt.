import { expect, it, vi } from 'vitest';
import { createHommikClient } from '../src/client.js';
import { getApiV1Nameday, getApiV1NamedayV2 } from '../src/operations.generated.js';
import fixture from '../../../backend/src/mocks/data/v29-clock.json' with { type: 'json' };
it('sends the generated clock header in native and canonical requests', async () => {
  const fetcher = vi.fn(
    async (_request: Request) =>
      new Response(JSON.stringify(fixture.cases[0]!.response), {
        headers: { 'Content-Type': 'application/json' },
      }),
  );
  const client = createHommikClient({ baseUrl: 'https://hommik.example', fetch: fetcher });
  const params = { header: { 'X-Hommik-Now': fixture.clock } };
  await getApiV1Nameday(client, { params });
  await getApiV1NamedayV2(client, { params });
  expect(fetcher.mock.calls.map(([req]) => req.headers.get('x-hommik-now'))).toEqual([
    fixture.clock,
    fixture.clock,
  ]);
  expect(fetcher.mock.calls[0]![0].headers.get('accept')).toBe('application/json');
  expect(fetcher.mock.calls[1]![0].headers.get('accept')).toBe('application/vnd.hommik.v2+json');
});
it('keeps query cache identities separate for ordinary and different clock values', () => {
  const client = createHommikClient({ baseUrl: 'https://hommik.example' });
  const first = { params: { header: { 'X-Hommik-Now': fixture.clock } } };
  const same = structuredClone(first);
  const other = { params: { header: { 'X-Hommik-Now': '2026-02-24T07:30:00+02:00' } } };
  const key = client.queryKey('getApiV1NamedayV2', first);
  expect(client.queryKey('getApiV1NamedayV2', same)).toEqual(key);
  expect(client.queryKey('getApiV1NamedayV2', other)).not.toEqual(key);
  expect(client.queryKey('getApiV1NamedayV2', {})).not.toEqual(key);
});
