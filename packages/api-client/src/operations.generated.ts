// Generated from backend/openapi.json; run npm run client:generate.
import type { FetchOptions } from 'openapi-fetch';
import type { operations } from './schema.generated.js';
import { requestSignal, type HommikClient } from './client.js';

export type DeleteApiV1AdminBroadcastsByIdRequest = Omit<
  FetchOptions<operations['deleteApiV1AdminBroadcastsById']>,
  'parseAs'
>;
export function deleteApiV1AdminBroadcastsById(
  client: HommikClient,
  options: DeleteApiV1AdminBroadcastsByIdRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.DELETE('/api/v1/admin/broadcasts/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
      }),
    {
      id: 'deleteApiV1AdminBroadcastsById',
      method: 'delete',
      path: '/api/v1/admin/broadcasts/{id}',
    },
    options.signal,
  );
}
export type DeleteApiV1AdminBroadcastsByIdResponse = Awaited<
  ReturnType<typeof deleteApiV1AdminBroadcastsById>
>;

export type DeleteApiV1AdminCuratedStoriesByStoryIdRequest = Omit<
  FetchOptions<operations['deleteApiV1AdminCuratedStoriesByStoryId']>,
  'parseAs'
>;
export function deleteApiV1AdminCuratedStoriesByStoryId(
  client: HommikClient,
  options: DeleteApiV1AdminCuratedStoriesByStoryIdRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.DELETE('/api/v1/admin/curated-stories/{storyId}', {
        ...options,
        signal: requestSignal(signal, options.signal),
      }),
    {
      id: 'deleteApiV1AdminCuratedStoriesByStoryId',
      method: 'delete',
      path: '/api/v1/admin/curated-stories/{storyId}',
    },
    options.signal,
  );
}
export type DeleteApiV1AdminCuratedStoriesByStoryIdResponse = Awaited<
  ReturnType<typeof deleteApiV1AdminCuratedStoriesByStoryId>
>;

export type DeleteApiV1AdminEmailSuppressionsByIdRequest = Omit<
  FetchOptions<operations['deleteApiV1AdminEmailSuppressionsById']>,
  'parseAs'
>;
export function deleteApiV1AdminEmailSuppressionsById(
  client: HommikClient,
  options: DeleteApiV1AdminEmailSuppressionsByIdRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.DELETE('/api/v1/admin/email/suppressions/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
      }),
    {
      id: 'deleteApiV1AdminEmailSuppressionsById',
      method: 'delete',
      path: '/api/v1/admin/email/suppressions/{id}',
    },
    options.signal,
  );
}
export type DeleteApiV1AdminEmailSuppressionsByIdResponse = Awaited<
  ReturnType<typeof deleteApiV1AdminEmailSuppressionsById>
>;

export type DeleteApiV1AdminFeatureFlagsByIdRequest = Omit<
  FetchOptions<operations['deleteApiV1AdminFeatureFlagsById']>,
  'parseAs'
>;
export function deleteApiV1AdminFeatureFlagsById(
  client: HommikClient,
  options: DeleteApiV1AdminFeatureFlagsByIdRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.DELETE('/api/v1/admin/feature-flags/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
      }),
    {
      id: 'deleteApiV1AdminFeatureFlagsById',
      method: 'delete',
      path: '/api/v1/admin/feature-flags/{id}',
    },
    options.signal,
  );
}
export type DeleteApiV1AdminFeatureFlagsByIdResponse = Awaited<
  ReturnType<typeof deleteApiV1AdminFeatureFlagsById>
>;

export type DeleteApiV1HouseholdsByIdRequest = Omit<
  FetchOptions<operations['deleteApiV1HouseholdsById']>,
  'parseAs'
>;
export function deleteApiV1HouseholdsById(
  client: HommikClient,
  options: DeleteApiV1HouseholdsByIdRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.DELETE('/api/v1/households/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
      }),
    { id: 'deleteApiV1HouseholdsById', method: 'delete', path: '/api/v1/households/{id}' },
    options.signal,
  );
}
export type DeleteApiV1HouseholdsByIdResponse = Awaited<
  ReturnType<typeof deleteApiV1HouseholdsById>
>;

export type DeleteApiV1HouseholdsByIdDevicesByDeviceIdRequest = Omit<
  FetchOptions<operations['deleteApiV1HouseholdsByIdDevicesByDeviceId']>,
  'parseAs'
>;
export function deleteApiV1HouseholdsByIdDevicesByDeviceId(
  client: HommikClient,
  options: DeleteApiV1HouseholdsByIdDevicesByDeviceIdRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.DELETE('/api/v1/households/{id}/devices/{deviceId}', {
        ...options,
        signal: requestSignal(signal, options.signal),
      }),
    {
      id: 'deleteApiV1HouseholdsByIdDevicesByDeviceId',
      method: 'delete',
      path: '/api/v1/households/{id}/devices/{deviceId}',
    },
    options.signal,
  );
}
export type DeleteApiV1HouseholdsByIdDevicesByDeviceIdResponse = Awaited<
  ReturnType<typeof deleteApiV1HouseholdsByIdDevicesByDeviceId>
>;

export type DeleteApiV1HouseholdsByIdInvitesByInviteIdRequest = Omit<
  FetchOptions<operations['deleteApiV1HouseholdsByIdInvitesByInviteId']>,
  'parseAs'
>;
export function deleteApiV1HouseholdsByIdInvitesByInviteId(
  client: HommikClient,
  options: DeleteApiV1HouseholdsByIdInvitesByInviteIdRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.DELETE('/api/v1/households/{id}/invites/{inviteId}', {
        ...options,
        signal: requestSignal(signal, options.signal),
      }),
    {
      id: 'deleteApiV1HouseholdsByIdInvitesByInviteId',
      method: 'delete',
      path: '/api/v1/households/{id}/invites/{inviteId}',
    },
    options.signal,
  );
}
export type DeleteApiV1HouseholdsByIdInvitesByInviteIdResponse = Awaited<
  ReturnType<typeof deleteApiV1HouseholdsByIdInvitesByInviteId>
>;

export type DeleteApiV1HouseholdsByIdListsByListIdRequest = Omit<
  FetchOptions<operations['deleteApiV1HouseholdsByIdListsByListId']>,
  'parseAs'
>;
export function deleteApiV1HouseholdsByIdListsByListId(
  client: HommikClient,
  options: DeleteApiV1HouseholdsByIdListsByListIdRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.DELETE('/api/v1/households/{id}/lists/{listId}', {
        ...options,
        signal: requestSignal(signal, options.signal),
      }),
    {
      id: 'deleteApiV1HouseholdsByIdListsByListId',
      method: 'delete',
      path: '/api/v1/households/{id}/lists/{listId}',
    },
    options.signal,
  );
}
export type DeleteApiV1HouseholdsByIdListsByListIdResponse = Awaited<
  ReturnType<typeof deleteApiV1HouseholdsByIdListsByListId>
>;

export type DeleteApiV1HouseholdsByIdListsByListIdItemsByItemIdRequest = Omit<
  FetchOptions<operations['deleteApiV1HouseholdsByIdListsByListIdItemsByItemId']>,
  'parseAs'
>;
export function deleteApiV1HouseholdsByIdListsByListIdItemsByItemId(
  client: HommikClient,
  options: DeleteApiV1HouseholdsByIdListsByListIdItemsByItemIdRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.DELETE('/api/v1/households/{id}/lists/{listId}/items/{itemId}', {
        ...options,
        signal: requestSignal(signal, options.signal),
      }),
    {
      id: 'deleteApiV1HouseholdsByIdListsByListIdItemsByItemId',
      method: 'delete',
      path: '/api/v1/households/{id}/lists/{listId}/items/{itemId}',
    },
    options.signal,
  );
}
export type DeleteApiV1HouseholdsByIdListsByListIdItemsByItemIdResponse = Awaited<
  ReturnType<typeof deleteApiV1HouseholdsByIdListsByListIdItemsByItemId>
>;

export type DeleteApiV1HouseholdsByIdMembersByUserIdRequest = Omit<
  FetchOptions<operations['deleteApiV1HouseholdsByIdMembersByUserId']>,
  'parseAs'
>;
export function deleteApiV1HouseholdsByIdMembersByUserId(
  client: HommikClient,
  options: DeleteApiV1HouseholdsByIdMembersByUserIdRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.DELETE('/api/v1/households/{id}/members/{userId}', {
        ...options,
        signal: requestSignal(signal, options.signal),
      }),
    {
      id: 'deleteApiV1HouseholdsByIdMembersByUserId',
      method: 'delete',
      path: '/api/v1/households/{id}/members/{userId}',
    },
    options.signal,
  );
}
export type DeleteApiV1HouseholdsByIdMembersByUserIdResponse = Awaited<
  ReturnType<typeof deleteApiV1HouseholdsByIdMembersByUserId>
>;

export type DeleteApiV1HouseholdsByIdNotesByNoteIdRequest = Omit<
  FetchOptions<operations['deleteApiV1HouseholdsByIdNotesByNoteId']>,
  'parseAs'
>;
export function deleteApiV1HouseholdsByIdNotesByNoteId(
  client: HommikClient,
  options: DeleteApiV1HouseholdsByIdNotesByNoteIdRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.DELETE('/api/v1/households/{id}/notes/{noteId}', {
        ...options,
        signal: requestSignal(signal, options.signal),
      }),
    {
      id: 'deleteApiV1HouseholdsByIdNotesByNoteId',
      method: 'delete',
      path: '/api/v1/households/{id}/notes/{noteId}',
    },
    options.signal,
  );
}
export type DeleteApiV1HouseholdsByIdNotesByNoteIdResponse = Awaited<
  ReturnType<typeof deleteApiV1HouseholdsByIdNotesByNoteId>
>;

export type DeleteApiV1HouseholdsByIdRemindersByReminderIdRequest = Omit<
  FetchOptions<operations['deleteApiV1HouseholdsByIdRemindersByReminderId']>,
  'parseAs'
>;
export function deleteApiV1HouseholdsByIdRemindersByReminderId(
  client: HommikClient,
  options: DeleteApiV1HouseholdsByIdRemindersByReminderIdRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.DELETE('/api/v1/households/{id}/reminders/{reminderId}', {
        ...options,
        signal: requestSignal(signal, options.signal),
      }),
    {
      id: 'deleteApiV1HouseholdsByIdRemindersByReminderId',
      method: 'delete',
      path: '/api/v1/households/{id}/reminders/{reminderId}',
    },
    options.signal,
  );
}
export type DeleteApiV1HouseholdsByIdRemindersByReminderIdResponse = Awaited<
  ReturnType<typeof deleteApiV1HouseholdsByIdRemindersByReminderId>
>;

export type DeleteApiV1MeRequest = Omit<FetchOptions<operations['deleteApiV1Me']>, 'parseAs'>;
export function deleteApiV1Me(client: HommikClient, options: DeleteApiV1MeRequest) {
  return client.execute(
    (signal) =>
      client.raw.DELETE('/api/v1/me', {
        ...options,
        signal: requestSignal(signal, options.signal),
      }),
    { id: 'deleteApiV1Me', method: 'delete', path: '/api/v1/me' },
    options.signal,
  );
}
export type DeleteApiV1MeResponse = Awaited<ReturnType<typeof deleteApiV1Me>>;

export type DeleteApiV1MeAlertRulesRequest = Omit<
  FetchOptions<operations['deleteApiV1MeAlertRules']>,
  'parseAs'
>;
export function deleteApiV1MeAlertRules(
  client: HommikClient,
  options: DeleteApiV1MeAlertRulesRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.DELETE('/api/v1/me/alert-rules', {
        ...options,
        signal: requestSignal(signal, options.signal),
      }),
    { id: 'deleteApiV1MeAlertRules', method: 'delete', path: '/api/v1/me/alert-rules' },
    options.signal,
  );
}
export type DeleteApiV1MeAlertRulesResponse = Awaited<ReturnType<typeof deleteApiV1MeAlertRules>>;

export type DeleteApiV1MeAlertRulesByIdRequest = Omit<
  FetchOptions<operations['deleteApiV1MeAlertRulesById']>,
  'parseAs'
>;
export function deleteApiV1MeAlertRulesById(
  client: HommikClient,
  options: DeleteApiV1MeAlertRulesByIdRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.DELETE('/api/v1/me/alert-rules/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
      }),
    { id: 'deleteApiV1MeAlertRulesById', method: 'delete', path: '/api/v1/me/alert-rules/{id}' },
    options.signal,
  );
}
export type DeleteApiV1MeAlertRulesByIdResponse = Awaited<
  ReturnType<typeof deleteApiV1MeAlertRulesById>
>;

export type DeleteApiV1MeAlertsByIdRequest = Omit<
  FetchOptions<operations['deleteApiV1MeAlertsById']>,
  'parseAs'
>;
export function deleteApiV1MeAlertsById(
  client: HommikClient,
  options: DeleteApiV1MeAlertsByIdRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.DELETE('/api/v1/me/alerts/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
      }),
    { id: 'deleteApiV1MeAlertsById', method: 'delete', path: '/api/v1/me/alerts/{id}' },
    options.signal,
  );
}
export type DeleteApiV1MeAlertsByIdResponse = Awaited<ReturnType<typeof deleteApiV1MeAlertsById>>;

export type DeleteApiV1MeAutomationsByIdRequest = Omit<
  FetchOptions<operations['deleteApiV1MeAutomationsById']>,
  'parseAs'
>;
export function deleteApiV1MeAutomationsById(
  client: HommikClient,
  options: DeleteApiV1MeAutomationsByIdRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.DELETE('/api/v1/me/automations/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
      }),
    { id: 'deleteApiV1MeAutomationsById', method: 'delete', path: '/api/v1/me/automations/{id}' },
    options.signal,
  );
}
export type DeleteApiV1MeAutomationsByIdResponse = Awaited<
  ReturnType<typeof deleteApiV1MeAutomationsById>
>;

export type DeleteApiV1MeCalendarsConnectionsByIdRequest = Omit<
  FetchOptions<operations['deleteApiV1MeCalendarsConnectionsById']>,
  'parseAs'
>;
export function deleteApiV1MeCalendarsConnectionsById(
  client: HommikClient,
  options: DeleteApiV1MeCalendarsConnectionsByIdRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.DELETE('/api/v1/me/calendars/connections/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
      }),
    {
      id: 'deleteApiV1MeCalendarsConnectionsById',
      method: 'delete',
      path: '/api/v1/me/calendars/connections/{id}',
    },
    options.signal,
  );
}
export type DeleteApiV1MeCalendarsConnectionsByIdResponse = Awaited<
  ReturnType<typeof deleteApiV1MeCalendarsConnectionsById>
>;

export type DeleteApiV1MeDevicesByIdRequest = Omit<
  FetchOptions<operations['deleteApiV1MeDevicesById']>,
  'parseAs'
>;
export function deleteApiV1MeDevicesById(
  client: HommikClient,
  options: DeleteApiV1MeDevicesByIdRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.DELETE('/api/v1/me/devices/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
      }),
    { id: 'deleteApiV1MeDevicesById', method: 'delete', path: '/api/v1/me/devices/{id}' },
    options.signal,
  );
}
export type DeleteApiV1MeDevicesByIdResponse = Awaited<ReturnType<typeof deleteApiV1MeDevicesById>>;

export type DeleteApiV1MeDevicesByIdLogConsentsByConsentIdRequest = Omit<
  FetchOptions<operations['deleteApiV1MeDevicesByIdLogConsentsByConsentId']>,
  'parseAs'
>;
export function deleteApiV1MeDevicesByIdLogConsentsByConsentId(
  client: HommikClient,
  options: DeleteApiV1MeDevicesByIdLogConsentsByConsentIdRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.DELETE('/api/v1/me/devices/{id}/log-consents/{consentId}', {
        ...options,
        signal: requestSignal(signal, options.signal),
      }),
    {
      id: 'deleteApiV1MeDevicesByIdLogConsentsByConsentId',
      method: 'delete',
      path: '/api/v1/me/devices/{id}/log-consents/{consentId}',
    },
    options.signal,
  );
}
export type DeleteApiV1MeDevicesByIdLogConsentsByConsentIdResponse = Awaited<
  ReturnType<typeof deleteApiV1MeDevicesByIdLogConsentsByConsentId>
>;

export type DeleteApiV1MeHistoryRequest = Omit<
  FetchOptions<operations['deleteApiV1MeHistory']>,
  'parseAs'
>;
export function deleteApiV1MeHistory(
  client: HommikClient,
  options: DeleteApiV1MeHistoryRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.DELETE('/api/v1/me/history', {
        ...options,
        signal: requestSignal(signal, options.signal),
      }),
    { id: 'deleteApiV1MeHistory', method: 'delete', path: '/api/v1/me/history' },
    options.signal,
  );
}
export type DeleteApiV1MeHistoryResponse = Awaited<ReturnType<typeof deleteApiV1MeHistory>>;

export type DeleteApiV1MeIntegrationsHomeassistantRequest = Omit<
  FetchOptions<operations['deleteApiV1MeIntegrationsHomeassistant']>,
  'parseAs'
>;
export function deleteApiV1MeIntegrationsHomeassistant(
  client: HommikClient,
  options: DeleteApiV1MeIntegrationsHomeassistantRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.DELETE('/api/v1/me/integrations/homeassistant', {
        ...options,
        signal: requestSignal(signal, options.signal),
      }),
    {
      id: 'deleteApiV1MeIntegrationsHomeassistant',
      method: 'delete',
      path: '/api/v1/me/integrations/homeassistant',
    },
    options.signal,
  );
}
export type DeleteApiV1MeIntegrationsHomeassistantResponse = Awaited<
  ReturnType<typeof deleteApiV1MeIntegrationsHomeassistant>
>;

export type DeleteApiV1MeIntegrationsShellyByIdRequest = Omit<
  FetchOptions<operations['deleteApiV1MeIntegrationsShellyById']>,
  'parseAs'
>;
export function deleteApiV1MeIntegrationsShellyById(
  client: HommikClient,
  options: DeleteApiV1MeIntegrationsShellyByIdRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.DELETE('/api/v1/me/integrations/shelly/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
      }),
    {
      id: 'deleteApiV1MeIntegrationsShellyById',
      method: 'delete',
      path: '/api/v1/me/integrations/shelly/{id}',
    },
    options.signal,
  );
}
export type DeleteApiV1MeIntegrationsShellyByIdResponse = Awaited<
  ReturnType<typeof deleteApiV1MeIntegrationsShellyById>
>;

export type DeleteApiV1MeNewsFiltersByIdRequest = Omit<
  FetchOptions<operations['deleteApiV1MeNewsFiltersById']>,
  'parseAs'
>;
export function deleteApiV1MeNewsFiltersById(
  client: HommikClient,
  options: DeleteApiV1MeNewsFiltersByIdRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.DELETE('/api/v1/me/news-filters/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
      }),
    { id: 'deleteApiV1MeNewsFiltersById', method: 'delete', path: '/api/v1/me/news-filters/{id}' },
    options.signal,
  );
}
export type DeleteApiV1MeNewsFiltersByIdResponse = Awaited<
  ReturnType<typeof deleteApiV1MeNewsFiltersById>
>;

export type DeleteApiV1MeParcelsByIdRequest = Omit<
  FetchOptions<operations['deleteApiV1MeParcelsById']>,
  'parseAs'
>;
export function deleteApiV1MeParcelsById(
  client: HommikClient,
  options: DeleteApiV1MeParcelsByIdRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.DELETE('/api/v1/me/parcels/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
      }),
    { id: 'deleteApiV1MeParcelsById', method: 'delete', path: '/api/v1/me/parcels/{id}' },
    options.signal,
  );
}
export type DeleteApiV1MeParcelsByIdResponse = Awaited<ReturnType<typeof deleteApiV1MeParcelsById>>;

export type DeleteApiV1MePortfolioByIdRequest = Omit<
  FetchOptions<operations['deleteApiV1MePortfolioById']>,
  'parseAs'
>;
export function deleteApiV1MePortfolioById(
  client: HommikClient,
  options: DeleteApiV1MePortfolioByIdRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.DELETE('/api/v1/me/portfolio/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
      }),
    { id: 'deleteApiV1MePortfolioById', method: 'delete', path: '/api/v1/me/portfolio/{id}' },
    options.signal,
  );
}
export type DeleteApiV1MePortfolioByIdResponse = Awaited<
  ReturnType<typeof deleteApiV1MePortfolioById>
>;

export type DeleteApiV1MePushSubscriptionsByIdRequest = Omit<
  FetchOptions<operations['deleteApiV1MePushSubscriptionsById']>,
  'parseAs'
>;
export function deleteApiV1MePushSubscriptionsById(
  client: HommikClient,
  options: DeleteApiV1MePushSubscriptionsByIdRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.DELETE('/api/v1/me/push-subscriptions/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
      }),
    {
      id: 'deleteApiV1MePushSubscriptionsById',
      method: 'delete',
      path: '/api/v1/me/push-subscriptions/{id}',
    },
    options.signal,
  );
}
export type DeleteApiV1MePushSubscriptionsByIdResponse = Awaited<
  ReturnType<typeof deleteApiV1MePushSubscriptionsById>
>;

export type DeleteApiV1MeSavedByArticleIdRequest = Omit<
  FetchOptions<operations['deleteApiV1MeSavedByArticleId']>,
  'parseAs'
>;
export function deleteApiV1MeSavedByArticleId(
  client: HommikClient,
  options: DeleteApiV1MeSavedByArticleIdRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.DELETE('/api/v1/me/saved/{articleId}', {
        ...options,
        signal: requestSignal(signal, options.signal),
      }),
    { id: 'deleteApiV1MeSavedByArticleId', method: 'delete', path: '/api/v1/me/saved/{articleId}' },
    options.signal,
  );
}
export type DeleteApiV1MeSavedByArticleIdResponse = Awaited<
  ReturnType<typeof deleteApiV1MeSavedByArticleId>
>;

export type DeleteApiV1MeStopsByStopIdRequest = Omit<
  FetchOptions<operations['deleteApiV1MeStopsByStopId']>,
  'parseAs'
>;
export function deleteApiV1MeStopsByStopId(
  client: HommikClient,
  options: DeleteApiV1MeStopsByStopIdRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.DELETE('/api/v1/me/stops/{stopId}', {
        ...options,
        signal: requestSignal(signal, options.signal),
      }),
    { id: 'deleteApiV1MeStopsByStopId', method: 'delete', path: '/api/v1/me/stops/{stopId}' },
    options.signal,
  );
}
export type DeleteApiV1MeStopsByStopIdResponse = Awaited<
  ReturnType<typeof deleteApiV1MeStopsByStopId>
>;

export type GetApiOpenapiJsonRequest = Omit<
  FetchOptions<operations['getApiOpenapiJson']>,
  'parseAs'
>;
export function getApiOpenapiJson(client: HommikClient, options: GetApiOpenapiJsonRequest = {}) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/openapi.json', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiOpenapiJson', method: 'get', path: '/api/openapi.json' },
    options.signal,
  );
}
export type GetApiOpenapiJsonResponse = Awaited<ReturnType<typeof getApiOpenapiJson>>;

export type GetApiV1AdminAnalyticsRequest = Omit<
  FetchOptions<operations['getApiV1AdminAnalytics']>,
  'parseAs'
>;
export function getApiV1AdminAnalytics(
  client: HommikClient,
  options: GetApiV1AdminAnalyticsRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/admin/analytics', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1AdminAnalytics', method: 'get', path: '/api/v1/admin/analytics' },
    options.signal,
  );
}
export type GetApiV1AdminAnalyticsResponse = Awaited<ReturnType<typeof getApiV1AdminAnalytics>>;

export type GetApiV1AdminAuditLogRequest = Omit<
  FetchOptions<operations['getApiV1AdminAuditLog']>,
  'parseAs'
>;
export function getApiV1AdminAuditLog(client: HommikClient, options: GetApiV1AdminAuditLogRequest) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/admin/audit-log', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1AdminAuditLog', method: 'get', path: '/api/v1/admin/audit-log' },
    options.signal,
  );
}
export type GetApiV1AdminAuditLogResponse = Awaited<ReturnType<typeof getApiV1AdminAuditLog>>;

