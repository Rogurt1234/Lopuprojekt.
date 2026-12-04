// Generated from backend/openapi.json; run npm run client:generate.
import {
  skipToken,
  useQuery,
  useMutation,
  useQueryClient,
  type UseQueryOptions,
  type UseMutationOptions,
} from '@tanstack/react-query';
import { useHommikClient } from './react-context.js';
import { queryPolicy, queryRetry, queryRetryDelay } from './policies.js';
import { requestSignal, type HommikApiError } from './client.js';
import * as api from './operations.generated.js';

export function useDeleteApiV1AdminBroadcastsById(
  options?: Omit<
    UseMutationOptions<
      api.DeleteApiV1AdminBroadcastsByIdResponse,
      HommikApiError,
      api.DeleteApiV1AdminBroadcastsByIdRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'deleteApiV1AdminBroadcastsById'],
    mutationFn: (request) => api.deleteApiV1AdminBroadcastsById(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function useDeleteApiV1AdminCuratedStoriesByStoryId(
  options?: Omit<
    UseMutationOptions<
      api.DeleteApiV1AdminCuratedStoriesByStoryIdResponse,
      HommikApiError,
      api.DeleteApiV1AdminCuratedStoriesByStoryIdRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'deleteApiV1AdminCuratedStoriesByStoryId'],
    mutationFn: (request) => api.deleteApiV1AdminCuratedStoriesByStoryId(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function useDeleteApiV1AdminEmailSuppressionsById(
  options?: Omit<
    UseMutationOptions<
      api.DeleteApiV1AdminEmailSuppressionsByIdResponse,
      HommikApiError,
      api.DeleteApiV1AdminEmailSuppressionsByIdRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'deleteApiV1AdminEmailSuppressionsById'],
    mutationFn: (request) => api.deleteApiV1AdminEmailSuppressionsById(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function useDeleteApiV1AdminFeatureFlagsById(
  options?: Omit<
    UseMutationOptions<
      api.DeleteApiV1AdminFeatureFlagsByIdResponse,
      HommikApiError,
      api.DeleteApiV1AdminFeatureFlagsByIdRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'deleteApiV1AdminFeatureFlagsById'],
    mutationFn: (request) => api.deleteApiV1AdminFeatureFlagsById(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function useDeleteApiV1HouseholdsById(
  options?: Omit<
    UseMutationOptions<
      api.DeleteApiV1HouseholdsByIdResponse,
      HommikApiError,
      api.DeleteApiV1HouseholdsByIdRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'deleteApiV1HouseholdsById'],
    mutationFn: (request) => api.deleteApiV1HouseholdsById(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function useDeleteApiV1HouseholdsByIdDevicesByDeviceId(
  options?: Omit<
    UseMutationOptions<
      api.DeleteApiV1HouseholdsByIdDevicesByDeviceIdResponse,
      HommikApiError,
      api.DeleteApiV1HouseholdsByIdDevicesByDeviceIdRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'deleteApiV1HouseholdsByIdDevicesByDeviceId'],
    mutationFn: (request) => api.deleteApiV1HouseholdsByIdDevicesByDeviceId(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function useDeleteApiV1HouseholdsByIdInvitesByInviteId(
  options?: Omit<
    UseMutationOptions<
      api.DeleteApiV1HouseholdsByIdInvitesByInviteIdResponse,
      HommikApiError,
      api.DeleteApiV1HouseholdsByIdInvitesByInviteIdRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'deleteApiV1HouseholdsByIdInvitesByInviteId'],
    mutationFn: (request) => api.deleteApiV1HouseholdsByIdInvitesByInviteId(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function useDeleteApiV1HouseholdsByIdListsByListId(
  options?: Omit<
    UseMutationOptions<
      api.DeleteApiV1HouseholdsByIdListsByListIdResponse,
      HommikApiError,
      api.DeleteApiV1HouseholdsByIdListsByListIdRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'deleteApiV1HouseholdsByIdListsByListId'],
    mutationFn: (request) => api.deleteApiV1HouseholdsByIdListsByListId(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function useDeleteApiV1HouseholdsByIdListsByListIdItemsByItemId(
  options?: Omit<
    UseMutationOptions<
      api.DeleteApiV1HouseholdsByIdListsByListIdItemsByItemIdResponse,
      HommikApiError,
      api.DeleteApiV1HouseholdsByIdListsByListIdItemsByItemIdRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [
      client.id,
      client.getSnapshot(),
      'deleteApiV1HouseholdsByIdListsByListIdItemsByItemId',
    ],
    mutationFn: (request) =>
      api.deleteApiV1HouseholdsByIdListsByListIdItemsByItemId(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function useDeleteApiV1HouseholdsByIdMembersByUserId(
  options?: Omit<
    UseMutationOptions<
      api.DeleteApiV1HouseholdsByIdMembersByUserIdResponse,
      HommikApiError,
      api.DeleteApiV1HouseholdsByIdMembersByUserIdRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'deleteApiV1HouseholdsByIdMembersByUserId'],
    mutationFn: (request) => api.deleteApiV1HouseholdsByIdMembersByUserId(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function useDeleteApiV1HouseholdsByIdNotesByNoteId(
  options?: Omit<
    UseMutationOptions<
      api.DeleteApiV1HouseholdsByIdNotesByNoteIdResponse,
      HommikApiError,
      api.DeleteApiV1HouseholdsByIdNotesByNoteIdRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'deleteApiV1HouseholdsByIdNotesByNoteId'],
    mutationFn: (request) => api.deleteApiV1HouseholdsByIdNotesByNoteId(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function useDeleteApiV1HouseholdsByIdRemindersByReminderId(
  options?: Omit<
    UseMutationOptions<
      api.DeleteApiV1HouseholdsByIdRemindersByReminderIdResponse,
      HommikApiError,
      api.DeleteApiV1HouseholdsByIdRemindersByReminderIdRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [
      client.id,
      client.getSnapshot(),
      'deleteApiV1HouseholdsByIdRemindersByReminderId',
    ],
    mutationFn: (request) => api.deleteApiV1HouseholdsByIdRemindersByReminderId(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function useDeleteApiV1Me(
  options?: Omit<
    UseMutationOptions<api.DeleteApiV1MeResponse, HommikApiError, api.DeleteApiV1MeRequest>,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'deleteApiV1Me'],
    mutationFn: (request) => api.deleteApiV1Me(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function useDeleteApiV1MeAlertRules(
  options?: Omit<
    UseMutationOptions<
      api.DeleteApiV1MeAlertRulesResponse,
      HommikApiError,
      api.DeleteApiV1MeAlertRulesRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'deleteApiV1MeAlertRules'],
    mutationFn: (request) => api.deleteApiV1MeAlertRules(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function useDeleteApiV1MeAlertRulesById(
  options?: Omit<
    UseMutationOptions<
      api.DeleteApiV1MeAlertRulesByIdResponse,
      HommikApiError,
      api.DeleteApiV1MeAlertRulesByIdRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'deleteApiV1MeAlertRulesById'],
    mutationFn: (request) => api.deleteApiV1MeAlertRulesById(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function useDeleteApiV1MeAlertsById(
  options?: Omit<
    UseMutationOptions<
      api.DeleteApiV1MeAlertsByIdResponse,
      HommikApiError,
      api.DeleteApiV1MeAlertsByIdRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'deleteApiV1MeAlertsById'],
    mutationFn: (request) => api.deleteApiV1MeAlertsById(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function useDeleteApiV1MeAutomationsById(
  options?: Omit<
    UseMutationOptions<
      api.DeleteApiV1MeAutomationsByIdResponse,
      HommikApiError,
      api.DeleteApiV1MeAutomationsByIdRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'deleteApiV1MeAutomationsById'],
    mutationFn: (request) => api.deleteApiV1MeAutomationsById(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function useDeleteApiV1MeCalendarsConnectionsById(
  options?: Omit<
    UseMutationOptions<
      api.DeleteApiV1MeCalendarsConnectionsByIdResponse,
      HommikApiError,
      api.DeleteApiV1MeCalendarsConnectionsByIdRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'deleteApiV1MeCalendarsConnectionsById'],
    mutationFn: (request) => api.deleteApiV1MeCalendarsConnectionsById(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function useDeleteApiV1MeDevicesById(
  options?: Omit<
    UseMutationOptions<
      api.DeleteApiV1MeDevicesByIdResponse,
      HommikApiError,
      api.DeleteApiV1MeDevicesByIdRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'deleteApiV1MeDevicesById'],
    mutationFn: (request) => api.deleteApiV1MeDevicesById(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function useDeleteApiV1MeDevicesByIdLogConsentsByConsentId(
  options?: Omit<
    UseMutationOptions<
      api.DeleteApiV1MeDevicesByIdLogConsentsByConsentIdResponse,
      HommikApiError,
      api.DeleteApiV1MeDevicesByIdLogConsentsByConsentIdRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [
      client.id,
      client.getSnapshot(),
      'deleteApiV1MeDevicesByIdLogConsentsByConsentId',
    ],
    mutationFn: (request) => api.deleteApiV1MeDevicesByIdLogConsentsByConsentId(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function useDeleteApiV1MeHistory(
  options?: Omit<
    UseMutationOptions<
      api.DeleteApiV1MeHistoryResponse,
      HommikApiError,
      api.DeleteApiV1MeHistoryRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'deleteApiV1MeHistory'],
    mutationFn: (request) => api.deleteApiV1MeHistory(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function useDeleteApiV1MeIntegrationsHomeassistant(
  options?: Omit<
    UseMutationOptions<
      api.DeleteApiV1MeIntegrationsHomeassistantResponse,
      HommikApiError,
      api.DeleteApiV1MeIntegrationsHomeassistantRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'deleteApiV1MeIntegrationsHomeassistant'],
    mutationFn: (request) => api.deleteApiV1MeIntegrationsHomeassistant(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function useDeleteApiV1MeIntegrationsShellyById(
  options?: Omit<
    UseMutationOptions<
      api.DeleteApiV1MeIntegrationsShellyByIdResponse,
      HommikApiError,
      api.DeleteApiV1MeIntegrationsShellyByIdRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'deleteApiV1MeIntegrationsShellyById'],
    mutationFn: (request) => api.deleteApiV1MeIntegrationsShellyById(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function useDeleteApiV1MeNewsFiltersById(
  options?: Omit<
    UseMutationOptions<
      api.DeleteApiV1MeNewsFiltersByIdResponse,
      HommikApiError,
      api.DeleteApiV1MeNewsFiltersByIdRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'deleteApiV1MeNewsFiltersById'],
    mutationFn: (request) => api.deleteApiV1MeNewsFiltersById(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function useDeleteApiV1MeParcelsById(
  options?: Omit<
    UseMutationOptions<
      api.DeleteApiV1MeParcelsByIdResponse,
      HommikApiError,
      api.DeleteApiV1MeParcelsByIdRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'deleteApiV1MeParcelsById'],
    mutationFn: (request) => api.deleteApiV1MeParcelsById(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function useDeleteApiV1MePortfolioById(
  options?: Omit<
    UseMutationOptions<
      api.DeleteApiV1MePortfolioByIdResponse,
      HommikApiError,
      api.DeleteApiV1MePortfolioByIdRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'deleteApiV1MePortfolioById'],
    mutationFn: (request) => api.deleteApiV1MePortfolioById(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function useDeleteApiV1MePushSubscriptionsById(
  options?: Omit<
    UseMutationOptions<
      api.DeleteApiV1MePushSubscriptionsByIdResponse,
      HommikApiError,
      api.DeleteApiV1MePushSubscriptionsByIdRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'deleteApiV1MePushSubscriptionsById'],
    mutationFn: (request) => api.deleteApiV1MePushSubscriptionsById(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function useDeleteApiV1MeSavedByArticleId(
  options?: Omit<
    UseMutationOptions<
      api.DeleteApiV1MeSavedByArticleIdResponse,
      HommikApiError,
      api.DeleteApiV1MeSavedByArticleIdRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'deleteApiV1MeSavedByArticleId'],
    mutationFn: (request) => api.deleteApiV1MeSavedByArticleId(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function useDeleteApiV1MeStopsByStopId(
  options?: Omit<
    UseMutationOptions<
      api.DeleteApiV1MeStopsByStopIdResponse,
      HommikApiError,
      api.DeleteApiV1MeStopsByStopIdRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'deleteApiV1MeStopsByStopId'],
    mutationFn: (request) => api.deleteApiV1MeStopsByStopId(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function useGetApiOpenapiJson<Selected = api.GetApiOpenapiJsonResponse>(
  request: api.GetApiOpenapiJsonRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiOpenapiJsonResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/openapi.json'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey('getApiOpenapiJson', request === skipToken ? 'disabled' : request),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiOpenapiJson(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/openapi.json', operationId: 'getApiOpenapiJson' },
  });
}

export function useGetApiV1AdminAnalytics<Selected = api.GetApiV1AdminAnalyticsResponse>(
  request: api.GetApiV1AdminAnalyticsRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1AdminAnalyticsResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/admin/analytics'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1AdminAnalytics',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1AdminAnalytics(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/admin/analytics', operationId: 'getApiV1AdminAnalytics' },
  });
}

export function useGetApiV1AdminAuditLog<Selected = api.GetApiV1AdminAuditLogResponse>(
  request: api.GetApiV1AdminAuditLogRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1AdminAuditLogResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/admin/audit-log'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1AdminAuditLog',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1AdminAuditLog(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/admin/audit-log', operationId: 'getApiV1AdminAuditLog' },
  });
}

export function useGetApiV1AdminBroadcasts<Selected = api.GetApiV1AdminBroadcastsResponse>(
  request: api.GetApiV1AdminBroadcastsRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1AdminBroadcastsResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/admin/broadcasts'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1AdminBroadcasts',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1AdminBroadcasts(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/admin/broadcasts',
      operationId: 'getApiV1AdminBroadcasts',
    },
  });
}

export function useGetApiV1AdminClassifierExamples<
  Selected = api.GetApiV1AdminClassifierExamplesResponse,
>(
  request: api.GetApiV1AdminClassifierExamplesRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1AdminClassifierExamplesResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/admin/classifier-examples'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1AdminClassifierExamples',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1AdminClassifierExamples(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/admin/classifier-examples',
      operationId: 'getApiV1AdminClassifierExamples',
    },
  });
}

export function useGetApiV1AdminClassifiersAccuracy<
  Selected = api.GetApiV1AdminClassifiersAccuracyResponse,
>(
  request: api.GetApiV1AdminClassifiersAccuracyRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1AdminClassifiersAccuracyResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/admin/classifiers/accuracy'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1AdminClassifiersAccuracy',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1AdminClassifiersAccuracy(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/admin/classifiers/accuracy',
      operationId: 'getApiV1AdminClassifiersAccuracy',
    },
  });
}

export function useGetApiV1AdminClassifiersStatus<
  Selected = api.GetApiV1AdminClassifiersStatusResponse,
>(
  request: api.GetApiV1AdminClassifiersStatusRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1AdminClassifiersStatusResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/admin/classifiers/status'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1AdminClassifiersStatus',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1AdminClassifiersStatus(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/admin/classifiers/status',
      operationId: 'getApiV1AdminClassifiersStatus',
    },
  });
}

export function useGetApiV1AdminCuratedStories<Selected = api.GetApiV1AdminCuratedStoriesResponse>(
  request: api.GetApiV1AdminCuratedStoriesRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1AdminCuratedStoriesResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/admin/curated-stories'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1AdminCuratedStories',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1AdminCuratedStories(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/admin/curated-stories',
      operationId: 'getApiV1AdminCuratedStories',
    },
  });
}

export function useGetApiV1AdminDataQuality<Selected = api.GetApiV1AdminDataQualityResponse>(
  request: api.GetApiV1AdminDataQualityRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1AdminDataQualityResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/admin/data-quality'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1AdminDataQuality',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1AdminDataQuality(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/admin/data-quality',
      operationId: 'getApiV1AdminDataQuality',
    },
  });
}

export function useGetApiV1AdminDataQualityAlerts<
  Selected = api.GetApiV1AdminDataQualityAlertsResponse,
>(
  request: api.GetApiV1AdminDataQualityAlertsRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1AdminDataQualityAlertsResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/admin/data-quality/alerts'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1AdminDataQualityAlerts',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1AdminDataQualityAlerts(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/admin/data-quality/alerts',
      operationId: 'getApiV1AdminDataQualityAlerts',
    },
  });
}

export function useGetApiV1AdminDataSources<Selected = api.GetApiV1AdminDataSourcesResponse>(
  request: api.GetApiV1AdminDataSourcesRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1AdminDataSourcesResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/admin/data-sources'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1AdminDataSources',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1AdminDataSources(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/admin/data-sources',
      operationId: 'getApiV1AdminDataSources',
    },
  });
}

export function useGetApiV1AdminDeadLetters<Selected = api.GetApiV1AdminDeadLettersResponse>(
  request: api.GetApiV1AdminDeadLettersRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1AdminDeadLettersResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/admin/dead-letters'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1AdminDeadLetters',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1AdminDeadLetters(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/admin/dead-letters',
      operationId: 'getApiV1AdminDeadLetters',
    },
  });
}

export function useGetApiV1AdminDeviceReleases<Selected = api.GetApiV1AdminDeviceReleasesResponse>(
  request: api.GetApiV1AdminDeviceReleasesRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1AdminDeviceReleasesResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/admin/device-releases'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1AdminDeviceReleases',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1AdminDeviceReleases(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/admin/device-releases',
      operationId: 'getApiV1AdminDeviceReleases',
    },
  });
}

export function useGetApiV1AdminDevices<Selected = api.GetApiV1AdminDevicesResponse>(
  request: api.GetApiV1AdminDevicesRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1AdminDevicesResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/admin/devices'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey('getApiV1AdminDevices', request === skipToken ? 'disabled' : request),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1AdminDevices(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/admin/devices', operationId: 'getApiV1AdminDevices' },
  });
}

export function useGetApiV1AdminDevicesById<Selected = api.GetApiV1AdminDevicesByIdResponse>(
  request: api.GetApiV1AdminDevicesByIdRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1AdminDevicesByIdResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/admin/devices/{id}'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1AdminDevicesById',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1AdminDevicesById(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/admin/devices/{id}',
      operationId: 'getApiV1AdminDevicesById',
    },
  });
}

export function useGetApiV1AdminDevicesByIdLogRequests<
  Selected = api.GetApiV1AdminDevicesByIdLogRequestsResponse,
>(
  request: api.GetApiV1AdminDevicesByIdLogRequestsRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1AdminDevicesByIdLogRequestsResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/admin/devices/{id}/log-requests'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1AdminDevicesByIdLogRequests',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1AdminDevicesByIdLogRequests(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/admin/devices/{id}/log-requests',
      operationId: 'getApiV1AdminDevicesByIdLogRequests',
    },
  });
}

