import type { z } from 'zod';
import type { Endpoint } from './schemas.js';
import { apiExamples, exampleKey } from './examples.js';
import { operationId, streamComponentName } from './documentation-types.js';

type Media = { schema?: { $ref?: string }; example?: unknown; examples?: unknown };
type Response = {
  description: string;
  content?: Record<string, Media>;
  headers?: Record<string, { example?: unknown }>;
  'x-hommik-example'?: unknown;
};
type Operation = {
  operationId?: string;
  parameters?: { in: string; name: string; example?: unknown }[];
  requestBody?: { content: Record<string, Media> };
  responses: Record<string, Response>;
};
const fullPath = (path: string) => '/api/v1' + path.replace(/:([A-Za-z][A-Za-z0-9_]*)/g, '{$1}');

export function annotateOpenApiExamples(
  paths: Record<string, Record<string, unknown>>,
  endpoints: Endpoint[],
) {
  const registered = new Map(
    endpoints.map((endpoint) => [endpoint.method + ' ' + fullPath(endpoint.path), endpoint]),
  );
  for (const [path, methods] of Object.entries(paths)) {
    for (const [method, raw] of Object.entries(methods)) {
      const operation = raw as Operation;
      operation.operationId = operationId(method, path);
      const endpoint = registered.get(method + ' ' + path),
        key = endpoint ? exampleKey(endpoint) : method.toUpperCase() + ' ' + path,
        request = apiExamples.requests[key];
      for (const parameter of operation.parameters ?? []) {
        const collection =
          parameter.in === 'query'
            ? request?.query
            : parameter.in === 'path'
              ? request?.params
              : request?.headers;
        if (collection && typeof collection === 'object' && parameter.name in collection)
          parameter.example = (collection as Record<string, unknown>)[parameter.name];
        else if (parameter.in === 'path')
          parameter.example =
            (
              { iso2: 'EE', symbol: 'AAPL', z: '0', x: '0', y: '0', stepId: 'location' } as Record<
                string,
                string
              >
            )[parameter.name] ?? 'EXAMPLE_ID';
      }
      if (operation.requestBody && request && Object.hasOwn(request, 'body'))
        for (const [type, media] of Object.entries(operation.requestBody.content))
          if (type === 'application/json') media.example = request.body;
          else if (type === 'application/x-www-form-urlencoded')
            media.example = { 'List-Unsubscribe': 'One-Click' };

      for (const [status, response] of Object.entries(operation.responses)) {
        if (!response.content) {
          response['x-hommik-example'] = { status: Number(status), body: null };
          if (status === '302' && response.headers?.Location)
            response.headers.Location.example = 'https://example.com/original-article';
        }
        for (const [type, media] of Object.entries(response.content ?? {})) {
          if (media.schema?.$ref === '#/components/schemas/Error') {
            const codes: Record<string, string> = {
              '400': 'VALIDATION_ERROR',
              '401': 'AUTH_REQUIRED',
              '403': path === '/metrics' ? 'METRICS_FORBIDDEN' : 'FORBIDDEN',
              '404': 'NOT_FOUND',
              '409': 'CONFLICT',
              '413': 'BODY_TOO_LARGE',
              '415': 'UNSUPPORTED_MEDIA_TYPE',
              '429': 'RATE_LIMITED',
              '500': 'INTERNAL_ERROR',
              '502': 'UPSTREAM_UNAVAILABLE',
              '503': 'UPSTREAM_UNAVAILABLE',
            };
            media.example = {
              error: { code: codes[status] ?? 'INTERNAL_ERROR', message: response.description },
            };
          } else if (type === 'application/json') {
            if (path === '/ready' || path === '/health/ready')
              media.example =
                status === '200'
                  ? { status: 'ready' }
                  : { status: 'not-ready', reason: 'starting' };
            else if (['/health', '/api/v1/health'].includes(path) && status === '503') {
              const healthy = apiExamples.responses['GET /health'] as Record<string, unknown>;
              media.example = { ...healthy, status: 'degraded', database: 'error' };
            } else if (Object.hasOwn(apiExamples.responses, key))
              media.example = apiExamples.responses[key];
          } else if (type === 'text/event-stream') {
            media.example =
              'id: 1\nevent: price.tick\ndata: ' +
              JSON.stringify(apiExamples.events['price.tick']) +
              '\n\n: heartbeat\n\n';
          } else if (type === 'text/plain')
            media.example = '# TYPE hommik_sse_clients gauge\nhommik_sse_clients 0\n';
          else
            media.examples = {
              response: {
                summary: 'Binary response; replace path parameters and authenticate when required.',
                externalValue: path,
              },
            };
        }
      }
    }
  }
}

export function openApiStreamCatalog(events: Record<string, z.ZodType>) {
  return {
    path: '/api/v1/stream' as const,
    heartbeatSeconds: 25 as const,
    cursor: {
      header: 'Last-Event-ID' as const,
      query: 'lastEventId' as const,
      pattern: '^\\d{1,10}$' as const,
      expiredStatus: 409 as const,
      expiredCode: 'STREAM_CURSOR_EXPIRED' as const,
    },
    events: Object.fromEntries(
      Object.keys(events).map((name) => [
        name,
        {
          payload: { $ref: '#/components/schemas/' + streamComponentName(name) },
          example: apiExamples.events[name],
          delivery: ['positions.updated', 'transport.vehicles', 'transport.departures'].includes(
            name,
          )
            ? 'volatile'
            : 'durable',
          audience:
            name.startsWith('device.') ||
            name.startsWith('setup.') ||
            ['profile.changed', 'feed.updated'].includes(name)
              ? 'device'
              : [
                    'notification.unread',
                    'screen.updated',
                    'transport.departures',
                    'alert.triggered',
                    'home.updated',
                    'automation.updated',
                    'household.updated',
                    'calendar.updated',
                  ].includes(name)
                ? 'user'
                : 'public',
        },
      ]),
    ),
  };
}