export type GetApiV1AdminBroadcastsRequest = Omit<
  FetchOptions<operations['getApiV1AdminBroadcasts']>,
  'parseAs'
>;
export function getApiV1AdminBroadcasts(
  client: HommikClient,
  options: GetApiV1AdminBroadcastsRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/admin/broadcasts', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1AdminBroadcasts', method: 'get', path: '/api/v1/admin/broadcasts' },
    options.signal,
  );
}
export type GetApiV1AdminBroadcastsResponse = Awaited<ReturnType<typeof getApiV1AdminBroadcasts>>;

export type GetApiV1AdminClassifierExamplesRequest = Omit<
  FetchOptions<operations['getApiV1AdminClassifierExamples']>,
  'parseAs'
>;
export function getApiV1AdminClassifierExamples(
  client: HommikClient,
  options: GetApiV1AdminClassifierExamplesRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/admin/classifier-examples', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'getApiV1AdminClassifierExamples',
      method: 'get',
      path: '/api/v1/admin/classifier-examples',
    },
    options.signal,
  );
}
export type GetApiV1AdminClassifierExamplesResponse = Awaited<
  ReturnType<typeof getApiV1AdminClassifierExamples>
>;

export type GetApiV1AdminClassifiersAccuracyRequest = Omit<
  FetchOptions<operations['getApiV1AdminClassifiersAccuracy']>,
  'parseAs'
>;
export function getApiV1AdminClassifiersAccuracy(
  client: HommikClient,
  options: GetApiV1AdminClassifiersAccuracyRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/admin/classifiers/accuracy', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'getApiV1AdminClassifiersAccuracy',
      method: 'get',
      path: '/api/v1/admin/classifiers/accuracy',
    },
    options.signal,
  );
}
export type GetApiV1AdminClassifiersAccuracyResponse = Awaited<
  ReturnType<typeof getApiV1AdminClassifiersAccuracy>
>;

export type GetApiV1AdminClassifiersStatusRequest = Omit<
  FetchOptions<operations['getApiV1AdminClassifiersStatus']>,
  'parseAs'
>;
export function getApiV1AdminClassifiersStatus(
  client: HommikClient,
  options: GetApiV1AdminClassifiersStatusRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/admin/classifiers/status', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'getApiV1AdminClassifiersStatus',
      method: 'get',
      path: '/api/v1/admin/classifiers/status',
    },
    options.signal,
  );
}
export type GetApiV1AdminClassifiersStatusResponse = Awaited<
  ReturnType<typeof getApiV1AdminClassifiersStatus>
>;

export type GetApiV1AdminCuratedStoriesRequest = Omit<
  FetchOptions<operations['getApiV1AdminCuratedStories']>,
  'parseAs'
>;
export function getApiV1AdminCuratedStories(
  client: HommikClient,
  options: GetApiV1AdminCuratedStoriesRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/admin/curated-stories', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1AdminCuratedStories', method: 'get', path: '/api/v1/admin/curated-stories' },
    options.signal,
  );
}
export type GetApiV1AdminCuratedStoriesResponse = Awaited<
  ReturnType<typeof getApiV1AdminCuratedStories>
>;

export type GetApiV1AdminDataQualityRequest = Omit<
  FetchOptions<operations['getApiV1AdminDataQuality']>,
  'parseAs'
>;
export function getApiV1AdminDataQuality(
  client: HommikClient,
  options: GetApiV1AdminDataQualityRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/admin/data-quality', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1AdminDataQuality', method: 'get', path: '/api/v1/admin/data-quality' },
    options.signal,
  );
}
export type GetApiV1AdminDataQualityResponse = Awaited<ReturnType<typeof getApiV1AdminDataQuality>>;

export type GetApiV1AdminDataQualityAlertsRequest = Omit<
  FetchOptions<operations['getApiV1AdminDataQualityAlerts']>,
  'parseAs'
>;
export function getApiV1AdminDataQualityAlerts(
  client: HommikClient,
  options: GetApiV1AdminDataQualityAlertsRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/admin/data-quality/alerts', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'getApiV1AdminDataQualityAlerts',
      method: 'get',
      path: '/api/v1/admin/data-quality/alerts',
    },
    options.signal,
  );
}
export type GetApiV1AdminDataQualityAlertsResponse = Awaited<
  ReturnType<typeof getApiV1AdminDataQualityAlerts>
>;

export type GetApiV1AdminDataSourcesRequest = Omit<
  FetchOptions<operations['getApiV1AdminDataSources']>,
  'parseAs'
>;
export function getApiV1AdminDataSources(
  client: HommikClient,
  options: GetApiV1AdminDataSourcesRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/admin/data-sources', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1AdminDataSources', method: 'get', path: '/api/v1/admin/data-sources' },
    options.signal,
  );
}
export type GetApiV1AdminDataSourcesResponse = Awaited<ReturnType<typeof getApiV1AdminDataSources>>;

export type GetApiV1AdminDeadLettersRequest = Omit<
  FetchOptions<operations['getApiV1AdminDeadLetters']>,
  'parseAs'
>;
export function getApiV1AdminDeadLetters(
  client: HommikClient,
  options: GetApiV1AdminDeadLettersRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/admin/dead-letters', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1AdminDeadLetters', method: 'get', path: '/api/v1/admin/dead-letters' },
    options.signal,
  );
}
export type GetApiV1AdminDeadLettersResponse = Awaited<ReturnType<typeof getApiV1AdminDeadLetters>>;

export type GetApiV1AdminDeviceReleasesRequest = Omit<
  FetchOptions<operations['getApiV1AdminDeviceReleases']>,
  'parseAs'
>;
export function getApiV1AdminDeviceReleases(
  client: HommikClient,
  options: GetApiV1AdminDeviceReleasesRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/admin/device-releases', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1AdminDeviceReleases', method: 'get', path: '/api/v1/admin/device-releases' },
    options.signal,
  );
}
export type GetApiV1AdminDeviceReleasesResponse = Awaited<
  ReturnType<typeof getApiV1AdminDeviceReleases>
>;

export type GetApiV1AdminDevicesRequest = Omit<
  FetchOptions<operations['getApiV1AdminDevices']>,
  'parseAs'
>;
export function getApiV1AdminDevices(
  client: HommikClient,
  options: GetApiV1AdminDevicesRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/admin/devices', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1AdminDevices', method: 'get', path: '/api/v1/admin/devices' },
    options.signal,
  );
}
export type GetApiV1AdminDevicesResponse = Awaited<ReturnType<typeof getApiV1AdminDevices>>;

export type GetApiV1AdminDevicesByIdRequest = Omit<
  FetchOptions<operations['getApiV1AdminDevicesById']>,
  'parseAs'
>;
export function getApiV1AdminDevicesById(
  client: HommikClient,
  options: GetApiV1AdminDevicesByIdRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/admin/devices/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1AdminDevicesById', method: 'get', path: '/api/v1/admin/devices/{id}' },
    options.signal,
  );
}
export type GetApiV1AdminDevicesByIdResponse = Awaited<ReturnType<typeof getApiV1AdminDevicesById>>;

export type GetApiV1AdminDevicesByIdLogRequestsRequest = Omit<
  FetchOptions<operations['getApiV1AdminDevicesByIdLogRequests']>,
  'parseAs'
>;
export function getApiV1AdminDevicesByIdLogRequests(
  client: HommikClient,
  options: GetApiV1AdminDevicesByIdLogRequestsRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/admin/devices/{id}/log-requests', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'getApiV1AdminDevicesByIdLogRequests',
      method: 'get',
      path: '/api/v1/admin/devices/{id}/log-requests',
    },
    options.signal,
  );
}
export type GetApiV1AdminDevicesByIdLogRequestsResponse = Awaited<
  ReturnType<typeof getApiV1AdminDevicesByIdLogRequests>
>;

export type GetApiV1AdminDevicesByIdLogRequestsByRequestIdRequest = Omit<
  FetchOptions<operations['getApiV1AdminDevicesByIdLogRequestsByRequestId']>,
  'parseAs'
>;
export function getApiV1AdminDevicesByIdLogRequestsByRequestId(
  client: HommikClient,
  options: GetApiV1AdminDevicesByIdLogRequestsByRequestIdRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/admin/devices/{id}/log-requests/{requestId}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'getApiV1AdminDevicesByIdLogRequestsByRequestId',
      method: 'get',
      path: '/api/v1/admin/devices/{id}/log-requests/{requestId}',
    },
    options.signal,
  );
}
export type GetApiV1AdminDevicesByIdLogRequestsByRequestIdResponse = Awaited<
  ReturnType<typeof getApiV1AdminDevicesByIdLogRequestsByRequestId>
>;

export type GetApiV1AdminEmailDeliveriesRequest = Omit<
  FetchOptions<operations['getApiV1AdminEmailDeliveries']>,
  'parseAs'
>;
export function getApiV1AdminEmailDeliveries(
  client: HommikClient,
  options: GetApiV1AdminEmailDeliveriesRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/admin/email/deliveries', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1AdminEmailDeliveries', method: 'get', path: '/api/v1/admin/email/deliveries' },
    options.signal,
  );
}
export type GetApiV1AdminEmailDeliveriesResponse = Awaited<
  ReturnType<typeof getApiV1AdminEmailDeliveries>
>;

export type GetApiV1AdminEmailSuppressionsRequest = Omit<
  FetchOptions<operations['getApiV1AdminEmailSuppressions']>,
  'parseAs'
>;
export function getApiV1AdminEmailSuppressions(
  client: HommikClient,
  options: GetApiV1AdminEmailSuppressionsRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/admin/email/suppressions', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'getApiV1AdminEmailSuppressions',
      method: 'get',
      path: '/api/v1/admin/email/suppressions',
    },
    options.signal,
  );
}
export type GetApiV1AdminEmailSuppressionsResponse = Awaited<
  ReturnType<typeof getApiV1AdminEmailSuppressions>
>;

export type GetApiV1AdminExperimentsRequest = Omit<
  FetchOptions<operations['getApiV1AdminExperiments']>,
  'parseAs'
>;
export function getApiV1AdminExperiments(
  client: HommikClient,
  options: GetApiV1AdminExperimentsRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/admin/experiments', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1AdminExperiments', method: 'get', path: '/api/v1/admin/experiments' },
    options.signal,
  );
}
export type GetApiV1AdminExperimentsResponse = Awaited<ReturnType<typeof getApiV1AdminExperiments>>;

export type GetApiV1AdminExperimentsByIdResultsRequest = Omit<
  FetchOptions<operations['getApiV1AdminExperimentsByIdResults']>,
  'parseAs'
>;
export function getApiV1AdminExperimentsByIdResults(
  client: HommikClient,
  options: GetApiV1AdminExperimentsByIdResultsRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/admin/experiments/{id}/results', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'getApiV1AdminExperimentsByIdResults',
      method: 'get',
      path: '/api/v1/admin/experiments/{id}/results',
    },
    options.signal,
  );
}
export type GetApiV1AdminExperimentsByIdResultsResponse = Awaited<
  ReturnType<typeof getApiV1AdminExperimentsByIdResults>
>;

export type GetApiV1AdminFeatureFlagsRequest = Omit<
  FetchOptions<operations['getApiV1AdminFeatureFlags']>,
  'parseAs'
>;
export function getApiV1AdminFeatureFlags(
  client: HommikClient,
  options: GetApiV1AdminFeatureFlagsRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/admin/feature-flags', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1AdminFeatureFlags', method: 'get', path: '/api/v1/admin/feature-flags' },
    options.signal,
  );
}
export type GetApiV1AdminFeatureFlagsResponse = Awaited<
  ReturnType<typeof getApiV1AdminFeatureFlags>
>;

export type GetApiV1AdminFeatureFlagsCatalogRequest = Omit<
  FetchOptions<operations['getApiV1AdminFeatureFlagsCatalog']>,
  'parseAs'
>;
export function getApiV1AdminFeatureFlagsCatalog(
  client: HommikClient,
  options: GetApiV1AdminFeatureFlagsCatalogRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/admin/feature-flags/catalog', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'getApiV1AdminFeatureFlagsCatalog',
      method: 'get',
      path: '/api/v1/admin/feature-flags/catalog',
    },
    options.signal,
  );
}
export type GetApiV1AdminFeatureFlagsCatalogResponse = Awaited<
  ReturnType<typeof getApiV1AdminFeatureFlagsCatalog>
>;

export type GetApiV1AdminFeatureFlagsEvaluateRequest = Omit<
  FetchOptions<operations['getApiV1AdminFeatureFlagsEvaluate']>,
  'parseAs'
>;
export function getApiV1AdminFeatureFlagsEvaluate(
  client: HommikClient,
  options: GetApiV1AdminFeatureFlagsEvaluateRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/admin/feature-flags/evaluate', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'getApiV1AdminFeatureFlagsEvaluate',
      method: 'get',
      path: '/api/v1/admin/feature-flags/evaluate',
    },
    options.signal,
  );
}
export type GetApiV1AdminFeatureFlagsEvaluateResponse = Awaited<
  ReturnType<typeof getApiV1AdminFeatureFlagsEvaluate>
>;

export type GetApiV1AdminFeedbackRequest = Omit<
  FetchOptions<operations['getApiV1AdminFeedback']>,
  'parseAs'
>;
export function getApiV1AdminFeedback(client: HommikClient, options: GetApiV1AdminFeedbackRequest) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/admin/feedback', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1AdminFeedback', method: 'get', path: '/api/v1/admin/feedback' },
    options.signal,
  );
}
export type GetApiV1AdminFeedbackResponse = Awaited<ReturnType<typeof getApiV1AdminFeedback>>;

export type GetApiV1AdminFeedsRequest = Omit<
  FetchOptions<operations['getApiV1AdminFeeds']>,
  'parseAs'
>;
export function getApiV1AdminFeeds(client: HommikClient, options: GetApiV1AdminFeedsRequest = {}) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/admin/feeds', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1AdminFeeds', method: 'get', path: '/api/v1/admin/feeds' },
    options.signal,
  );
}
export type GetApiV1AdminFeedsResponse = Awaited<ReturnType<typeof getApiV1AdminFeeds>>;

export type GetApiV1AdminForecastRequest = Omit<
  FetchOptions<operations['getApiV1AdminForecast']>,
  'parseAs'
>;
export function getApiV1AdminForecast(
  client: HommikClient,
  options: GetApiV1AdminForecastRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/admin/forecast', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1AdminForecast', method: 'get', path: '/api/v1/admin/forecast' },
    options.signal,
  );
}
export type GetApiV1AdminForecastResponse = Awaited<ReturnType<typeof getApiV1AdminForecast>>;

export type GetApiV1AdminJobCatalogRequest = Omit<
  FetchOptions<operations['getApiV1AdminJobCatalog']>,
  'parseAs'
>;
export function getApiV1AdminJobCatalog(
  client: HommikClient,
  options: GetApiV1AdminJobCatalogRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/admin/job-catalog', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1AdminJobCatalog', method: 'get', path: '/api/v1/admin/job-catalog' },
    options.signal,
  );
}
export type GetApiV1AdminJobCatalogResponse = Awaited<ReturnType<typeof getApiV1AdminJobCatalog>>;

export type GetApiV1AdminJobRequestsRequest = Omit<
  FetchOptions<operations['getApiV1AdminJobRequests']>,
  'parseAs'
>;
export function getApiV1AdminJobRequests(
  client: HommikClient,
  options: GetApiV1AdminJobRequestsRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/admin/job-requests', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1AdminJobRequests', method: 'get', path: '/api/v1/admin/job-requests' },
    options.signal,
  );
}
export type GetApiV1AdminJobRequestsResponse = Awaited<ReturnType<typeof getApiV1AdminJobRequests>>;

export type GetApiV1AdminJobsRequest = Omit<
  FetchOptions<operations['getApiV1AdminJobs']>,
  'parseAs'
>;
export function getApiV1AdminJobs(client: HommikClient, options: GetApiV1AdminJobsRequest = {}) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/admin/jobs', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1AdminJobs', method: 'get', path: '/api/v1/admin/jobs' },
    options.signal,
  );
}
export type GetApiV1AdminJobsResponse = Awaited<ReturnType<typeof getApiV1AdminJobs>>;

export type GetApiV1AdminStatusRequest = Omit<
  FetchOptions<operations['getApiV1AdminStatus']>,
  'parseAs'
>;
export function getApiV1AdminStatus(
  client: HommikClient,
  options: GetApiV1AdminStatusRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/admin/status', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1AdminStatus', method: 'get', path: '/api/v1/admin/status' },
    options.signal,
  );
}
export type GetApiV1AdminStatusResponse = Awaited<ReturnType<typeof getApiV1AdminStatus>>;

export type GetApiV1AdminUsersRequest = Omit<
  FetchOptions<operations['getApiV1AdminUsers']>,
  'parseAs'
>;
export function getApiV1AdminUsers(client: HommikClient, options: GetApiV1AdminUsersRequest) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/admin/users', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1AdminUsers', method: 'get', path: '/api/v1/admin/users' },
    options.signal,
  );
}
export type GetApiV1AdminUsersResponse = Awaited<ReturnType<typeof getApiV1AdminUsers>>;

export type GetApiV1AuthMeRequest = Omit<FetchOptions<operations['getApiV1AuthMe']>, 'parseAs'>;
export function getApiV1AuthMe(client: HommikClient, options: GetApiV1AuthMeRequest = {}) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/auth/me', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1AuthMe', method: 'get', path: '/api/v1/auth/me' },
    options.signal,
  );
}
export type GetApiV1AuthMeResponse = Awaited<ReturnType<typeof getApiV1AuthMe>>;

export type GetApiV1BalticGridRequest = Omit<
  FetchOptions<operations['getApiV1BalticGrid']>,
  'parseAs'
>;
export function getApiV1BalticGrid(client: HommikClient, options: GetApiV1BalticGridRequest = {}) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/baltic/grid', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1BalticGrid', method: 'get', path: '/api/v1/baltic/grid' },
    options.signal,
  );
}
export type GetApiV1BalticGridResponse = Awaited<ReturnType<typeof getApiV1BalticGrid>>;

export type GetApiV1BalticIncidentsRequest = Omit<
  FetchOptions<operations['getApiV1BalticIncidents']>,
  'parseAs'
>;
export function getApiV1BalticIncidents(
  client: HommikClient,
  options: GetApiV1BalticIncidentsRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/baltic/incidents', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1BalticIncidents', method: 'get', path: '/api/v1/baltic/incidents' },
    options.signal,
  );
}
export type GetApiV1BalticIncidentsResponse = Awaited<ReturnType<typeof getApiV1BalticIncidents>>;

export type GetApiV1BalticInterconnectorsRequest = Omit<
  FetchOptions<operations['getApiV1BalticInterconnectors']>,
  'parseAs'
>;
export function getApiV1BalticInterconnectors(
  client: HommikClient,
  options: GetApiV1BalticInterconnectorsRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/baltic/interconnectors', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1BalticInterconnectors', method: 'get', path: '/api/v1/baltic/interconnectors' },
    options.signal,
  );
}
export type GetApiV1BalticInterconnectorsResponse = Awaited<
  ReturnType<typeof getApiV1BalticInterconnectors>
>;

export type GetApiV1BalticShipsRequest = Omit<
  FetchOptions<operations['getApiV1BalticShips']>,
  'parseAs'
>;
export function getApiV1BalticShips(
  client: HommikClient,
  options: GetApiV1BalticShipsRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/baltic/ships', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1BalticShips', method: 'get', path: '/api/v1/baltic/ships' },
    options.signal,
  );
}
export type GetApiV1BalticShipsResponse = Awaited<ReturnType<typeof getApiV1BalticShips>>;

export type GetApiV1CalendarHolidaysRequest = Omit<
  FetchOptions<operations['getApiV1CalendarHolidays']>,
  'parseAs'
>;
export function getApiV1CalendarHolidays(
  client: HommikClient,
  options: GetApiV1CalendarHolidaysRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/calendar/holidays', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1CalendarHolidays', method: 'get', path: '/api/v1/calendar/holidays' },
    options.signal,
  );
}
export type GetApiV1CalendarHolidaysResponse = Awaited<ReturnType<typeof getApiV1CalendarHolidays>>;

export type GetApiV1CalendarTodayRequest = Omit<
  FetchOptions<operations['getApiV1CalendarToday']>,
  'parseAs'
>;
export function getApiV1CalendarToday(
  client: HommikClient,
  options: GetApiV1CalendarTodayRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/calendar/today', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1CalendarToday', method: 'get', path: '/api/v1/calendar/today' },
    options.signal,
  );
}
export type GetApiV1CalendarTodayResponse = Awaited<ReturnType<typeof getApiV1CalendarToday>>;

export type GetApiV1CatalogEnergyRequest = Omit<
  FetchOptions<operations['getApiV1CatalogEnergy']>,
  'parseAs'
>;
export function getApiV1CatalogEnergy(
  client: HommikClient,
  options: GetApiV1CatalogEnergyRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/catalog/energy', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1CatalogEnergy', method: 'get', path: '/api/v1/catalog/energy' },
    options.signal,
  );
}
export type GetApiV1CatalogEnergyResponse = Awaited<ReturnType<typeof getApiV1CatalogEnergy>>;

export type GetApiV1CatalogFeaturesRequest = Omit<
  FetchOptions<operations['getApiV1CatalogFeatures']>,
  'parseAs'
>;
export function getApiV1CatalogFeatures(
  client: HommikClient,
  options: GetApiV1CatalogFeaturesRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/catalog/features', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1CatalogFeatures', method: 'get', path: '/api/v1/catalog/features' },
    options.signal,
  );
}
export type GetApiV1CatalogFeaturesResponse = Awaited<ReturnType<typeof getApiV1CatalogFeatures>>;

export type GetApiV1CatalogI18nRequest = Omit<
  FetchOptions<operations['getApiV1CatalogI18n']>,
  'parseAs'
>;
export function getApiV1CatalogI18n(
  client: HommikClient,
  options: GetApiV1CatalogI18nRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/catalog/i18n', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1CatalogI18n', method: 'get', path: '/api/v1/catalog/i18n' },
    options.signal,
  );
}
export type GetApiV1CatalogI18nResponse = Awaited<ReturnType<typeof getApiV1CatalogI18n>>;

export type GetApiV1CatalogMapRequest = Omit<
  FetchOptions<operations['getApiV1CatalogMap']>,
  'parseAs'
>;
export function getApiV1CatalogMap(client: HommikClient, options: GetApiV1CatalogMapRequest = {}) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/catalog/map', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1CatalogMap', method: 'get', path: '/api/v1/catalog/map' },
    options.signal,
  );
}
export type GetApiV1CatalogMapResponse = Awaited<ReturnType<typeof getApiV1CatalogMap>>;

export type GetApiV1CatalogMarketsPresetsRequest = Omit<
  FetchOptions<operations['getApiV1CatalogMarketsPresets']>,
  'parseAs'
>;
export function getApiV1CatalogMarketsPresets(
  client: HommikClient,
  options: GetApiV1CatalogMarketsPresetsRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/catalog/markets/presets', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1CatalogMarketsPresets', method: 'get', path: '/api/v1/catalog/markets/presets' },
    options.signal,
  );
}
export type GetApiV1CatalogMarketsPresetsResponse = Awaited<
  ReturnType<typeof getApiV1CatalogMarketsPresets>
>;

export type GetApiV1CatalogNewsRequest = Omit<
  FetchOptions<operations['getApiV1CatalogNews']>,
  'parseAs'
>;
export function getApiV1CatalogNews(
  client: HommikClient,
  options: GetApiV1CatalogNewsRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/catalog/news', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1CatalogNews', method: 'get', path: '/api/v1/catalog/news' },
    options.signal,
  );
}
export type GetApiV1CatalogNewsResponse = Awaited<ReturnType<typeof getApiV1CatalogNews>>;

export type GetApiV1ChokepointsRequest = Omit<
  FetchOptions<operations['getApiV1Chokepoints']>,
  'parseAs'
>;
export function getApiV1Chokepoints(
  client: HommikClient,
  options: GetApiV1ChokepointsRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/chokepoints', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1Chokepoints', method: 'get', path: '/api/v1/chokepoints' },
    options.signal,
  );
}
export type GetApiV1ChokepointsResponse = Awaited<ReturnType<typeof getApiV1Chokepoints>>;