export function useGetApiV1AdminDevicesByIdLogRequestsByRequestId<
  Selected = api.GetApiV1AdminDevicesByIdLogRequestsByRequestIdResponse,
>(
  request: api.GetApiV1AdminDevicesByIdLogRequestsByRequestIdRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<
      api.GetApiV1AdminDevicesByIdLogRequestsByRequestIdResponse,
      HommikApiError,
      Selected
    >,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/admin/devices/{id}/log-requests/{requestId}'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1AdminDevicesByIdLogRequestsByRequestId',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1AdminDevicesByIdLogRequestsByRequestId(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/admin/devices/{id}/log-requests/{requestId}',
      operationId: 'getApiV1AdminDevicesByIdLogRequestsByRequestId',
    },
  });
}

export function useGetApiV1AdminEmailDeliveries<
  Selected = api.GetApiV1AdminEmailDeliveriesResponse,
>(
  request: api.GetApiV1AdminEmailDeliveriesRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1AdminEmailDeliveriesResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/admin/email/deliveries'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1AdminEmailDeliveries',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1AdminEmailDeliveries(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/admin/email/deliveries',
      operationId: 'getApiV1AdminEmailDeliveries',
    },
  });
}

export function useGetApiV1AdminEmailSuppressions<
  Selected = api.GetApiV1AdminEmailSuppressionsResponse,
>(
  request: api.GetApiV1AdminEmailSuppressionsRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1AdminEmailSuppressionsResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/admin/email/suppressions'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1AdminEmailSuppressions',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1AdminEmailSuppressions(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/admin/email/suppressions',
      operationId: 'getApiV1AdminEmailSuppressions',
    },
  });
}

export function useGetApiV1AdminExperiments<Selected = api.GetApiV1AdminExperimentsResponse>(
  request: api.GetApiV1AdminExperimentsRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1AdminExperimentsResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/admin/experiments'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1AdminExperiments',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1AdminExperiments(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/admin/experiments',
      operationId: 'getApiV1AdminExperiments',
    },
  });
}

export function useGetApiV1AdminExperimentsByIdResults<
  Selected = api.GetApiV1AdminExperimentsByIdResultsResponse,
>(
  request: api.GetApiV1AdminExperimentsByIdResultsRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1AdminExperimentsByIdResultsResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/admin/experiments/{id}/results'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1AdminExperimentsByIdResults',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1AdminExperimentsByIdResults(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/admin/experiments/{id}/results',
      operationId: 'getApiV1AdminExperimentsByIdResults',
    },
  });
}

export function useGetApiV1AdminFeatureFlags<Selected = api.GetApiV1AdminFeatureFlagsResponse>(
  request: api.GetApiV1AdminFeatureFlagsRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1AdminFeatureFlagsResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/admin/feature-flags'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1AdminFeatureFlags',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1AdminFeatureFlags(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/admin/feature-flags',
      operationId: 'getApiV1AdminFeatureFlags',
    },
  });
}

export function useGetApiV1AdminFeatureFlagsCatalog<
  Selected = api.GetApiV1AdminFeatureFlagsCatalogResponse,
>(
  request: api.GetApiV1AdminFeatureFlagsCatalogRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1AdminFeatureFlagsCatalogResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/admin/feature-flags/catalog'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1AdminFeatureFlagsCatalog',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1AdminFeatureFlagsCatalog(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/admin/feature-flags/catalog',
      operationId: 'getApiV1AdminFeatureFlagsCatalog',
    },
  });
}

export function useGetApiV1AdminFeatureFlagsEvaluate<
  Selected = api.GetApiV1AdminFeatureFlagsEvaluateResponse,
>(
  request: api.GetApiV1AdminFeatureFlagsEvaluateRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1AdminFeatureFlagsEvaluateResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/admin/feature-flags/evaluate'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1AdminFeatureFlagsEvaluate',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1AdminFeatureFlagsEvaluate(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/admin/feature-flags/evaluate',
      operationId: 'getApiV1AdminFeatureFlagsEvaluate',
    },
  });
}

export function useGetApiV1AdminFeedback<Selected = api.GetApiV1AdminFeedbackResponse>(
  request: api.GetApiV1AdminFeedbackRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1AdminFeedbackResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/admin/feedback'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1AdminFeedback',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1AdminFeedback(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/admin/feedback', operationId: 'getApiV1AdminFeedback' },
  });
}

export function useGetApiV1AdminFeeds<Selected = api.GetApiV1AdminFeedsResponse>(
  request: api.GetApiV1AdminFeedsRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1AdminFeedsResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/admin/feeds'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey('getApiV1AdminFeeds', request === skipToken ? 'disabled' : request),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1AdminFeeds(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/admin/feeds', operationId: 'getApiV1AdminFeeds' },
  });
}

export function useGetApiV1AdminForecast<Selected = api.GetApiV1AdminForecastResponse>(
  request: api.GetApiV1AdminForecastRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1AdminForecastResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/admin/forecast'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1AdminForecast',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1AdminForecast(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/admin/forecast', operationId: 'getApiV1AdminForecast' },
  });
}

export function useGetApiV1AdminJobCatalog<Selected = api.GetApiV1AdminJobCatalogResponse>(
  request: api.GetApiV1AdminJobCatalogRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1AdminJobCatalogResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/admin/job-catalog'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1AdminJobCatalog',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1AdminJobCatalog(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/admin/job-catalog',
      operationId: 'getApiV1AdminJobCatalog',
    },
  });
}

export function useGetApiV1AdminJobRequests<Selected = api.GetApiV1AdminJobRequestsResponse>(
  request: api.GetApiV1AdminJobRequestsRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1AdminJobRequestsResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/admin/job-requests'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1AdminJobRequests',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1AdminJobRequests(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/admin/job-requests',
      operationId: 'getApiV1AdminJobRequests',
    },
  });
}

export function useGetApiV1AdminJobs<Selected = api.GetApiV1AdminJobsResponse>(
  request: api.GetApiV1AdminJobsRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1AdminJobsResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/admin/jobs'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey('getApiV1AdminJobs', request === skipToken ? 'disabled' : request),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1AdminJobs(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/admin/jobs', operationId: 'getApiV1AdminJobs' },
  });
}

export function useGetApiV1AdminStatus<Selected = api.GetApiV1AdminStatusResponse>(
  request: api.GetApiV1AdminStatusRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1AdminStatusResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/admin/status'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey('getApiV1AdminStatus', request === skipToken ? 'disabled' : request),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1AdminStatus(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/admin/status', operationId: 'getApiV1AdminStatus' },
  });
}

export function useGetApiV1AdminUsers<Selected = api.GetApiV1AdminUsersResponse>(
  request: api.GetApiV1AdminUsersRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1AdminUsersResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/admin/users'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey('getApiV1AdminUsers', request === skipToken ? 'disabled' : request),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1AdminUsers(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/admin/users', operationId: 'getApiV1AdminUsers' },
  });
}

export function useGetApiV1AuthMe<Selected = api.GetApiV1AuthMeResponse>(
  request: api.GetApiV1AuthMeRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1AuthMeResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/auth/me'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey('getApiV1AuthMe', request === skipToken ? 'disabled' : request),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1AuthMe(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/auth/me', operationId: 'getApiV1AuthMe' },
  });
}

export function useGetApiV1BalticGrid<Selected = api.GetApiV1BalticGridResponse>(
  request: api.GetApiV1BalticGridRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1BalticGridResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/baltic/grid'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey('getApiV1BalticGrid', request === skipToken ? 'disabled' : request),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1BalticGrid(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/baltic/grid', operationId: 'getApiV1BalticGrid' },
  });
}

export function useGetApiV1BalticIncidents<Selected = api.GetApiV1BalticIncidentsResponse>(
  request: api.GetApiV1BalticIncidentsRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1BalticIncidentsResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/baltic/incidents'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1BalticIncidents',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1BalticIncidents(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/baltic/incidents',
      operationId: 'getApiV1BalticIncidents',
    },
  });
}

export function useGetApiV1BalticInterconnectors<
  Selected = api.GetApiV1BalticInterconnectorsResponse,
>(
  request: api.GetApiV1BalticInterconnectorsRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1BalticInterconnectorsResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/baltic/interconnectors'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1BalticInterconnectors',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1BalticInterconnectors(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/baltic/interconnectors',
      operationId: 'getApiV1BalticInterconnectors',
    },
  });
}

export function useGetApiV1BalticShips<Selected = api.GetApiV1BalticShipsResponse>(
  request: api.GetApiV1BalticShipsRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1BalticShipsResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/baltic/ships'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey('getApiV1BalticShips', request === skipToken ? 'disabled' : request),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1BalticShips(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/baltic/ships', operationId: 'getApiV1BalticShips' },
  });
}

export function useGetApiV1CalendarHolidays<Selected = api.GetApiV1CalendarHolidaysResponse>(
  request: api.GetApiV1CalendarHolidaysRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1CalendarHolidaysResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/calendar/holidays'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1CalendarHolidays',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1CalendarHolidays(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/calendar/holidays',
      operationId: 'getApiV1CalendarHolidays',
    },
  });
}

export function useGetApiV1CalendarToday<Selected = api.GetApiV1CalendarTodayResponse>(
  request: api.GetApiV1CalendarTodayRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1CalendarTodayResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/calendar/today'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1CalendarToday',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1CalendarToday(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/calendar/today', operationId: 'getApiV1CalendarToday' },
  });
}

export function useGetApiV1CatalogEnergy<Selected = api.GetApiV1CatalogEnergyResponse>(
  request: api.GetApiV1CatalogEnergyRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1CatalogEnergyResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/catalog/energy'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1CatalogEnergy',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1CatalogEnergy(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/catalog/energy', operationId: 'getApiV1CatalogEnergy' },
  });
}

export function useGetApiV1CatalogFeatures<Selected = api.GetApiV1CatalogFeaturesResponse>(
  request: api.GetApiV1CatalogFeaturesRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1CatalogFeaturesResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/catalog/features'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1CatalogFeatures',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1CatalogFeatures(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/catalog/features',
      operationId: 'getApiV1CatalogFeatures',
    },
  });
}

export function useGetApiV1CatalogI18n<Selected = api.GetApiV1CatalogI18nResponse>(
  request: api.GetApiV1CatalogI18nRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1CatalogI18nResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/catalog/i18n'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey('getApiV1CatalogI18n', request === skipToken ? 'disabled' : request),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1CatalogI18n(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/catalog/i18n', operationId: 'getApiV1CatalogI18n' },
  });
}

export function useGetApiV1CatalogMap<Selected = api.GetApiV1CatalogMapResponse>(
  request: api.GetApiV1CatalogMapRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1CatalogMapResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/catalog/map'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey('getApiV1CatalogMap', request === skipToken ? 'disabled' : request),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1CatalogMap(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/catalog/map', operationId: 'getApiV1CatalogMap' },
  });
}

export function useGetApiV1CatalogMarketsPresets<
  Selected = api.GetApiV1CatalogMarketsPresetsResponse,
