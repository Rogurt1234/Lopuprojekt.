import { z } from 'zod';
import type { Endpoint } from '../schemas.js';
import { CANONICAL_JSON, canonicalModel, supportsCanonical } from './representation.js';
import fixture from '../../mocks/data/v27.json' with { type: 'json' };
import demoFixture from '../../mocks/data/v28-demo-catalog.json' with { type: 'json' };
import settingsFixture from '../../mocks/data/v31-settings-schema.json' with { type: 'json' };
import activityFixture from '../../mocks/data/v32-activity.json' with { type: 'json' };
import searchFixture from '../../mocks/data/v33-search.json' with { type: 'json' };
import i18nFixture from '../../mocks/data/v34-i18n.json' with { type: 'json' };
import imageFixture from '../../mocks/data/v35-images.json' with { type: 'json' };
import clientErrorFixture from '../../mocks/data/v36-client-errors.json' with { type: 'json' };
import finalisationFixture from '../../mocks/data/v37-finalisation.json' with { type: 'json' };
import transportFixture from '../../mocks/data/v38-transport.json' with { type: 'json' };
import dataFixture from '../../mocks/data/v38-data.json' with { type: 'json' };
import indexFixture from '../../mocks/data/v38-index-heatmaps.json' with { type: 'json' };
import screenFixture from '../../mocks/data/v38-screen.json' with { type: 'json' };
import draftsFixture from '../../mocks/data/v45-registration-drafts.json' with { type: 'json' };
import { timezoneSchema } from '../../lib/time.js';
import { cataloguePolicy, cataloguePageQuery } from './catalogues.js';
import { historyPolicy } from './histories.js';
import { viewPageQuery } from './views.js';
import { uiLocaleSchema } from '../../lib/ui-locale.js';
import { apiExamples } from '../examples.js';
import { phoneSetupEndpoints } from '../phone-setup.js';
import { remoteEndpoints } from '../remote-display.js';
import { displayCommandEndpoints } from '../display-commands.js';
import { clockEndpoints } from '../clock.js';
import { managedCalendarEndpoints } from '../managed-calendars.js';
import { stopPickerEndpoints } from '../stop-picker.js';
import { registrationDraftEndpoints } from '../registration-drafts.js';
import { storageEndpoints } from '../storage.js';
type Media = { schema: unknown; example?: unknown };
type Operation = {
  parameters?: Record<string, unknown>[];
  responses: Record<string, { content?: Record<string, Media>; headers?: Record<string, unknown> }>;
};
export const canonicalExamples: Record<string, unknown> = {
  ...fixture.responses,
  ...Object.fromEntries(
    [...phoneSetupEndpoints, ...remoteEndpoints, ...displayCommandEndpoints, ...clockEndpoints, ...managedCalendarEndpoints.filter(({ response }) => response), ...stopPickerEndpoints.filter(({ response }) => response), ...registrationDraftEndpoints, ...storageEndpoints].map(({ method, path }) => {
      const key = method.toUpperCase() + ' ' + path;
      return [key, {
        data: apiExamples.responses[key],
        updatedAt: '2026-12-08T17:00:00.000Z',
        stale: false,
        locale: 'et',
        timezone: 'Europe/Tallinn',
        source: { id: 'mock', type: 'mock', observedAt: null },
      }];
    }),
  ),
  'GET /screen': {
    ...screenFixture.canonicalResponse,
    data: { ...screenFixture.canonicalResponse.data, rotation: [] },
  },
  'GET /devices/:id/feed': {
    ...fixture.responses['GET /devices/:id/feed'],
    data: {
      ...fixture.responses['GET /devices/:id/feed'].data,
      ...(apiExamples.responses['GET /devices/:id/feed'] as object),
    },
  },
  'GET /onboarding/drafts/:id/preview': {
    data: {
      ...draftsFixture.preview,
      weather: {
        current: { ...draftsFixture.preview.weather.current, localized: { description: 'Nõrk lumesadu' } },
        hourly: draftsFixture.preview.weather.hourly.map((hour) => ({ ...hour, localized: { description: 'Nõrk lumesadu' } })),
        daily: draftsFixture.preview.weather.daily.map((day) => ({ ...day, localized: { description: 'Nõrk lumesadu' } })),
      },
    },
    updatedAt: draftsFixture.preview.updatedAt, stale: true, locale: 'et', timezone: 'Europe/Tallinn',
    source: { id: 'mock', type: 'mock', observedAt: null },
  },
  'GET /markets/heatmap': indexFixture.canonicalResponse,
  ...Object.fromEntries(
    Object.entries(dataFixture.operations).map(([key, row]) => [key, row.canonicalResponse]),
  ),
  ...Object.fromEntries(
    Object.entries(transportFixture.operations).map(([key, row]) => [key, row.canonicalResponse]),
  ),
  ...Object.fromEntries(
    Object.entries(finalisationFixture.operations).map(([key, row]) => [
      key,
      row.canonicalResponse,
    ]),
  ),
  ...Object.fromEntries(
    Object.entries(clientErrorFixture.operations).map(([key, row]) => [key, row.canonicalResponse]),
  ),
  ...Object.fromEntries(
    Object.entries(imageFixture.operations)
      .filter(([, row]) => 'canonicalResponse' in row)
      .map(([key, row]) => [key, 'canonicalResponse' in row ? row.canonicalResponse : null]),
  ),
  'GET /demo/catalog': demoFixture.canonicalResponse,
  'GET /settings/schema': settingsFixture.canonicalResponse,
  'GET /me/activity': activityFixture.canonicalResponse,
  'GET /search': searchFixture.canonicalResponse,
  'GET /i18n/:lang': i18nFixture.canonicalResponse,
};
export function annotateCanonicalOpenApi(
  paths: Record<string, Record<string, unknown>>,
  endpoints: Endpoint[],
) {
  for (const endpoint of endpoints) {
    if (endpoint.path === '/health') continue;
    const path = '/api/v1' + endpoint.path.replace(/:([A-Za-z][A-Za-z0-9_]*)/g, '{$1}'),
      operation = paths[path]?.[endpoint.method] as Operation | undefined;
    if (!operation) continue;
    const response = operation.responses[String(endpoint.status ?? 200)];
    if (supportsCanonical(endpoint) && response?.content?.['application/json']) {
      operation.parameters ??= [];
      const nativeLang = operation.parameters.find(
        (parameter) => parameter.in === 'query' && parameter.name === 'lang',
      );
      const localeParameter = {
        name: 'lang',
        in: 'query',
        required: false,
        schema: z.toJSONSchema(uiLocaleSchema, { target: 'draft-2020-12' }),
        description:
          'Interface locale for canonical JSON. Publisher, authored and content-language fields retain their source language.',
        ...(nativeLang
          ? { 'x-hommik-legacy-schema': nativeLang.schema }
          : { 'x-hommik-representation': 'canonical' }),
      };
      if (nativeLang) {
        operation.parameters.push({
          name: 'contentLanguage',
          in: 'query',
          required: false,
          schema: nativeLang.schema,
          description: 'Original narration content language. Canonical JSON only.',
          'x-hommik-representation': 'canonical',
        });
        Object.assign(nativeLang, localeParameter);
      } else operation.parameters.push(localeParameter);
      operation.parameters.push({
        name: 'tz',
        in: 'query',
        required: false,
        schema: z.toJSONSchema(timezoneSchema, { target: 'draft-2020-12' }),
        example: 'Europe/Tallinn',
        description:
          'IANA request calendar override. Canonical JSON representation only; default application/json query is unchanged.',
        'x-hommik-representation': 'canonical',
      });
      const viewQuery = viewPageQuery(endpoint.method.toUpperCase() + ' ' + endpoint.path);
      if (
        cataloguePolicy(endpoint.method.toUpperCase() + ' ' + endpoint.path) ||
        historyPolicy(endpoint.method.toUpperCase() + ' ' + endpoint.path) ||
        viewQuery
      )
        for (const [name, schema] of Object.entries(viewQuery?.shape ?? cataloguePageQuery.shape))
          operation.parameters.push({
            name,
            in: 'query',
            required: false,
            schema: z.toJSONSchema(schema, { target: 'draft-2020-12' }),
            description: 'Cursor pagination. Canonical JSON representation only.',
            'x-hommik-representation': 'canonical',
          });
      response.content[CANONICAL_JSON] = {
        schema: z.toJSONSchema(canonicalModel(endpoint).schema, { target: 'draft-2020-12' }),
        example: canonicalExamples[endpoint.method.toUpperCase() + ' ' + endpoint.path],
      };
      response.headers = {
        ...response.headers,
        Vary: { schema: { type: 'string' }, example: 'Accept, Accept-Language' },
      };
    }
    for (const [status, error] of Object.entries(operation.responses)) {
      if (Number(status) < 400 || (status !== 'default' && !/^\d{3}$/.test(status))) continue;
      const legacy = error.content?.['application/json'];
      if (legacy)
        error.content![CANONICAL_JSON] = {
          schema: { $ref: '#/components/schemas/CanonicalError' },
          example: legacy.example,
        };
    }
  }
}