export type GetApiV1CitiesRequest = Omit<FetchOptions<operations['getApiV1Cities']>, 'parseAs'>;
export function getApiV1Cities(client: HommikClient, options: GetApiV1CitiesRequest = {}) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/cities', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1Cities', method: 'get', path: '/api/v1/cities' },
    options.signal,
  );
}
export type GetApiV1CitiesResponse = Awaited<ReturnType<typeof getApiV1Cities>>;

export type GetApiV1CitiesNearestRequest = Omit<
  FetchOptions<operations['getApiV1CitiesNearest']>,
  'parseAs'
>;
export function getApiV1CitiesNearest(client: HommikClient, options: GetApiV1CitiesNearestRequest) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/cities/nearest', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1CitiesNearest', method: 'get', path: '/api/v1/cities/nearest' },
    options.signal,
  );
}
export type GetApiV1CitiesNearestResponse = Awaited<ReturnType<typeof getApiV1CitiesNearest>>;

export type GetApiV1CountriesByIso2Request = Omit<
  FetchOptions<operations['getApiV1CountriesByIso2']>,
  'parseAs'
>;
export function getApiV1CountriesByIso2(
  client: HommikClient,
  options: GetApiV1CountriesByIso2Request,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/countries/{iso2}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1CountriesByIso2', method: 'get', path: '/api/v1/countries/{iso2}' },
    options.signal,
  );
}
export type GetApiV1CountriesByIso2Response = Awaited<ReturnType<typeof getApiV1CountriesByIso2>>;

export type GetApiV1CountriesByIso2TimelineRequest = Omit<
  FetchOptions<operations['getApiV1CountriesByIso2Timeline']>,
  'parseAs'
>;
export function getApiV1CountriesByIso2Timeline(
  client: HommikClient,
  options: GetApiV1CountriesByIso2TimelineRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/countries/{iso2}/timeline', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'getApiV1CountriesByIso2Timeline',
      method: 'get',
      path: '/api/v1/countries/{iso2}/timeline',
    },
    options.signal,
  );
}
export type GetApiV1CountriesByIso2TimelineResponse = Awaited<
  ReturnType<typeof getApiV1CountriesByIso2Timeline>
>;

export type GetApiV1CurrencyRequest = Omit<FetchOptions<operations['getApiV1Currency']>, 'parseAs'>;
export function getApiV1Currency(client: HommikClient, options: GetApiV1CurrencyRequest = {}) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/currency', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1Currency', method: 'get', path: '/api/v1/currency' },
    options.signal,
  );
}
export type GetApiV1CurrencyResponse = Awaited<ReturnType<typeof getApiV1Currency>>;

export type GetApiV1CurrencyConvertRequest = Omit<
  FetchOptions<operations['getApiV1CurrencyConvert']>,
  'parseAs'
>;
export function getApiV1CurrencyConvert(
  client: HommikClient,
  options: GetApiV1CurrencyConvertRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/currency/convert', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1CurrencyConvert', method: 'get', path: '/api/v1/currency/convert' },
    options.signal,
  );
}
export type GetApiV1CurrencyConvertResponse = Awaited<ReturnType<typeof getApiV1CurrencyConvert>>;

export type GetApiV1CurrencyHistoryRequest = Omit<
  FetchOptions<operations['getApiV1CurrencyHistory']>,
  'parseAs'
>;
export function getApiV1CurrencyHistory(
  client: HommikClient,
  options: GetApiV1CurrencyHistoryRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/currency/history', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1CurrencyHistory', method: 'get', path: '/api/v1/currency/history' },
    options.signal,
  );
}
export type GetApiV1CurrencyHistoryResponse = Awaited<ReturnType<typeof getApiV1CurrencyHistory>>;

export type GetApiV1DashboardRequest = Omit<
  FetchOptions<operations['getApiV1Dashboard']>,
  'parseAs'
>;
export function getApiV1Dashboard(client: HommikClient, options: GetApiV1DashboardRequest = {}) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/dashboard', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1Dashboard', method: 'get', path: '/api/v1/dashboard' },
    options.signal,
  );
}
export type GetApiV1DashboardResponse = Awaited<ReturnType<typeof getApiV1Dashboard>>;

export type GetApiV1DevicesByIdActionsRequest = Omit<
  FetchOptions<operations['getApiV1DevicesByIdActions']>,
  'parseAs'
>;
export function getApiV1DevicesByIdActions(
  client: HommikClient,
  options: GetApiV1DevicesByIdActionsRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/devices/{id}/actions', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1DevicesByIdActions', method: 'get', path: '/api/v1/devices/{id}/actions' },
    options.signal,
  );
}
export type GetApiV1DevicesByIdActionsResponse = Awaited<
  ReturnType<typeof getApiV1DevicesByIdActions>
>;

export type GetApiV1DevicesByIdAgendaRequest = Omit<
  FetchOptions<operations['getApiV1DevicesByIdAgenda']>,
  'parseAs'
>;
export function getApiV1DevicesByIdAgenda(
  client: HommikClient,
  options: GetApiV1DevicesByIdAgendaRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/devices/{id}/agenda', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1DevicesByIdAgenda', method: 'get', path: '/api/v1/devices/{id}/agenda' },
    options.signal,
  );
}
export type GetApiV1DevicesByIdAgendaResponse = Awaited<
  ReturnType<typeof getApiV1DevicesByIdAgenda>
>;

export type GetApiV1DevicesByIdAnalyticsSettingsRequest = Omit<
  FetchOptions<operations['getApiV1DevicesByIdAnalyticsSettings']>,
  'parseAs'
>;
export function getApiV1DevicesByIdAnalyticsSettings(
  client: HommikClient,
  options: GetApiV1DevicesByIdAnalyticsSettingsRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/devices/{id}/analytics-settings', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'getApiV1DevicesByIdAnalyticsSettings',
      method: 'get',
      path: '/api/v1/devices/{id}/analytics-settings',
    },
    options.signal,
  );
}
export type GetApiV1DevicesByIdAnalyticsSettingsResponse = Awaited<
  ReturnType<typeof getApiV1DevicesByIdAnalyticsSettings>
>;

export type GetApiV1DevicesByIdBroadcastsRequest = Omit<
  FetchOptions<operations['getApiV1DevicesByIdBroadcasts']>,
  'parseAs'
>;
export function getApiV1DevicesByIdBroadcasts(
  client: HommikClient,
  options: GetApiV1DevicesByIdBroadcastsRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/devices/{id}/broadcasts', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1DevicesByIdBroadcasts', method: 'get', path: '/api/v1/devices/{id}/broadcasts' },
    options.signal,
  );
}
export type GetApiV1DevicesByIdBroadcastsResponse = Awaited<
  ReturnType<typeof getApiV1DevicesByIdBroadcasts>
>;

export type GetApiV1DevicesByIdDisplaySettingsRequest = Omit<
  FetchOptions<operations['getApiV1DevicesByIdDisplaySettings']>,
  'parseAs'
>;
export function getApiV1DevicesByIdDisplaySettings(
  client: HommikClient,
  options: GetApiV1DevicesByIdDisplaySettingsRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/devices/{id}/display-settings', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'getApiV1DevicesByIdDisplaySettings',
      method: 'get',
      path: '/api/v1/devices/{id}/display-settings',
    },
    options.signal,
  );
}
export type GetApiV1DevicesByIdDisplaySettingsResponse = Awaited<
  ReturnType<typeof getApiV1DevicesByIdDisplaySettings>
>;

export type GetApiV1DevicesByIdExperimentsRequest = Omit<
  FetchOptions<operations['getApiV1DevicesByIdExperiments']>,
  'parseAs'
>;
export function getApiV1DevicesByIdExperiments(
  client: HommikClient,
  options: GetApiV1DevicesByIdExperimentsRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/devices/{id}/experiments', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'getApiV1DevicesByIdExperiments',
      method: 'get',
      path: '/api/v1/devices/{id}/experiments',
    },
    options.signal,
  );
}
export type GetApiV1DevicesByIdExperimentsResponse = Awaited<
  ReturnType<typeof getApiV1DevicesByIdExperiments>
>;

export type GetApiV1DevicesByIdFeatureFlagsRequest = Omit<
  FetchOptions<operations['getApiV1DevicesByIdFeatureFlags']>,
  'parseAs'
>;
export function getApiV1DevicesByIdFeatureFlags(
  client: HommikClient,
  options: GetApiV1DevicesByIdFeatureFlagsRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/devices/{id}/feature-flags', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'getApiV1DevicesByIdFeatureFlags',
      method: 'get',
      path: '/api/v1/devices/{id}/feature-flags',
    },
    options.signal,
  );
}
export type GetApiV1DevicesByIdFeatureFlagsResponse = Awaited<
  ReturnType<typeof getApiV1DevicesByIdFeatureFlags>
>;

export type GetApiV1DevicesByIdFeedRequest = Omit<
  FetchOptions<operations['getApiV1DevicesByIdFeed']>,
  'parseAs'
>;
export function getApiV1DevicesByIdFeed(
  client: HommikClient,
  options: GetApiV1DevicesByIdFeedRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/devices/{id}/feed', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1DevicesByIdFeed', method: 'get', path: '/api/v1/devices/{id}/feed' },
    options.signal,
  );
}
export type GetApiV1DevicesByIdFeedResponse = Awaited<ReturnType<typeof getApiV1DevicesByIdFeed>>;

export type GetApiV1DevicesByIdHomeRequest = Omit<
  FetchOptions<operations['getApiV1DevicesByIdHome']>,
  'parseAs'
>;
export function getApiV1DevicesByIdHome(
  client: HommikClient,
  options: GetApiV1DevicesByIdHomeRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/devices/{id}/home', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1DevicesByIdHome', method: 'get', path: '/api/v1/devices/{id}/home' },
    options.signal,
  );
}
export type GetApiV1DevicesByIdHomeResponse = Awaited<ReturnType<typeof getApiV1DevicesByIdHome>>;

export type GetApiV1DevicesByIdHouseholdRequest = Omit<
  FetchOptions<operations['getApiV1DevicesByIdHousehold']>,
  'parseAs'
>;
export function getApiV1DevicesByIdHousehold(
  client: HommikClient,
  options: GetApiV1DevicesByIdHouseholdRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/devices/{id}/household', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1DevicesByIdHousehold', method: 'get', path: '/api/v1/devices/{id}/household' },
    options.signal,
  );
}
export type GetApiV1DevicesByIdHouseholdResponse = Awaited<
  ReturnType<typeof getApiV1DevicesByIdHousehold>
>;

export type GetApiV1DevicesByIdLogRequestsRequest = Omit<
  FetchOptions<operations['getApiV1DevicesByIdLogRequests']>,
  'parseAs'
>;
export function getApiV1DevicesByIdLogRequests(
  client: HommikClient,
  options: GetApiV1DevicesByIdLogRequestsRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/devices/{id}/log-requests', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'getApiV1DevicesByIdLogRequests',
      method: 'get',
      path: '/api/v1/devices/{id}/log-requests',
    },
    options.signal,
  );
}
export type GetApiV1DevicesByIdLogRequestsResponse = Awaited<
  ReturnType<typeof getApiV1DevicesByIdLogRequests>
>;

export type GetApiV1DevicesByIdReleasesRequest = Omit<
  FetchOptions<operations['getApiV1DevicesByIdReleases']>,
  'parseAs'
>;
export function getApiV1DevicesByIdReleases(
  client: HommikClient,
  options: GetApiV1DevicesByIdReleasesRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/devices/{id}/releases', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1DevicesByIdReleases', method: 'get', path: '/api/v1/devices/{id}/releases' },
    options.signal,
  );
}
export type GetApiV1DevicesByIdReleasesResponse = Awaited<
  ReturnType<typeof getApiV1DevicesByIdReleases>
>;

export type GetApiV1DevicesByIdStatusRequest = Omit<
  FetchOptions<operations['getApiV1DevicesByIdStatus']>,
  'parseAs'
>;
export function getApiV1DevicesByIdStatus(
  client: HommikClient,
  options: GetApiV1DevicesByIdStatusRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/devices/{id}/status', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1DevicesByIdStatus', method: 'get', path: '/api/v1/devices/{id}/status' },
    options.signal,
  );
}
export type GetApiV1DevicesByIdStatusResponse = Awaited<
  ReturnType<typeof getApiV1DevicesByIdStatus>
>;

export type GetApiV1DevicesByIdUpdateRequest = Omit<
  FetchOptions<operations['getApiV1DevicesByIdUpdate']>,
  'parseAs'
>;
export function getApiV1DevicesByIdUpdate(
  client: HommikClient,
  options: GetApiV1DevicesByIdUpdateRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/devices/{id}/update', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1DevicesByIdUpdate', method: 'get', path: '/api/v1/devices/{id}/update' },
    options.signal,
  );
}
export type GetApiV1DevicesByIdUpdateResponse = Awaited<
  ReturnType<typeof getApiV1DevicesByIdUpdate>
>;

export type GetApiV1ElectricityRequest = Omit<
  FetchOptions<operations['getApiV1Electricity']>,
  'parseAs'
>;
export function getApiV1Electricity(
  client: HommikClient,
  options: GetApiV1ElectricityRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/electricity', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1Electricity', method: 'get', path: '/api/v1/electricity' },
    options.signal,
  );
}
export type GetApiV1ElectricityResponse = Awaited<ReturnType<typeof getApiV1Electricity>>;

export type GetApiV1ElectricityAppliancesRequest = Omit<
  FetchOptions<operations['getApiV1ElectricityAppliances']>,
  'parseAs'
>;
export function getApiV1ElectricityAppliances(
  client: HommikClient,
  options: GetApiV1ElectricityAppliancesRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/electricity/appliances', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1ElectricityAppliances', method: 'get', path: '/api/v1/electricity/appliances' },
    options.signal,
  );
}
export type GetApiV1ElectricityAppliancesResponse = Awaited<
  ReturnType<typeof getApiV1ElectricityAppliances>
>;

export type GetApiV1ElectricityCostRequest = Omit<
  FetchOptions<operations['getApiV1ElectricityCost']>,
  'parseAs'
>;
export function getApiV1ElectricityCost(
  client: HommikClient,
  options: GetApiV1ElectricityCostRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/electricity/cost', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1ElectricityCost', method: 'get', path: '/api/v1/electricity/cost' },
    options.signal,
  );
}
export type GetApiV1ElectricityCostResponse = Awaited<ReturnType<typeof getApiV1ElectricityCost>>;

export type GetApiV1ElectricityForecastRequest = Omit<
  FetchOptions<operations['getApiV1ElectricityForecast']>,
  'parseAs'
>;
export function getApiV1ElectricityForecast(
  client: HommikClient,
  options: GetApiV1ElectricityForecastRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/electricity/forecast', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1ElectricityForecast', method: 'get', path: '/api/v1/electricity/forecast' },
    options.signal,
  );
}
export type GetApiV1ElectricityForecastResponse = Awaited<
  ReturnType<typeof getApiV1ElectricityForecast>
>;

export type GetApiV1ElectricityForecastAccuracyRequest = Omit<
  FetchOptions<operations['getApiV1ElectricityForecastAccuracy']>,
  'parseAs'
>;
export function getApiV1ElectricityForecastAccuracy(
  client: HommikClient,
  options: GetApiV1ElectricityForecastAccuracyRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/electricity/forecast/accuracy', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'getApiV1ElectricityForecastAccuracy',
      method: 'get',
      path: '/api/v1/electricity/forecast/accuracy',
    },
    options.signal,
  );
}
export type GetApiV1ElectricityForecastAccuracyResponse = Awaited<
  ReturnType<typeof getApiV1ElectricityForecastAccuracy>
>;

export type GetApiV1ElectricityForecastBestDaysRequest = Omit<
  FetchOptions<operations['getApiV1ElectricityForecastBestDays']>,
  'parseAs'
>;
export function getApiV1ElectricityForecastBestDays(
  client: HommikClient,
  options: GetApiV1ElectricityForecastBestDaysRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/electricity/forecast/best-days', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'getApiV1ElectricityForecastBestDays',
      method: 'get',
      path: '/api/v1/electricity/forecast/best-days',
    },
    options.signal,
  );
}
export type GetApiV1ElectricityForecastBestDaysResponse = Awaited<
  ReturnType<typeof getApiV1ElectricityForecastBestDays>
>;

export type GetApiV1ElectricityForecastSummaryRequest = Omit<
  FetchOptions<operations['getApiV1ElectricityForecastSummary']>,
  'parseAs'
>;
export function getApiV1ElectricityForecastSummary(
  client: HommikClient,
  options: GetApiV1ElectricityForecastSummaryRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/electricity/forecast/summary', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'getApiV1ElectricityForecastSummary',
      method: 'get',
      path: '/api/v1/electricity/forecast/summary',
    },
    options.signal,
  );
}
export type GetApiV1ElectricityForecastSummaryResponse = Awaited<
  ReturnType<typeof getApiV1ElectricityForecastSummary>
>;

export type GetApiV1ElectricityMonthlyEstimateRequest = Omit<
  FetchOptions<operations['getApiV1ElectricityMonthlyEstimate']>,
  'parseAs'
>;
export function getApiV1ElectricityMonthlyEstimate(
  client: HommikClient,
  options: GetApiV1ElectricityMonthlyEstimateRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/electricity/monthly-estimate', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'getApiV1ElectricityMonthlyEstimate',
      method: 'get',
      path: '/api/v1/electricity/monthly-estimate',
    },
    options.signal,
  );
}
export type GetApiV1ElectricityMonthlyEstimateResponse = Awaited<
  ReturnType<typeof getApiV1ElectricityMonthlyEstimate>
>;

export type GetApiV1ElectricityStatsRequest = Omit<
  FetchOptions<operations['getApiV1ElectricityStats']>,
  'parseAs'
>;
export function getApiV1ElectricityStats(
  client: HommikClient,
  options: GetApiV1ElectricityStatsRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/electricity/stats', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1ElectricityStats', method: 'get', path: '/api/v1/electricity/stats' },
    options.signal,
  );
}
export type GetApiV1ElectricityStatsResponse = Awaited<ReturnType<typeof getApiV1ElectricityStats>>;

export type GetApiV1ElectricityTariffsRequest = Omit<
  FetchOptions<operations['getApiV1ElectricityTariffs']>,
  'parseAs'
>;
export function getApiV1ElectricityTariffs(
  client: HommikClient,
  options: GetApiV1ElectricityTariffsRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/electricity/tariffs', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1ElectricityTariffs', method: 'get', path: '/api/v1/electricity/tariffs' },
    options.signal,
  );
}
export type GetApiV1ElectricityTariffsResponse = Awaited<
  ReturnType<typeof getApiV1ElectricityTariffs>
>;

export type GetApiV1ElectricityWindowRequest = Omit<
  FetchOptions<operations['getApiV1ElectricityWindow']>,
  'parseAs'
>;
export function getApiV1ElectricityWindow(
  client: HommikClient,
  options: GetApiV1ElectricityWindowRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/electricity/window', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1ElectricityWindow', method: 'get', path: '/api/v1/electricity/window' },
    options.signal,
  );
}
export type GetApiV1ElectricityWindowResponse = Awaited<
  ReturnType<typeof getApiV1ElectricityWindow>
>;

export type GetApiV1EmailUnsubscribeRequest = Omit<
  FetchOptions<operations['getApiV1EmailUnsubscribe']>,
  'parseAs'
>;
export function getApiV1EmailUnsubscribe(
  client: HommikClient,
  options: GetApiV1EmailUnsubscribeRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/email/unsubscribe', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1EmailUnsubscribe', method: 'get', path: '/api/v1/email/unsubscribe' },
    options.signal,
  );
}
export type GetApiV1EmailUnsubscribeResponse = Awaited<ReturnType<typeof getApiV1EmailUnsubscribe>>;

export type GetApiV1EventsRequest = Omit<FetchOptions<operations['getApiV1Events']>, 'parseAs'>;
export function getApiV1Events(client: HommikClient, options: GetApiV1EventsRequest = {}) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/events', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1Events', method: 'get', path: '/api/v1/events' },
    options.signal,
  );
}
export type GetApiV1EventsResponse = Awaited<ReturnType<typeof getApiV1Events>>;

export type GetApiV1EventsByIdBriefingRequest = Omit<
  FetchOptions<operations['getApiV1EventsByIdBriefing']>,
  'parseAs'
>;
export function getApiV1EventsByIdBriefing(
  client: HommikClient,
  options: GetApiV1EventsByIdBriefingRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/events/{id}/briefing', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1EventsByIdBriefing', method: 'get', path: '/api/v1/events/{id}/briefing' },
    options.signal,
  );
}
export type GetApiV1EventsByIdBriefingResponse = Awaited<
  ReturnType<typeof getApiV1EventsByIdBriefing>
>;

export type GetApiV1EventsByIdBriefingAudioRequest = Omit<
  FetchOptions<operations['getApiV1EventsByIdBriefingAudio']>,
  'parseAs'
>;
export function getApiV1EventsByIdBriefingAudio(
  client: HommikClient,
  options: GetApiV1EventsByIdBriefingAudioRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/events/{id}/briefing/audio', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'getApiV1EventsByIdBriefingAudio',
      method: 'get',
      path: '/api/v1/events/{id}/briefing/audio',
    },
    options.signal,
  );
}
export type GetApiV1EventsByIdBriefingAudioResponse = Awaited<
  ReturnType<typeof getApiV1EventsByIdBriefingAudio>
>;

export type GetApiV1HealthRequest = Omit<FetchOptions<operations['getApiV1Health']>, 'parseAs'>;
export function getApiV1Health(client: HommikClient, options: GetApiV1HealthRequest = {}) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/health', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1Health', method: 'get', path: '/api/v1/health' },
    options.signal,
  );
}
export type GetApiV1HealthResponse = Awaited<ReturnType<typeof getApiV1Health>>;

export type GetApiV1HouseholdsByIdRequest = Omit<
  FetchOptions<operations['getApiV1HouseholdsById']>,
  'parseAs'
>;
export function getApiV1HouseholdsById(
  client: HommikClient,
  options: GetApiV1HouseholdsByIdRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/households/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1HouseholdsById', method: 'get', path: '/api/v1/households/{id}' },
    options.signal,
  );
}
export type GetApiV1HouseholdsByIdResponse = Awaited<ReturnType<typeof getApiV1HouseholdsById>>;

export type GetApiV1HouseholdsByIdInvitesRequest = Omit<
  FetchOptions<operations['getApiV1HouseholdsByIdInvites']>,
  'parseAs'
>;
export function getApiV1HouseholdsByIdInvites(
  client: HommikClient,
  options: GetApiV1HouseholdsByIdInvitesRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/households/{id}/invites', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1HouseholdsByIdInvites', method: 'get', path: '/api/v1/households/{id}/invites' },
    options.signal,
  );
}
export type GetApiV1HouseholdsByIdInvitesResponse = Awaited<
  ReturnType<typeof getApiV1HouseholdsByIdInvites>
>;

export type GetApiV1HouseholdsByIdSpaceRequest = Omit<
  FetchOptions<operations['getApiV1HouseholdsByIdSpace']>,
  'parseAs'
>;
export function getApiV1HouseholdsByIdSpace(
  client: HommikClient,
  options: GetApiV1HouseholdsByIdSpaceRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/households/{id}/space', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1HouseholdsByIdSpace', method: 'get', path: '/api/v1/households/{id}/space' },
    options.signal,
  );
}
export type GetApiV1HouseholdsByIdSpaceResponse = Awaited<
  ReturnType<typeof getApiV1HouseholdsByIdSpace>
>;

export type GetApiV1LayersRequest = Omit<FetchOptions<operations['getApiV1Layers']>, 'parseAs'>;
export function getApiV1Layers(client: HommikClient, options: GetApiV1LayersRequest = {}) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/layers', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1Layers', method: 'get', path: '/api/v1/layers' },
    options.signal,
  );
}
export type GetApiV1LayersResponse = Awaited<ReturnType<typeof getApiV1Layers>>;

export type GetApiV1LayersByIdRequest = Omit<
  FetchOptions<operations['getApiV1LayersById']>,
  'parseAs'
>;
export function getApiV1LayersById(client: HommikClient, options: GetApiV1LayersByIdRequest) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/layers/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1LayersById', method: 'get', path: '/api/v1/layers/{id}' },
    options.signal,
  );
}
export type GetApiV1LayersByIdResponse = Awaited<ReturnType<typeof getApiV1LayersById>>;