>(
  request: api.GetApiV1CatalogMarketsPresetsRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1CatalogMarketsPresetsResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/catalog/markets/presets'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1CatalogMarketsPresets',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1CatalogMarketsPresets(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/catalog/markets/presets',
      operationId: 'getApiV1CatalogMarketsPresets',
    },
  });
}

export function useGetApiV1CatalogNews<Selected = api.GetApiV1CatalogNewsResponse>(
  request: api.GetApiV1CatalogNewsRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1CatalogNewsResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/catalog/news'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey('getApiV1CatalogNews', request === skipToken ? 'disabled' : request),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1CatalogNews(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/catalog/news', operationId: 'getApiV1CatalogNews' },
  });
}

export function useGetApiV1Chokepoints<Selected = api.GetApiV1ChokepointsResponse>(
  request: api.GetApiV1ChokepointsRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1ChokepointsResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/chokepoints'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey('getApiV1Chokepoints', request === skipToken ? 'disabled' : request),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1Chokepoints(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/chokepoints', operationId: 'getApiV1Chokepoints' },
  });
}

export function useGetApiV1Cities<Selected = api.GetApiV1CitiesResponse>(
  request: api.GetApiV1CitiesRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1CitiesResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/cities'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey('getApiV1Cities', request === skipToken ? 'disabled' : request),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1Cities(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/cities', operationId: 'getApiV1Cities' },
  });
}

export function useGetApiV1CitiesNearest<Selected = api.GetApiV1CitiesNearestResponse>(
  request: api.GetApiV1CitiesNearestRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1CitiesNearestResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/cities/nearest'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1CitiesNearest',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1CitiesNearest(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/cities/nearest', operationId: 'getApiV1CitiesNearest' },
  });
}

export function useGetApiV1CountriesByIso2<Selected = api.GetApiV1CountriesByIso2Response>(
  request: api.GetApiV1CountriesByIso2Request | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1CountriesByIso2Response, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/countries/{iso2}'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1CountriesByIso2',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1CountriesByIso2(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/countries/{iso2}',
      operationId: 'getApiV1CountriesByIso2',
    },
  });
}

export function useGetApiV1CountriesByIso2Timeline<
  Selected = api.GetApiV1CountriesByIso2TimelineResponse,
>(
  request: api.GetApiV1CountriesByIso2TimelineRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1CountriesByIso2TimelineResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/countries/{iso2}/timeline'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1CountriesByIso2Timeline',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1CountriesByIso2Timeline(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/countries/{iso2}/timeline',
      operationId: 'getApiV1CountriesByIso2Timeline',
    },
  });
}

export function useGetApiV1Currency<Selected = api.GetApiV1CurrencyResponse>(
  request: api.GetApiV1CurrencyRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1CurrencyResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/currency'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey('getApiV1Currency', request === skipToken ? 'disabled' : request),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1Currency(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/currency', operationId: 'getApiV1Currency' },
  });
}

export function useGetApiV1CurrencyConvert<Selected = api.GetApiV1CurrencyConvertResponse>(
  request: api.GetApiV1CurrencyConvertRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1CurrencyConvertResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/currency/convert'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1CurrencyConvert',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1CurrencyConvert(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/currency/convert',
      operationId: 'getApiV1CurrencyConvert',
    },
  });
}

export function useGetApiV1CurrencyHistory<Selected = api.GetApiV1CurrencyHistoryResponse>(
  request: api.GetApiV1CurrencyHistoryRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1CurrencyHistoryResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/currency/history'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1CurrencyHistory',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1CurrencyHistory(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/currency/history',
      operationId: 'getApiV1CurrencyHistory',
    },
  });
}

export function useGetApiV1Dashboard<Selected = api.GetApiV1DashboardResponse>(
  request: api.GetApiV1DashboardRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1DashboardResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/dashboard'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey('getApiV1Dashboard', request === skipToken ? 'disabled' : request),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1Dashboard(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/dashboard', operationId: 'getApiV1Dashboard' },
  });
}

export function useGetApiV1DevicesByIdActions<Selected = api.GetApiV1DevicesByIdActionsResponse>(
  request: api.GetApiV1DevicesByIdActionsRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1DevicesByIdActionsResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/devices/{id}/actions'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1DevicesByIdActions',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1DevicesByIdActions(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/devices/{id}/actions',
      operationId: 'getApiV1DevicesByIdActions',
    },
  });
}

export function useGetApiV1DevicesByIdAgenda<Selected = api.GetApiV1DevicesByIdAgendaResponse>(
  request: api.GetApiV1DevicesByIdAgendaRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1DevicesByIdAgendaResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/devices/{id}/agenda'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1DevicesByIdAgenda',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1DevicesByIdAgenda(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/devices/{id}/agenda',
      operationId: 'getApiV1DevicesByIdAgenda',
    },
  });
}

export function useGetApiV1DevicesByIdAnalyticsSettings<
  Selected = api.GetApiV1DevicesByIdAnalyticsSettingsResponse,
>(
  request: api.GetApiV1DevicesByIdAnalyticsSettingsRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1DevicesByIdAnalyticsSettingsResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/devices/{id}/analytics-settings'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1DevicesByIdAnalyticsSettings',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1DevicesByIdAnalyticsSettings(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/devices/{id}/analytics-settings',
      operationId: 'getApiV1DevicesByIdAnalyticsSettings',
    },
  });
}

export function useGetApiV1DevicesByIdBroadcasts<
  Selected = api.GetApiV1DevicesByIdBroadcastsResponse,
>(
  request: api.GetApiV1DevicesByIdBroadcastsRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1DevicesByIdBroadcastsResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/devices/{id}/broadcasts'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1DevicesByIdBroadcasts',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1DevicesByIdBroadcasts(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/devices/{id}/broadcasts',
      operationId: 'getApiV1DevicesByIdBroadcasts',
    },
  });
}

export function useGetApiV1DevicesByIdDisplaySettings<
  Selected = api.GetApiV1DevicesByIdDisplaySettingsResponse,
>(
  request: api.GetApiV1DevicesByIdDisplaySettingsRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1DevicesByIdDisplaySettingsResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/devices/{id}/display-settings'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1DevicesByIdDisplaySettings',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1DevicesByIdDisplaySettings(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/devices/{id}/display-settings',
      operationId: 'getApiV1DevicesByIdDisplaySettings',
    },
  });
}

export function useGetApiV1DevicesByIdExperiments<
  Selected = api.GetApiV1DevicesByIdExperimentsResponse,
>(
  request: api.GetApiV1DevicesByIdExperimentsRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1DevicesByIdExperimentsResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/devices/{id}/experiments'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1DevicesByIdExperiments',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1DevicesByIdExperiments(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/devices/{id}/experiments',
      operationId: 'getApiV1DevicesByIdExperiments',
    },
  });
}

export function useGetApiV1DevicesByIdFeatureFlags<
  Selected = api.GetApiV1DevicesByIdFeatureFlagsResponse,
>(
  request: api.GetApiV1DevicesByIdFeatureFlagsRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1DevicesByIdFeatureFlagsResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/devices/{id}/feature-flags'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1DevicesByIdFeatureFlags',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1DevicesByIdFeatureFlags(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/devices/{id}/feature-flags',
      operationId: 'getApiV1DevicesByIdFeatureFlags',
    },
  });
}

export function useGetApiV1DevicesByIdFeed<Selected = api.GetApiV1DevicesByIdFeedResponse>(
  request: api.GetApiV1DevicesByIdFeedRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1DevicesByIdFeedResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/devices/{id}/feed'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1DevicesByIdFeed',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1DevicesByIdFeed(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/devices/{id}/feed',
      operationId: 'getApiV1DevicesByIdFeed',
    },
  });
}

export function useGetApiV1DevicesByIdHome<Selected = api.GetApiV1DevicesByIdHomeResponse>(
  request: api.GetApiV1DevicesByIdHomeRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1DevicesByIdHomeResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/devices/{id}/home'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1DevicesByIdHome',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1DevicesByIdHome(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/devices/{id}/home',
      operationId: 'getApiV1DevicesByIdHome',
    },
  });
}

export function useGetApiV1DevicesByIdHousehold<
  Selected = api.GetApiV1DevicesByIdHouseholdResponse,
>(
  request: api.GetApiV1DevicesByIdHouseholdRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1DevicesByIdHouseholdResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/devices/{id}/household'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1DevicesByIdHousehold',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1DevicesByIdHousehold(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/devices/{id}/household',
      operationId: 'getApiV1DevicesByIdHousehold',
    },
  });
}

export function useGetApiV1DevicesByIdLogRequests<
  Selected = api.GetApiV1DevicesByIdLogRequestsResponse,
>(
  request: api.GetApiV1DevicesByIdLogRequestsRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1DevicesByIdLogRequestsResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/devices/{id}/log-requests'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1DevicesByIdLogRequests',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1DevicesByIdLogRequests(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/devices/{id}/log-requests',
      operationId: 'getApiV1DevicesByIdLogRequests',
    },
  });
}

export function useGetApiV1DevicesByIdReleases<Selected = api.GetApiV1DevicesByIdReleasesResponse>(
  request: api.GetApiV1DevicesByIdReleasesRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1DevicesByIdReleasesResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/devices/{id}/releases'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1DevicesByIdReleases',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1DevicesByIdReleases(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/devices/{id}/releases',
      operationId: 'getApiV1DevicesByIdReleases',
    },
  });
}

export function useGetApiV1DevicesByIdStatus<Selected = api.GetApiV1DevicesByIdStatusResponse>(
  request: api.GetApiV1DevicesByIdStatusRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1DevicesByIdStatusResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/devices/{id}/status'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1DevicesByIdStatus',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1DevicesByIdStatus(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/devices/{id}/status',
      operationId: 'getApiV1DevicesByIdStatus',
    },
  });
}

export function useGetApiV1DevicesByIdUpdate<Selected = api.GetApiV1DevicesByIdUpdateResponse>(
  request: api.GetApiV1DevicesByIdUpdateRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1DevicesByIdUpdateResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/devices/{id}/update'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1DevicesByIdUpdate',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1DevicesByIdUpdate(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/devices/{id}/update',
      operationId: 'getApiV1DevicesByIdUpdate',
    },
  });
}

export function useGetApiV1Electricity<Selected = api.GetApiV1ElectricityResponse>(
  request: api.GetApiV1ElectricityRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1ElectricityResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/electricity'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey('getApiV1Electricity', request === skipToken ? 'disabled' : request),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1Electricity(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/electricity', operationId: 'getApiV1Electricity' },
  });
}

export function useGetApiV1ElectricityAppliances<
  Selected = api.GetApiV1ElectricityAppliancesResponse,
>(
  request: api.GetApiV1ElectricityAppliancesRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1ElectricityAppliancesResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/electricity/appliances'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1ElectricityAppliances',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1ElectricityAppliances(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/electricity/appliances',
      operationId: 'getApiV1ElectricityAppliances',
    },
  });
}

export function useGetApiV1ElectricityCost<Selected = api.GetApiV1ElectricityCostResponse>(
  request: api.GetApiV1ElectricityCostRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1ElectricityCostResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/electricity/cost'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1ElectricityCost',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1ElectricityCost(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/electricity/cost',
      operationId: 'getApiV1ElectricityCost',
    },
  });
}

export function useGetApiV1ElectricityForecast<Selected = api.GetApiV1ElectricityForecastResponse>(
  request: api.GetApiV1ElectricityForecastRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1ElectricityForecastResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/electricity/forecast'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1ElectricityForecast',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1ElectricityForecast(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/electricity/forecast',
      operationId: 'getApiV1ElectricityForecast',
    },
  });
}

export function useGetApiV1ElectricityForecastAccuracy<
  Selected = api.GetApiV1ElectricityForecastAccuracyResponse,
>(
  request: api.GetApiV1ElectricityForecastAccuracyRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1ElectricityForecastAccuracyResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/electricity/forecast/accuracy'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1ElectricityForecastAccuracy',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1ElectricityForecastAccuracy(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/electricity/forecast/accuracy',
      operationId: 'getApiV1ElectricityForecastAccuracy',
    },
  });
}

export function useGetApiV1ElectricityForecastBestDays<
  Selected = api.GetApiV1ElectricityForecastBestDaysResponse,
>(
  request: api.GetApiV1ElectricityForecastBestDaysRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1ElectricityForecastBestDaysResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/electricity/forecast/best-days'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1ElectricityForecastBestDays',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1ElectricityForecastBestDays(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/electricity/forecast/best-days',
      operationId: 'getApiV1ElectricityForecastBestDays',
    },
  });
}

export function useGetApiV1ElectricityForecastSummary<
  Selected = api.GetApiV1ElectricityForecastSummaryResponse,
>(
  request: api.GetApiV1ElectricityForecastSummaryRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1ElectricityForecastSummaryResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/electricity/forecast/summary'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1ElectricityForecastSummary',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1ElectricityForecastSummary(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/electricity/forecast/summary',
      operationId: 'getApiV1ElectricityForecastSummary',
    },
  });
}

export function useGetApiV1ElectricityMonthlyEstimate<
  Selected = api.GetApiV1ElectricityMonthlyEstimateResponse,
>(
  request: api.GetApiV1ElectricityMonthlyEstimateRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1ElectricityMonthlyEstimateResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/electricity/monthly-estimate'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1ElectricityMonthlyEstimate',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1ElectricityMonthlyEstimate(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/electricity/monthly-estimate',
      operationId: 'getApiV1ElectricityMonthlyEstimate',
    },
  });
}

export function useGetApiV1ElectricityStats<Selected = api.GetApiV1ElectricityStatsResponse>(
  request: api.GetApiV1ElectricityStatsRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1ElectricityStatsResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/electricity/stats'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1ElectricityStats',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1ElectricityStats(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/electricity/stats',
      operationId: 'getApiV1ElectricityStats',
    },
  });
}

export function useGetApiV1ElectricityTariffs<Selected = api.GetApiV1ElectricityTariffsResponse>(
  request: api.GetApiV1ElectricityTariffsRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1ElectricityTariffsResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/electricity/tariffs'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1ElectricityTariffs',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1ElectricityTariffs(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/electricity/tariffs',
      operationId: 'getApiV1ElectricityTariffs',
    },
  });
}

export function useGetApiV1ElectricityWindow<Selected = api.GetApiV1ElectricityWindowResponse>(
  request: api.GetApiV1ElectricityWindowRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1ElectricityWindowResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/electricity/window'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1ElectricityWindow',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1ElectricityWindow(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/electricity/window',
      operationId: 'getApiV1ElectricityWindow',
    },
  });
}

export function useGetApiV1EmailUnsubscribe<Selected = api.GetApiV1EmailUnsubscribeResponse>(
  request: api.GetApiV1EmailUnsubscribeRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1EmailUnsubscribeResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/email/unsubscribe'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1EmailUnsubscribe',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1EmailUnsubscribe(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/email/unsubscribe',
      operationId: 'getApiV1EmailUnsubscribe',
    },
  });
}

