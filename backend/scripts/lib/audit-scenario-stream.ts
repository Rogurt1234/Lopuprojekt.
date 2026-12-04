import { z } from 'zod';
import type { DevelopmentScenario } from '../../src/api/development-types.js';
import { errorResponseSchema } from '../../src/api/error-types.js';
import { streamSchemas, type StreamType } from '../../src/api/v3-schemas.js';
export async function auditScenarioStream(
  base: string,
  scenario: DevelopmentScenario,
  cookie?: string,
) {
  const scoped = ['empty', 'stale', 'breaking-news', 'negative-prices'].includes(scenario);
  const path =
    '/api/v1/stream?symbols=AAPL,MSFT&scenario=' + scenario + (scoped ? '' : '&lastEventId=0');
  const controller = new AbortController(),
    started = performance.now();
  let status = 0,
    count = 0,
    newest: string | null = null,
    stale: boolean | null = null,
    shape = false,
    pass = false,
    note = '';
  try {
    const response = await fetch(base + path, {
      headers: cookie ? { Cookie: cookie } : {},
      signal: AbortSignal.any([controller.signal, AbortSignal.timeout(10000)]),
    });
    status = response.status;
    if (['error-upstream', 'error-not-configured'].includes(scenario)) {
      const body = errorResponseSchema.parse(await response.json());
      shape = true;
      pass =
        status === 503 &&
        body.error.code ===
          (scenario === 'error-upstream' ? 'UPSTREAM_UNAVAILABLE' : 'NOT_CONFIGURED');
      note = 'Validated explicit JSON stream error before SSE headers.';
    } else {
      if (status !== 200 || !response.headers.get('content-type')?.includes('text/event-stream'))
        throw new Error('Expected SSE response.');
      const reader = response.body!.getReader();
      let buffer = '';
      for (;;) {
        const chunk = await reader.read();
        if (chunk.done) throw new Error('Stream ended before its expected state.');
        buffer += new TextDecoder().decode(chunk.value);
        const frames = buffer.split('\n\n');
        buffer = frames.pop()!;
        let received = false;
        for (const frame of frames) {
          if (scenario === 'empty' && frame.includes(': connected') && !frame.includes('event:')) {
            shape = true;
            pass = true;
            received = true;
            note =
              'Explicit empty connection comments; isolation/heartbeat have dedicated integration tests.';
            break;
          }
          const type = /^event: (.+)$/m.exec(frame)?.[1],
            id = /^id: (\d+)$/m.exec(frame)?.[1],
            data = /^data: (.+)$/m.exec(frame)?.[1];
          if (!type || !id || !data) continue;
          const key = z
            .enum(Object.keys(streamSchemas) as [StreamType, ...StreamType[]])
            .parse(type);
          const payload = streamSchemas[key].parse(JSON.parse(data) as unknown);
          shape = true;
          pass = true;
          count = 1;
          received = true;
          const record = z.record(z.string(), z.unknown()).parse(payload);
          newest =
            typeof record.time === 'string'
              ? record.time
              : typeof record.updatedAt === 'string'
                ? record.updatedAt
                : null;
          stale = typeof record.stale === 'boolean' ? record.stale : null;
          if (scenario === 'stale')
            pass = key === 'price.tick' && record.stale === true && record.symbol === 'AAPL';
          if (scenario === 'breaking-news') pass = key === 'event.breaking';
          if (scenario === 'negative-prices') pass = key === 'electricity.published';
          note = 'Validated typed selected-state frame.';
          break;
        }
        if (received) break;
      }
      await reader.cancel();
    }
  } catch {
    note = 'Selected-state SSE response did not satisfy its published contract.';
  } finally {
    controller.abort();
  }
  return {
    endpoint: 'GET ' + path,
    status,
    count,
    newest,
    stale,
    milliseconds: Math.round(performance.now() - started),
    shape,
    pass,
    note,
    scenario,
    controlled: true,
    representation: 'native' as const,
  };
}