export type GetApiV1MapBasemapRequest = Omit<
  FetchOptions<operations['getApiV1MapBasemap']>,
  'parseAs'
>;
export function getApiV1MapBasemap(client: HommikClient, options: GetApiV1MapBasemapRequest = {}) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/map/basemap', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1MapBasemap', method: 'get', path: '/api/v1/map/basemap' },
    options.signal,
  );
}
export type GetApiV1MapBasemapResponse = Awaited<ReturnType<typeof getApiV1MapBasemap>>;

export type GetApiV1MapStyleJsonRequest = Omit<
  FetchOptions<operations['getApiV1MapStyleJson']>,
  'parseAs'
>;
export function getApiV1MapStyleJson(
  client: HommikClient,
  options: GetApiV1MapStyleJsonRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/map/style.json', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1MapStyleJson', method: 'get', path: '/api/v1/map/style.json' },
    options.signal,
  );
}
export type GetApiV1MapStyleJsonResponse = Awaited<ReturnType<typeof getApiV1MapStyleJson>>;

export type GetApiV1MapTilesByZByXByYMvtRequest = Omit<
  FetchOptions<operations['getApiV1MapTilesByZByXByYMvt']>,
  'parseAs'
>;
export function getApiV1MapTilesByZByXByYMvt(
  client: HommikClient,
  options: GetApiV1MapTilesByZByXByYMvtRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/map/tiles/{z}/{x}/{y}.mvt', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'arrayBuffer',
      }),
    {
      id: 'getApiV1MapTilesByZByXByYMvt',
      method: 'get',
      path: '/api/v1/map/tiles/{z}/{x}/{y}.mvt',
    },
    options.signal,
  );
}
export type GetApiV1MapTilesByZByXByYMvtResponse = Awaited<
  ReturnType<typeof getApiV1MapTilesByZByXByYMvt>
>;

export type GetApiV1MapWorldPmtilesRequest = Omit<
  FetchOptions<operations['getApiV1MapWorldPmtiles']>,
  'parseAs'
>;
export function getApiV1MapWorldPmtiles(
  client: HommikClient,
  options: GetApiV1MapWorldPmtilesRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/map/world.pmtiles', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'arrayBuffer',
      }),
    { id: 'getApiV1MapWorldPmtiles', method: 'get', path: '/api/v1/map/world.pmtiles' },
    options.signal,
  );
}
export type GetApiV1MapWorldPmtilesResponse = Awaited<ReturnType<typeof getApiV1MapWorldPmtiles>>;

export type GetApiV1MarketsRequest = Omit<FetchOptions<operations['getApiV1Markets']>, 'parseAs'>;
export function getApiV1Markets(client: HommikClient, options: GetApiV1MarketsRequest = {}) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/markets', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1Markets', method: 'get', path: '/api/v1/markets' },
    options.signal,
  );
}
export type GetApiV1MarketsResponse = Awaited<ReturnType<typeof getApiV1Markets>>;

export type GetApiV1MarketsBySymbolRequest = Omit<
  FetchOptions<operations['getApiV1MarketsBySymbol']>,
  'parseAs'
>;
export function getApiV1MarketsBySymbol(
  client: HommikClient,
  options: GetApiV1MarketsBySymbolRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/markets/{symbol}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1MarketsBySymbol', method: 'get', path: '/api/v1/markets/{symbol}' },
    options.signal,
  );
}
export type GetApiV1MarketsBySymbolResponse = Awaited<ReturnType<typeof getApiV1MarketsBySymbol>>;

export type GetApiV1MarketsBySymbolCandlesRequest = Omit<
  FetchOptions<operations['getApiV1MarketsBySymbolCandles']>,
  'parseAs'
>;
export function getApiV1MarketsBySymbolCandles(
  client: HommikClient,
  options: GetApiV1MarketsBySymbolCandlesRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/markets/{symbol}/candles', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'getApiV1MarketsBySymbolCandles',
      method: 'get',
      path: '/api/v1/markets/{symbol}/candles',
    },
    options.signal,
  );
}
export type GetApiV1MarketsBySymbolCandlesResponse = Awaited<
  ReturnType<typeof getApiV1MarketsBySymbolCandles>
>;

export type GetApiV1MarketsBySymbolNewsRequest = Omit<
  FetchOptions<operations['getApiV1MarketsBySymbolNews']>,
  'parseAs'
>;
export function getApiV1MarketsBySymbolNews(
  client: HommikClient,
  options: GetApiV1MarketsBySymbolNewsRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/markets/{symbol}/news', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1MarketsBySymbolNews', method: 'get', path: '/api/v1/markets/{symbol}/news' },
    options.signal,
  );
}
export type GetApiV1MarketsBySymbolNewsResponse = Awaited<
  ReturnType<typeof getApiV1MarketsBySymbolNews>
>;

export type GetApiV1MarketsBySymbolProfileRequest = Omit<
  FetchOptions<operations['getApiV1MarketsBySymbolProfile']>,
  'parseAs'
>;
export function getApiV1MarketsBySymbolProfile(
  client: HommikClient,
  options: GetApiV1MarketsBySymbolProfileRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/markets/{symbol}/profile', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'getApiV1MarketsBySymbolProfile',
      method: 'get',
      path: '/api/v1/markets/{symbol}/profile',
    },
    options.signal,
  );
}
export type GetApiV1MarketsBySymbolProfileResponse = Awaited<
  ReturnType<typeof getApiV1MarketsBySymbolProfile>
>;

export type GetApiV1MarketsCompareRequest = Omit<
  FetchOptions<operations['getApiV1MarketsCompare']>,
  'parseAs'
>;
export function getApiV1MarketsCompare(
  client: HommikClient,
  options: GetApiV1MarketsCompareRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/markets/compare', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1MarketsCompare', method: 'get', path: '/api/v1/markets/compare' },
    options.signal,
  );
}
export type GetApiV1MarketsCompareResponse = Awaited<ReturnType<typeof getApiV1MarketsCompare>>;

export type GetApiV1MarketsHeatmapRequest = Omit<
  FetchOptions<operations['getApiV1MarketsHeatmap']>,
  'parseAs'
>;
export function getApiV1MarketsHeatmap(
  client: HommikClient,
  options: GetApiV1MarketsHeatmapRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/markets/heatmap', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1MarketsHeatmap', method: 'get', path: '/api/v1/markets/heatmap' },
    options.signal,
  );
}
export type GetApiV1MarketsHeatmapResponse = Awaited<ReturnType<typeof getApiV1MarketsHeatmap>>;

export type GetApiV1MarketsMoversRequest = Omit<
  FetchOptions<operations['getApiV1MarketsMovers']>,
  'parseAs'
>;
export function getApiV1MarketsMovers(
  client: HommikClient,
  options: GetApiV1MarketsMoversRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/markets/movers', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1MarketsMovers', method: 'get', path: '/api/v1/markets/movers' },
    options.signal,
  );
}
export type GetApiV1MarketsMoversResponse = Awaited<ReturnType<typeof getApiV1MarketsMovers>>;

export type GetApiV1MarketsSearchRequest = Omit<
  FetchOptions<operations['getApiV1MarketsSearch']>,
  'parseAs'
>;
export function getApiV1MarketsSearch(
  client: HommikClient,
  options: GetApiV1MarketsSearchRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/markets/search', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1MarketsSearch', method: 'get', path: '/api/v1/markets/search' },
    options.signal,
  );
}
export type GetApiV1MarketsSearchResponse = Awaited<ReturnType<typeof getApiV1MarketsSearch>>;

export type GetApiV1MarketsWhatifRequest = Omit<
  FetchOptions<operations['getApiV1MarketsWhatif']>,
  'parseAs'
>;
export function getApiV1MarketsWhatif(client: HommikClient, options: GetApiV1MarketsWhatifRequest) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/markets/whatif', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1MarketsWhatif', method: 'get', path: '/api/v1/markets/whatif' },
    options.signal,
  );
}
export type GetApiV1MarketsWhatifResponse = Awaited<ReturnType<typeof getApiV1MarketsWhatif>>;

export type GetApiV1MeAdminAccessRequest = Omit<
  FetchOptions<operations['getApiV1MeAdminAccess']>,
  'parseAs'
>;
export function getApiV1MeAdminAccess(
  client: HommikClient,
  options: GetApiV1MeAdminAccessRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/me/admin-access', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1MeAdminAccess', method: 'get', path: '/api/v1/me/admin-access' },
    options.signal,
  );
}
export type GetApiV1MeAdminAccessResponse = Awaited<ReturnType<typeof getApiV1MeAdminAccess>>;

export type GetApiV1MeAgendaRequest = Omit<FetchOptions<operations['getApiV1MeAgenda']>, 'parseAs'>;
export function getApiV1MeAgenda(client: HommikClient, options: GetApiV1MeAgendaRequest) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/me/agenda', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1MeAgenda', method: 'get', path: '/api/v1/me/agenda' },
    options.signal,
  );
}
export type GetApiV1MeAgendaResponse = Awaited<ReturnType<typeof getApiV1MeAgenda>>;

export type GetApiV1MeAlertRulesRequest = Omit<
  FetchOptions<operations['getApiV1MeAlertRules']>,
  'parseAs'
>;
export function getApiV1MeAlertRules(
  client: HommikClient,
  options: GetApiV1MeAlertRulesRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/me/alert-rules', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1MeAlertRules', method: 'get', path: '/api/v1/me/alert-rules' },
    options.signal,
  );
}
export type GetApiV1MeAlertRulesResponse = Awaited<ReturnType<typeof getApiV1MeAlertRules>>;

export type GetApiV1MeAlertsRequest = Omit<FetchOptions<operations['getApiV1MeAlerts']>, 'parseAs'>;
export function getApiV1MeAlerts(client: HommikClient, options: GetApiV1MeAlertsRequest = {}) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/me/alerts', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1MeAlerts', method: 'get', path: '/api/v1/me/alerts' },
    options.signal,
  );
}
export type GetApiV1MeAlertsResponse = Awaited<ReturnType<typeof getApiV1MeAlerts>>;

export type GetApiV1MeAnalyticsSettingsRequest = Omit<
  FetchOptions<operations['getApiV1MeAnalyticsSettings']>,
  'parseAs'
>;
export function getApiV1MeAnalyticsSettings(
  client: HommikClient,
  options: GetApiV1MeAnalyticsSettingsRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/me/analytics-settings', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1MeAnalyticsSettings', method: 'get', path: '/api/v1/me/analytics-settings' },
    options.signal,
  );
}
export type GetApiV1MeAnalyticsSettingsResponse = Awaited<
  ReturnType<typeof getApiV1MeAnalyticsSettings>
>;

export type GetApiV1MeAutomationsRequest = Omit<
  FetchOptions<operations['getApiV1MeAutomations']>,
  'parseAs'
>;
export function getApiV1MeAutomations(
  client: HommikClient,
  options: GetApiV1MeAutomationsRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/me/automations', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1MeAutomations', method: 'get', path: '/api/v1/me/automations' },
    options.signal,
  );
}
export type GetApiV1MeAutomationsResponse = Awaited<ReturnType<typeof getApiV1MeAutomations>>;

export type GetApiV1MeAutomationsByIdRequest = Omit<
  FetchOptions<operations['getApiV1MeAutomationsById']>,
  'parseAs'
>;
export function getApiV1MeAutomationsById(
  client: HommikClient,
  options: GetApiV1MeAutomationsByIdRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/me/automations/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1MeAutomationsById', method: 'get', path: '/api/v1/me/automations/{id}' },
    options.signal,
  );
}
export type GetApiV1MeAutomationsByIdResponse = Awaited<
  ReturnType<typeof getApiV1MeAutomationsById>
>;

export type GetApiV1MeAutomationsByIdActionsRequest = Omit<
  FetchOptions<operations['getApiV1MeAutomationsByIdActions']>,
  'parseAs'
>;
export function getApiV1MeAutomationsByIdActions(
  client: HommikClient,
  options: GetApiV1MeAutomationsByIdActionsRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/me/automations/{id}/actions', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'getApiV1MeAutomationsByIdActions',
      method: 'get',
      path: '/api/v1/me/automations/{id}/actions',
    },
    options.signal,
  );
}
export type GetApiV1MeAutomationsByIdActionsResponse = Awaited<
  ReturnType<typeof getApiV1MeAutomationsByIdActions>
>;

export type GetApiV1MeAutomationsByIdScheduleRequest = Omit<
  FetchOptions<operations['getApiV1MeAutomationsByIdSchedule']>,
  'parseAs'
>;
export function getApiV1MeAutomationsByIdSchedule(
  client: HommikClient,
  options: GetApiV1MeAutomationsByIdScheduleRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/me/automations/{id}/schedule', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'getApiV1MeAutomationsByIdSchedule',
      method: 'get',
      path: '/api/v1/me/automations/{id}/schedule',
    },
    options.signal,
  );
}
export type GetApiV1MeAutomationsByIdScheduleResponse = Awaited<
  ReturnType<typeof getApiV1MeAutomationsByIdSchedule>
>;

export type GetApiV1MeAutomationsSavingsRequest = Omit<
  FetchOptions<operations['getApiV1MeAutomationsSavings']>,
  'parseAs'
>;
export function getApiV1MeAutomationsSavings(
  client: HommikClient,
  options: GetApiV1MeAutomationsSavingsRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/me/automations/savings', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1MeAutomationsSavings', method: 'get', path: '/api/v1/me/automations/savings' },
    options.signal,
  );
}
export type GetApiV1MeAutomationsSavingsResponse = Awaited<
  ReturnType<typeof getApiV1MeAutomationsSavings>
>;

export type GetApiV1MeCalendarsConnectionsRequest = Omit<
  FetchOptions<operations['getApiV1MeCalendarsConnections']>,
  'parseAs'
>;
export function getApiV1MeCalendarsConnections(
  client: HommikClient,
  options: GetApiV1MeCalendarsConnectionsRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/me/calendars/connections', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'getApiV1MeCalendarsConnections',
      method: 'get',
      path: '/api/v1/me/calendars/connections',
    },
    options.signal,
  );
}
export type GetApiV1MeCalendarsConnectionsResponse = Awaited<
  ReturnType<typeof getApiV1MeCalendarsConnections>
>;

export type GetApiV1MeDevicesRequest = Omit<
  FetchOptions<operations['getApiV1MeDevices']>,
  'parseAs'
>;
export function getApiV1MeDevices(client: HommikClient, options: GetApiV1MeDevicesRequest = {}) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/me/devices', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1MeDevices', method: 'get', path: '/api/v1/me/devices' },
    options.signal,
  );
}
export type GetApiV1MeDevicesResponse = Awaited<ReturnType<typeof getApiV1MeDevices>>;

export type GetApiV1MeDevicesByIdLogConsentsRequest = Omit<
  FetchOptions<operations['getApiV1MeDevicesByIdLogConsents']>,
  'parseAs'
>;
export function getApiV1MeDevicesByIdLogConsents(
  client: HommikClient,
  options: GetApiV1MeDevicesByIdLogConsentsRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/me/devices/{id}/log-consents', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'getApiV1MeDevicesByIdLogConsents',
      method: 'get',
      path: '/api/v1/me/devices/{id}/log-consents',
    },
    options.signal,
  );
}
export type GetApiV1MeDevicesByIdLogConsentsResponse = Awaited<
  ReturnType<typeof getApiV1MeDevicesByIdLogConsents>
>;

export type GetApiV1MediaByKeyWebpRequest = Omit<
  FetchOptions<operations['getApiV1MediaByKeyWebp']>,
  'parseAs'
>;
export function getApiV1MediaByKeyWebp(
  client: HommikClient,
  options: GetApiV1MediaByKeyWebpRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/media/{key}.webp', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'arrayBuffer',
      }),
    { id: 'getApiV1MediaByKeyWebp', method: 'get', path: '/api/v1/media/{key}.webp' },
    options.signal,
  );
}
export type GetApiV1MediaByKeyWebpResponse = Awaited<ReturnType<typeof getApiV1MediaByKeyWebp>>;

export type GetApiV1MeDigestTodayRequest = Omit<
  FetchOptions<operations['getApiV1MeDigestToday']>,
  'parseAs'
>;
export function getApiV1MeDigestToday(
  client: HommikClient,
  options: GetApiV1MeDigestTodayRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/me/digest/today', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1MeDigestToday', method: 'get', path: '/api/v1/me/digest/today' },
    options.signal,
  );
}
export type GetApiV1MeDigestTodayResponse = Awaited<ReturnType<typeof getApiV1MeDigestToday>>;

export type GetApiV1MeDigestTodayAudioRequest = Omit<
  FetchOptions<operations['getApiV1MeDigestTodayAudio']>,
  'parseAs'
>;
export function getApiV1MeDigestTodayAudio(
  client: HommikClient,
  options: GetApiV1MeDigestTodayAudioRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/me/digest/today/audio', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1MeDigestTodayAudio', method: 'get', path: '/api/v1/me/digest/today/audio' },
    options.signal,
  );
}
export type GetApiV1MeDigestTodayAudioResponse = Awaited<
  ReturnType<typeof getApiV1MeDigestTodayAudio>
>;

export type GetApiV1MeEmailSettingsRequest = Omit<
  FetchOptions<operations['getApiV1MeEmailSettings']>,
  'parseAs'
>;
export function getApiV1MeEmailSettings(
  client: HommikClient,
  options: GetApiV1MeEmailSettingsRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/me/email-settings', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1MeEmailSettings', method: 'get', path: '/api/v1/me/email-settings' },
    options.signal,
  );
}
export type GetApiV1MeEmailSettingsResponse = Awaited<ReturnType<typeof getApiV1MeEmailSettings>>;

export type GetApiV1MeEnergySettingsRequest = Omit<
  FetchOptions<operations['getApiV1MeEnergySettings']>,
  'parseAs'
>;
export function getApiV1MeEnergySettings(
  client: HommikClient,
  options: GetApiV1MeEnergySettingsRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/me/energy-settings', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1MeEnergySettings', method: 'get', path: '/api/v1/me/energy-settings' },
    options.signal,
  );
}
export type GetApiV1MeEnergySettingsResponse = Awaited<ReturnType<typeof getApiV1MeEnergySettings>>;

export type GetApiV1MeExperimentsRequest = Omit<
  FetchOptions<operations['getApiV1MeExperiments']>,
  'parseAs'
>;
export function getApiV1MeExperiments(
  client: HommikClient,
  options: GetApiV1MeExperimentsRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/me/experiments', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1MeExperiments', method: 'get', path: '/api/v1/me/experiments' },
    options.signal,
  );
}
export type GetApiV1MeExperimentsResponse = Awaited<ReturnType<typeof getApiV1MeExperiments>>;

export type GetApiV1MeExportRequest = Omit<FetchOptions<operations['getApiV1MeExport']>, 'parseAs'>;
export function getApiV1MeExport(client: HommikClient, options: GetApiV1MeExportRequest = {}) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/me/export', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1MeExport', method: 'get', path: '/api/v1/me/export' },
    options.signal,
  );
}
export type GetApiV1MeExportResponse = Awaited<ReturnType<typeof getApiV1MeExport>>;

export type GetApiV1MeFeatureFlagsRequest = Omit<
  FetchOptions<operations['getApiV1MeFeatureFlags']>,
  'parseAs'
>;
export function getApiV1MeFeatureFlags(
  client: HommikClient,
  options: GetApiV1MeFeatureFlagsRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/me/feature-flags', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1MeFeatureFlags', method: 'get', path: '/api/v1/me/feature-flags' },
    options.signal,
  );
}
export type GetApiV1MeFeatureFlagsResponse = Awaited<ReturnType<typeof getApiV1MeFeatureFlags>>;

export type GetApiV1MeFeedbackRequest = Omit<
  FetchOptions<operations['getApiV1MeFeedback']>,
  'parseAs'
>;
export function getApiV1MeFeedback(client: HommikClient, options: GetApiV1MeFeedbackRequest) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/me/feedback', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1MeFeedback', method: 'get', path: '/api/v1/me/feedback' },
    options.signal,
  );
}
export type GetApiV1MeFeedbackResponse = Awaited<ReturnType<typeof getApiV1MeFeedback>>;

export type GetApiV1MeForecastSettingsRequest = Omit<
  FetchOptions<operations['getApiV1MeForecastSettings']>,
  'parseAs'
>;
export function getApiV1MeForecastSettings(
  client: HommikClient,
  options: GetApiV1MeForecastSettingsRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/me/forecast-settings', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1MeForecastSettings', method: 'get', path: '/api/v1/me/forecast-settings' },
    options.signal,
  );
}
export type GetApiV1MeForecastSettingsResponse = Awaited<
  ReturnType<typeof getApiV1MeForecastSettings>
>;

export type GetApiV1MeHistoryRequest = Omit<
  FetchOptions<operations['getApiV1MeHistory']>,
  'parseAs'
>;
export function getApiV1MeHistory(client: HommikClient, options: GetApiV1MeHistoryRequest = {}) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/me/history', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1MeHistory', method: 'get', path: '/api/v1/me/history' },
    options.signal,
  );
}
export type GetApiV1MeHistoryResponse = Awaited<ReturnType<typeof getApiV1MeHistory>>;

export type GetApiV1MeHouseholdsRequest = Omit<
  FetchOptions<operations['getApiV1MeHouseholds']>,
  'parseAs'
>;
export function getApiV1MeHouseholds(
  client: HommikClient,
  options: GetApiV1MeHouseholdsRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/me/households', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1MeHouseholds', method: 'get', path: '/api/v1/me/households' },
    options.signal,
  );
}
export type GetApiV1MeHouseholdsResponse = Awaited<ReturnType<typeof getApiV1MeHouseholds>>;

export type GetApiV1MeIntegrationsRequest = Omit<
  FetchOptions<operations['getApiV1MeIntegrations']>,
  'parseAs'
>;
export function getApiV1MeIntegrations(
  client: HommikClient,
  options: GetApiV1MeIntegrationsRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/me/integrations', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1MeIntegrations', method: 'get', path: '/api/v1/me/integrations' },
    options.signal,
  );
}
export type GetApiV1MeIntegrationsResponse = Awaited<ReturnType<typeof getApiV1MeIntegrations>>;

export type GetApiV1MeIntegrationsActionsByIdRequest = Omit<
  FetchOptions<operations['getApiV1MeIntegrationsActionsById']>,
  'parseAs'
>;
export function getApiV1MeIntegrationsActionsById(
  client: HommikClient,
  options: GetApiV1MeIntegrationsActionsByIdRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/me/integrations/actions/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'getApiV1MeIntegrationsActionsById',
      method: 'get',
      path: '/api/v1/me/integrations/actions/{id}',
    },
    options.signal,
  );
}
export type GetApiV1MeIntegrationsActionsByIdResponse = Awaited<
  ReturnType<typeof getApiV1MeIntegrationsActionsById>
>;

export type GetApiV1MeIntegrationsHomeassistantRequest = Omit<
  FetchOptions<operations['getApiV1MeIntegrationsHomeassistant']>,
  'parseAs'
>;
export function getApiV1MeIntegrationsHomeassistant(
  client: HommikClient,
  options: GetApiV1MeIntegrationsHomeassistantRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/me/integrations/homeassistant', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'getApiV1MeIntegrationsHomeassistant',
      method: 'get',
      path: '/api/v1/me/integrations/homeassistant',
    },
    options.signal,
  );
}
export type GetApiV1MeIntegrationsHomeassistantResponse = Awaited<
  ReturnType<typeof getApiV1MeIntegrationsHomeassistant>
>;

export type GetApiV1MeIntegrationsHomeassistantEntitiesRequest = Omit<
  FetchOptions<operations['getApiV1MeIntegrationsHomeassistantEntities']>,
  'parseAs'
>;
export function getApiV1MeIntegrationsHomeassistantEntities(
  client: HommikClient,
  options: GetApiV1MeIntegrationsHomeassistantEntitiesRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/me/integrations/homeassistant/entities', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'getApiV1MeIntegrationsHomeassistantEntities',
      method: 'get',
      path: '/api/v1/me/integrations/homeassistant/entities',
    },
    options.signal,
  );
}
export type GetApiV1MeIntegrationsHomeassistantEntitiesResponse = Awaited<
  ReturnType<typeof getApiV1MeIntegrationsHomeassistantEntities>