export function useGetApiV1Events<Selected = api.GetApiV1EventsResponse>(
  request: api.GetApiV1EventsRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1EventsResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/events'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey('getApiV1Events', request === skipToken ? 'disabled' : request),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1Events(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/events', operationId: 'getApiV1Events' },
  });
}

export function useGetApiV1EventsByIdBriefing<Selected = api.GetApiV1EventsByIdBriefingResponse>(
  request: api.GetApiV1EventsByIdBriefingRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1EventsByIdBriefingResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/events/{id}/briefing'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1EventsByIdBriefing',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1EventsByIdBriefing(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/events/{id}/briefing',
      operationId: 'getApiV1EventsByIdBriefing',
    },
  });
}

export function useGetApiV1EventsByIdBriefingAudio<
  Selected = api.GetApiV1EventsByIdBriefingAudioResponse,
>(
  request: api.GetApiV1EventsByIdBriefingAudioRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1EventsByIdBriefingAudioResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/events/{id}/briefing/audio'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1EventsByIdBriefingAudio',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1EventsByIdBriefingAudio(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/events/{id}/briefing/audio',
      operationId: 'getApiV1EventsByIdBriefingAudio',
    },
  });
}

export function useGetApiV1Health<Selected = api.GetApiV1HealthResponse>(
  request: api.GetApiV1HealthRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1HealthResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/health'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey('getApiV1Health', request === skipToken ? 'disabled' : request),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1Health(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/health', operationId: 'getApiV1Health' },
  });
}

export function useGetApiV1HouseholdsById<Selected = api.GetApiV1HouseholdsByIdResponse>(
  request: api.GetApiV1HouseholdsByIdRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1HouseholdsByIdResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/households/{id}'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1HouseholdsById',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1HouseholdsById(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/households/{id}', operationId: 'getApiV1HouseholdsById' },
  });
}

export function useGetApiV1HouseholdsByIdInvites<
  Selected = api.GetApiV1HouseholdsByIdInvitesResponse,
>(
  request: api.GetApiV1HouseholdsByIdInvitesRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1HouseholdsByIdInvitesResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/households/{id}/invites'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1HouseholdsByIdInvites',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1HouseholdsByIdInvites(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/households/{id}/invites',
      operationId: 'getApiV1HouseholdsByIdInvites',
    },
  });
}

export function useGetApiV1HouseholdsByIdSpace<Selected = api.GetApiV1HouseholdsByIdSpaceResponse>(
  request: api.GetApiV1HouseholdsByIdSpaceRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1HouseholdsByIdSpaceResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/households/{id}/space'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1HouseholdsByIdSpace',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1HouseholdsByIdSpace(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/households/{id}/space',
      operationId: 'getApiV1HouseholdsByIdSpace',
    },
  });
}

export function useGetApiV1Layers<Selected = api.GetApiV1LayersResponse>(
  request: api.GetApiV1LayersRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1LayersResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/layers'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey('getApiV1Layers', request === skipToken ? 'disabled' : request),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1Layers(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/layers', operationId: 'getApiV1Layers' },
  });
}

export function useGetApiV1LayersById<Selected = api.GetApiV1LayersByIdResponse>(
  request: api.GetApiV1LayersByIdRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1LayersByIdResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/layers/{id}'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey('getApiV1LayersById', request === skipToken ? 'disabled' : request),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1LayersById(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/layers/{id}', operationId: 'getApiV1LayersById' },
  });
}

export function useGetApiV1MapBasemap<Selected = api.GetApiV1MapBasemapResponse>(
  request: api.GetApiV1MapBasemapRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1MapBasemapResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/map/basemap'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey('getApiV1MapBasemap', request === skipToken ? 'disabled' : request),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1MapBasemap(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/map/basemap', operationId: 'getApiV1MapBasemap' },
  });
}

export function useGetApiV1MapStyleJson<Selected = api.GetApiV1MapStyleJsonResponse>(
  request: api.GetApiV1MapStyleJsonRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1MapStyleJsonResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/map/style.json'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey('getApiV1MapStyleJson', request === skipToken ? 'disabled' : request),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1MapStyleJson(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/map/style.json', operationId: 'getApiV1MapStyleJson' },
  });
}

export function useGetApiV1MapTilesByZByXByYMvt<
  Selected = api.GetApiV1MapTilesByZByXByYMvtResponse,
>(
  request: api.GetApiV1MapTilesByZByXByYMvtRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1MapTilesByZByXByYMvtResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/map/tiles/{z}/{x}/{y}.mvt'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1MapTilesByZByXByYMvt',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1MapTilesByZByXByYMvt(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/map/tiles/{z}/{x}/{y}.mvt',
      operationId: 'getApiV1MapTilesByZByXByYMvt',
    },
  });
}

export function useGetApiV1MapWorldPmtiles<Selected = api.GetApiV1MapWorldPmtilesResponse>(
  request: api.GetApiV1MapWorldPmtilesRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1MapWorldPmtilesResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/map/world.pmtiles'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1MapWorldPmtiles',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1MapWorldPmtiles(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/map/world.pmtiles',
      operationId: 'getApiV1MapWorldPmtiles',
    },
  });
}

export function useGetApiV1Markets<Selected = api.GetApiV1MarketsResponse>(
  request: api.GetApiV1MarketsRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1MarketsResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/markets'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey('getApiV1Markets', request === skipToken ? 'disabled' : request),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1Markets(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/markets', operationId: 'getApiV1Markets' },
  });
}

export function useGetApiV1MarketsBySymbol<Selected = api.GetApiV1MarketsBySymbolResponse>(
  request: api.GetApiV1MarketsBySymbolRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1MarketsBySymbolResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/markets/{symbol}'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1MarketsBySymbol',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1MarketsBySymbol(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/markets/{symbol}',
      operationId: 'getApiV1MarketsBySymbol',
    },
  });
}

export function useGetApiV1MarketsBySymbolCandles<
  Selected = api.GetApiV1MarketsBySymbolCandlesResponse,
>(
  request: api.GetApiV1MarketsBySymbolCandlesRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1MarketsBySymbolCandlesResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/markets/{symbol}/candles'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1MarketsBySymbolCandles',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1MarketsBySymbolCandles(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/markets/{symbol}/candles',
      operationId: 'getApiV1MarketsBySymbolCandles',
    },
  });
}

export function useGetApiV1MarketsBySymbolNews<Selected = api.GetApiV1MarketsBySymbolNewsResponse>(
  request: api.GetApiV1MarketsBySymbolNewsRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1MarketsBySymbolNewsResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/markets/{symbol}/news'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1MarketsBySymbolNews',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1MarketsBySymbolNews(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/markets/{symbol}/news',
      operationId: 'getApiV1MarketsBySymbolNews',
    },
  });
}

export function useGetApiV1MarketsBySymbolProfile<
  Selected = api.GetApiV1MarketsBySymbolProfileResponse,
>(
  request: api.GetApiV1MarketsBySymbolProfileRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1MarketsBySymbolProfileResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/markets/{symbol}/profile'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1MarketsBySymbolProfile',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1MarketsBySymbolProfile(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/markets/{symbol}/profile',
      operationId: 'getApiV1MarketsBySymbolProfile',
    },
  });
}

export function useGetApiV1MarketsCompare<Selected = api.GetApiV1MarketsCompareResponse>(
  request: api.GetApiV1MarketsCompareRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1MarketsCompareResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/markets/compare'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1MarketsCompare',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1MarketsCompare(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/markets/compare', operationId: 'getApiV1MarketsCompare' },
  });
}

export function useGetApiV1MarketsHeatmap<Selected = api.GetApiV1MarketsHeatmapResponse>(
  request: api.GetApiV1MarketsHeatmapRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1MarketsHeatmapResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/markets/heatmap'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1MarketsHeatmap',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1MarketsHeatmap(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/markets/heatmap', operationId: 'getApiV1MarketsHeatmap' },
  });
}

export function useGetApiV1MarketsMovers<Selected = api.GetApiV1MarketsMoversResponse>(
  request: api.GetApiV1MarketsMoversRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1MarketsMoversResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/markets/movers'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1MarketsMovers',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1MarketsMovers(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/markets/movers', operationId: 'getApiV1MarketsMovers' },
  });
}

export function useGetApiV1MarketsSearch<Selected = api.GetApiV1MarketsSearchResponse>(
  request: api.GetApiV1MarketsSearchRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1MarketsSearchResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/markets/search'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1MarketsSearch',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1MarketsSearch(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/markets/search', operationId: 'getApiV1MarketsSearch' },
  });
}

export function useGetApiV1MarketsWhatif<Selected = api.GetApiV1MarketsWhatifResponse>(
  request: api.GetApiV1MarketsWhatifRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1MarketsWhatifResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/markets/whatif'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1MarketsWhatif',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1MarketsWhatif(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/markets/whatif', operationId: 'getApiV1MarketsWhatif' },
  });
}

export function useGetApiV1MeAdminAccess<Selected = api.GetApiV1MeAdminAccessResponse>(
  request: api.GetApiV1MeAdminAccessRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1MeAdminAccessResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/me/admin-access'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1MeAdminAccess',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1MeAdminAccess(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/me/admin-access', operationId: 'getApiV1MeAdminAccess' },
  });
}

export function useGetApiV1MeAgenda<Selected = api.GetApiV1MeAgendaResponse>(
  request: api.GetApiV1MeAgendaRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1MeAgendaResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/me/agenda'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey('getApiV1MeAgenda', request === skipToken ? 'disabled' : request),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1MeAgenda(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/me/agenda', operationId: 'getApiV1MeAgenda' },
  });
}

export function useGetApiV1MeAlertRules<Selected = api.GetApiV1MeAlertRulesResponse>(
  request: api.GetApiV1MeAlertRulesRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1MeAlertRulesResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/me/alert-rules'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey('getApiV1MeAlertRules', request === skipToken ? 'disabled' : request),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1MeAlertRules(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/me/alert-rules', operationId: 'getApiV1MeAlertRules' },
  });
}

export function useGetApiV1MeAlerts<Selected = api.GetApiV1MeAlertsResponse>(
  request: api.GetApiV1MeAlertsRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1MeAlertsResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/me/alerts'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey('getApiV1MeAlerts', request === skipToken ? 'disabled' : request),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1MeAlerts(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/me/alerts', operationId: 'getApiV1MeAlerts' },
  });
}

export function useGetApiV1MeAnalyticsSettings<Selected = api.GetApiV1MeAnalyticsSettingsResponse>(
  request: api.GetApiV1MeAnalyticsSettingsRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1MeAnalyticsSettingsResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/me/analytics-settings'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1MeAnalyticsSettings',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1MeAnalyticsSettings(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/me/analytics-settings',
      operationId: 'getApiV1MeAnalyticsSettings',
    },
  });
}

export function useGetApiV1MeAutomations<Selected = api.GetApiV1MeAutomationsResponse>(
  request: api.GetApiV1MeAutomationsRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1MeAutomationsResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/me/automations'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1MeAutomations',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1MeAutomations(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/me/automations', operationId: 'getApiV1MeAutomations' },
  });
}

export function useGetApiV1MeAutomationsById<Selected = api.GetApiV1MeAutomationsByIdResponse>(
  request: api.GetApiV1MeAutomationsByIdRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1MeAutomationsByIdResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/me/automations/{id}'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1MeAutomationsById',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1MeAutomationsById(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/me/automations/{id}',
      operationId: 'getApiV1MeAutomationsById',
    },
  });
}

export function useGetApiV1MeAutomationsByIdActions<
  Selected = api.GetApiV1MeAutomationsByIdActionsResponse,
>(
  request: api.GetApiV1MeAutomationsByIdActionsRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1MeAutomationsByIdActionsResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/me/automations/{id}/actions'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1MeAutomationsByIdActions',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1MeAutomationsByIdActions(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/me/automations/{id}/actions',
      operationId: 'getApiV1MeAutomationsByIdActions',
    },
  });
}

export function useGetApiV1MeAutomationsByIdSchedule<
  Selected = api.GetApiV1MeAutomationsByIdScheduleResponse,
>(
  request: api.GetApiV1MeAutomationsByIdScheduleRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1MeAutomationsByIdScheduleResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/me/automations/{id}/schedule'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1MeAutomationsByIdSchedule',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1MeAutomationsByIdSchedule(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/me/automations/{id}/schedule',
      operationId: 'getApiV1MeAutomationsByIdSchedule',
    },
  });
}

export function useGetApiV1MeAutomationsSavings<
  Selected = api.GetApiV1MeAutomationsSavingsResponse,
>(
  request: api.GetApiV1MeAutomationsSavingsRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1MeAutomationsSavingsResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/me/automations/savings'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1MeAutomationsSavings',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1MeAutomationsSavings(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/me/automations/savings',
      operationId: 'getApiV1MeAutomationsSavings',
    },
  });
}

export function useGetApiV1MeCalendarsConnections<
  Selected = api.GetApiV1MeCalendarsConnectionsResponse,
>(
  request: api.GetApiV1MeCalendarsConnectionsRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1MeCalendarsConnectionsResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/me/calendars/connections'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1MeCalendarsConnections',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1MeCalendarsConnections(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/me/calendars/connections',
      operationId: 'getApiV1MeCalendarsConnections',
    },
  });
}

export function useGetApiV1MeDevices<Selected = api.GetApiV1MeDevicesResponse>(
  request: api.GetApiV1MeDevicesRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1MeDevicesResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/me/devices'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey('getApiV1MeDevices', request === skipToken ? 'disabled' : request),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1MeDevices(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/me/devices', operationId: 'getApiV1MeDevices' },
  });
}

export function useGetApiV1MeDevicesByIdLogConsents<
  Selected = api.GetApiV1MeDevicesByIdLogConsentsResponse,
>(
  request: api.GetApiV1MeDevicesByIdLogConsentsRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1MeDevicesByIdLogConsentsResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/me/devices/{id}/log-consents'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1MeDevicesByIdLogConsents',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1MeDevicesByIdLogConsents(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/me/devices/{id}/log-consents',
      operationId: 'getApiV1MeDevicesByIdLogConsents',
    },
  });
}

export function useGetApiV1MediaByKeyWebp<Selected = api.GetApiV1MediaByKeyWebpResponse>(
  request: api.GetApiV1MediaByKeyWebpRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1MediaByKeyWebpResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/media/{key}.webp'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1MediaByKeyWebp',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1MediaByKeyWebp(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/media/{key}.webp', operationId: 'getApiV1MediaByKeyWebp' },
  });
}

export function useGetApiV1MeDigestToday<Selected = api.GetApiV1MeDigestTodayResponse>(
  request: api.GetApiV1MeDigestTodayRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1MeDigestTodayResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/me/digest/today'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1MeDigestToday',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1MeDigestToday(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/me/digest/today', operationId: 'getApiV1MeDigestToday' },
  });
}