>;

export type GetApiV1MeIntegrationsIndoorRequest = Omit<
  FetchOptions<operations['getApiV1MeIntegrationsIndoor']>,
  'parseAs'
>;
export function getApiV1MeIntegrationsIndoor(
  client: HommikClient,
  options: GetApiV1MeIntegrationsIndoorRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/me/integrations/indoor', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1MeIntegrationsIndoor', method: 'get', path: '/api/v1/me/integrations/indoor' },
    options.signal,
  );
}
export type GetApiV1MeIntegrationsIndoorResponse = Awaited<
  ReturnType<typeof getApiV1MeIntegrationsIndoor>
>;

export type GetApiV1MeIntegrationsShellyRequest = Omit<
  FetchOptions<operations['getApiV1MeIntegrationsShelly']>,
  'parseAs'
>;
export function getApiV1MeIntegrationsShelly(
  client: HommikClient,
  options: GetApiV1MeIntegrationsShellyRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/me/integrations/shelly', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1MeIntegrationsShelly', method: 'get', path: '/api/v1/me/integrations/shelly' },
    options.signal,
  );
}
export type GetApiV1MeIntegrationsShellyResponse = Awaited<
  ReturnType<typeof getApiV1MeIntegrationsShelly>
>;

export type GetApiV1MeIntegrationsShellyByIdRequest = Omit<
  FetchOptions<operations['getApiV1MeIntegrationsShellyById']>,
  'parseAs'
>;
export function getApiV1MeIntegrationsShellyById(
  client: HommikClient,
  options: GetApiV1MeIntegrationsShellyByIdRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/me/integrations/shelly/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'getApiV1MeIntegrationsShellyById',
      method: 'get',
      path: '/api/v1/me/integrations/shelly/{id}',
    },
    options.signal,
  );
}
export type GetApiV1MeIntegrationsShellyByIdResponse = Awaited<
  ReturnType<typeof getApiV1MeIntegrationsShellyById>
>;

export type GetApiV1MeNewsFiltersRequest = Omit<
  FetchOptions<operations['getApiV1MeNewsFilters']>,
  'parseAs'
>;
export function getApiV1MeNewsFilters(
  client: HommikClient,
  options: GetApiV1MeNewsFiltersRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/me/news-filters', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1MeNewsFilters', method: 'get', path: '/api/v1/me/news-filters' },
    options.signal,
  );
}
export type GetApiV1MeNewsFiltersResponse = Awaited<ReturnType<typeof getApiV1MeNewsFilters>>;

export type GetApiV1MeNotificationsRequest = Omit<
  FetchOptions<operations['getApiV1MeNotifications']>,
  'parseAs'
>;
export function getApiV1MeNotifications(
  client: HommikClient,
  options: GetApiV1MeNotificationsRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/me/notifications', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1MeNotifications', method: 'get', path: '/api/v1/me/notifications' },
    options.signal,
  );
}
export type GetApiV1MeNotificationsResponse = Awaited<ReturnType<typeof getApiV1MeNotifications>>;

export type GetApiV1MeParcelsRequest = Omit<
  FetchOptions<operations['getApiV1MeParcels']>,
  'parseAs'
>;
export function getApiV1MeParcels(client: HommikClient, options: GetApiV1MeParcelsRequest = {}) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/me/parcels', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1MeParcels', method: 'get', path: '/api/v1/me/parcels' },
    options.signal,
  );
}
export type GetApiV1MeParcelsResponse = Awaited<ReturnType<typeof getApiV1MeParcels>>;

export type GetApiV1MePortfolioRequest = Omit<
  FetchOptions<operations['getApiV1MePortfolio']>,
  'parseAs'
>;
export function getApiV1MePortfolio(
  client: HommikClient,
  options: GetApiV1MePortfolioRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/me/portfolio', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1MePortfolio', method: 'get', path: '/api/v1/me/portfolio' },
    options.signal,
  );
}
export type GetApiV1MePortfolioResponse = Awaited<ReturnType<typeof getApiV1MePortfolio>>;

export type GetApiV1MePreferencesRequest = Omit<
  FetchOptions<operations['getApiV1MePreferences']>,
  'parseAs'
>;
export function getApiV1MePreferences(
  client: HommikClient,
  options: GetApiV1MePreferencesRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/me/preferences', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1MePreferences', method: 'get', path: '/api/v1/me/preferences' },
    options.signal,
  );
}
export type GetApiV1MePreferencesResponse = Awaited<ReturnType<typeof getApiV1MePreferences>>;

export type GetApiV1MePushSettingsRequest = Omit<
  FetchOptions<operations['getApiV1MePushSettings']>,
  'parseAs'
>;
export function getApiV1MePushSettings(
  client: HommikClient,
  options: GetApiV1MePushSettingsRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/me/push-settings', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1MePushSettings', method: 'get', path: '/api/v1/me/push-settings' },
    options.signal,
  );
}
export type GetApiV1MePushSettingsResponse = Awaited<ReturnType<typeof getApiV1MePushSettings>>;

export type GetApiV1MePushSubscriptionsRequest = Omit<
  FetchOptions<operations['getApiV1MePushSubscriptions']>,
  'parseAs'
>;
export function getApiV1MePushSubscriptions(
  client: HommikClient,
  options: GetApiV1MePushSubscriptionsRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/me/push-subscriptions', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1MePushSubscriptions', method: 'get', path: '/api/v1/me/push-subscriptions' },
    options.signal,
  );
}
export type GetApiV1MePushSubscriptionsResponse = Awaited<
  ReturnType<typeof getApiV1MePushSubscriptions>
>;

export type GetApiV1MeRecommendationsRequest = Omit<
  FetchOptions<operations['getApiV1MeRecommendations']>,
  'parseAs'
>;
export function getApiV1MeRecommendations(
  client: HommikClient,
  options: GetApiV1MeRecommendationsRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/me/recommendations', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1MeRecommendations', method: 'get', path: '/api/v1/me/recommendations' },
    options.signal,
  );
}
export type GetApiV1MeRecommendationsResponse = Awaited<
  ReturnType<typeof getApiV1MeRecommendations>
>;

export type GetApiV1MeSavedRequest = Omit<FetchOptions<operations['getApiV1MeSaved']>, 'parseAs'>;
export function getApiV1MeSaved(client: HommikClient, options: GetApiV1MeSavedRequest = {}) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/me/saved', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1MeSaved', method: 'get', path: '/api/v1/me/saved' },
    options.signal,
  );
}
export type GetApiV1MeSavedResponse = Awaited<ReturnType<typeof getApiV1MeSaved>>;

export type GetApiV1MeStopsRequest = Omit<FetchOptions<operations['getApiV1MeStops']>, 'parseAs'>;
export function getApiV1MeStops(client: HommikClient, options: GetApiV1MeStopsRequest = {}) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/me/stops', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1MeStops', method: 'get', path: '/api/v1/me/stops' },
    options.signal,
  );
}
export type GetApiV1MeStopsResponse = Awaited<ReturnType<typeof getApiV1MeStops>>;

export type GetApiV1NamedayRequest = Omit<FetchOptions<operations['getApiV1Nameday']>, 'parseAs'>;
export function getApiV1Nameday(client: HommikClient, options: GetApiV1NamedayRequest = {}) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/nameday', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1Nameday', method: 'get', path: '/api/v1/nameday' },
    options.signal,
  );
}
export type GetApiV1NamedayResponse = Awaited<ReturnType<typeof getApiV1Nameday>>;

export type GetApiV1NarrationAudioByIdRequest = Omit<
  FetchOptions<operations['getApiV1NarrationAudioById']>,
  'parseAs'
>;
export function getApiV1NarrationAudioById(
  client: HommikClient,
  options: GetApiV1NarrationAudioByIdRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/narration/audio/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'arrayBuffer',
      }),
    { id: 'getApiV1NarrationAudioById', method: 'get', path: '/api/v1/narration/audio/{id}' },
    options.signal,
  );
}
export type GetApiV1NarrationAudioByIdResponse = Awaited<
  ReturnType<typeof getApiV1NarrationAudioById>
>;

export type GetApiV1NewsRequest = Omit<FetchOptions<operations['getApiV1News']>, 'parseAs'>;
export function getApiV1News(client: HommikClient, options: GetApiV1NewsRequest = {}) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/news', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1News', method: 'get', path: '/api/v1/news' },
    options.signal,
  );
}
export type GetApiV1NewsResponse = Awaited<ReturnType<typeof getApiV1News>>;

export type GetApiV1NewsByIdTranslationRequest = Omit<
  FetchOptions<operations['getApiV1NewsByIdTranslation']>,
  'parseAs'
>;
export function getApiV1NewsByIdTranslation(
  client: HommikClient,
  options: GetApiV1NewsByIdTranslationRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/news/{id}/translation', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1NewsByIdTranslation', method: 'get', path: '/api/v1/news/{id}/translation' },
    options.signal,
  );
}
export type GetApiV1NewsByIdTranslationResponse = Awaited<
  ReturnType<typeof getApiV1NewsByIdTranslation>
>;

export type GetApiV1NewsSourcesRequest = Omit<
  FetchOptions<operations['getApiV1NewsSources']>,
  'parseAs'
>;
export function getApiV1NewsSources(
  client: HommikClient,
  options: GetApiV1NewsSourcesRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/news/sources', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1NewsSources', method: 'get', path: '/api/v1/news/sources' },
    options.signal,
  );
}
export type GetApiV1NewsSourcesResponse = Awaited<ReturnType<typeof getApiV1NewsSources>>;

export type GetApiV1NewsStoriesRequest = Omit<
  FetchOptions<operations['getApiV1NewsStories']>,
  'parseAs'
>;
export function getApiV1NewsStories(
  client: HommikClient,
  options: GetApiV1NewsStoriesRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/news/stories', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1NewsStories', method: 'get', path: '/api/v1/news/stories' },
    options.signal,
  );
}
export type GetApiV1NewsStoriesResponse = Awaited<ReturnType<typeof getApiV1NewsStories>>;

export type GetApiV1NewsStoriesByIdCoverageRequest = Omit<
  FetchOptions<operations['getApiV1NewsStoriesByIdCoverage']>,
  'parseAs'
>;
export function getApiV1NewsStoriesByIdCoverage(
  client: HommikClient,
  options: GetApiV1NewsStoriesByIdCoverageRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/news/stories/{id}/coverage', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'getApiV1NewsStoriesByIdCoverage',
      method: 'get',
      path: '/api/v1/news/stories/{id}/coverage',
    },
    options.signal,
  );
}
export type GetApiV1NewsStoriesByIdCoverageResponse = Awaited<
  ReturnType<typeof getApiV1NewsStoriesByIdCoverage>
>;

export type GetApiV1NewsStoriesByIdSummaryRequest = Omit<
  FetchOptions<operations['getApiV1NewsStoriesByIdSummary']>,
  'parseAs'
>;
export function getApiV1NewsStoriesByIdSummary(
  client: HommikClient,
  options: GetApiV1NewsStoriesByIdSummaryRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/news/stories/{id}/summary', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'getApiV1NewsStoriesByIdSummary',
      method: 'get',
      path: '/api/v1/news/stories/{id}/summary',
    },
    options.signal,
  );
}
export type GetApiV1NewsStoriesByIdSummaryResponse = Awaited<
  ReturnType<typeof getApiV1NewsStoriesByIdSummary>
>;

export type GetApiV1NewsTrendingRequest = Omit<
  FetchOptions<operations['getApiV1NewsTrending']>,
  'parseAs'
>;
export function getApiV1NewsTrending(
  client: HommikClient,
  options: GetApiV1NewsTrendingRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/news/trending', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1NewsTrending', method: 'get', path: '/api/v1/news/trending' },
    options.signal,
  );
}
export type GetApiV1NewsTrendingResponse = Awaited<ReturnType<typeof getApiV1NewsTrending>>;

export type GetApiV1OnboardingRequest = Omit<
  FetchOptions<operations['getApiV1Onboarding']>,
  'parseAs'
>;
export function getApiV1Onboarding(client: HommikClient, options: GetApiV1OnboardingRequest = {}) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/onboarding', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1Onboarding', method: 'get', path: '/api/v1/onboarding' },
    options.signal,
  );
}
export type GetApiV1OnboardingResponse = Awaited<ReturnType<typeof getApiV1Onboarding>>;

export type GetApiV1ParcelsCarriersRequest = Omit<
  FetchOptions<operations['getApiV1ParcelsCarriers']>,
  'parseAs'
>;
export function getApiV1ParcelsCarriers(
  client: HommikClient,
  options: GetApiV1ParcelsCarriersRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/parcels/carriers', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1ParcelsCarriers', method: 'get', path: '/api/v1/parcels/carriers' },
    options.signal,
  );
}
export type GetApiV1ParcelsCarriersResponse = Awaited<ReturnType<typeof getApiV1ParcelsCarriers>>;

export type GetApiV1PresetsRequest = Omit<FetchOptions<operations['getApiV1Presets']>, 'parseAs'>;
export function getApiV1Presets(client: HommikClient, options: GetApiV1PresetsRequest = {}) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/presets', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1Presets', method: 'get', path: '/api/v1/presets' },
    options.signal,
  );
}
export type GetApiV1PresetsResponse = Awaited<ReturnType<typeof getApiV1Presets>>;

export type GetApiV1PushKeyRequest = Omit<FetchOptions<operations['getApiV1PushKey']>, 'parseAs'>;
export function getApiV1PushKey(client: HommikClient, options: GetApiV1PushKeyRequest = {}) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/push/key', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1PushKey', method: 'get', path: '/api/v1/push/key' },
    options.signal,
  );
}
export type GetApiV1PushKeyResponse = Awaited<ReturnType<typeof getApiV1PushKey>>;

export type GetApiV1ReferenceCoverageRegionsRequest = Omit<
  FetchOptions<operations['getApiV1ReferenceCoverageRegions']>,
  'parseAs'
>;
export function getApiV1ReferenceCoverageRegions(
  client: HommikClient,
  options: GetApiV1ReferenceCoverageRegionsRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/reference/coverage-regions', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'getApiV1ReferenceCoverageRegions',
      method: 'get',
      path: '/api/v1/reference/coverage-regions',
    },
    options.signal,
  );
}
export type GetApiV1ReferenceCoverageRegionsResponse = Awaited<
  ReturnType<typeof getApiV1ReferenceCoverageRegions>
>;

export type GetApiV1ReferenceOfficialSourcesRequest = Omit<
  FetchOptions<operations['getApiV1ReferenceOfficialSources']>,
  'parseAs'
>;
export function getApiV1ReferenceOfficialSources(
  client: HommikClient,
  options: GetApiV1ReferenceOfficialSourcesRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/reference/official-sources', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'getApiV1ReferenceOfficialSources',
      method: 'get',
      path: '/api/v1/reference/official-sources',
    },
    options.signal,
  );
}
export type GetApiV1ReferenceOfficialSourcesResponse = Awaited<
  ReturnType<typeof getApiV1ReferenceOfficialSources>
>;

export type GetApiV1ReleasesRequest = Omit<FetchOptions<operations['getApiV1Releases']>, 'parseAs'>;
export function getApiV1Releases(client: HommikClient, options: GetApiV1ReleasesRequest) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/releases', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1Releases', method: 'get', path: '/api/v1/releases' },
    options.signal,
  );
}
export type GetApiV1ReleasesResponse = Awaited<ReturnType<typeof getApiV1Releases>>;

export type GetApiV1SByCodeRequest = Omit<FetchOptions<operations['getApiV1SByCode']>, 'parseAs'>;
export function getApiV1SByCode(client: HommikClient, options: GetApiV1SByCodeRequest) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/s/{code}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'text',
        redirect: 'manual',
      }),
    { id: 'getApiV1SByCode', method: 'get', path: '/api/v1/s/{code}' },
    options.signal,
  );
}
export type GetApiV1SByCodeResponse = Awaited<ReturnType<typeof getApiV1SByCode>>;

export type GetApiV1SearchRequest = Omit<FetchOptions<operations['getApiV1Search']>, 'parseAs'>;
export function getApiV1Search(client: HommikClient, options: GetApiV1SearchRequest) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/search', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1Search', method: 'get', path: '/api/v1/search' },
    options.signal,
  );
}
export type GetApiV1SearchResponse = Awaited<ReturnType<typeof getApiV1Search>>;

export type GetApiV1SignalsCentralBanksRequest = Omit<
  FetchOptions<operations['getApiV1SignalsCentralBanks']>,
  'parseAs'
>;
export function getApiV1SignalsCentralBanks(
  client: HommikClient,
  options: GetApiV1SignalsCentralBanksRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/signals/central-banks', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1SignalsCentralBanks', method: 'get', path: '/api/v1/signals/central-banks' },
    options.signal,
  );
}
export type GetApiV1SignalsCentralBanksResponse = Awaited<
  ReturnType<typeof getApiV1SignalsCentralBanks>
>;

export type GetApiV1SignalsCommoditiesRequest = Omit<
  FetchOptions<operations['getApiV1SignalsCommodities']>,
  'parseAs'
>;
export function getApiV1SignalsCommodities(
  client: HommikClient,
  options: GetApiV1SignalsCommoditiesRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/signals/commodities', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1SignalsCommodities', method: 'get', path: '/api/v1/signals/commodities' },
    options.signal,
  );
}
export type GetApiV1SignalsCommoditiesResponse = Awaited<
  ReturnType<typeof getApiV1SignalsCommodities>
>;

export type GetApiV1SignalsMacroRequest = Omit<
  FetchOptions<operations['getApiV1SignalsMacro']>,
  'parseAs'
>;
export function getApiV1SignalsMacro(
  client: HommikClient,
  options: GetApiV1SignalsMacroRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/signals/macro', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1SignalsMacro', method: 'get', path: '/api/v1/signals/macro' },
    options.signal,
  );
}
export type GetApiV1SignalsMacroResponse = Awaited<ReturnType<typeof getApiV1SignalsMacro>>;

export type GetApiV1SignalsPredictionsRequest = Omit<
  FetchOptions<operations['getApiV1SignalsPredictions']>,
  'parseAs'
>;
export function getApiV1SignalsPredictions(
  client: HommikClient,
  options: GetApiV1SignalsPredictionsRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/signals/predictions', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1SignalsPredictions', method: 'get', path: '/api/v1/signals/predictions' },
    options.signal,
  );
}
export type GetApiV1SignalsPredictionsResponse = Awaited<
  ReturnType<typeof getApiV1SignalsPredictions>
>;

export type GetApiV1StreamRequest = Omit<FetchOptions<operations['getApiV1Stream']>, 'parseAs'>;
export function getApiV1Stream(client: HommikClient, options: GetApiV1StreamRequest = {}) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/stream', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'stream',
      }),
    { id: 'getApiV1Stream', method: 'get', path: '/api/v1/stream', stream: true },
    options.signal,
  );
}
export type GetApiV1StreamResponse = Awaited<ReturnType<typeof getApiV1Stream>>;

export type GetApiV1TimelineSummaryRequest = Omit<
  FetchOptions<operations['getApiV1TimelineSummary']>,
  'parseAs'
>;
export function getApiV1TimelineSummary(
  client: HommikClient,
  options: GetApiV1TimelineSummaryRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/timeline/summary', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1TimelineSummary', method: 'get', path: '/api/v1/timeline/summary' },
    options.signal,
  );
}
export type GetApiV1TimelineSummaryResponse = Awaited<ReturnType<typeof getApiV1TimelineSummary>>;

export type GetApiV1TransportAirportRequest = Omit<
  FetchOptions<operations['getApiV1TransportAirport']>,
  'parseAs'
>;
export function getApiV1TransportAirport(
  client: HommikClient,
  options: GetApiV1TransportAirportRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/transport/airport', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1TransportAirport', method: 'get', path: '/api/v1/transport/airport' },
    options.signal,
  );
}
export type GetApiV1TransportAirportResponse = Awaited<ReturnType<typeof getApiV1TransportAirport>>;

export type GetApiV1TransportDeparturesRequest = Omit<
  FetchOptions<operations['getApiV1TransportDepartures']>,
  'parseAs'
>;
export function getApiV1TransportDepartures(
  client: HommikClient,
  options: GetApiV1TransportDeparturesRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/transport/departures', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1TransportDepartures', method: 'get', path: '/api/v1/transport/departures' },
    options.signal,
  );
}
export type GetApiV1TransportDeparturesResponse = Awaited<
  ReturnType<typeof getApiV1TransportDepartures>
>;

export type GetApiV1TransportFerriesRequest = Omit<
  FetchOptions<operations['getApiV1TransportFerries']>,
  'parseAs'
>;
export function getApiV1TransportFerries(
  client: HommikClient,
  options: GetApiV1TransportFerriesRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/transport/ferries', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1TransportFerries', method: 'get', path: '/api/v1/transport/ferries' },
    options.signal,
  );
}
export type GetApiV1TransportFerriesResponse = Awaited<ReturnType<typeof getApiV1TransportFerries>>;

export type GetApiV1TransportRoadsRequest = Omit<
  FetchOptions<operations['getApiV1TransportRoads']>,
  'parseAs'
>;
export function getApiV1TransportRoads(
  client: HommikClient,
  options: GetApiV1TransportRoadsRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/transport/roads', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1TransportRoads', method: 'get', path: '/api/v1/transport/roads' },
    options.signal,
  );
}
export type GetApiV1TransportRoadsResponse = Awaited<ReturnType<typeof getApiV1TransportRoads>>;

export type GetApiV1TransportStatusRequest = Omit<
  FetchOptions<operations['getApiV1TransportStatus']>,
  'parseAs'
>;
export function getApiV1TransportStatus(
  client: HommikClient,
  options: GetApiV1TransportStatusRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/transport/status', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1TransportStatus', method: 'get', path: '/api/v1/transport/status' },
    options.signal,
  );
}
export type GetApiV1TransportStatusResponse = Awaited<ReturnType<typeof getApiV1TransportStatus>>;

export type GetApiV1TransportStopsRequest = Omit<
  FetchOptions<operations['getApiV1TransportStops']>,
  'parseAs'
>;
export function getApiV1TransportStops(
  client: HommikClient,
  options: GetApiV1TransportStopsRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/transport/stops', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1TransportStops', method: 'get', path: '/api/v1/transport/stops' },
    options.signal,
  );
}
export type GetApiV1TransportStopsResponse = Awaited<ReturnType<typeof getApiV1TransportStops>>;

export type GetApiV1WeatherRequest = Omit<FetchOptions<operations['getApiV1Weather']>, 'parseAs'>;
export function getApiV1Weather(client: HommikClient, options: GetApiV1WeatherRequest = {}) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/weather', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1Weather', method: 'get', path: '/api/v1/weather' },
    options.signal,
  );
}
export type GetApiV1WeatherResponse = Awaited<ReturnType<typeof getApiV1Weather>>;

export type GetApiV1WeatherCompareRequest = Omit<
  FetchOptions<operations['getApiV1WeatherCompare']>,
  'parseAs'
>;
export function getApiV1WeatherCompare(
  client: HommikClient,
  options: GetApiV1WeatherCompareRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/weather/compare', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1WeatherCompare', method: 'get', path: '/api/v1/weather/compare' },
    options.signal,
  );
}
export type GetApiV1WeatherCompareResponse = Awaited<ReturnType<typeof getApiV1WeatherCompare>>;

export type GetApiV1WeatherNatureRequest = Omit<
  FetchOptions<operations['getApiV1WeatherNature']>,
  'parseAs'
>;
export function getApiV1WeatherNature(
  client: HommikClient,
  options: GetApiV1WeatherNatureRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/weather/nature', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1WeatherNature', method: 'get', path: '/api/v1/weather/nature' },
    options.signal,
  );
}
export type GetApiV1WeatherNatureResponse = Awaited<ReturnType<typeof getApiV1WeatherNature>>;

export type GetApiV1WeatherNowcastRequest = Omit<
  FetchOptions<operations['getApiV1WeatherNowcast']>,
  'parseAs'
>;
export function getApiV1WeatherNowcast(
  client: HommikClient,
  options: GetApiV1WeatherNowcastRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/weather/nowcast', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1WeatherNowcast', method: 'get', path: '/api/v1/weather/nowcast' },
    options.signal,
  );
}
export type GetApiV1WeatherNowcastResponse = Awaited<ReturnType<typeof getApiV1WeatherNowcast>>;