export function useGetApiV1MeDigestTodayAudio<Selected = api.GetApiV1MeDigestTodayAudioResponse>(
  request: api.GetApiV1MeDigestTodayAudioRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1MeDigestTodayAudioResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/me/digest/today/audio'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1MeDigestTodayAudio',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1MeDigestTodayAudio(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/me/digest/today/audio',
      operationId: 'getApiV1MeDigestTodayAudio',
    },
  });
}

export function useGetApiV1MeEmailSettings<Selected = api.GetApiV1MeEmailSettingsResponse>(
  request: api.GetApiV1MeEmailSettingsRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1MeEmailSettingsResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/me/email-settings'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1MeEmailSettings',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1MeEmailSettings(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/me/email-settings',
      operationId: 'getApiV1MeEmailSettings',
    },
  });
}

export function useGetApiV1MeEnergySettings<Selected = api.GetApiV1MeEnergySettingsResponse>(
  request: api.GetApiV1MeEnergySettingsRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1MeEnergySettingsResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/me/energy-settings'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1MeEnergySettings',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1MeEnergySettings(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/me/energy-settings',
      operationId: 'getApiV1MeEnergySettings',
    },
  });
}

export function useGetApiV1MeExperiments<Selected = api.GetApiV1MeExperimentsResponse>(
  request: api.GetApiV1MeExperimentsRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1MeExperimentsResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/me/experiments'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1MeExperiments',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1MeExperiments(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/me/experiments', operationId: 'getApiV1MeExperiments' },
  });
}

export function useGetApiV1MeExport<Selected = api.GetApiV1MeExportResponse>(
  request: api.GetApiV1MeExportRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1MeExportResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/me/export'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey('getApiV1MeExport', request === skipToken ? 'disabled' : request),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1MeExport(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/me/export', operationId: 'getApiV1MeExport' },
  });
}

export function useGetApiV1MeFeatureFlags<Selected = api.GetApiV1MeFeatureFlagsResponse>(
  request: api.GetApiV1MeFeatureFlagsRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1MeFeatureFlagsResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/me/feature-flags'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1MeFeatureFlags',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1MeFeatureFlags(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/me/feature-flags', operationId: 'getApiV1MeFeatureFlags' },
  });
}

export function useGetApiV1MeFeedback<Selected = api.GetApiV1MeFeedbackResponse>(
  request: api.GetApiV1MeFeedbackRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1MeFeedbackResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/me/feedback'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey('getApiV1MeFeedback', request === skipToken ? 'disabled' : request),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1MeFeedback(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/me/feedback', operationId: 'getApiV1MeFeedback' },
  });
}

export function useGetApiV1MeForecastSettings<Selected = api.GetApiV1MeForecastSettingsResponse>(
  request: api.GetApiV1MeForecastSettingsRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1MeForecastSettingsResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/me/forecast-settings'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1MeForecastSettings',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1MeForecastSettings(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/me/forecast-settings',
      operationId: 'getApiV1MeForecastSettings',
    },
  });
}

export function useGetApiV1MeHistory<Selected = api.GetApiV1MeHistoryResponse>(
  request: api.GetApiV1MeHistoryRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1MeHistoryResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/me/history'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey('getApiV1MeHistory', request === skipToken ? 'disabled' : request),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1MeHistory(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/me/history', operationId: 'getApiV1MeHistory' },
  });
}

export function useGetApiV1MeHouseholds<Selected = api.GetApiV1MeHouseholdsResponse>(
  request: api.GetApiV1MeHouseholdsRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1MeHouseholdsResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/me/households'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey('getApiV1MeHouseholds', request === skipToken ? 'disabled' : request),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1MeHouseholds(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/me/households', operationId: 'getApiV1MeHouseholds' },
  });
}

export function useGetApiV1MeIntegrations<Selected = api.GetApiV1MeIntegrationsResponse>(
  request: api.GetApiV1MeIntegrationsRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1MeIntegrationsResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/me/integrations'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1MeIntegrations',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1MeIntegrations(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/me/integrations', operationId: 'getApiV1MeIntegrations' },
  });
}

export function useGetApiV1MeIntegrationsActionsById<
  Selected = api.GetApiV1MeIntegrationsActionsByIdResponse,
>(
  request: api.GetApiV1MeIntegrationsActionsByIdRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1MeIntegrationsActionsByIdResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/me/integrations/actions/{id}'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1MeIntegrationsActionsById',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1MeIntegrationsActionsById(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/me/integrations/actions/{id}',
      operationId: 'getApiV1MeIntegrationsActionsById',
    },
  });
}

export function useGetApiV1MeIntegrationsHomeassistant<
  Selected = api.GetApiV1MeIntegrationsHomeassistantResponse,
>(
  request: api.GetApiV1MeIntegrationsHomeassistantRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1MeIntegrationsHomeassistantResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/me/integrations/homeassistant'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1MeIntegrationsHomeassistant',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1MeIntegrationsHomeassistant(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/me/integrations/homeassistant',
      operationId: 'getApiV1MeIntegrationsHomeassistant',
    },
  });
}

export function useGetApiV1MeIntegrationsHomeassistantEntities<
  Selected = api.GetApiV1MeIntegrationsHomeassistantEntitiesResponse,
>(
  request: api.GetApiV1MeIntegrationsHomeassistantEntitiesRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<
      api.GetApiV1MeIntegrationsHomeassistantEntitiesResponse,
      HommikApiError,
      Selected
    >,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/me/integrations/homeassistant/entities'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1MeIntegrationsHomeassistantEntities',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1MeIntegrationsHomeassistantEntities(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/me/integrations/homeassistant/entities',
      operationId: 'getApiV1MeIntegrationsHomeassistantEntities',
    },
  });
}

export function useGetApiV1MeIntegrationsIndoor<
  Selected = api.GetApiV1MeIntegrationsIndoorResponse,
>(
  request: api.GetApiV1MeIntegrationsIndoorRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1MeIntegrationsIndoorResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/me/integrations/indoor'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1MeIntegrationsIndoor',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1MeIntegrationsIndoor(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/me/integrations/indoor',
      operationId: 'getApiV1MeIntegrationsIndoor',
    },
  });
}

export function useGetApiV1MeIntegrationsShelly<
  Selected = api.GetApiV1MeIntegrationsShellyResponse,
>(
  request: api.GetApiV1MeIntegrationsShellyRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1MeIntegrationsShellyResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/me/integrations/shelly'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1MeIntegrationsShelly',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1MeIntegrationsShelly(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/me/integrations/shelly',
      operationId: 'getApiV1MeIntegrationsShelly',
    },
  });
}

export function useGetApiV1MeIntegrationsShellyById<
  Selected = api.GetApiV1MeIntegrationsShellyByIdResponse,
>(
  request: api.GetApiV1MeIntegrationsShellyByIdRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1MeIntegrationsShellyByIdResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/me/integrations/shelly/{id}'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1MeIntegrationsShellyById',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1MeIntegrationsShellyById(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/me/integrations/shelly/{id}',
      operationId: 'getApiV1MeIntegrationsShellyById',
    },
  });
}

export function useGetApiV1MeNewsFilters<Selected = api.GetApiV1MeNewsFiltersResponse>(
  request: api.GetApiV1MeNewsFiltersRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1MeNewsFiltersResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/me/news-filters'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1MeNewsFilters',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1MeNewsFilters(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/me/news-filters', operationId: 'getApiV1MeNewsFilters' },
  });
}

export function useGetApiV1MeNotifications<Selected = api.GetApiV1MeNotificationsResponse>(
  request: api.GetApiV1MeNotificationsRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1MeNotificationsResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/me/notifications'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1MeNotifications',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1MeNotifications(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/me/notifications',
      operationId: 'getApiV1MeNotifications',
    },
  });
}

export function useGetApiV1MeParcels<Selected = api.GetApiV1MeParcelsResponse>(
  request: api.GetApiV1MeParcelsRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1MeParcelsResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/me/parcels'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey('getApiV1MeParcels', request === skipToken ? 'disabled' : request),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1MeParcels(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/me/parcels', operationId: 'getApiV1MeParcels' },
  });
}

export function useGetApiV1MePortfolio<Selected = api.GetApiV1MePortfolioResponse>(
  request: api.GetApiV1MePortfolioRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1MePortfolioResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/me/portfolio'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey('getApiV1MePortfolio', request === skipToken ? 'disabled' : request),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1MePortfolio(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/me/portfolio', operationId: 'getApiV1MePortfolio' },
  });
}

export function useGetApiV1MePreferences<Selected = api.GetApiV1MePreferencesResponse>(
  request: api.GetApiV1MePreferencesRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1MePreferencesResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/me/preferences'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1MePreferences',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1MePreferences(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/me/preferences', operationId: 'getApiV1MePreferences' },
  });
}

export function useGetApiV1MePushSettings<Selected = api.GetApiV1MePushSettingsResponse>(
  request: api.GetApiV1MePushSettingsRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1MePushSettingsResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/me/push-settings'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1MePushSettings',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1MePushSettings(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/me/push-settings', operationId: 'getApiV1MePushSettings' },
  });
}

export function useGetApiV1MePushSubscriptions<Selected = api.GetApiV1MePushSubscriptionsResponse>(
  request: api.GetApiV1MePushSubscriptionsRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1MePushSubscriptionsResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/me/push-subscriptions'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1MePushSubscriptions',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1MePushSubscriptions(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/me/push-subscriptions',
      operationId: 'getApiV1MePushSubscriptions',
    },
  });
}

export function useGetApiV1MeRecommendations<Selected = api.GetApiV1MeRecommendationsResponse>(
  request: api.GetApiV1MeRecommendationsRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1MeRecommendationsResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/me/recommendations'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1MeRecommendations',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1MeRecommendations(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/me/recommendations',
      operationId: 'getApiV1MeRecommendations',
    },
  });
}

export function useGetApiV1MeSaved<Selected = api.GetApiV1MeSavedResponse>(
  request: api.GetApiV1MeSavedRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1MeSavedResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/me/saved'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey('getApiV1MeSaved', request === skipToken ? 'disabled' : request),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1MeSaved(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/me/saved', operationId: 'getApiV1MeSaved' },
  });
}

export function useGetApiV1MeStops<Selected = api.GetApiV1MeStopsResponse>(
  request: api.GetApiV1MeStopsRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1MeStopsResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/me/stops'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey('getApiV1MeStops', request === skipToken ? 'disabled' : request),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1MeStops(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/me/stops', operationId: 'getApiV1MeStops' },
  });
}

export function useGetApiV1Nameday<Selected = api.GetApiV1NamedayResponse>(
  request: api.GetApiV1NamedayRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1NamedayResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/nameday'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey('getApiV1Nameday', request === skipToken ? 'disabled' : request),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1Nameday(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/nameday', operationId: 'getApiV1Nameday' },
  });
}

export function useGetApiV1NarrationAudioById<Selected = api.GetApiV1NarrationAudioByIdResponse>(
  request: api.GetApiV1NarrationAudioByIdRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1NarrationAudioByIdResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/narration/audio/{id}'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1NarrationAudioById',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1NarrationAudioById(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/narration/audio/{id}',
      operationId: 'getApiV1NarrationAudioById',
    },
  });
}

export function useGetApiV1News<Selected = api.GetApiV1NewsResponse>(
  request: api.GetApiV1NewsRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1NewsResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/news'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey('getApiV1News', request === skipToken ? 'disabled' : request),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1News(client, { ...request, signal: requestSignal(signal, request.signal) }),
    meta: { hommik: true, path: '/api/v1/news', operationId: 'getApiV1News' },
  });
}

export function useGetApiV1NewsByIdTranslation<Selected = api.GetApiV1NewsByIdTranslationResponse>(
  request: api.GetApiV1NewsByIdTranslationRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1NewsByIdTranslationResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/news/{id}/translation'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1NewsByIdTranslation',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1NewsByIdTranslation(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/news/{id}/translation',
      operationId: 'getApiV1NewsByIdTranslation',
    },
  });
}

export function useGetApiV1NewsSources<Selected = api.GetApiV1NewsSourcesResponse>(
  request: api.GetApiV1NewsSourcesRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1NewsSourcesResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/news/sources'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey('getApiV1NewsSources', request === skipToken ? 'disabled' : request),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1NewsSources(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/news/sources', operationId: 'getApiV1NewsSources' },
  });
}

export function useGetApiV1NewsStories<Selected = api.GetApiV1NewsStoriesResponse>(
  request: api.GetApiV1NewsStoriesRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1NewsStoriesResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/news/stories'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey('getApiV1NewsStories', request === skipToken ? 'disabled' : request),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1NewsStories(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/news/stories', operationId: 'getApiV1NewsStories' },
  });
}

export function useGetApiV1NewsStoriesByIdCoverage<
  Selected = api.GetApiV1NewsStoriesByIdCoverageResponse,
>(
  request: api.GetApiV1NewsStoriesByIdCoverageRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1NewsStoriesByIdCoverageResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/news/stories/{id}/coverage'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1NewsStoriesByIdCoverage',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1NewsStoriesByIdCoverage(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/news/stories/{id}/coverage',
      operationId: 'getApiV1NewsStoriesByIdCoverage',
    },
  });
}

export function useGetApiV1NewsStoriesByIdSummary<
  Selected = api.GetApiV1NewsStoriesByIdSummaryResponse,
>(
  request: api.GetApiV1NewsStoriesByIdSummaryRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1NewsStoriesByIdSummaryResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/news/stories/{id}/summary'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1NewsStoriesByIdSummary',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1NewsStoriesByIdSummary(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/news/stories/{id}/summary',
      operationId: 'getApiV1NewsStoriesByIdSummary',
    },
  });
}

export function useGetApiV1NewsTrending<Selected = api.GetApiV1NewsTrendingResponse>(
  request: api.GetApiV1NewsTrendingRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1NewsTrendingResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/news/trending'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey('getApiV1NewsTrending', request === skipToken ? 'disabled' : request),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1NewsTrending(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/news/trending', operationId: 'getApiV1NewsTrending' },
  });
}

export function useGetApiV1Onboarding<Selected = api.GetApiV1OnboardingResponse>(
  request: api.GetApiV1OnboardingRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1OnboardingResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/onboarding'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey('getApiV1Onboarding', request === skipToken ? 'disabled' : request),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1Onboarding(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/onboarding', operationId: 'getApiV1Onboarding' },
  });
}

export function useGetApiV1ParcelsCarriers<Selected = api.GetApiV1ParcelsCarriersResponse>(
  request: api.GetApiV1ParcelsCarriersRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1ParcelsCarriersResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/parcels/carriers'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1ParcelsCarriers',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1ParcelsCarriers(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/parcels/carriers',
      operationId: 'getApiV1ParcelsCarriers',
    },
  });
}