export type GetApiV1WeatherRadarRequest = Omit<
  FetchOptions<operations['getApiV1WeatherRadar']>,
  'parseAs'
>;
export function getApiV1WeatherRadar(
  client: HommikClient,
  options: GetApiV1WeatherRadarRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/weather/radar', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getApiV1WeatherRadar', method: 'get', path: '/api/v1/weather/radar' },
    options.signal,
  );
}
export type GetApiV1WeatherRadarResponse = Awaited<ReturnType<typeof getApiV1WeatherRadar>>;

export type GetApiV1WeatherRadarTilesByTimeByZByXByYPngRequest = Omit<
  FetchOptions<operations['getApiV1WeatherRadarTilesByTimeByZByXByYPng']>,
  'parseAs'
>;
export function getApiV1WeatherRadarTilesByTimeByZByXByYPng(
  client: HommikClient,
  options: GetApiV1WeatherRadarTilesByTimeByZByXByYPngRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.GET('/api/v1/weather/radar/tiles/{time}/{z}/{x}/{y}.png', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'arrayBuffer',
      }),
    {
      id: 'getApiV1WeatherRadarTilesByTimeByZByXByYPng',
      method: 'get',
      path: '/api/v1/weather/radar/tiles/{time}/{z}/{x}/{y}.png',
    },
    options.signal,
  );
}
export type GetApiV1WeatherRadarTilesByTimeByZByXByYPngResponse = Awaited<
  ReturnType<typeof getApiV1WeatherRadarTilesByTimeByZByXByYPng>
>;

export type GetHealthRequest = Omit<FetchOptions<operations['getHealth']>, 'parseAs'>;
export function getHealth(client: HommikClient, options: GetHealthRequest = {}) {
  return client.execute(
    (signal) =>
      client.raw.GET('/health', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getHealth', method: 'get', path: '/health' },
    options.signal,
  );
}
export type GetHealthResponse = Awaited<ReturnType<typeof getHealth>>;

export type GetHealthReadyRequest = Omit<FetchOptions<operations['getHealthReady']>, 'parseAs'>;
export function getHealthReady(client: HommikClient, options: GetHealthReadyRequest = {}) {
  return client.execute(
    (signal) =>
      client.raw.GET('/health/ready', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getHealthReady', method: 'get', path: '/health/ready' },
    options.signal,
  );
}
export type GetHealthReadyResponse = Awaited<ReturnType<typeof getHealthReady>>;

export type GetLiveRequest = Omit<FetchOptions<operations['getLive']>, 'parseAs'>;
export function getLive(client: HommikClient, options: GetLiveRequest = {}) {
  return client.execute(
    (signal) =>
      client.raw.GET('/live', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getLive', method: 'get', path: '/live' },
    options.signal,
  );
}
export type GetLiveResponse = Awaited<ReturnType<typeof getLive>>;

export type GetMetricsRequest = Omit<FetchOptions<operations['getMetrics']>, 'parseAs'>;
export function getMetrics(client: HommikClient, options: GetMetricsRequest = {}) {
  return client.execute(
    (signal) =>
      client.raw.GET('/metrics', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'text',
      }),
    { id: 'getMetrics', method: 'get', path: '/metrics' },
    options.signal,
  );
}
export type GetMetricsResponse = Awaited<ReturnType<typeof getMetrics>>;

export type GetReadyRequest = Omit<FetchOptions<operations['getReady']>, 'parseAs'>;
export function getReady(client: HommikClient, options: GetReadyRequest = {}) {
  return client.execute(
    (signal) =>
      client.raw.GET('/ready', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'getReady', method: 'get', path: '/ready' },
    options.signal,
  );
}
export type GetReadyResponse = Awaited<ReturnType<typeof getReady>>;

export type PatchApiV1AdminDeviceReleasesByIdRequest = Omit<
  FetchOptions<operations['patchApiV1AdminDeviceReleasesById']>,
  'parseAs'
>;
export function patchApiV1AdminDeviceReleasesById(
  client: HommikClient,
  options: PatchApiV1AdminDeviceReleasesByIdRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.PATCH('/api/v1/admin/device-releases/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'patchApiV1AdminDeviceReleasesById',
      method: 'patch',
      path: '/api/v1/admin/device-releases/{id}',
    },
    options.signal,
  );
}
export type PatchApiV1AdminDeviceReleasesByIdResponse = Awaited<
  ReturnType<typeof patchApiV1AdminDeviceReleasesById>
>;

export type PatchApiV1AdminExperimentsByIdRequest = Omit<
  FetchOptions<operations['patchApiV1AdminExperimentsById']>,
  'parseAs'
>;
export function patchApiV1AdminExperimentsById(
  client: HommikClient,
  options: PatchApiV1AdminExperimentsByIdRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.PATCH('/api/v1/admin/experiments/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'patchApiV1AdminExperimentsById',
      method: 'patch',
      path: '/api/v1/admin/experiments/{id}',
    },
    options.signal,
  );
}
export type PatchApiV1AdminExperimentsByIdResponse = Awaited<
  ReturnType<typeof patchApiV1AdminExperimentsById>
>;

export type PatchApiV1AdminFeedbackByIdRequest = Omit<
  FetchOptions<operations['patchApiV1AdminFeedbackById']>,
  'parseAs'
>;
export function patchApiV1AdminFeedbackById(
  client: HommikClient,
  options: PatchApiV1AdminFeedbackByIdRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.PATCH('/api/v1/admin/feedback/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'patchApiV1AdminFeedbackById', method: 'patch', path: '/api/v1/admin/feedback/{id}' },
    options.signal,
  );
}
export type PatchApiV1AdminFeedbackByIdResponse = Awaited<
  ReturnType<typeof patchApiV1AdminFeedbackById>
>;

export type PatchApiV1AdminUsersByIdRequest = Omit<
  FetchOptions<operations['patchApiV1AdminUsersById']>,
  'parseAs'
>;
export function patchApiV1AdminUsersById(
  client: HommikClient,
  options: PatchApiV1AdminUsersByIdRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.PATCH('/api/v1/admin/users/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'patchApiV1AdminUsersById', method: 'patch', path: '/api/v1/admin/users/{id}' },
    options.signal,
  );
}
export type PatchApiV1AdminUsersByIdResponse = Awaited<ReturnType<typeof patchApiV1AdminUsersById>>;

export type PatchApiV1HouseholdsByIdRequest = Omit<
  FetchOptions<operations['patchApiV1HouseholdsById']>,
  'parseAs'
>;
export function patchApiV1HouseholdsById(
  client: HommikClient,
  options: PatchApiV1HouseholdsByIdRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.PATCH('/api/v1/households/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'patchApiV1HouseholdsById', method: 'patch', path: '/api/v1/households/{id}' },
    options.signal,
  );
}
export type PatchApiV1HouseholdsByIdResponse = Awaited<ReturnType<typeof patchApiV1HouseholdsById>>;

export type PatchApiV1HouseholdsByIdListsByListIdRequest = Omit<
  FetchOptions<operations['patchApiV1HouseholdsByIdListsByListId']>,
  'parseAs'
>;
export function patchApiV1HouseholdsByIdListsByListId(
  client: HommikClient,
  options: PatchApiV1HouseholdsByIdListsByListIdRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.PATCH('/api/v1/households/{id}/lists/{listId}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'patchApiV1HouseholdsByIdListsByListId',
      method: 'patch',
      path: '/api/v1/households/{id}/lists/{listId}',
    },
    options.signal,
  );
}
export type PatchApiV1HouseholdsByIdListsByListIdResponse = Awaited<
  ReturnType<typeof patchApiV1HouseholdsByIdListsByListId>
>;

export type PatchApiV1HouseholdsByIdListsByListIdItemsByItemIdRequest = Omit<
  FetchOptions<operations['patchApiV1HouseholdsByIdListsByListIdItemsByItemId']>,
  'parseAs'
>;
export function patchApiV1HouseholdsByIdListsByListIdItemsByItemId(
  client: HommikClient,
  options: PatchApiV1HouseholdsByIdListsByListIdItemsByItemIdRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.PATCH('/api/v1/households/{id}/lists/{listId}/items/{itemId}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'patchApiV1HouseholdsByIdListsByListIdItemsByItemId',
      method: 'patch',
      path: '/api/v1/households/{id}/lists/{listId}/items/{itemId}',
    },
    options.signal,
  );
}
export type PatchApiV1HouseholdsByIdListsByListIdItemsByItemIdResponse = Awaited<
  ReturnType<typeof patchApiV1HouseholdsByIdListsByListIdItemsByItemId>
>;

export type PatchApiV1HouseholdsByIdNotesByNoteIdRequest = Omit<
  FetchOptions<operations['patchApiV1HouseholdsByIdNotesByNoteId']>,
  'parseAs'
>;
export function patchApiV1HouseholdsByIdNotesByNoteId(
  client: HommikClient,
  options: PatchApiV1HouseholdsByIdNotesByNoteIdRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.PATCH('/api/v1/households/{id}/notes/{noteId}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'patchApiV1HouseholdsByIdNotesByNoteId',
      method: 'patch',
      path: '/api/v1/households/{id}/notes/{noteId}',
    },
    options.signal,
  );
}
export type PatchApiV1HouseholdsByIdNotesByNoteIdResponse = Awaited<
  ReturnType<typeof patchApiV1HouseholdsByIdNotesByNoteId>
>;

export type PatchApiV1HouseholdsByIdRemindersByReminderIdRequest = Omit<
  FetchOptions<operations['patchApiV1HouseholdsByIdRemindersByReminderId']>,
  'parseAs'
>;
export function patchApiV1HouseholdsByIdRemindersByReminderId(
  client: HommikClient,
  options: PatchApiV1HouseholdsByIdRemindersByReminderIdRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.PATCH('/api/v1/households/{id}/reminders/{reminderId}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'patchApiV1HouseholdsByIdRemindersByReminderId',
      method: 'patch',
      path: '/api/v1/households/{id}/reminders/{reminderId}',
    },
    options.signal,
  );
}
export type PatchApiV1HouseholdsByIdRemindersByReminderIdResponse = Awaited<
  ReturnType<typeof patchApiV1HouseholdsByIdRemindersByReminderId>
>;

export type PatchApiV1MeAutomationsByIdRequest = Omit<
  FetchOptions<operations['patchApiV1MeAutomationsById']>,
  'parseAs'
>;
export function patchApiV1MeAutomationsById(
  client: HommikClient,
  options: PatchApiV1MeAutomationsByIdRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.PATCH('/api/v1/me/automations/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'patchApiV1MeAutomationsById', method: 'patch', path: '/api/v1/me/automations/{id}' },
    options.signal,
  );
}
export type PatchApiV1MeAutomationsByIdResponse = Awaited<
  ReturnType<typeof patchApiV1MeAutomationsById>
>;

export type PatchApiV1MeCalendarsConnectionsByIdRequest = Omit<
  FetchOptions<operations['patchApiV1MeCalendarsConnectionsById']>,
  'parseAs'
>;
export function patchApiV1MeCalendarsConnectionsById(
  client: HommikClient,
  options: PatchApiV1MeCalendarsConnectionsByIdRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.PATCH('/api/v1/me/calendars/connections/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'patchApiV1MeCalendarsConnectionsById',
      method: 'patch',
      path: '/api/v1/me/calendars/connections/{id}',
    },
    options.signal,
  );
}
export type PatchApiV1MeCalendarsConnectionsByIdResponse = Awaited<
  ReturnType<typeof patchApiV1MeCalendarsConnectionsById>
>;

export type PatchApiV1MeDevicesByIdRequest = Omit<
  FetchOptions<operations['patchApiV1MeDevicesById']>,
  'parseAs'
>;
export function patchApiV1MeDevicesById(
  client: HommikClient,
  options: PatchApiV1MeDevicesByIdRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.PATCH('/api/v1/me/devices/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'patchApiV1MeDevicesById', method: 'patch', path: '/api/v1/me/devices/{id}' },
    options.signal,
  );
}
export type PatchApiV1MeDevicesByIdResponse = Awaited<ReturnType<typeof patchApiV1MeDevicesById>>;

export type PatchApiV1MeNotificationsByIdRequest = Omit<
  FetchOptions<operations['patchApiV1MeNotificationsById']>,
  'parseAs'
>;
export function patchApiV1MeNotificationsById(
  client: HommikClient,
  options: PatchApiV1MeNotificationsByIdRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.PATCH('/api/v1/me/notifications/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'patchApiV1MeNotificationsById', method: 'patch', path: '/api/v1/me/notifications/{id}' },
    options.signal,
  );
}
export type PatchApiV1MeNotificationsByIdResponse = Awaited<
  ReturnType<typeof patchApiV1MeNotificationsById>
>;

export type PostApiV1AdminBroadcastsRequest = Omit<
  FetchOptions<operations['postApiV1AdminBroadcasts']>,
  'parseAs'
>;
export function postApiV1AdminBroadcasts(
  client: HommikClient,
  options: PostApiV1AdminBroadcastsRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/admin/broadcasts', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'postApiV1AdminBroadcasts', method: 'post', path: '/api/v1/admin/broadcasts' },
    options.signal,
  );
}
export type PostApiV1AdminBroadcastsResponse = Awaited<ReturnType<typeof postApiV1AdminBroadcasts>>;

export type PostApiV1AdminClassifiersRetrainRequest = Omit<
  FetchOptions<operations['postApiV1AdminClassifiersRetrain']>,
  'parseAs'
>;
export function postApiV1AdminClassifiersRetrain(
  client: HommikClient,
  options: PostApiV1AdminClassifiersRetrainRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/admin/classifiers/retrain', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'postApiV1AdminClassifiersRetrain',
      method: 'post',
      path: '/api/v1/admin/classifiers/retrain',
    },
    options.signal,
  );
}
export type PostApiV1AdminClassifiersRetrainResponse = Awaited<
  ReturnType<typeof postApiV1AdminClassifiersRetrain>
>;

export type PostApiV1AdminDataQualityAlertsByIdAckRequest = Omit<
  FetchOptions<operations['postApiV1AdminDataQualityAlertsByIdAck']>,
  'parseAs'
>;
export function postApiV1AdminDataQualityAlertsByIdAck(
  client: HommikClient,
  options: PostApiV1AdminDataQualityAlertsByIdAckRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/admin/data-quality/alerts/{id}/ack', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'postApiV1AdminDataQualityAlertsByIdAck',
      method: 'post',
      path: '/api/v1/admin/data-quality/alerts/{id}/ack',
    },
    options.signal,
  );
}
export type PostApiV1AdminDataQualityAlertsByIdAckResponse = Awaited<
  ReturnType<typeof postApiV1AdminDataQualityAlertsByIdAck>
>;

export type PostApiV1AdminDeviceReleasesRequest = Omit<
  FetchOptions<operations['postApiV1AdminDeviceReleases']>,
  'parseAs'
>;
export function postApiV1AdminDeviceReleases(
  client: HommikClient,
  options: PostApiV1AdminDeviceReleasesRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/admin/device-releases', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'postApiV1AdminDeviceReleases', method: 'post', path: '/api/v1/admin/device-releases' },
    options.signal,
  );
}
export type PostApiV1AdminDeviceReleasesResponse = Awaited<
  ReturnType<typeof postApiV1AdminDeviceReleases>
>;

export type PostApiV1AdminDevicesByIdLogRequestsRequest = Omit<
  FetchOptions<operations['postApiV1AdminDevicesByIdLogRequests']>,
  'parseAs'
>;
export function postApiV1AdminDevicesByIdLogRequests(
  client: HommikClient,
  options: PostApiV1AdminDevicesByIdLogRequestsRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/admin/devices/{id}/log-requests', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'postApiV1AdminDevicesByIdLogRequests',
      method: 'post',
      path: '/api/v1/admin/devices/{id}/log-requests',
    },
    options.signal,
  );
}
export type PostApiV1AdminDevicesByIdLogRequestsResponse = Awaited<
  ReturnType<typeof postApiV1AdminDevicesByIdLogRequests>
>;

export type PostApiV1AdminExperimentsRequest = Omit<
  FetchOptions<operations['postApiV1AdminExperiments']>,
  'parseAs'
>;
export function postApiV1AdminExperiments(
  client: HommikClient,
  options: PostApiV1AdminExperimentsRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/admin/experiments', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'postApiV1AdminExperiments', method: 'post', path: '/api/v1/admin/experiments' },
    options.signal,
  );
}
export type PostApiV1AdminExperimentsResponse = Awaited<
  ReturnType<typeof postApiV1AdminExperiments>
>;

export type PostApiV1AdminFeatureFlagsRequest = Omit<
  FetchOptions<operations['postApiV1AdminFeatureFlags']>,
  'parseAs'
>;
export function postApiV1AdminFeatureFlags(
  client: HommikClient,
  options: PostApiV1AdminFeatureFlagsRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/admin/feature-flags', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'postApiV1AdminFeatureFlags', method: 'post', path: '/api/v1/admin/feature-flags' },
    options.signal,
  );
}
export type PostApiV1AdminFeatureFlagsResponse = Awaited<
  ReturnType<typeof postApiV1AdminFeatureFlags>
>;

export type PostApiV1AdminJobsByNameRunsRequest = Omit<
  FetchOptions<operations['postApiV1AdminJobsByNameRuns']>,
  'parseAs'
>;
export function postApiV1AdminJobsByNameRuns(
  client: HommikClient,
  options: PostApiV1AdminJobsByNameRunsRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/admin/jobs/{name}/runs', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'postApiV1AdminJobsByNameRuns', method: 'post', path: '/api/v1/admin/jobs/{name}/runs' },
    options.signal,
  );
}
export type PostApiV1AdminJobsByNameRunsResponse = Awaited<
  ReturnType<typeof postApiV1AdminJobsByNameRuns>
>;

export type PostApiV1AdminReleasesRequest = Omit<
  FetchOptions<operations['postApiV1AdminReleases']>,
  'parseAs'
>;
export function postApiV1AdminReleases(
  client: HommikClient,
  options: PostApiV1AdminReleasesRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/admin/releases', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'postApiV1AdminReleases', method: 'post', path: '/api/v1/admin/releases' },
    options.signal,
  );
}
export type PostApiV1AdminReleasesResponse = Awaited<ReturnType<typeof postApiV1AdminReleases>>;

export type PostApiV1AdminTariffsComponentsRequest = Omit<
  FetchOptions<operations['postApiV1AdminTariffsComponents']>,
  'parseAs'
>;
export function postApiV1AdminTariffsComponents(
  client: HommikClient,
  options: PostApiV1AdminTariffsComponentsRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/admin/tariffs/components', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'postApiV1AdminTariffsComponents',
      method: 'post',
      path: '/api/v1/admin/tariffs/components',
    },
    options.signal,
  );
}
export type PostApiV1AdminTariffsComponentsResponse = Awaited<
  ReturnType<typeof postApiV1AdminTariffsComponents>
>;

export type PostApiV1AdminTariffsNetworkRequest = Omit<
  FetchOptions<operations['postApiV1AdminTariffsNetwork']>,
  'parseAs'
>;
export function postApiV1AdminTariffsNetwork(
  client: HommikClient,
  options: PostApiV1AdminTariffsNetworkRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/admin/tariffs/network', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'postApiV1AdminTariffsNetwork', method: 'post', path: '/api/v1/admin/tariffs/network' },
    options.signal,
  );
}
export type PostApiV1AdminTariffsNetworkResponse = Awaited<
  ReturnType<typeof postApiV1AdminTariffsNetwork>
>;

export type PostApiV1AnalyticsEventsRequest = Omit<
  FetchOptions<operations['postApiV1AnalyticsEvents']>,
  'parseAs'
>;
export function postApiV1AnalyticsEvents(
  client: HommikClient,
  options: PostApiV1AnalyticsEventsRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/analytics/events', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'postApiV1AnalyticsEvents', method: 'post', path: '/api/v1/analytics/events' },
    options.signal,
  );
}
export type PostApiV1AnalyticsEventsResponse = Awaited<ReturnType<typeof postApiV1AnalyticsEvents>>;

export type PostApiV1AuthForgotRequest = Omit<
  FetchOptions<operations['postApiV1AuthForgot']>,
  'parseAs'
>;
export function postApiV1AuthForgot(client: HommikClient, options: PostApiV1AuthForgotRequest) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/auth/forgot', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'postApiV1AuthForgot', method: 'post', path: '/api/v1/auth/forgot' },
    options.signal,
  );
}
export type PostApiV1AuthForgotResponse = Awaited<ReturnType<typeof postApiV1AuthForgot>>;

export type PostApiV1AuthLoginRequest = Omit<
  FetchOptions<operations['postApiV1AuthLogin']>,
  'parseAs'
>;
export function postApiV1AuthLogin(client: HommikClient, options: PostApiV1AuthLoginRequest) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/auth/login', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'postApiV1AuthLogin', method: 'post', path: '/api/v1/auth/login' },
    options.signal,
  );
}
export type PostApiV1AuthLoginResponse = Awaited<ReturnType<typeof postApiV1AuthLogin>>;

export type PostApiV1AuthLogoutRequest = Omit<
  FetchOptions<operations['postApiV1AuthLogout']>,
  'parseAs'
>;
export function postApiV1AuthLogout(
  client: HommikClient,
  options: PostApiV1AuthLogoutRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/auth/logout', {
        ...options,
        signal: requestSignal(signal, options.signal),
      }),
    { id: 'postApiV1AuthLogout', method: 'post', path: '/api/v1/auth/logout' },
    options.signal,
  );
}
export type PostApiV1AuthLogoutResponse = Awaited<ReturnType<typeof postApiV1AuthLogout>>;

export type PostApiV1AuthRegisterRequest = Omit<
  FetchOptions<operations['postApiV1AuthRegister']>,
  'parseAs'
>;
export function postApiV1AuthRegister(client: HommikClient, options: PostApiV1AuthRegisterRequest) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/auth/register', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'postApiV1AuthRegister', method: 'post', path: '/api/v1/auth/register' },
    options.signal,
  );
}
export type PostApiV1AuthRegisterResponse = Awaited<ReturnType<typeof postApiV1AuthRegister>>;

export type PostApiV1AuthResendVerificationRequest = Omit<
  FetchOptions<operations['postApiV1AuthResendVerification']>,
  'parseAs'
>;
export function postApiV1AuthResendVerification(
  client: HommikClient,
  options: PostApiV1AuthResendVerificationRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/auth/resend-verification', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'postApiV1AuthResendVerification',
      method: 'post',
      path: '/api/v1/auth/resend-verification',
    },
    options.signal,
  );
}
export type PostApiV1AuthResendVerificationResponse = Awaited<
  ReturnType<typeof postApiV1AuthResendVerification>
>;

export type PostApiV1AuthResetRequest = Omit<
  FetchOptions<operations['postApiV1AuthReset']>,
  'parseAs'
>;
export function postApiV1AuthReset(client: HommikClient, options: PostApiV1AuthResetRequest) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/auth/reset', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'postApiV1AuthReset', method: 'post', path: '/api/v1/auth/reset' },
    options.signal,
  );
}
export type PostApiV1AuthResetResponse = Awaited<ReturnType<typeof postApiV1AuthReset>>;

export type PostApiV1AuthVerifyEmailRequest = Omit<
  FetchOptions<operations['postApiV1AuthVerifyEmail']>,
  'parseAs'
>;
export function postApiV1AuthVerifyEmail(
  client: HommikClient,
  options: PostApiV1AuthVerifyEmailRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/auth/verify-email', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'postApiV1AuthVerifyEmail', method: 'post', path: '/api/v1/auth/verify-email' },
    options.signal,
  );
}
export type PostApiV1AuthVerifyEmailResponse = Awaited<ReturnType<typeof postApiV1AuthVerifyEmail>>;

export type PostApiV1DevicesByIdActionsRequest = Omit<
  FetchOptions<operations['postApiV1DevicesByIdActions']>,
  'parseAs'