export function useGetApiV1Presets<Selected = api.GetApiV1PresetsResponse>(
  request: api.GetApiV1PresetsRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1PresetsResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/presets'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey('getApiV1Presets', request === skipToken ? 'disabled' : request),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1Presets(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/presets', operationId: 'getApiV1Presets' },
  });
}

export function useGetApiV1PushKey<Selected = api.GetApiV1PushKeyResponse>(
  request: api.GetApiV1PushKeyRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1PushKeyResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/push/key'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey('getApiV1PushKey', request === skipToken ? 'disabled' : request),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1PushKey(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/push/key', operationId: 'getApiV1PushKey' },
  });
}

export function useGetApiV1ReferenceCoverageRegions<
  Selected = api.GetApiV1ReferenceCoverageRegionsResponse,
>(
  request: api.GetApiV1ReferenceCoverageRegionsRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1ReferenceCoverageRegionsResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/reference/coverage-regions'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1ReferenceCoverageRegions',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1ReferenceCoverageRegions(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/reference/coverage-regions',
      operationId: 'getApiV1ReferenceCoverageRegions',
    },
  });
}

export function useGetApiV1ReferenceOfficialSources<
  Selected = api.GetApiV1ReferenceOfficialSourcesResponse,
>(
  request: api.GetApiV1ReferenceOfficialSourcesRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1ReferenceOfficialSourcesResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/reference/official-sources'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1ReferenceOfficialSources',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1ReferenceOfficialSources(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/reference/official-sources',
      operationId: 'getApiV1ReferenceOfficialSources',
    },
  });
}

export function useGetApiV1Releases<Selected = api.GetApiV1ReleasesResponse>(
  request: api.GetApiV1ReleasesRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1ReleasesResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/releases'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey('getApiV1Releases', request === skipToken ? 'disabled' : request),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1Releases(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/releases', operationId: 'getApiV1Releases' },
  });
}

export function useGetApiV1SByCode<Selected = api.GetApiV1SByCodeResponse>(
  request: api.GetApiV1SByCodeRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1SByCodeResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/s/{code}'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey('getApiV1SByCode', request === skipToken ? 'disabled' : request),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1SByCode(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/s/{code}', operationId: 'getApiV1SByCode' },
  });
}

export function useGetApiV1Search<Selected = api.GetApiV1SearchResponse>(
  request: api.GetApiV1SearchRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1SearchResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/search'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey('getApiV1Search', request === skipToken ? 'disabled' : request),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1Search(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/search', operationId: 'getApiV1Search' },
  });
}

export function useGetApiV1SignalsCentralBanks<Selected = api.GetApiV1SignalsCentralBanksResponse>(
  request: api.GetApiV1SignalsCentralBanksRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1SignalsCentralBanksResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/signals/central-banks'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1SignalsCentralBanks',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1SignalsCentralBanks(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/signals/central-banks',
      operationId: 'getApiV1SignalsCentralBanks',
    },
  });
}

export function useGetApiV1SignalsCommodities<Selected = api.GetApiV1SignalsCommoditiesResponse>(
  request: api.GetApiV1SignalsCommoditiesRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1SignalsCommoditiesResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/signals/commodities'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1SignalsCommodities',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1SignalsCommodities(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/signals/commodities',
      operationId: 'getApiV1SignalsCommodities',
    },
  });
}

export function useGetApiV1SignalsMacro<Selected = api.GetApiV1SignalsMacroResponse>(
  request: api.GetApiV1SignalsMacroRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1SignalsMacroResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/signals/macro'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey('getApiV1SignalsMacro', request === skipToken ? 'disabled' : request),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1SignalsMacro(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/signals/macro', operationId: 'getApiV1SignalsMacro' },
  });
}

export function useGetApiV1SignalsPredictions<Selected = api.GetApiV1SignalsPredictionsResponse>(
  request: api.GetApiV1SignalsPredictionsRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1SignalsPredictionsResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/signals/predictions'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1SignalsPredictions',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1SignalsPredictions(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/signals/predictions',
      operationId: 'getApiV1SignalsPredictions',
    },
  });
}

export { useStream as useGetApiV1Stream } from './react-stream.js';

export function useGetApiV1TimelineSummary<Selected = api.GetApiV1TimelineSummaryResponse>(
  request: api.GetApiV1TimelineSummaryRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1TimelineSummaryResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/timeline/summary'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1TimelineSummary',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1TimelineSummary(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/timeline/summary',
      operationId: 'getApiV1TimelineSummary',
    },
  });
}

export function useGetApiV1TransportAirport<Selected = api.GetApiV1TransportAirportResponse>(
  request: api.GetApiV1TransportAirportRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1TransportAirportResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/transport/airport'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1TransportAirport',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1TransportAirport(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/transport/airport',
      operationId: 'getApiV1TransportAirport',
    },
  });
}

export function useGetApiV1TransportDepartures<Selected = api.GetApiV1TransportDeparturesResponse>(
  request: api.GetApiV1TransportDeparturesRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1TransportDeparturesResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/transport/departures'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1TransportDepartures',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1TransportDepartures(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/transport/departures',
      operationId: 'getApiV1TransportDepartures',
    },
  });
}

export function useGetApiV1TransportFerries<Selected = api.GetApiV1TransportFerriesResponse>(
  request: api.GetApiV1TransportFerriesRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1TransportFerriesResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/transport/ferries'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1TransportFerries',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1TransportFerries(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/transport/ferries',
      operationId: 'getApiV1TransportFerries',
    },
  });
}

export function useGetApiV1TransportRoads<Selected = api.GetApiV1TransportRoadsResponse>(
  request: api.GetApiV1TransportRoadsRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1TransportRoadsResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/transport/roads'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1TransportRoads',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1TransportRoads(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/transport/roads', operationId: 'getApiV1TransportRoads' },
  });
}

export function useGetApiV1TransportStatus<Selected = api.GetApiV1TransportStatusResponse>(
  request: api.GetApiV1TransportStatusRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1TransportStatusResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/transport/status'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1TransportStatus',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1TransportStatus(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/transport/status',
      operationId: 'getApiV1TransportStatus',
    },
  });
}

export function useGetApiV1TransportStops<Selected = api.GetApiV1TransportStopsResponse>(
  request: api.GetApiV1TransportStopsRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1TransportStopsResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/transport/stops'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1TransportStops',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1TransportStops(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/transport/stops', operationId: 'getApiV1TransportStops' },
  });
}

export function useGetApiV1Weather<Selected = api.GetApiV1WeatherResponse>(
  request: api.GetApiV1WeatherRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1WeatherResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/weather'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey('getApiV1Weather', request === skipToken ? 'disabled' : request),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1Weather(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/weather', operationId: 'getApiV1Weather' },
  });
}

export function useGetApiV1WeatherCompare<Selected = api.GetApiV1WeatherCompareResponse>(
  request: api.GetApiV1WeatherCompareRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<api.GetApiV1WeatherCompareResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/weather/compare'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1WeatherCompare',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1WeatherCompare(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/weather/compare', operationId: 'getApiV1WeatherCompare' },
  });
}

export function useGetApiV1WeatherNature<Selected = api.GetApiV1WeatherNatureResponse>(
  request: api.GetApiV1WeatherNatureRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1WeatherNatureResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/weather/nature'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1WeatherNature',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1WeatherNature(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/weather/nature', operationId: 'getApiV1WeatherNature' },
  });
}

export function useGetApiV1WeatherNowcast<Selected = api.GetApiV1WeatherNowcastResponse>(
  request: api.GetApiV1WeatherNowcastRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1WeatherNowcastResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/weather/nowcast'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1WeatherNowcast',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1WeatherNowcast(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/weather/nowcast', operationId: 'getApiV1WeatherNowcast' },
  });
}

export function useGetApiV1WeatherRadar<Selected = api.GetApiV1WeatherRadarResponse>(
  request: api.GetApiV1WeatherRadarRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetApiV1WeatherRadarResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/weather/radar'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey('getApiV1WeatherRadar', request === skipToken ? 'disabled' : request),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1WeatherRadar(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/api/v1/weather/radar', operationId: 'getApiV1WeatherRadar' },
  });
}

export function useGetApiV1WeatherRadarTilesByTimeByZByXByYPng<
  Selected = api.GetApiV1WeatherRadarTilesByTimeByZByXByYPngResponse,
>(
  request: api.GetApiV1WeatherRadarTilesByTimeByZByXByYPngRequest | typeof skipToken,
  options?: Omit<
    UseQueryOptions<
      api.GetApiV1WeatherRadarTilesByTimeByZByXByYPngResponse,
      HommikApiError,
      Selected
    >,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/api/v1/weather/radar/tiles/{time}/{z}/{x}/{y}.png'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey(
      'getApiV1WeatherRadarTilesByTimeByZByXByYPng',
      request === skipToken ? 'disabled' : request,
    ),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getApiV1WeatherRadarTilesByTimeByZByXByYPng(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: {
      hommik: true,
      path: '/api/v1/weather/radar/tiles/{time}/{z}/{x}/{y}.png',
      operationId: 'getApiV1WeatherRadarTilesByTimeByZByXByYPng',
    },
  });
}

export function useGetHealth<Selected = api.GetHealthResponse>(
  request: api.GetHealthRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetHealthResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/health'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey('getHealth', request === skipToken ? 'disabled' : request),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getHealth(client, { ...request, signal: requestSignal(signal, request.signal) }),
    meta: { hommik: true, path: '/health', operationId: 'getHealth' },
  });
}

export function useGetHealthReady<Selected = api.GetHealthReadyResponse>(
  request: api.GetHealthReadyRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetHealthReadyResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/health/ready'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey('getHealthReady', request === skipToken ? 'disabled' : request),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getHealthReady(client, {
              ...request,
              signal: requestSignal(signal, request.signal),
            }),
    meta: { hommik: true, path: '/health/ready', operationId: 'getHealthReady' },
  });
}

export function useGetLive<Selected = api.GetLiveResponse>(
  request: api.GetLiveRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetLiveResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/live'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey('getLive', request === skipToken ? 'disabled' : request),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getLive(client, { ...request, signal: requestSignal(signal, request.signal) }),
    meta: { hommik: true, path: '/live', operationId: 'getLive' },
  });
}

export function useGetMetrics<Selected = api.GetMetricsResponse>(
  request: api.GetMetricsRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetMetricsResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/metrics'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey('getMetrics', request === skipToken ? 'disabled' : request),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getMetrics(client, { ...request, signal: requestSignal(signal, request.signal) }),
    meta: { hommik: true, path: '/metrics', operationId: 'getMetrics' },
  });
}

export function useGetReady<Selected = api.GetReadyResponse>(
  request: api.GetReadyRequest | typeof skipToken = {},
  options?: Omit<
    UseQueryOptions<api.GetReadyResponse, HommikApiError, Selected>,
    'queryFn' | 'queryKey'
  >,
) {
  const client = useHommikClient();
  return useQuery({
    ...queryPolicy('/ready'),
    retry: queryRetry,
    retryDelay: queryRetryDelay,
    refetchIntervalInBackground: false,
    ...options,
    queryKey: client.queryKey('getReady', request === skipToken ? 'disabled' : request),
    queryFn:
      request === skipToken
        ? skipToken
        : ({ signal }) =>
            api.getReady(client, { ...request, signal: requestSignal(signal, request.signal) }),
    meta: { hommik: true, path: '/ready', operationId: 'getReady' },
  });
}

export function usePatchApiV1AdminDeviceReleasesById(
  options?: Omit<
    UseMutationOptions<
      api.PatchApiV1AdminDeviceReleasesByIdResponse,
      HommikApiError,
      api.PatchApiV1AdminDeviceReleasesByIdRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'patchApiV1AdminDeviceReleasesById'],
    mutationFn: (request) => api.patchApiV1AdminDeviceReleasesById(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePatchApiV1AdminExperimentsById(
  options?: Omit<
    UseMutationOptions<
      api.PatchApiV1AdminExperimentsByIdResponse,
      HommikApiError,
      api.PatchApiV1AdminExperimentsByIdRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'patchApiV1AdminExperimentsById'],
    mutationFn: (request) => api.patchApiV1AdminExperimentsById(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePatchApiV1AdminFeedbackById(
  options?: Omit<
    UseMutationOptions<
      api.PatchApiV1AdminFeedbackByIdResponse,
      HommikApiError,
      api.PatchApiV1AdminFeedbackByIdRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'patchApiV1AdminFeedbackById'],
    mutationFn: (request) => api.patchApiV1AdminFeedbackById(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePatchApiV1AdminUsersById(
  options?: Omit<
    UseMutationOptions<
      api.PatchApiV1AdminUsersByIdResponse,
      HommikApiError,
      api.PatchApiV1AdminUsersByIdRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'patchApiV1AdminUsersById'],
    mutationFn: (request) => api.patchApiV1AdminUsersById(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePatchApiV1HouseholdsById(
  options?: Omit<
    UseMutationOptions<
      api.PatchApiV1HouseholdsByIdResponse,
      HommikApiError,
      api.PatchApiV1HouseholdsByIdRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'patchApiV1HouseholdsById'],
    mutationFn: (request) => api.patchApiV1HouseholdsById(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePatchApiV1HouseholdsByIdListsByListId(
  options?: Omit<
    UseMutationOptions<
      api.PatchApiV1HouseholdsByIdListsByListIdResponse,
      HommikApiError,
      api.PatchApiV1HouseholdsByIdListsByListIdRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'patchApiV1HouseholdsByIdListsByListId'],
    mutationFn: (request) => api.patchApiV1HouseholdsByIdListsByListId(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePatchApiV1HouseholdsByIdListsByListIdItemsByItemId(
  options?: Omit<
    UseMutationOptions<
      api.PatchApiV1HouseholdsByIdListsByListIdItemsByItemIdResponse,
      HommikApiError,
      api.PatchApiV1HouseholdsByIdListsByListIdItemsByItemIdRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [
      client.id,
      client.getSnapshot(),
      'patchApiV1HouseholdsByIdListsByListIdItemsByItemId',
    ],
    mutationFn: (request) =>
      api.patchApiV1HouseholdsByIdListsByListIdItemsByItemId(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePatchApiV1HouseholdsByIdNotesByNoteId(
  options?: Omit<
    UseMutationOptions<
      api.PatchApiV1HouseholdsByIdNotesByNoteIdResponse,
      HommikApiError,
      api.PatchApiV1HouseholdsByIdNotesByNoteIdRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'patchApiV1HouseholdsByIdNotesByNoteId'],
    mutationFn: (request) => api.patchApiV1HouseholdsByIdNotesByNoteId(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePatchApiV1HouseholdsByIdRemindersByReminderId(
  options?: Omit<
    UseMutationOptions<
      api.PatchApiV1HouseholdsByIdRemindersByReminderIdResponse,
      HommikApiError,
      api.PatchApiV1HouseholdsByIdRemindersByReminderIdRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'patchApiV1HouseholdsByIdRemindersByReminderId'],
    mutationFn: (request) => api.patchApiV1HouseholdsByIdRemindersByReminderId(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePatchApiV1MeAutomationsById(
  options?: Omit<
    UseMutationOptions<
      api.PatchApiV1MeAutomationsByIdResponse,
      HommikApiError,
      api.PatchApiV1MeAutomationsByIdRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'patchApiV1MeAutomationsById'],
    mutationFn: (request) => api.patchApiV1MeAutomationsById(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePatchApiV1MeCalendarsConnectionsById(
  options?: Omit<
    UseMutationOptions<
      api.PatchApiV1MeCalendarsConnectionsByIdResponse,
      HommikApiError,
      api.PatchApiV1MeCalendarsConnectionsByIdRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'patchApiV1MeCalendarsConnectionsById'],
    mutationFn: (request) => api.patchApiV1MeCalendarsConnectionsById(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePatchApiV1MeDevicesById(
  options?: Omit<
    UseMutationOptions<
      api.PatchApiV1MeDevicesByIdResponse,
      HommikApiError,
      api.PatchApiV1MeDevicesByIdRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'patchApiV1MeDevicesById'],
    mutationFn: (request) => api.patchApiV1MeDevicesById(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePatchApiV1MeNotificationsById(
  options?: Omit<
    UseMutationOptions<
      api.PatchApiV1MeNotificationsByIdResponse,
      HommikApiError,
      api.PatchApiV1MeNotificationsByIdRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'patchApiV1MeNotificationsById'],
    mutationFn: (request) => api.patchApiV1MeNotificationsById(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1AdminBroadcasts(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1AdminBroadcastsResponse,
      HommikApiError,
      api.PostApiV1AdminBroadcastsRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1AdminBroadcasts'],
    mutationFn: (request) => api.postApiV1AdminBroadcasts(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1AdminClassifiersRetrain(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1AdminClassifiersRetrainResponse,
      HommikApiError,
      api.PostApiV1AdminClassifiersRetrainRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1AdminClassifiersRetrain'],
    mutationFn: (request) => api.postApiV1AdminClassifiersRetrain(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1AdminDataQualityAlertsByIdAck(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1AdminDataQualityAlertsByIdAckResponse,
      HommikApiError,
      api.PostApiV1AdminDataQualityAlertsByIdAckRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1AdminDataQualityAlertsByIdAck'],
    mutationFn: (request) => api.postApiV1AdminDataQualityAlertsByIdAck(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1AdminDeviceReleases(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1AdminDeviceReleasesResponse,
      HommikApiError,
      api.PostApiV1AdminDeviceReleasesRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1AdminDeviceReleases'],
    mutationFn: (request) => api.postApiV1AdminDeviceReleases(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1AdminDevicesByIdLogRequests(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1AdminDevicesByIdLogRequestsResponse,
      HommikApiError,
      api.PostApiV1AdminDevicesByIdLogRequestsRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1AdminDevicesByIdLogRequests'],
    mutationFn: (request) => api.postApiV1AdminDevicesByIdLogRequests(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1AdminExperiments(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1AdminExperimentsResponse,
      HommikApiError,
      api.PostApiV1AdminExperimentsRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1AdminExperiments'],
    mutationFn: (request) => api.postApiV1AdminExperiments(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1AdminFeatureFlags(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1AdminFeatureFlagsResponse,
      HommikApiError,
      api.PostApiV1AdminFeatureFlagsRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1AdminFeatureFlags'],
    mutationFn: (request) => api.postApiV1AdminFeatureFlags(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1AdminJobsByNameRuns(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1AdminJobsByNameRunsResponse,
      HommikApiError,
      api.PostApiV1AdminJobsByNameRunsRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1AdminJobsByNameRuns'],
    mutationFn: (request) => api.postApiV1AdminJobsByNameRuns(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1AdminReleases(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1AdminReleasesResponse,
      HommikApiError,
      api.PostApiV1AdminReleasesRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1AdminReleases'],
    mutationFn: (request) => api.postApiV1AdminReleases(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1AdminTariffsComponents(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1AdminTariffsComponentsResponse,
      HommikApiError,
      api.PostApiV1AdminTariffsComponentsRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1AdminTariffsComponents'],
    mutationFn: (request) => api.postApiV1AdminTariffsComponents(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1AdminTariffsNetwork(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1AdminTariffsNetworkResponse,
      HommikApiError,
      api.PostApiV1AdminTariffsNetworkRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1AdminTariffsNetwork'],
    mutationFn: (request) => api.postApiV1AdminTariffsNetwork(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1AnalyticsEvents(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1AnalyticsEventsResponse,
      HommikApiError,
      api.PostApiV1AnalyticsEventsRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1AnalyticsEvents'],
    mutationFn: (request) => api.postApiV1AnalyticsEvents(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1AuthForgot(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1AuthForgotResponse,
      HommikApiError,
      api.PostApiV1AuthForgotRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1AuthForgot'],
    mutationFn: (request) => api.postApiV1AuthForgot(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1AuthLogin(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1AuthLoginResponse,
      HommikApiError,
      api.PostApiV1AuthLoginRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1AuthLogin'],
    mutationFn: (request) => api.postApiV1AuthLogin(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1AuthLogout(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1AuthLogoutResponse,
      HommikApiError,
      api.PostApiV1AuthLogoutRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1AuthLogout'],
    mutationFn: (request) => api.postApiV1AuthLogout(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1AuthRegister(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1AuthRegisterResponse,
      HommikApiError,
      api.PostApiV1AuthRegisterRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1AuthRegister'],
    mutationFn: (request) => api.postApiV1AuthRegister(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1AuthResendVerification(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1AuthResendVerificationResponse,
      HommikApiError,
      api.PostApiV1AuthResendVerificationRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1AuthResendVerification'],
    mutationFn: (request) => api.postApiV1AuthResendVerification(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1AuthReset(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1AuthResetResponse,
      HommikApiError,
      api.PostApiV1AuthResetRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1AuthReset'],
    mutationFn: (request) => api.postApiV1AuthReset(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1AuthVerifyEmail(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1AuthVerifyEmailResponse,
      HommikApiError,
      api.PostApiV1AuthVerifyEmailRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1AuthVerifyEmail'],
    mutationFn: (request) => api.postApiV1AuthVerifyEmail(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1DevicesByIdActions(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1DevicesByIdActionsResponse,
      HommikApiError,
      api.PostApiV1DevicesByIdActionsRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1DevicesByIdActions'],
    mutationFn: (request) => api.postApiV1DevicesByIdActions(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1DevicesByIdActionsByActionIdAck(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1DevicesByIdActionsByActionIdAckResponse,
      HommikApiError,
      api.PostApiV1DevicesByIdActionsByActionIdAckRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1DevicesByIdActionsByActionIdAck'],
    mutationFn: (request) => api.postApiV1DevicesByIdActionsByActionIdAck(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1DevicesByIdAnalyticsEvents(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1DevicesByIdAnalyticsEventsResponse,
      HommikApiError,
      api.PostApiV1DevicesByIdAnalyticsEventsRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1DevicesByIdAnalyticsEvents'],
    mutationFn: (request) => api.postApiV1DevicesByIdAnalyticsEvents(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1DevicesByIdAutomationsByRuleIdOverride(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1DevicesByIdAutomationsByRuleIdOverrideResponse,
      HommikApiError,
      api.PostApiV1DevicesByIdAutomationsByRuleIdOverrideRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [
      client.id,
      client.getSnapshot(),
      'postApiV1DevicesByIdAutomationsByRuleIdOverride',
    ],
    mutationFn: (request) => api.postApiV1DevicesByIdAutomationsByRuleIdOverride(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1DevicesByIdCoverage(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1DevicesByIdCoverageResponse,
      HommikApiError,
      api.PostApiV1DevicesByIdCoverageRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1DevicesByIdCoverage'],
    mutationFn: (request) => api.postApiV1DevicesByIdCoverage(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1DevicesByIdEvents(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1DevicesByIdEventsResponse,
      HommikApiError,
      api.PostApiV1DevicesByIdEventsRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1DevicesByIdEvents'],
    mutationFn: (request) => api.postApiV1DevicesByIdEvents(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1DevicesByIdExperimentsByExperimentIdEvents(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1DevicesByIdExperimentsByExperimentIdEventsResponse,
      HommikApiError,
      api.PostApiV1DevicesByIdExperimentsByExperimentIdEventsRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [
      client.id,
      client.getSnapshot(),
      'postApiV1DevicesByIdExperimentsByExperimentIdEvents',
    ],
    mutationFn: (request) =>
      api.postApiV1DevicesByIdExperimentsByExperimentIdEvents(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1DevicesByIdFeedback(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1DevicesByIdFeedbackResponse,
      HommikApiError,
      api.PostApiV1DevicesByIdFeedbackRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1DevicesByIdFeedback'],
    mutationFn: (request) => api.postApiV1DevicesByIdFeedback(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1DevicesByIdHeartbeat(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1DevicesByIdHeartbeatResponse,
      HommikApiError,
      api.PostApiV1DevicesByIdHeartbeatRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1DevicesByIdHeartbeat'],
    mutationFn: (request) => api.postApiV1DevicesByIdHeartbeat(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1DevicesByIdHomeActions(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1DevicesByIdHomeActionsResponse,
      HommikApiError,
      api.PostApiV1DevicesByIdHomeActionsRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1DevicesByIdHomeActions'],
    mutationFn: (request) => api.postApiV1DevicesByIdHomeActions(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1DevicesByIdHomeCommandsByCommandIdResult(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1DevicesByIdHomeCommandsByCommandIdResultResponse,
      HommikApiError,
      api.PostApiV1DevicesByIdHomeCommandsByCommandIdResultRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [
      client.id,
      client.getSnapshot(),
      'postApiV1DevicesByIdHomeCommandsByCommandIdResult',
    ],
    mutationFn: (request) => api.postApiV1DevicesByIdHomeCommandsByCommandIdResult(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1DevicesByIdHomeCommandsClaim(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1DevicesByIdHomeCommandsClaimResponse,
      HommikApiError,
      api.PostApiV1DevicesByIdHomeCommandsClaimRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1DevicesByIdHomeCommandsClaim'],
    mutationFn: (request) => api.postApiV1DevicesByIdHomeCommandsClaim(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1DevicesByIdHouseholdActions(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1DevicesByIdHouseholdActionsResponse,
      HommikApiError,
      api.PostApiV1DevicesByIdHouseholdActionsRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1DevicesByIdHouseholdActions'],
    mutationFn: (request) => api.postApiV1DevicesByIdHouseholdActions(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1DevicesByIdLogRequestsByRequestIdResult(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1DevicesByIdLogRequestsByRequestIdResultResponse,
      HommikApiError,
      api.PostApiV1DevicesByIdLogRequestsByRequestIdResultRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [
      client.id,
      client.getSnapshot(),
      'postApiV1DevicesByIdLogRequestsByRequestIdResult',
    ],
    mutationFn: (request) => api.postApiV1DevicesByIdLogRequestsByRequestIdResult(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1DevicesByIdNarration(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1DevicesByIdNarrationResponse,
      HommikApiError,
      api.PostApiV1DevicesByIdNarrationRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1DevicesByIdNarration'],
    mutationFn: (request) => api.postApiV1DevicesByIdNarration(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1DevicesByIdReleasesByReleaseIdSeen(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1DevicesByIdReleasesByReleaseIdSeenResponse,
      HommikApiError,
      api.PostApiV1DevicesByIdReleasesByReleaseIdSeenRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1DevicesByIdReleasesByReleaseIdSeen'],
    mutationFn: (request) => api.postApiV1DevicesByIdReleasesByReleaseIdSeen(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1DevicesByIdStorySummary(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1DevicesByIdStorySummaryResponse,
      HommikApiError,
      api.PostApiV1DevicesByIdStorySummaryRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1DevicesByIdStorySummary'],
    mutationFn: (request) => api.postApiV1DevicesByIdStorySummary(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1DevicesByIdTranslations(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1DevicesByIdTranslationsResponse,
      HommikApiError,
      api.PostApiV1DevicesByIdTranslationsRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1DevicesByIdTranslations'],
    mutationFn: (request) => api.postApiV1DevicesByIdTranslations(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1DevicesPair(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1DevicesPairResponse,
      HommikApiError,
      api.PostApiV1DevicesPairRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1DevicesPair'],
    mutationFn: (request) => api.postApiV1DevicesPair(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1DevicesPairingCode(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1DevicesPairingCodeResponse,
      HommikApiError,
      api.PostApiV1DevicesPairingCodeRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1DevicesPairingCode'],
    mutationFn: (request) => api.postApiV1DevicesPairingCode(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1DevicesRegister(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1DevicesRegisterResponse,
      HommikApiError,
      api.PostApiV1DevicesRegisterRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1DevicesRegister'],
    mutationFn: (request) => api.postApiV1DevicesRegister(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1EmailBounces(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1EmailBouncesResponse,
      HommikApiError,
      api.PostApiV1EmailBouncesRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1EmailBounces'],
    mutationFn: (request) => api.postApiV1EmailBounces(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1EmailUnsubscribe(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1EmailUnsubscribeResponse,
      HommikApiError,
      api.PostApiV1EmailUnsubscribeRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1EmailUnsubscribe'],
    mutationFn: (request) => api.postApiV1EmailUnsubscribe(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1HouseholdsByIdInvites(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1HouseholdsByIdInvitesResponse,
      HommikApiError,
      api.PostApiV1HouseholdsByIdInvitesRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1HouseholdsByIdInvites'],
    mutationFn: (request) => api.postApiV1HouseholdsByIdInvites(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1HouseholdsByIdLists(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1HouseholdsByIdListsResponse,
      HommikApiError,
      api.PostApiV1HouseholdsByIdListsRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1HouseholdsByIdLists'],
    mutationFn: (request) => api.postApiV1HouseholdsByIdLists(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1HouseholdsByIdListsByListIdItems(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1HouseholdsByIdListsByListIdItemsResponse,
      HommikApiError,
      api.PostApiV1HouseholdsByIdListsByListIdItemsRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1HouseholdsByIdListsByListIdItems'],
    mutationFn: (request) => api.postApiV1HouseholdsByIdListsByListIdItems(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1HouseholdsByIdNotes(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1HouseholdsByIdNotesResponse,
      HommikApiError,
      api.PostApiV1HouseholdsByIdNotesRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1HouseholdsByIdNotes'],
    mutationFn: (request) => api.postApiV1HouseholdsByIdNotes(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1HouseholdsByIdNoticesByNoticeIdRead(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1HouseholdsByIdNoticesByNoticeIdReadResponse,
      HommikApiError,
      api.PostApiV1HouseholdsByIdNoticesByNoticeIdReadRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1HouseholdsByIdNoticesByNoticeIdRead'],
    mutationFn: (request) => api.postApiV1HouseholdsByIdNoticesByNoticeIdRead(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1HouseholdsByIdReminders(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1HouseholdsByIdRemindersResponse,
      HommikApiError,
      api.PostApiV1HouseholdsByIdRemindersRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1HouseholdsByIdReminders'],
    mutationFn: (request) => api.postApiV1HouseholdsByIdReminders(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1HouseholdsByIdTransfer(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1HouseholdsByIdTransferResponse,
      HommikApiError,
      api.PostApiV1HouseholdsByIdTransferRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1HouseholdsByIdTransfer'],
    mutationFn: (request) => api.postApiV1HouseholdsByIdTransfer(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1MeAlertRules(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1MeAlertRulesResponse,
      HommikApiError,
      api.PostApiV1MeAlertRulesRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1MeAlertRules'],
    mutationFn: (request) => api.postApiV1MeAlertRules(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1MeAlerts(
  options?: Omit<
    UseMutationOptions<api.PostApiV1MeAlertsResponse, HommikApiError, api.PostApiV1MeAlertsRequest>,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1MeAlerts'],
    mutationFn: (request) => api.postApiV1MeAlerts(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1MeAutomations(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1MeAutomationsResponse,
      HommikApiError,
      api.PostApiV1MeAutomationsRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1MeAutomations'],
    mutationFn: (request) => api.postApiV1MeAutomations(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1MeAutomationsByIdOverride(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1MeAutomationsByIdOverrideResponse,
      HommikApiError,
      api.PostApiV1MeAutomationsByIdOverrideRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1MeAutomationsByIdOverride'],
    mutationFn: (request) => api.postApiV1MeAutomationsByIdOverride(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1MeCalendarsConnectionsByIdEvents(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1MeCalendarsConnectionsByIdEventsResponse,
      HommikApiError,
      api.PostApiV1MeCalendarsConnectionsByIdEventsRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1MeCalendarsConnectionsByIdEvents'],
    mutationFn: (request) => api.postApiV1MeCalendarsConnectionsByIdEvents(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1MeCalendarsIcs(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1MeCalendarsIcsResponse,
      HommikApiError,
      api.PostApiV1MeCalendarsIcsRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1MeCalendarsIcs'],
    mutationFn: (request) => api.postApiV1MeCalendarsIcs(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1MeCalendarsOauthByProviderComplete(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1MeCalendarsOauthByProviderCompleteResponse,
      HommikApiError,
      api.PostApiV1MeCalendarsOauthByProviderCompleteRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1MeCalendarsOauthByProviderComplete'],
    mutationFn: (request) => api.postApiV1MeCalendarsOauthByProviderComplete(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1MeCalendarsOauthByProviderStart(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1MeCalendarsOauthByProviderStartResponse,
      HommikApiError,
      api.PostApiV1MeCalendarsOauthByProviderStartRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1MeCalendarsOauthByProviderStart'],
    mutationFn: (request) => api.postApiV1MeCalendarsOauthByProviderStart(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1MeDevicesByIdLogConsents(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1MeDevicesByIdLogConsentsResponse,
      HommikApiError,
      api.PostApiV1MeDevicesByIdLogConsentsRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1MeDevicesByIdLogConsents'],
    mutationFn: (request) => api.postApiV1MeDevicesByIdLogConsents(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1MeExperimentsByIdEvents(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1MeExperimentsByIdEventsResponse,
      HommikApiError,
      api.PostApiV1MeExperimentsByIdEventsRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1MeExperimentsByIdEvents'],
    mutationFn: (request) => api.postApiV1MeExperimentsByIdEvents(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1MeFeedback(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1MeFeedbackResponse,
      HommikApiError,
      api.PostApiV1MeFeedbackRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1MeFeedback'],
    mutationFn: (request) => api.postApiV1MeFeedback(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1MeHistory(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1MeHistoryResponse,
      HommikApiError,
      api.PostApiV1MeHistoryRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1MeHistory'],
    mutationFn: (request) => api.postApiV1MeHistory(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1MeHouseholdInvitesAccept(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1MeHouseholdInvitesAcceptResponse,
      HommikApiError,
      api.PostApiV1MeHouseholdInvitesAcceptRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1MeHouseholdInvitesAccept'],
    mutationFn: (request) => api.postApiV1MeHouseholdInvitesAccept(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1MeHouseholds(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1MeHouseholdsResponse,
      HommikApiError,
      api.PostApiV1MeHouseholdsRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1MeHouseholds'],
    mutationFn: (request) => api.postApiV1MeHouseholds(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1MeIntegrationsHomeassistantServices(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1MeIntegrationsHomeassistantServicesResponse,
      HommikApiError,
      api.PostApiV1MeIntegrationsHomeassistantServicesRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1MeIntegrationsHomeassistantServices'],
    mutationFn: (request) => api.postApiV1MeIntegrationsHomeassistantServices(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1MeIntegrationsShelly(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1MeIntegrationsShellyResponse,
      HommikApiError,
      api.PostApiV1MeIntegrationsShellyRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1MeIntegrationsShelly'],
    mutationFn: (request) => api.postApiV1MeIntegrationsShelly(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1MeIntegrationsShellyByIdSwitch(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1MeIntegrationsShellyByIdSwitchResponse,
      HommikApiError,
      api.PostApiV1MeIntegrationsShellyByIdSwitchRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1MeIntegrationsShellyByIdSwitch'],
    mutationFn: (request) => api.postApiV1MeIntegrationsShellyByIdSwitch(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1MeIntegrationsShellyDiscover(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1MeIntegrationsShellyDiscoverResponse,
      HommikApiError,
      api.PostApiV1MeIntegrationsShellyDiscoverRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1MeIntegrationsShellyDiscover'],
    mutationFn: (request) => api.postApiV1MeIntegrationsShellyDiscover(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1MeNewsFilters(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1MeNewsFiltersResponse,
      HommikApiError,
      api.PostApiV1MeNewsFiltersRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1MeNewsFilters'],
    mutationFn: (request) => api.postApiV1MeNewsFilters(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1MeNotificationsByIdRead(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1MeNotificationsByIdReadResponse,
      HommikApiError,
      api.PostApiV1MeNotificationsByIdReadRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1MeNotificationsByIdRead'],
    mutationFn: (request) => api.postApiV1MeNotificationsByIdRead(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1MeParcels(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1MeParcelsResponse,
      HommikApiError,
      api.PostApiV1MeParcelsRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1MeParcels'],
    mutationFn: (request) => api.postApiV1MeParcels(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1MePortfolio(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1MePortfolioResponse,
      HommikApiError,
      api.PostApiV1MePortfolioRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1MePortfolio'],
    mutationFn: (request) => api.postApiV1MePortfolio(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1MePushSubscriptions(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1MePushSubscriptionsResponse,
      HommikApiError,
      api.PostApiV1MePushSubscriptionsRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1MePushSubscriptions'],
    mutationFn: (request) => api.postApiV1MePushSubscriptions(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1MeSaved(
  options?: Omit<
    UseMutationOptions<api.PostApiV1MeSavedResponse, HommikApiError, api.PostApiV1MeSavedRequest>,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1MeSaved'],
    mutationFn: (request) => api.postApiV1MeSaved(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1MeStops(
  options?: Omit<
    UseMutationOptions<api.PostApiV1MeStopsResponse, HommikApiError, api.PostApiV1MeStopsRequest>,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1MeStops'],
    mutationFn: (request) => api.postApiV1MeStops(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1NewsTranslations(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1NewsTranslationsResponse,
      HommikApiError,
      api.PostApiV1NewsTranslationsRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1NewsTranslations'],
    mutationFn: (request) => api.postApiV1NewsTranslations(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1OnboardingComplete(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1OnboardingCompleteResponse,
      HommikApiError,
      api.PostApiV1OnboardingCompleteRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1OnboardingComplete'],
    mutationFn: (request) => api.postApiV1OnboardingComplete(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1OnboardingPreview(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1OnboardingPreviewResponse,
      HommikApiError,
      api.PostApiV1OnboardingPreviewRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1OnboardingPreview'],
    mutationFn: (request) => api.postApiV1OnboardingPreview(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePostApiV1OnboardingSkip(
  options?: Omit<
    UseMutationOptions<
      api.PostApiV1OnboardingSkipResponse,
      HommikApiError,
      api.PostApiV1OnboardingSkipRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'postApiV1OnboardingSkip'],
    mutationFn: (request) => api.postApiV1OnboardingSkip(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePutApiV1AdminCuratedStoriesByStoryId(
  options?: Omit<
    UseMutationOptions<
      api.PutApiV1AdminCuratedStoriesByStoryIdResponse,
      HommikApiError,
      api.PutApiV1AdminCuratedStoriesByStoryIdRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'putApiV1AdminCuratedStoriesByStoryId'],
    mutationFn: (request) => api.putApiV1AdminCuratedStoriesByStoryId(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePutApiV1AdminFeatureFlagsById(
  options?: Omit<
    UseMutationOptions<
      api.PutApiV1AdminFeatureFlagsByIdResponse,
      HommikApiError,
      api.PutApiV1AdminFeatureFlagsByIdRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'putApiV1AdminFeatureFlagsById'],
    mutationFn: (request) => api.putApiV1AdminFeatureFlagsById(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePutApiV1AdminFeedbackByIdLabel(
  options?: Omit<
    UseMutationOptions<
      api.PutApiV1AdminFeedbackByIdLabelResponse,
      HommikApiError,
      api.PutApiV1AdminFeedbackByIdLabelRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'putApiV1AdminFeedbackByIdLabel'],
    mutationFn: (request) => api.putApiV1AdminFeedbackByIdLabel(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePutApiV1DevicesByIdDisplaySettings(
  options?: Omit<
    UseMutationOptions<
      api.PutApiV1DevicesByIdDisplaySettingsResponse,
      HommikApiError,
      api.PutApiV1DevicesByIdDisplaySettingsRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'putApiV1DevicesByIdDisplaySettings'],
    mutationFn: (request) => api.putApiV1DevicesByIdDisplaySettings(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePutApiV1HouseholdsByIdDevicesByDeviceId(
  options?: Omit<
    UseMutationOptions<
      api.PutApiV1HouseholdsByIdDevicesByDeviceIdResponse,
      HommikApiError,
      api.PutApiV1HouseholdsByIdDevicesByDeviceIdRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'putApiV1HouseholdsByIdDevicesByDeviceId'],
    mutationFn: (request) => api.putApiV1HouseholdsByIdDevicesByDeviceId(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePutApiV1MeAlertRules(
  options?: Omit<
    UseMutationOptions<
      api.PutApiV1MeAlertRulesResponse,
      HommikApiError,
      api.PutApiV1MeAlertRulesRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'putApiV1MeAlertRules'],
    mutationFn: (request) => api.putApiV1MeAlertRules(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePutApiV1MeAlertRulesById(
  options?: Omit<
    UseMutationOptions<
      api.PutApiV1MeAlertRulesByIdResponse,
      HommikApiError,
      api.PutApiV1MeAlertRulesByIdRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'putApiV1MeAlertRulesById'],
    mutationFn: (request) => api.putApiV1MeAlertRulesById(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePutApiV1MeAnalyticsSettings(
  options?: Omit<
    UseMutationOptions<
      api.PutApiV1MeAnalyticsSettingsResponse,
      HommikApiError,
      api.PutApiV1MeAnalyticsSettingsRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'putApiV1MeAnalyticsSettings'],
    mutationFn: (request) => api.putApiV1MeAnalyticsSettings(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePutApiV1MeEmailSettings(
  options?: Omit<
    UseMutationOptions<
      api.PutApiV1MeEmailSettingsResponse,
      HommikApiError,
      api.PutApiV1MeEmailSettingsRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'putApiV1MeEmailSettings'],
    mutationFn: (request) => api.putApiV1MeEmailSettings(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePutApiV1MeEnergySettings(
  options?: Omit<
    UseMutationOptions<
      api.PutApiV1MeEnergySettingsResponse,
      HommikApiError,
      api.PutApiV1MeEnergySettingsRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'putApiV1MeEnergySettings'],
    mutationFn: (request) => api.putApiV1MeEnergySettings(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePutApiV1MeForecastSettings(
  options?: Omit<
    UseMutationOptions<
      api.PutApiV1MeForecastSettingsResponse,
      HommikApiError,
      api.PutApiV1MeForecastSettingsRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'putApiV1MeForecastSettings'],
    mutationFn: (request) => api.putApiV1MeForecastSettings(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePutApiV1MeIntegrationsHomeassistant(
  options?: Omit<
    UseMutationOptions<
      api.PutApiV1MeIntegrationsHomeassistantResponse,
      HommikApiError,
      api.PutApiV1MeIntegrationsHomeassistantRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'putApiV1MeIntegrationsHomeassistant'],
    mutationFn: (request) => api.putApiV1MeIntegrationsHomeassistant(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePutApiV1MePortfolioById(
  options?: Omit<
    UseMutationOptions<
      api.PutApiV1MePortfolioByIdResponse,
      HommikApiError,
      api.PutApiV1MePortfolioByIdRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'putApiV1MePortfolioById'],
    mutationFn: (request) => api.putApiV1MePortfolioById(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePutApiV1MePreferences(
  options?: Omit<
    UseMutationOptions<
      api.PutApiV1MePreferencesResponse,
      HommikApiError,
      api.PutApiV1MePreferencesRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'putApiV1MePreferences'],
    mutationFn: (request) => api.putApiV1MePreferences(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePutApiV1MePushSettings(
  options?: Omit<
    UseMutationOptions<
      api.PutApiV1MePushSettingsResponse,
      HommikApiError,
      api.PutApiV1MePushSettingsRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'putApiV1MePushSettings'],
    mutationFn: (request) => api.putApiV1MePushSettings(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export function usePutApiV1OnboardingStepsByStepId(
  options?: Omit<
    UseMutationOptions<
      api.PutApiV1OnboardingStepsByStepIdResponse,
      HommikApiError,
      api.PutApiV1OnboardingStepsByStepIdRequest
    >,
    'mutationFn' | 'mutationKey'
  >,
) {
  const client = useHommikClient(),
    cache = useQueryClient();
  return useMutation({
    retry: false,
    gcTime: 0,
    ...options,
    mutationKey: [client.id, client.getSnapshot(), 'putApiV1OnboardingStepsByStepId'],
    mutationFn: (request) => api.putApiV1OnboardingStepsByStepId(client, request),
    onSuccess: (...args) => {
      void cache.invalidateQueries({ queryKey: [client.id] });
      return options?.onSuccess?.(...args);
    },
  });
}

export const useNews = useGetApiV1News;

export const useElectricity = useGetApiV1Electricity;

export const useWeather = useGetApiV1Weather;

export const useMarkets = useGetApiV1Markets;

export const useCurrency = useGetApiV1Currency;

export const useDashboard = useGetApiV1Dashboard;

export const useEvents = useGetApiV1Events;

export const useAuthMe = useGetApiV1AuthMe;

export const usePreferences = useGetApiV1MePreferences;

export const useNotifications = useGetApiV1MeNotifications;

export const useLogin = usePostApiV1AuthLogin;

export const useLogout = usePostApiV1AuthLogout;

export const useRegister = usePostApiV1AuthRegister;