>;
export function postApiV1DevicesByIdActions(
  client: HommikClient,
  options: PostApiV1DevicesByIdActionsRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/devices/{id}/actions', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'postApiV1DevicesByIdActions', method: 'post', path: '/api/v1/devices/{id}/actions' },
    options.signal,
  );
}
export type PostApiV1DevicesByIdActionsResponse = Awaited<
  ReturnType<typeof postApiV1DevicesByIdActions>
>;

export type PostApiV1DevicesByIdActionsByActionIdAckRequest = Omit<
  FetchOptions<operations['postApiV1DevicesByIdActionsByActionIdAck']>,
  'parseAs'
>;
export function postApiV1DevicesByIdActionsByActionIdAck(
  client: HommikClient,
  options: PostApiV1DevicesByIdActionsByActionIdAckRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/devices/{id}/actions/{actionId}/ack', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'postApiV1DevicesByIdActionsByActionIdAck',
      method: 'post',
      path: '/api/v1/devices/{id}/actions/{actionId}/ack',
    },
    options.signal,
  );
}
export type PostApiV1DevicesByIdActionsByActionIdAckResponse = Awaited<
  ReturnType<typeof postApiV1DevicesByIdActionsByActionIdAck>
>;

export type PostApiV1DevicesByIdAnalyticsEventsRequest = Omit<
  FetchOptions<operations['postApiV1DevicesByIdAnalyticsEvents']>,
  'parseAs'
>;
export function postApiV1DevicesByIdAnalyticsEvents(
  client: HommikClient,
  options: PostApiV1DevicesByIdAnalyticsEventsRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/devices/{id}/analytics/events', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'postApiV1DevicesByIdAnalyticsEvents',
      method: 'post',
      path: '/api/v1/devices/{id}/analytics/events',
    },
    options.signal,
  );
}
export type PostApiV1DevicesByIdAnalyticsEventsResponse = Awaited<
  ReturnType<typeof postApiV1DevicesByIdAnalyticsEvents>
>;

export type PostApiV1DevicesByIdAutomationsByRuleIdOverrideRequest = Omit<
  FetchOptions<operations['postApiV1DevicesByIdAutomationsByRuleIdOverride']>,
  'parseAs'
>;
export function postApiV1DevicesByIdAutomationsByRuleIdOverride(
  client: HommikClient,
  options: PostApiV1DevicesByIdAutomationsByRuleIdOverrideRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/devices/{id}/automations/{ruleId}/override', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'postApiV1DevicesByIdAutomationsByRuleIdOverride',
      method: 'post',
      path: '/api/v1/devices/{id}/automations/{ruleId}/override',
    },
    options.signal,
  );
}
export type PostApiV1DevicesByIdAutomationsByRuleIdOverrideResponse = Awaited<
  ReturnType<typeof postApiV1DevicesByIdAutomationsByRuleIdOverride>
>;

export type PostApiV1DevicesByIdCoverageRequest = Omit<
  FetchOptions<operations['postApiV1DevicesByIdCoverage']>,
  'parseAs'
>;
export function postApiV1DevicesByIdCoverage(
  client: HommikClient,
  options: PostApiV1DevicesByIdCoverageRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/devices/{id}/coverage', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'postApiV1DevicesByIdCoverage', method: 'post', path: '/api/v1/devices/{id}/coverage' },
    options.signal,
  );
}
export type PostApiV1DevicesByIdCoverageResponse = Awaited<
  ReturnType<typeof postApiV1DevicesByIdCoverage>
>;

export type PostApiV1DevicesByIdEventsRequest = Omit<
  FetchOptions<operations['postApiV1DevicesByIdEvents']>,
  'parseAs'
>;
export function postApiV1DevicesByIdEvents(
  client: HommikClient,
  options: PostApiV1DevicesByIdEventsRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/devices/{id}/events', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'postApiV1DevicesByIdEvents', method: 'post', path: '/api/v1/devices/{id}/events' },
    options.signal,
  );
}
export type PostApiV1DevicesByIdEventsResponse = Awaited<
  ReturnType<typeof postApiV1DevicesByIdEvents>
>;

export type PostApiV1DevicesByIdExperimentsByExperimentIdEventsRequest = Omit<
  FetchOptions<operations['postApiV1DevicesByIdExperimentsByExperimentIdEvents']>,
  'parseAs'
>;
export function postApiV1DevicesByIdExperimentsByExperimentIdEvents(
  client: HommikClient,
  options: PostApiV1DevicesByIdExperimentsByExperimentIdEventsRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/devices/{id}/experiments/{experimentId}/events', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'postApiV1DevicesByIdExperimentsByExperimentIdEvents',
      method: 'post',
      path: '/api/v1/devices/{id}/experiments/{experimentId}/events',
    },
    options.signal,
  );
}
export type PostApiV1DevicesByIdExperimentsByExperimentIdEventsResponse = Awaited<
  ReturnType<typeof postApiV1DevicesByIdExperimentsByExperimentIdEvents>
>;

export type PostApiV1DevicesByIdFeedbackRequest = Omit<
  FetchOptions<operations['postApiV1DevicesByIdFeedback']>,
  'parseAs'
>;
export function postApiV1DevicesByIdFeedback(
  client: HommikClient,
  options: PostApiV1DevicesByIdFeedbackRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/devices/{id}/feedback', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'postApiV1DevicesByIdFeedback', method: 'post', path: '/api/v1/devices/{id}/feedback' },
    options.signal,
  );
}
export type PostApiV1DevicesByIdFeedbackResponse = Awaited<
  ReturnType<typeof postApiV1DevicesByIdFeedback>
>;

export type PostApiV1DevicesByIdHeartbeatRequest = Omit<
  FetchOptions<operations['postApiV1DevicesByIdHeartbeat']>,
  'parseAs'
>;
export function postApiV1DevicesByIdHeartbeat(
  client: HommikClient,
  options: PostApiV1DevicesByIdHeartbeatRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/devices/{id}/heartbeat', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'postApiV1DevicesByIdHeartbeat', method: 'post', path: '/api/v1/devices/{id}/heartbeat' },
    options.signal,
  );
}
export type PostApiV1DevicesByIdHeartbeatResponse = Awaited<
  ReturnType<typeof postApiV1DevicesByIdHeartbeat>
>;

export type PostApiV1DevicesByIdHomeActionsRequest = Omit<
  FetchOptions<operations['postApiV1DevicesByIdHomeActions']>,
  'parseAs'
>;
export function postApiV1DevicesByIdHomeActions(
  client: HommikClient,
  options: PostApiV1DevicesByIdHomeActionsRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/devices/{id}/home/actions', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'postApiV1DevicesByIdHomeActions',
      method: 'post',
      path: '/api/v1/devices/{id}/home/actions',
    },
    options.signal,
  );
}
export type PostApiV1DevicesByIdHomeActionsResponse = Awaited<
  ReturnType<typeof postApiV1DevicesByIdHomeActions>
>;

export type PostApiV1DevicesByIdHomeCommandsByCommandIdResultRequest = Omit<
  FetchOptions<operations['postApiV1DevicesByIdHomeCommandsByCommandIdResult']>,
  'parseAs'
>;
export function postApiV1DevicesByIdHomeCommandsByCommandIdResult(
  client: HommikClient,
  options: PostApiV1DevicesByIdHomeCommandsByCommandIdResultRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/devices/{id}/home-commands/{commandId}/result', {
        ...options,
        signal: requestSignal(signal, options.signal),
      }),
    {
      id: 'postApiV1DevicesByIdHomeCommandsByCommandIdResult',
      method: 'post',
      path: '/api/v1/devices/{id}/home-commands/{commandId}/result',
    },
    options.signal,
  );
}
export type PostApiV1DevicesByIdHomeCommandsByCommandIdResultResponse = Awaited<
  ReturnType<typeof postApiV1DevicesByIdHomeCommandsByCommandIdResult>
>;

export type PostApiV1DevicesByIdHomeCommandsClaimRequest = Omit<
  FetchOptions<operations['postApiV1DevicesByIdHomeCommandsClaim']>,
  'parseAs'
>;
export function postApiV1DevicesByIdHomeCommandsClaim(
  client: HommikClient,
  options: PostApiV1DevicesByIdHomeCommandsClaimRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/devices/{id}/home-commands/claim', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'postApiV1DevicesByIdHomeCommandsClaim',
      method: 'post',
      path: '/api/v1/devices/{id}/home-commands/claim',
    },
    options.signal,
  );
}
export type PostApiV1DevicesByIdHomeCommandsClaimResponse = Awaited<
  ReturnType<typeof postApiV1DevicesByIdHomeCommandsClaim>
>;

export type PostApiV1DevicesByIdHouseholdActionsRequest = Omit<
  FetchOptions<operations['postApiV1DevicesByIdHouseholdActions']>,
  'parseAs'
>;
export function postApiV1DevicesByIdHouseholdActions(
  client: HommikClient,
  options: PostApiV1DevicesByIdHouseholdActionsRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/devices/{id}/household/actions', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'postApiV1DevicesByIdHouseholdActions',
      method: 'post',
      path: '/api/v1/devices/{id}/household/actions',
    },
    options.signal,
  );
}
export type PostApiV1DevicesByIdHouseholdActionsResponse = Awaited<
  ReturnType<typeof postApiV1DevicesByIdHouseholdActions>
>;

export type PostApiV1DevicesByIdLogRequestsByRequestIdResultRequest = Omit<
  FetchOptions<operations['postApiV1DevicesByIdLogRequestsByRequestIdResult']>,
  'parseAs'
>;
export function postApiV1DevicesByIdLogRequestsByRequestIdResult(
  client: HommikClient,
  options: PostApiV1DevicesByIdLogRequestsByRequestIdResultRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/devices/{id}/log-requests/{requestId}/result', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'postApiV1DevicesByIdLogRequestsByRequestIdResult',
      method: 'post',
      path: '/api/v1/devices/{id}/log-requests/{requestId}/result',
    },
    options.signal,
  );
}
export type PostApiV1DevicesByIdLogRequestsByRequestIdResultResponse = Awaited<
  ReturnType<typeof postApiV1DevicesByIdLogRequestsByRequestIdResult>
>;

export type PostApiV1DevicesByIdNarrationRequest = Omit<
  FetchOptions<operations['postApiV1DevicesByIdNarration']>,
  'parseAs'
>;
export function postApiV1DevicesByIdNarration(
  client: HommikClient,
  options: PostApiV1DevicesByIdNarrationRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/devices/{id}/narration', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'postApiV1DevicesByIdNarration', method: 'post', path: '/api/v1/devices/{id}/narration' },
    options.signal,
  );
}
export type PostApiV1DevicesByIdNarrationResponse = Awaited<
  ReturnType<typeof postApiV1DevicesByIdNarration>
>;

export type PostApiV1DevicesByIdReleasesByReleaseIdSeenRequest = Omit<
  FetchOptions<operations['postApiV1DevicesByIdReleasesByReleaseIdSeen']>,
  'parseAs'
>;
export function postApiV1DevicesByIdReleasesByReleaseIdSeen(
  client: HommikClient,
  options: PostApiV1DevicesByIdReleasesByReleaseIdSeenRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/devices/{id}/releases/{releaseId}/seen', {
        ...options,
        signal: requestSignal(signal, options.signal),
      }),
    {
      id: 'postApiV1DevicesByIdReleasesByReleaseIdSeen',
      method: 'post',
      path: '/api/v1/devices/{id}/releases/{releaseId}/seen',
    },
    options.signal,
  );
}
export type PostApiV1DevicesByIdReleasesByReleaseIdSeenResponse = Awaited<
  ReturnType<typeof postApiV1DevicesByIdReleasesByReleaseIdSeen>
>;

export type PostApiV1DevicesByIdStorySummaryRequest = Omit<
  FetchOptions<operations['postApiV1DevicesByIdStorySummary']>,
  'parseAs'
>;
export function postApiV1DevicesByIdStorySummary(
  client: HommikClient,
  options: PostApiV1DevicesByIdStorySummaryRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/devices/{id}/story-summary', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'postApiV1DevicesByIdStorySummary',
      method: 'post',
      path: '/api/v1/devices/{id}/story-summary',
    },
    options.signal,
  );
}
export type PostApiV1DevicesByIdStorySummaryResponse = Awaited<
  ReturnType<typeof postApiV1DevicesByIdStorySummary>
>;

export type PostApiV1DevicesByIdTranslationsRequest = Omit<
  FetchOptions<operations['postApiV1DevicesByIdTranslations']>,
  'parseAs'
>;
export function postApiV1DevicesByIdTranslations(
  client: HommikClient,
  options: PostApiV1DevicesByIdTranslationsRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/devices/{id}/translations', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'postApiV1DevicesByIdTranslations',
      method: 'post',
      path: '/api/v1/devices/{id}/translations',
    },
    options.signal,
  );
}
export type PostApiV1DevicesByIdTranslationsResponse = Awaited<
  ReturnType<typeof postApiV1DevicesByIdTranslations>
>;

export type PostApiV1DevicesPairRequest = Omit<
  FetchOptions<operations['postApiV1DevicesPair']>,
  'parseAs'
>;
export function postApiV1DevicesPair(client: HommikClient, options: PostApiV1DevicesPairRequest) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/devices/pair', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'postApiV1DevicesPair', method: 'post', path: '/api/v1/devices/pair' },
    options.signal,
  );
}
export type PostApiV1DevicesPairResponse = Awaited<ReturnType<typeof postApiV1DevicesPair>>;

export type PostApiV1DevicesPairingCodeRequest = Omit<
  FetchOptions<operations['postApiV1DevicesPairingCode']>,
  'parseAs'
>;
export function postApiV1DevicesPairingCode(
  client: HommikClient,
  options: PostApiV1DevicesPairingCodeRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/devices/pairing-code', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'postApiV1DevicesPairingCode', method: 'post', path: '/api/v1/devices/pairing-code' },
    options.signal,
  );
}
export type PostApiV1DevicesPairingCodeResponse = Awaited<
  ReturnType<typeof postApiV1DevicesPairingCode>
>;

export type PostApiV1DevicesRegisterRequest = Omit<
  FetchOptions<operations['postApiV1DevicesRegister']>,
  'parseAs'
>;
export function postApiV1DevicesRegister(
  client: HommikClient,
  options: PostApiV1DevicesRegisterRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/devices/register', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'postApiV1DevicesRegister', method: 'post', path: '/api/v1/devices/register' },
    options.signal,
  );
}
export type PostApiV1DevicesRegisterResponse = Awaited<ReturnType<typeof postApiV1DevicesRegister>>;

export type PostApiV1EmailBouncesRequest = Omit<
  FetchOptions<operations['postApiV1EmailBounces']>,
  'parseAs'
>;
export function postApiV1EmailBounces(client: HommikClient, options: PostApiV1EmailBouncesRequest) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/email/bounces', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'postApiV1EmailBounces', method: 'post', path: '/api/v1/email/bounces' },
    options.signal,
  );
}
export type PostApiV1EmailBouncesResponse = Awaited<ReturnType<typeof postApiV1EmailBounces>>;

export type PostApiV1EmailUnsubscribeRequest = Omit<
  FetchOptions<operations['postApiV1EmailUnsubscribe']>,
  'parseAs'
>;
export function postApiV1EmailUnsubscribe(
  client: HommikClient,
  options: PostApiV1EmailUnsubscribeRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/email/unsubscribe', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'postApiV1EmailUnsubscribe', method: 'post', path: '/api/v1/email/unsubscribe' },
    options.signal,
  );
}
export type PostApiV1EmailUnsubscribeResponse = Awaited<
  ReturnType<typeof postApiV1EmailUnsubscribe>
>;

export type PostApiV1HouseholdsByIdInvitesRequest = Omit<
  FetchOptions<operations['postApiV1HouseholdsByIdInvites']>,
  'parseAs'
>;
export function postApiV1HouseholdsByIdInvites(
  client: HommikClient,
  options: PostApiV1HouseholdsByIdInvitesRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/households/{id}/invites', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'postApiV1HouseholdsByIdInvites',
      method: 'post',
      path: '/api/v1/households/{id}/invites',
    },
    options.signal,
  );
}
export type PostApiV1HouseholdsByIdInvitesResponse = Awaited<
  ReturnType<typeof postApiV1HouseholdsByIdInvites>
>;

export type PostApiV1HouseholdsByIdListsRequest = Omit<
  FetchOptions<operations['postApiV1HouseholdsByIdLists']>,
  'parseAs'
>;
export function postApiV1HouseholdsByIdLists(
  client: HommikClient,
  options: PostApiV1HouseholdsByIdListsRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/households/{id}/lists', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'postApiV1HouseholdsByIdLists', method: 'post', path: '/api/v1/households/{id}/lists' },
    options.signal,
  );
}
export type PostApiV1HouseholdsByIdListsResponse = Awaited<
  ReturnType<typeof postApiV1HouseholdsByIdLists>
>;

export type PostApiV1HouseholdsByIdListsByListIdItemsRequest = Omit<
  FetchOptions<operations['postApiV1HouseholdsByIdListsByListIdItems']>,
  'parseAs'
>;
export function postApiV1HouseholdsByIdListsByListIdItems(
  client: HommikClient,
  options: PostApiV1HouseholdsByIdListsByListIdItemsRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/households/{id}/lists/{listId}/items', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'postApiV1HouseholdsByIdListsByListIdItems',
      method: 'post',
      path: '/api/v1/households/{id}/lists/{listId}/items',
    },
    options.signal,
  );
}
export type PostApiV1HouseholdsByIdListsByListIdItemsResponse = Awaited<
  ReturnType<typeof postApiV1HouseholdsByIdListsByListIdItems>
>;

export type PostApiV1HouseholdsByIdNotesRequest = Omit<
  FetchOptions<operations['postApiV1HouseholdsByIdNotes']>,
  'parseAs'
>;
export function postApiV1HouseholdsByIdNotes(
  client: HommikClient,
  options: PostApiV1HouseholdsByIdNotesRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/households/{id}/notes', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'postApiV1HouseholdsByIdNotes', method: 'post', path: '/api/v1/households/{id}/notes' },
    options.signal,
  );
}
export type PostApiV1HouseholdsByIdNotesResponse = Awaited<
  ReturnType<typeof postApiV1HouseholdsByIdNotes>
>;

export type PostApiV1HouseholdsByIdNoticesByNoticeIdReadRequest = Omit<
  FetchOptions<operations['postApiV1HouseholdsByIdNoticesByNoticeIdRead']>,
  'parseAs'
>;
export function postApiV1HouseholdsByIdNoticesByNoticeIdRead(
  client: HommikClient,
  options: PostApiV1HouseholdsByIdNoticesByNoticeIdReadRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/households/{id}/notices/{noticeId}/read', {
        ...options,
        signal: requestSignal(signal, options.signal),
      }),
    {
      id: 'postApiV1HouseholdsByIdNoticesByNoticeIdRead',
      method: 'post',
      path: '/api/v1/households/{id}/notices/{noticeId}/read',
    },
    options.signal,
  );
}
export type PostApiV1HouseholdsByIdNoticesByNoticeIdReadResponse = Awaited<
  ReturnType<typeof postApiV1HouseholdsByIdNoticesByNoticeIdRead>
>;

export type PostApiV1HouseholdsByIdRemindersRequest = Omit<
  FetchOptions<operations['postApiV1HouseholdsByIdReminders']>,
  'parseAs'
>;
export function postApiV1HouseholdsByIdReminders(
  client: HommikClient,
  options: PostApiV1HouseholdsByIdRemindersRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/households/{id}/reminders', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'postApiV1HouseholdsByIdReminders',
      method: 'post',
      path: '/api/v1/households/{id}/reminders',
    },
    options.signal,
  );
}
export type PostApiV1HouseholdsByIdRemindersResponse = Awaited<
  ReturnType<typeof postApiV1HouseholdsByIdReminders>
>;

export type PostApiV1HouseholdsByIdTransferRequest = Omit<
  FetchOptions<operations['postApiV1HouseholdsByIdTransfer']>,
  'parseAs'
>;
export function postApiV1HouseholdsByIdTransfer(
  client: HommikClient,
  options: PostApiV1HouseholdsByIdTransferRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/households/{id}/transfer', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'postApiV1HouseholdsByIdTransfer',
      method: 'post',
      path: '/api/v1/households/{id}/transfer',
    },
    options.signal,
  );
}
export type PostApiV1HouseholdsByIdTransferResponse = Awaited<
  ReturnType<typeof postApiV1HouseholdsByIdTransfer>
>;

export type PostApiV1MeAlertRulesRequest = Omit<
  FetchOptions<operations['postApiV1MeAlertRules']>,
  'parseAs'
>;
export function postApiV1MeAlertRules(client: HommikClient, options: PostApiV1MeAlertRulesRequest) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/me/alert-rules', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'postApiV1MeAlertRules', method: 'post', path: '/api/v1/me/alert-rules' },
    options.signal,
  );
}
export type PostApiV1MeAlertRulesResponse = Awaited<ReturnType<typeof postApiV1MeAlertRules>>;

export type PostApiV1MeAlertsRequest = Omit<
  FetchOptions<operations['postApiV1MeAlerts']>,
  'parseAs'
>;
export function postApiV1MeAlerts(client: HommikClient, options: PostApiV1MeAlertsRequest) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/me/alerts', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'postApiV1MeAlerts', method: 'post', path: '/api/v1/me/alerts' },
    options.signal,
  );
}
export type PostApiV1MeAlertsResponse = Awaited<ReturnType<typeof postApiV1MeAlerts>>;

export type PostApiV1MeAutomationsRequest = Omit<
  FetchOptions<operations['postApiV1MeAutomations']>,
  'parseAs'
>;
export function postApiV1MeAutomations(
  client: HommikClient,
  options: PostApiV1MeAutomationsRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/me/automations', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'postApiV1MeAutomations', method: 'post', path: '/api/v1/me/automations' },
    options.signal,
  );
}
export type PostApiV1MeAutomationsResponse = Awaited<ReturnType<typeof postApiV1MeAutomations>>;

export type PostApiV1MeAutomationsByIdOverrideRequest = Omit<
  FetchOptions<operations['postApiV1MeAutomationsByIdOverride']>,
  'parseAs'
>;
export function postApiV1MeAutomationsByIdOverride(
  client: HommikClient,
  options: PostApiV1MeAutomationsByIdOverrideRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/me/automations/{id}/override', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'postApiV1MeAutomationsByIdOverride',
      method: 'post',
      path: '/api/v1/me/automations/{id}/override',
    },
    options.signal,
  );
}
export type PostApiV1MeAutomationsByIdOverrideResponse = Awaited<
  ReturnType<typeof postApiV1MeAutomationsByIdOverride>
>;

export type PostApiV1MeCalendarsConnectionsByIdEventsRequest = Omit<
  FetchOptions<operations['postApiV1MeCalendarsConnectionsByIdEvents']>,
  'parseAs'
>;
export function postApiV1MeCalendarsConnectionsByIdEvents(
  client: HommikClient,
  options: PostApiV1MeCalendarsConnectionsByIdEventsRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/me/calendars/connections/{id}/events', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'postApiV1MeCalendarsConnectionsByIdEvents',
      method: 'post',
      path: '/api/v1/me/calendars/connections/{id}/events',
    },
    options.signal,
  );
}
export type PostApiV1MeCalendarsConnectionsByIdEventsResponse = Awaited<
  ReturnType<typeof postApiV1MeCalendarsConnectionsByIdEvents>
>;

export type PostApiV1MeCalendarsIcsRequest = Omit<
  FetchOptions<operations['postApiV1MeCalendarsIcs']>,
  'parseAs'
>;
export function postApiV1MeCalendarsIcs(
  client: HommikClient,
  options: PostApiV1MeCalendarsIcsRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/me/calendars/ics', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'postApiV1MeCalendarsIcs', method: 'post', path: '/api/v1/me/calendars/ics' },
    options.signal,
  );
}
export type PostApiV1MeCalendarsIcsResponse = Awaited<ReturnType<typeof postApiV1MeCalendarsIcs>>;

export type PostApiV1MeCalendarsOauthByProviderCompleteRequest = Omit<
  FetchOptions<operations['postApiV1MeCalendarsOauthByProviderComplete']>,
  'parseAs'
>;
export function postApiV1MeCalendarsOauthByProviderComplete(
  client: HommikClient,
  options: PostApiV1MeCalendarsOauthByProviderCompleteRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/me/calendars/oauth/{provider}/complete', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'postApiV1MeCalendarsOauthByProviderComplete',
      method: 'post',
      path: '/api/v1/me/calendars/oauth/{provider}/complete',
    },
    options.signal,
  );
}
export type PostApiV1MeCalendarsOauthByProviderCompleteResponse = Awaited<
  ReturnType<typeof postApiV1MeCalendarsOauthByProviderComplete>
>;

export type PostApiV1MeCalendarsOauthByProviderStartRequest = Omit<
  FetchOptions<operations['postApiV1MeCalendarsOauthByProviderStart']>,
  'parseAs'
>;
export function postApiV1MeCalendarsOauthByProviderStart(
  client: HommikClient,
  options: PostApiV1MeCalendarsOauthByProviderStartRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/me/calendars/oauth/{provider}/start', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'postApiV1MeCalendarsOauthByProviderStart',
      method: 'post',
      path: '/api/v1/me/calendars/oauth/{provider}/start',
    },
    options.signal,
  );
}
export type PostApiV1MeCalendarsOauthByProviderStartResponse = Awaited<
  ReturnType<typeof postApiV1MeCalendarsOauthByProviderStart>
>;

export type PostApiV1MeDevicesByIdLogConsentsRequest = Omit<
  FetchOptions<operations['postApiV1MeDevicesByIdLogConsents']>,
  'parseAs'
>;
export function postApiV1MeDevicesByIdLogConsents(
  client: HommikClient,
  options: PostApiV1MeDevicesByIdLogConsentsRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/me/devices/{id}/log-consents', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'postApiV1MeDevicesByIdLogConsents',
      method: 'post',
      path: '/api/v1/me/devices/{id}/log-consents',
    },
    options.signal,
  );
}
export type PostApiV1MeDevicesByIdLogConsentsResponse = Awaited<
  ReturnType<typeof postApiV1MeDevicesByIdLogConsents>
>;

export type PostApiV1MeExperimentsByIdEventsRequest = Omit<
  FetchOptions<operations['postApiV1MeExperimentsByIdEvents']>,
  'parseAs'
>;
export function postApiV1MeExperimentsByIdEvents(
  client: HommikClient,
  options: PostApiV1MeExperimentsByIdEventsRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/me/experiments/{id}/events', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'postApiV1MeExperimentsByIdEvents',
      method: 'post',
      path: '/api/v1/me/experiments/{id}/events',
    },
    options.signal,
  );
}
export type PostApiV1MeExperimentsByIdEventsResponse = Awaited<
  ReturnType<typeof postApiV1MeExperimentsByIdEvents>
>;

export type PostApiV1MeFeedbackRequest = Omit<
  FetchOptions<operations['postApiV1MeFeedback']>,
  'parseAs'
>;
export function postApiV1MeFeedback(client: HommikClient, options: PostApiV1MeFeedbackRequest) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/me/feedback', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'postApiV1MeFeedback', method: 'post', path: '/api/v1/me/feedback' },
    options.signal,
  );
}
export type PostApiV1MeFeedbackResponse = Awaited<ReturnType<typeof postApiV1MeFeedback>>;

export type PostApiV1MeHistoryRequest = Omit<
  FetchOptions<operations['postApiV1MeHistory']>,
  'parseAs'
>;
export function postApiV1MeHistory(client: HommikClient, options: PostApiV1MeHistoryRequest) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/me/history', {
        ...options,
        signal: requestSignal(signal, options.signal),
      }),
    { id: 'postApiV1MeHistory', method: 'post', path: '/api/v1/me/history' },
    options.signal,
  );
}
export type PostApiV1MeHistoryResponse = Awaited<ReturnType<typeof postApiV1MeHistory>>;

export type PostApiV1MeHouseholdInvitesAcceptRequest = Omit<
  FetchOptions<operations['postApiV1MeHouseholdInvitesAccept']>,
  'parseAs'
>;
export function postApiV1MeHouseholdInvitesAccept(
  client: HommikClient,
  options: PostApiV1MeHouseholdInvitesAcceptRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/me/household-invites/accept', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'postApiV1MeHouseholdInvitesAccept',
      method: 'post',
      path: '/api/v1/me/household-invites/accept',
    },
    options.signal,
  );
}
export type PostApiV1MeHouseholdInvitesAcceptResponse = Awaited<
  ReturnType<typeof postApiV1MeHouseholdInvitesAccept>
>;

export type PostApiV1MeHouseholdsRequest = Omit<
  FetchOptions<operations['postApiV1MeHouseholds']>,
  'parseAs'
>;
export function postApiV1MeHouseholds(client: HommikClient, options: PostApiV1MeHouseholdsRequest) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/me/households', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'postApiV1MeHouseholds', method: 'post', path: '/api/v1/me/households' },
    options.signal,
  );
}
export type PostApiV1MeHouseholdsResponse = Awaited<ReturnType<typeof postApiV1MeHouseholds>>;

export type PostApiV1MeIntegrationsHomeassistantServicesRequest = Omit<
  FetchOptions<operations['postApiV1MeIntegrationsHomeassistantServices']>,
  'parseAs'
>;
export function postApiV1MeIntegrationsHomeassistantServices(
  client: HommikClient,
  options: PostApiV1MeIntegrationsHomeassistantServicesRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/me/integrations/homeassistant/services', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'postApiV1MeIntegrationsHomeassistantServices',
      method: 'post',
      path: '/api/v1/me/integrations/homeassistant/services',
    },
    options.signal,
  );
}
export type PostApiV1MeIntegrationsHomeassistantServicesResponse = Awaited<
  ReturnType<typeof postApiV1MeIntegrationsHomeassistantServices>
>;

export type PostApiV1MeIntegrationsShellyRequest = Omit<
  FetchOptions<operations['postApiV1MeIntegrationsShelly']>,
  'parseAs'
>;
export function postApiV1MeIntegrationsShelly(
  client: HommikClient,
  options: PostApiV1MeIntegrationsShellyRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/me/integrations/shelly', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'postApiV1MeIntegrationsShelly', method: 'post', path: '/api/v1/me/integrations/shelly' },
    options.signal,
  );
}
export type PostApiV1MeIntegrationsShellyResponse = Awaited<
  ReturnType<typeof postApiV1MeIntegrationsShelly>
>;

export type PostApiV1MeIntegrationsShellyByIdSwitchRequest = Omit<
  FetchOptions<operations['postApiV1MeIntegrationsShellyByIdSwitch']>,
  'parseAs'
>;
export function postApiV1MeIntegrationsShellyByIdSwitch(
  client: HommikClient,
  options: PostApiV1MeIntegrationsShellyByIdSwitchRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/me/integrations/shelly/{id}/switch', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'postApiV1MeIntegrationsShellyByIdSwitch',
      method: 'post',
      path: '/api/v1/me/integrations/shelly/{id}/switch',
    },
    options.signal,
  );
}
export type PostApiV1MeIntegrationsShellyByIdSwitchResponse = Awaited<
  ReturnType<typeof postApiV1MeIntegrationsShellyByIdSwitch>
>;

export type PostApiV1MeIntegrationsShellyDiscoverRequest = Omit<
  FetchOptions<operations['postApiV1MeIntegrationsShellyDiscover']>,
  'parseAs'
>;
export function postApiV1MeIntegrationsShellyDiscover(
  client: HommikClient,
  options: PostApiV1MeIntegrationsShellyDiscoverRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/me/integrations/shelly/discover', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'postApiV1MeIntegrationsShellyDiscover',
      method: 'post',
      path: '/api/v1/me/integrations/shelly/discover',
    },
    options.signal,
  );
}
export type PostApiV1MeIntegrationsShellyDiscoverResponse = Awaited<
  ReturnType<typeof postApiV1MeIntegrationsShellyDiscover>
>;

export type PostApiV1MeNewsFiltersRequest = Omit<
  FetchOptions<operations['postApiV1MeNewsFilters']>,
  'parseAs'
>;
export function postApiV1MeNewsFilters(
  client: HommikClient,
  options: PostApiV1MeNewsFiltersRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/me/news-filters', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'postApiV1MeNewsFilters', method: 'post', path: '/api/v1/me/news-filters' },
    options.signal,
  );
}
export type PostApiV1MeNewsFiltersResponse = Awaited<ReturnType<typeof postApiV1MeNewsFilters>>;

export type PostApiV1MeNotificationsByIdReadRequest = Omit<
  FetchOptions<operations['postApiV1MeNotificationsByIdRead']>,
  'parseAs'
>;
export function postApiV1MeNotificationsByIdRead(
  client: HommikClient,
  options: PostApiV1MeNotificationsByIdReadRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/me/notifications/{id}/read', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'postApiV1MeNotificationsByIdRead',
      method: 'post',
      path: '/api/v1/me/notifications/{id}/read',
    },
    options.signal,
  );
}
export type PostApiV1MeNotificationsByIdReadResponse = Awaited<
  ReturnType<typeof postApiV1MeNotificationsByIdRead>
>;

export type PostApiV1MeParcelsRequest = Omit<
  FetchOptions<operations['postApiV1MeParcels']>,
  'parseAs'
>;
export function postApiV1MeParcels(client: HommikClient, options: PostApiV1MeParcelsRequest) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/me/parcels', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'postApiV1MeParcels', method: 'post', path: '/api/v1/me/parcels' },
    options.signal,
  );
}
export type PostApiV1MeParcelsResponse = Awaited<ReturnType<typeof postApiV1MeParcels>>;

export type PostApiV1MePortfolioRequest = Omit<
  FetchOptions<operations['postApiV1MePortfolio']>,
  'parseAs'
>;
export function postApiV1MePortfolio(client: HommikClient, options: PostApiV1MePortfolioRequest) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/me/portfolio', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'postApiV1MePortfolio', method: 'post', path: '/api/v1/me/portfolio' },
    options.signal,
  );
}
export type PostApiV1MePortfolioResponse = Awaited<ReturnType<typeof postApiV1MePortfolio>>;

export type PostApiV1MePushSubscriptionsRequest = Omit<
  FetchOptions<operations['postApiV1MePushSubscriptions']>,
  'parseAs'
>;
export function postApiV1MePushSubscriptions(
  client: HommikClient,
  options: PostApiV1MePushSubscriptionsRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/me/push-subscriptions', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'postApiV1MePushSubscriptions', method: 'post', path: '/api/v1/me/push-subscriptions' },
    options.signal,
  );
}
export type PostApiV1MePushSubscriptionsResponse = Awaited<
  ReturnType<typeof postApiV1MePushSubscriptions>
>;

export type PostApiV1MeSavedRequest = Omit<FetchOptions<operations['postApiV1MeSaved']>, 'parseAs'>;
export function postApiV1MeSaved(client: HommikClient, options: PostApiV1MeSavedRequest) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/me/saved', {
        ...options,
        signal: requestSignal(signal, options.signal),
      }),
    { id: 'postApiV1MeSaved', method: 'post', path: '/api/v1/me/saved' },
    options.signal,
  );
}
export type PostApiV1MeSavedResponse = Awaited<ReturnType<typeof postApiV1MeSaved>>;

export type PostApiV1MeStopsRequest = Omit<FetchOptions<operations['postApiV1MeStops']>, 'parseAs'>;
export function postApiV1MeStops(client: HommikClient, options: PostApiV1MeStopsRequest) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/me/stops', {
        ...options,
        signal: requestSignal(signal, options.signal),
      }),
    { id: 'postApiV1MeStops', method: 'post', path: '/api/v1/me/stops' },
    options.signal,
  );
}
export type PostApiV1MeStopsResponse = Awaited<ReturnType<typeof postApiV1MeStops>>;

export type PostApiV1NewsTranslationsRequest = Omit<
  FetchOptions<operations['postApiV1NewsTranslations']>,
  'parseAs'
>;
export function postApiV1NewsTranslations(
  client: HommikClient,
  options: PostApiV1NewsTranslationsRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/news/translations', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'postApiV1NewsTranslations', method: 'post', path: '/api/v1/news/translations' },
    options.signal,
  );
}
export type PostApiV1NewsTranslationsResponse = Awaited<
  ReturnType<typeof postApiV1NewsTranslations>
>;

export type PostApiV1OnboardingCompleteRequest = Omit<
  FetchOptions<operations['postApiV1OnboardingComplete']>,
  'parseAs'
>;
export function postApiV1OnboardingComplete(
  client: HommikClient,
  options: PostApiV1OnboardingCompleteRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/onboarding/complete', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'postApiV1OnboardingComplete', method: 'post', path: '/api/v1/onboarding/complete' },
    options.signal,
  );
}
export type PostApiV1OnboardingCompleteResponse = Awaited<
  ReturnType<typeof postApiV1OnboardingComplete>
>;

export type PostApiV1OnboardingPreviewRequest = Omit<
  FetchOptions<operations['postApiV1OnboardingPreview']>,
  'parseAs'
>;
export function postApiV1OnboardingPreview(
  client: HommikClient,
  options: PostApiV1OnboardingPreviewRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/onboarding/preview', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'postApiV1OnboardingPreview', method: 'post', path: '/api/v1/onboarding/preview' },
    options.signal,
  );
}
export type PostApiV1OnboardingPreviewResponse = Awaited<
  ReturnType<typeof postApiV1OnboardingPreview>
>;

export type PostApiV1OnboardingSkipRequest = Omit<
  FetchOptions<operations['postApiV1OnboardingSkip']>,
  'parseAs'
>;
export function postApiV1OnboardingSkip(
  client: HommikClient,
  options: PostApiV1OnboardingSkipRequest = {},
) {
  return client.execute(
    (signal) =>
      client.raw.POST('/api/v1/onboarding/skip', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'postApiV1OnboardingSkip', method: 'post', path: '/api/v1/onboarding/skip' },
    options.signal,
  );
}
export type PostApiV1OnboardingSkipResponse = Awaited<ReturnType<typeof postApiV1OnboardingSkip>>;

export type PutApiV1AdminCuratedStoriesByStoryIdRequest = Omit<
  FetchOptions<operations['putApiV1AdminCuratedStoriesByStoryId']>,
  'parseAs'
>;
export function putApiV1AdminCuratedStoriesByStoryId(
  client: HommikClient,
  options: PutApiV1AdminCuratedStoriesByStoryIdRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.PUT('/api/v1/admin/curated-stories/{storyId}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'putApiV1AdminCuratedStoriesByStoryId',
      method: 'put',
      path: '/api/v1/admin/curated-stories/{storyId}',
    },
    options.signal,
  );
}
export type PutApiV1AdminCuratedStoriesByStoryIdResponse = Awaited<
  ReturnType<typeof putApiV1AdminCuratedStoriesByStoryId>
>;

export type PutApiV1AdminFeatureFlagsByIdRequest = Omit<
  FetchOptions<operations['putApiV1AdminFeatureFlagsById']>,
  'parseAs'
>;
export function putApiV1AdminFeatureFlagsById(
  client: HommikClient,
  options: PutApiV1AdminFeatureFlagsByIdRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.PUT('/api/v1/admin/feature-flags/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'putApiV1AdminFeatureFlagsById',
      method: 'put',
      path: '/api/v1/admin/feature-flags/{id}',
    },
    options.signal,
  );
}
export type PutApiV1AdminFeatureFlagsByIdResponse = Awaited<
  ReturnType<typeof putApiV1AdminFeatureFlagsById>
>;

export type PutApiV1AdminFeedbackByIdLabelRequest = Omit<
  FetchOptions<operations['putApiV1AdminFeedbackByIdLabel']>,
  'parseAs'
>;
export function putApiV1AdminFeedbackByIdLabel(
  client: HommikClient,
  options: PutApiV1AdminFeedbackByIdLabelRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.PUT('/api/v1/admin/feedback/{id}/label', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'putApiV1AdminFeedbackByIdLabel',
      method: 'put',
      path: '/api/v1/admin/feedback/{id}/label',
    },
    options.signal,
  );
}
export type PutApiV1AdminFeedbackByIdLabelResponse = Awaited<
  ReturnType<typeof putApiV1AdminFeedbackByIdLabel>
>;

export type PutApiV1DevicesByIdDisplaySettingsRequest = Omit<
  FetchOptions<operations['putApiV1DevicesByIdDisplaySettings']>,
  'parseAs'
>;
export function putApiV1DevicesByIdDisplaySettings(
  client: HommikClient,
  options: PutApiV1DevicesByIdDisplaySettingsRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.PUT('/api/v1/devices/{id}/display-settings', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'putApiV1DevicesByIdDisplaySettings',
      method: 'put',
      path: '/api/v1/devices/{id}/display-settings',
    },
    options.signal,
  );
}
export type PutApiV1DevicesByIdDisplaySettingsResponse = Awaited<
  ReturnType<typeof putApiV1DevicesByIdDisplaySettings>
>;

export type PutApiV1HouseholdsByIdDevicesByDeviceIdRequest = Omit<
  FetchOptions<operations['putApiV1HouseholdsByIdDevicesByDeviceId']>,
  'parseAs'
>;
export function putApiV1HouseholdsByIdDevicesByDeviceId(
  client: HommikClient,
  options: PutApiV1HouseholdsByIdDevicesByDeviceIdRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.PUT('/api/v1/households/{id}/devices/{deviceId}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'putApiV1HouseholdsByIdDevicesByDeviceId',
      method: 'put',
      path: '/api/v1/households/{id}/devices/{deviceId}',
    },
    options.signal,
  );
}
export type PutApiV1HouseholdsByIdDevicesByDeviceIdResponse = Awaited<
  ReturnType<typeof putApiV1HouseholdsByIdDevicesByDeviceId>
>;

export type PutApiV1MeAlertRulesRequest = Omit<
  FetchOptions<operations['putApiV1MeAlertRules']>,
  'parseAs'
>;
export function putApiV1MeAlertRules(client: HommikClient, options: PutApiV1MeAlertRulesRequest) {
  return client.execute(
    (signal) =>
      client.raw.PUT('/api/v1/me/alert-rules', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'putApiV1MeAlertRules', method: 'put', path: '/api/v1/me/alert-rules' },
    options.signal,
  );
}
export type PutApiV1MeAlertRulesResponse = Awaited<ReturnType<typeof putApiV1MeAlertRules>>;

export type PutApiV1MeAlertRulesByIdRequest = Omit<
  FetchOptions<operations['putApiV1MeAlertRulesById']>,
  'parseAs'
>;
export function putApiV1MeAlertRulesById(
  client: HommikClient,
  options: PutApiV1MeAlertRulesByIdRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.PUT('/api/v1/me/alert-rules/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'putApiV1MeAlertRulesById', method: 'put', path: '/api/v1/me/alert-rules/{id}' },
    options.signal,
  );
}
export type PutApiV1MeAlertRulesByIdResponse = Awaited<ReturnType<typeof putApiV1MeAlertRulesById>>;

export type PutApiV1MeAnalyticsSettingsRequest = Omit<
  FetchOptions<operations['putApiV1MeAnalyticsSettings']>,
  'parseAs'
>;
export function putApiV1MeAnalyticsSettings(
  client: HommikClient,
  options: PutApiV1MeAnalyticsSettingsRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.PUT('/api/v1/me/analytics-settings', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'putApiV1MeAnalyticsSettings', method: 'put', path: '/api/v1/me/analytics-settings' },
    options.signal,
  );
}
export type PutApiV1MeAnalyticsSettingsResponse = Awaited<
  ReturnType<typeof putApiV1MeAnalyticsSettings>
>;

export type PutApiV1MeEmailSettingsRequest = Omit<
  FetchOptions<operations['putApiV1MeEmailSettings']>,
  'parseAs'
>;
export function putApiV1MeEmailSettings(
  client: HommikClient,
  options: PutApiV1MeEmailSettingsRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.PUT('/api/v1/me/email-settings', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'putApiV1MeEmailSettings', method: 'put', path: '/api/v1/me/email-settings' },
    options.signal,
  );
}
export type PutApiV1MeEmailSettingsResponse = Awaited<ReturnType<typeof putApiV1MeEmailSettings>>;

export type PutApiV1MeEnergySettingsRequest = Omit<
  FetchOptions<operations['putApiV1MeEnergySettings']>,
  'parseAs'
>;
export function putApiV1MeEnergySettings(
  client: HommikClient,
  options: PutApiV1MeEnergySettingsRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.PUT('/api/v1/me/energy-settings', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'putApiV1MeEnergySettings', method: 'put', path: '/api/v1/me/energy-settings' },
    options.signal,
  );
}
export type PutApiV1MeEnergySettingsResponse = Awaited<ReturnType<typeof putApiV1MeEnergySettings>>;

export type PutApiV1MeForecastSettingsRequest = Omit<
  FetchOptions<operations['putApiV1MeForecastSettings']>,
  'parseAs'
>;
export function putApiV1MeForecastSettings(
  client: HommikClient,
  options: PutApiV1MeForecastSettingsRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.PUT('/api/v1/me/forecast-settings', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'putApiV1MeForecastSettings', method: 'put', path: '/api/v1/me/forecast-settings' },
    options.signal,
  );
}
export type PutApiV1MeForecastSettingsResponse = Awaited<
  ReturnType<typeof putApiV1MeForecastSettings>
>;

export type PutApiV1MeIntegrationsHomeassistantRequest = Omit<
  FetchOptions<operations['putApiV1MeIntegrationsHomeassistant']>,
  'parseAs'
>;
export function putApiV1MeIntegrationsHomeassistant(
  client: HommikClient,
  options: PutApiV1MeIntegrationsHomeassistantRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.PUT('/api/v1/me/integrations/homeassistant', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'putApiV1MeIntegrationsHomeassistant',
      method: 'put',
      path: '/api/v1/me/integrations/homeassistant',
    },
    options.signal,
  );
}
export type PutApiV1MeIntegrationsHomeassistantResponse = Awaited<
  ReturnType<typeof putApiV1MeIntegrationsHomeassistant>
>;

export type PutApiV1MePortfolioByIdRequest = Omit<
  FetchOptions<operations['putApiV1MePortfolioById']>,
  'parseAs'
>;
export function putApiV1MePortfolioById(
  client: HommikClient,
  options: PutApiV1MePortfolioByIdRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.PUT('/api/v1/me/portfolio/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'putApiV1MePortfolioById', method: 'put', path: '/api/v1/me/portfolio/{id}' },
    options.signal,
  );
}
export type PutApiV1MePortfolioByIdResponse = Awaited<ReturnType<typeof putApiV1MePortfolioById>>;

export type PutApiV1MePreferencesRequest = Omit<
  FetchOptions<operations['putApiV1MePreferences']>,
  'parseAs'
>;
export function putApiV1MePreferences(client: HommikClient, options: PutApiV1MePreferencesRequest) {
  return client.execute(
    (signal) =>
      client.raw.PUT('/api/v1/me/preferences', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'putApiV1MePreferences', method: 'put', path: '/api/v1/me/preferences' },
    options.signal,
  );
}
export type PutApiV1MePreferencesResponse = Awaited<ReturnType<typeof putApiV1MePreferences>>;

export type PutApiV1MePushSettingsRequest = Omit<
  FetchOptions<operations['putApiV1MePushSettings']>,
  'parseAs'
>;
export function putApiV1MePushSettings(
  client: HommikClient,
  options: PutApiV1MePushSettingsRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.PUT('/api/v1/me/push-settings', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    { id: 'putApiV1MePushSettings', method: 'put', path: '/api/v1/me/push-settings' },
    options.signal,
  );
}
export type PutApiV1MePushSettingsResponse = Awaited<ReturnType<typeof putApiV1MePushSettings>>;

export type PutApiV1OnboardingStepsByStepIdRequest = Omit<
  FetchOptions<operations['putApiV1OnboardingStepsByStepId']>,
  'parseAs'
>;
export function putApiV1OnboardingStepsByStepId(
  client: HommikClient,
  options: PutApiV1OnboardingStepsByStepIdRequest,
) {
  return client.execute(
    (signal) =>
      client.raw.PUT('/api/v1/onboarding/steps/{stepId}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
      }),
    {
      id: 'putApiV1OnboardingStepsByStepId',
      method: 'put',
      path: '/api/v1/onboarding/steps/{stepId}',
    },
    options.signal,
  );
}
export type PutApiV1OnboardingStepsByStepIdResponse = Awaited<
  ReturnType<typeof putApiV1OnboardingStepsByStepId>
>;
