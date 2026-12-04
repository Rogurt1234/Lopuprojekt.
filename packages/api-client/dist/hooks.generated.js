// Generated from backend/openapi.json; run npm run client:generate.
import { skipToken, useQuery, useMutation, useQueryClient, } from '@tanstack/react-query';
import { useHommikClient } from './react-context.js';
import { queryPolicy, queryRetry, queryRetryDelay } from './policies.js';
import { requestSignal } from './client.js';
import * as api from './operations.generated.js';
export function useDeleteApiV1AdminBroadcastsById(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function useDeleteApiV1AdminCuratedStoriesByStoryId(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function useDeleteApiV1AdminEmailSuppressionsById(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function useDeleteApiV1AdminFeatureFlagsById(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function useDeleteApiV1HouseholdsById(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function useDeleteApiV1HouseholdsByIdDevicesByDeviceId(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function useDeleteApiV1HouseholdsByIdInvitesByInviteId(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function useDeleteApiV1HouseholdsByIdListsByListId(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function useDeleteApiV1HouseholdsByIdListsByListIdItemsByItemId(options) {
    const client = useHommikClient(), cache = useQueryClient();
    return useMutation({
        retry: false,
        gcTime: 0,
        ...options,
        mutationKey: [
            client.id,
            client.getSnapshot(),
            'deleteApiV1HouseholdsByIdListsByListIdItemsByItemId',
        ],
        mutationFn: (request) => api.deleteApiV1HouseholdsByIdListsByListIdItemsByItemId(client, request),
        onSuccess: (...args) => {
            void cache.invalidateQueries({ queryKey: [client.id] });
            return options?.onSuccess?.(...args);
        },
    });
}
export function useDeleteApiV1HouseholdsByIdMembersByUserId(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function useDeleteApiV1HouseholdsByIdNotesByNoteId(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function useDeleteApiV1HouseholdsByIdRemindersByReminderId(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function useDeleteApiV1Me(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function useDeleteApiV1MeAlertRules(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function useDeleteApiV1MeAlertRulesById(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function useDeleteApiV1MeAlertsById(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function useDeleteApiV1MeAutomationsById(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function useDeleteApiV1MeCalendarsConnectionsById(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function useDeleteApiV1MeDevicesById(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function useDeleteApiV1MeDevicesByIdLogConsentsByConsentId(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function useDeleteApiV1MeHistory(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function useDeleteApiV1MeIntegrationsHomeassistant(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function useDeleteApiV1MeIntegrationsShellyById(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function useDeleteApiV1MeNewsFiltersById(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function useDeleteApiV1MeParcelsById(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function useDeleteApiV1MePortfolioById(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function useDeleteApiV1MePushSubscriptionsById(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function useDeleteApiV1MeSavedByArticleId(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function useDeleteApiV1MeStopsByStopId(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function useGetApiOpenapiJson(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/openapi.json'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiOpenapiJson', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiOpenapiJson(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/openapi.json', operationId: 'getApiOpenapiJson' },
    });
}
export function useGetApiV1AdminAnalytics(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/admin/analytics'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1AdminAnalytics', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1AdminAnalytics(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/admin/analytics', operationId: 'getApiV1AdminAnalytics' },
    });
}
export function useGetApiV1AdminAuditLog(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/admin/audit-log'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1AdminAuditLog', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1AdminAuditLog(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/admin/audit-log', operationId: 'getApiV1AdminAuditLog' },
    });
}
export function useGetApiV1AdminBroadcasts(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/admin/broadcasts'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1AdminBroadcasts', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1AdminBroadcasts(client, {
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
export function useGetApiV1AdminClassifierExamples(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/admin/classifier-examples'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1AdminClassifierExamples', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1AdminClassifierExamples(client, {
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
export function useGetApiV1AdminClassifiersAccuracy(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/admin/classifiers/accuracy'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1AdminClassifiersAccuracy', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1AdminClassifiersAccuracy(client, {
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
export function useGetApiV1AdminClassifiersStatus(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/admin/classifiers/status'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1AdminClassifiersStatus', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1AdminClassifiersStatus(client, {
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
export function useGetApiV1AdminCuratedStories(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/admin/curated-stories'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1AdminCuratedStories', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1AdminCuratedStories(client, {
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
export function useGetApiV1AdminDataQuality(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/admin/data-quality'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1AdminDataQuality', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1AdminDataQuality(client, {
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
export function useGetApiV1AdminDataQualityAlerts(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/admin/data-quality/alerts'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1AdminDataQualityAlerts', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1AdminDataQualityAlerts(client, {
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
export function useGetApiV1AdminDataSources(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/admin/data-sources'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1AdminDataSources', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1AdminDataSources(client, {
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
export function useGetApiV1AdminDeadLetters(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/admin/dead-letters'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1AdminDeadLetters', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1AdminDeadLetters(client, {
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
export function useGetApiV1AdminDeviceReleases(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/admin/device-releases'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1AdminDeviceReleases', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1AdminDeviceReleases(client, {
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
export function useGetApiV1AdminDevices(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/admin/devices'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1AdminDevices', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1AdminDevices(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/admin/devices', operationId: 'getApiV1AdminDevices' },
    });
}
export function useGetApiV1AdminDevicesById(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/admin/devices/{id}'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1AdminDevicesById', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1AdminDevicesById(client, {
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
export function useGetApiV1AdminDevicesByIdLogRequests(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/admin/devices/{id}/log-requests'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1AdminDevicesByIdLogRequests', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1AdminDevicesByIdLogRequests(client, {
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
export function useGetApiV1AdminDevicesByIdLogRequestsByRequestId(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/admin/devices/{id}/log-requests/{requestId}'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1AdminDevicesByIdLogRequestsByRequestId', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1AdminDevicesByIdLogRequestsByRequestId(client, {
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
export function useGetApiV1AdminEmailDeliveries(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/admin/email/deliveries'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1AdminEmailDeliveries', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1AdminEmailDeliveries(client, {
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
export function useGetApiV1AdminEmailSuppressions(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/admin/email/suppressions'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1AdminEmailSuppressions', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1AdminEmailSuppressions(client, {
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
export function useGetApiV1AdminExperiments(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/admin/experiments'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1AdminExperiments', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1AdminExperiments(client, {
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
export function useGetApiV1AdminExperimentsByIdResults(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/admin/experiments/{id}/results'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1AdminExperimentsByIdResults', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1AdminExperimentsByIdResults(client, {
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
export function useGetApiV1AdminFeatureFlags(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/admin/feature-flags'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1AdminFeatureFlags', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1AdminFeatureFlags(client, {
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
export function useGetApiV1AdminFeatureFlagsCatalog(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/admin/feature-flags/catalog'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1AdminFeatureFlagsCatalog', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1AdminFeatureFlagsCatalog(client, {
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
export function useGetApiV1AdminFeatureFlagsEvaluate(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/admin/feature-flags/evaluate'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1AdminFeatureFlagsEvaluate', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1AdminFeatureFlagsEvaluate(client, {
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
export function useGetApiV1AdminFeedback(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/admin/feedback'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1AdminFeedback', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1AdminFeedback(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/admin/feedback', operationId: 'getApiV1AdminFeedback' },
    });
}
export function useGetApiV1AdminFeeds(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/admin/feeds'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1AdminFeeds', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1AdminFeeds(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/admin/feeds', operationId: 'getApiV1AdminFeeds' },
    });
}
export function useGetApiV1AdminForecast(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/admin/forecast'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1AdminForecast', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1AdminForecast(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/admin/forecast', operationId: 'getApiV1AdminForecast' },
    });
}
export function useGetApiV1AdminJobCatalog(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/admin/job-catalog'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1AdminJobCatalog', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1AdminJobCatalog(client, {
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
export function useGetApiV1AdminJobRequests(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/admin/job-requests'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1AdminJobRequests', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1AdminJobRequests(client, {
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
export function useGetApiV1AdminJobs(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/admin/jobs'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1AdminJobs', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1AdminJobs(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/admin/jobs', operationId: 'getApiV1AdminJobs' },
    });
}
export function useGetApiV1AdminStatus(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/admin/status'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1AdminStatus', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1AdminStatus(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/admin/status', operationId: 'getApiV1AdminStatus' },
    });
}
export function useGetApiV1AdminUsers(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/admin/users'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1AdminUsers', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1AdminUsers(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/admin/users', operationId: 'getApiV1AdminUsers' },
    });
}
export function useGetApiV1AuthMe(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/auth/me'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1AuthMe', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1AuthMe(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/auth/me', operationId: 'getApiV1AuthMe' },
    });
}
export function useGetApiV1BalticGrid(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/baltic/grid'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1BalticGrid', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1BalticGrid(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/baltic/grid', operationId: 'getApiV1BalticGrid' },
    });
}
export function useGetApiV1BalticIncidents(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/baltic/incidents'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1BalticIncidents', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1BalticIncidents(client, {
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
export function useGetApiV1BalticInterconnectors(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/baltic/interconnectors'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1BalticInterconnectors', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1BalticInterconnectors(client, {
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
export function useGetApiV1BalticShips(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/baltic/ships'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1BalticShips', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1BalticShips(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/baltic/ships', operationId: 'getApiV1BalticShips' },
    });
}
export function useGetApiV1CalendarHolidays(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/calendar/holidays'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1CalendarHolidays', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1CalendarHolidays(client, {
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
export function useGetApiV1CalendarToday(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/calendar/today'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1CalendarToday', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1CalendarToday(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/calendar/today', operationId: 'getApiV1CalendarToday' },
    });
}
export function useGetApiV1CatalogEnergy(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/catalog/energy'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1CatalogEnergy', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1CatalogEnergy(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/catalog/energy', operationId: 'getApiV1CatalogEnergy' },
    });
}
export function useGetApiV1CatalogFeatures(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/catalog/features'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1CatalogFeatures', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1CatalogFeatures(client, {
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
export function useGetApiV1CatalogI18n(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/catalog/i18n'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1CatalogI18n', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1CatalogI18n(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/catalog/i18n', operationId: 'getApiV1CatalogI18n' },
    });
}
export function useGetApiV1CatalogMap(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/catalog/map'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1CatalogMap', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1CatalogMap(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/catalog/map', operationId: 'getApiV1CatalogMap' },
    });
}
export function useGetApiV1CatalogMarketsPresets(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/catalog/markets/presets'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1CatalogMarketsPresets', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1CatalogMarketsPresets(client, {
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
export function useGetApiV1CatalogNews(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/catalog/news'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1CatalogNews', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1CatalogNews(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/catalog/news', operationId: 'getApiV1CatalogNews' },
    });
}
export function useGetApiV1Chokepoints(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/chokepoints'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1Chokepoints', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1Chokepoints(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/chokepoints', operationId: 'getApiV1Chokepoints' },
    });
}
export function useGetApiV1Cities(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/cities'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1Cities', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1Cities(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/cities', operationId: 'getApiV1Cities' },
    });
}
export function useGetApiV1CitiesNearest(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/cities/nearest'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1CitiesNearest', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1CitiesNearest(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/cities/nearest', operationId: 'getApiV1CitiesNearest' },
    });
}
export function useGetApiV1CountriesByIso2(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/countries/{iso2}'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1CountriesByIso2', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1CountriesByIso2(client, {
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
export function useGetApiV1CountriesByIso2Timeline(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/countries/{iso2}/timeline'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1CountriesByIso2Timeline', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1CountriesByIso2Timeline(client, {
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
export function useGetApiV1Currency(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/currency'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1Currency', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1Currency(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/currency', operationId: 'getApiV1Currency' },
    });
}
export function useGetApiV1CurrencyConvert(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/currency/convert'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1CurrencyConvert', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1CurrencyConvert(client, {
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
export function useGetApiV1CurrencyHistory(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/currency/history'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1CurrencyHistory', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1CurrencyHistory(client, {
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
export function useGetApiV1Dashboard(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/dashboard'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1Dashboard', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1Dashboard(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/dashboard', operationId: 'getApiV1Dashboard' },
    });
}
export function useGetApiV1DevicesByIdActions(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/devices/{id}/actions'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1DevicesByIdActions', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1DevicesByIdActions(client, {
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
export function useGetApiV1DevicesByIdAgenda(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/devices/{id}/agenda'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1DevicesByIdAgenda', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1DevicesByIdAgenda(client, {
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
export function useGetApiV1DevicesByIdAnalyticsSettings(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/devices/{id}/analytics-settings'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1DevicesByIdAnalyticsSettings', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1DevicesByIdAnalyticsSettings(client, {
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
export function useGetApiV1DevicesByIdBroadcasts(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/devices/{id}/broadcasts'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1DevicesByIdBroadcasts', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1DevicesByIdBroadcasts(client, {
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
export function useGetApiV1DevicesByIdDisplaySettings(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/devices/{id}/display-settings'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1DevicesByIdDisplaySettings', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1DevicesByIdDisplaySettings(client, {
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
export function useGetApiV1DevicesByIdExperiments(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/devices/{id}/experiments'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1DevicesByIdExperiments', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1DevicesByIdExperiments(client, {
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
export function useGetApiV1DevicesByIdFeatureFlags(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/devices/{id}/feature-flags'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1DevicesByIdFeatureFlags', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1DevicesByIdFeatureFlags(client, {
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
export function useGetApiV1DevicesByIdFeed(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/devices/{id}/feed'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1DevicesByIdFeed', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1DevicesByIdFeed(client, {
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
export function useGetApiV1DevicesByIdHome(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/devices/{id}/home'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1DevicesByIdHome', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1DevicesByIdHome(client, {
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
export function useGetApiV1DevicesByIdHousehold(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/devices/{id}/household'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1DevicesByIdHousehold', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1DevicesByIdHousehold(client, {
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
export function useGetApiV1DevicesByIdLogRequests(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/devices/{id}/log-requests'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1DevicesByIdLogRequests', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1DevicesByIdLogRequests(client, {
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
export function useGetApiV1DevicesByIdReleases(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/devices/{id}/releases'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1DevicesByIdReleases', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1DevicesByIdReleases(client, {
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
export function useGetApiV1DevicesByIdStatus(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/devices/{id}/status'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1DevicesByIdStatus', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1DevicesByIdStatus(client, {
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
export function useGetApiV1DevicesByIdUpdate(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/devices/{id}/update'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1DevicesByIdUpdate', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1DevicesByIdUpdate(client, {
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
export function useGetApiV1Electricity(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/electricity'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1Electricity', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1Electricity(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/electricity', operationId: 'getApiV1Electricity' },
    });
}
export function useGetApiV1ElectricityAppliances(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/electricity/appliances'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1ElectricityAppliances', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1ElectricityAppliances(client, {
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
export function useGetApiV1ElectricityCost(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/electricity/cost'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1ElectricityCost', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1ElectricityCost(client, {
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
export function useGetApiV1ElectricityForecast(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/electricity/forecast'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1ElectricityForecast', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1ElectricityForecast(client, {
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
export function useGetApiV1ElectricityForecastAccuracy(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/electricity/forecast/accuracy'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1ElectricityForecastAccuracy', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1ElectricityForecastAccuracy(client, {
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
export function useGetApiV1ElectricityForecastBestDays(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/electricity/forecast/best-days'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1ElectricityForecastBestDays', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1ElectricityForecastBestDays(client, {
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
export function useGetApiV1ElectricityForecastSummary(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/electricity/forecast/summary'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1ElectricityForecastSummary', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1ElectricityForecastSummary(client, {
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
export function useGetApiV1ElectricityMonthlyEstimate(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/electricity/monthly-estimate'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1ElectricityMonthlyEstimate', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1ElectricityMonthlyEstimate(client, {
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
export function useGetApiV1ElectricityStats(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/electricity/stats'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1ElectricityStats', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1ElectricityStats(client, {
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
export function useGetApiV1ElectricityTariffs(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/electricity/tariffs'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1ElectricityTariffs', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1ElectricityTariffs(client, {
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
export function useGetApiV1ElectricityWindow(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/electricity/window'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1ElectricityWindow', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1ElectricityWindow(client, {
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
export function useGetApiV1EmailUnsubscribe(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/email/unsubscribe'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1EmailUnsubscribe', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1EmailUnsubscribe(client, {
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
export function useGetApiV1Events(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/events'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1Events', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1Events(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/events', operationId: 'getApiV1Events' },
    });
}
export function useGetApiV1EventsByIdBriefing(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/events/{id}/briefing'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1EventsByIdBriefing', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1EventsByIdBriefing(client, {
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
export function useGetApiV1EventsByIdBriefingAudio(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/events/{id}/briefing/audio'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1EventsByIdBriefingAudio', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1EventsByIdBriefingAudio(client, {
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
export function useGetApiV1Health(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/health'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1Health', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1Health(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/health', operationId: 'getApiV1Health' },
    });
}
export function useGetApiV1HouseholdsById(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/households/{id}'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1HouseholdsById', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1HouseholdsById(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/households/{id}', operationId: 'getApiV1HouseholdsById' },
    });
}
export function useGetApiV1HouseholdsByIdInvites(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/households/{id}/invites'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1HouseholdsByIdInvites', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1HouseholdsByIdInvites(client, {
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
export function useGetApiV1HouseholdsByIdSpace(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/households/{id}/space'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1HouseholdsByIdSpace', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1HouseholdsByIdSpace(client, {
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
export function useGetApiV1Layers(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/layers'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1Layers', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1Layers(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/layers', operationId: 'getApiV1Layers' },
    });
}
export function useGetApiV1LayersById(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/layers/{id}'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1LayersById', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1LayersById(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/layers/{id}', operationId: 'getApiV1LayersById' },
    });
}
export function useGetApiV1MapBasemap(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/map/basemap'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1MapBasemap', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1MapBasemap(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/map/basemap', operationId: 'getApiV1MapBasemap' },
    });
}
export function useGetApiV1MapStyleJson(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/map/style.json'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1MapStyleJson', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1MapStyleJson(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/map/style.json', operationId: 'getApiV1MapStyleJson' },
    });
}
export function useGetApiV1MapTilesByZByXByYMvt(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/map/tiles/{z}/{x}/{y}.mvt'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1MapTilesByZByXByYMvt', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1MapTilesByZByXByYMvt(client, {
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
export function useGetApiV1MapWorldPmtiles(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/map/world.pmtiles'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1MapWorldPmtiles', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1MapWorldPmtiles(client, {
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
export function useGetApiV1Markets(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/markets'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1Markets', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1Markets(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/markets', operationId: 'getApiV1Markets' },
    });
}
export function useGetApiV1MarketsBySymbol(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/markets/{symbol}'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1MarketsBySymbol', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1MarketsBySymbol(client, {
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
export function useGetApiV1MarketsBySymbolCandles(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/markets/{symbol}/candles'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1MarketsBySymbolCandles', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1MarketsBySymbolCandles(client, {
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
export function useGetApiV1MarketsBySymbolNews(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/markets/{symbol}/news'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1MarketsBySymbolNews', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1MarketsBySymbolNews(client, {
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
export function useGetApiV1MarketsBySymbolProfile(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/markets/{symbol}/profile'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1MarketsBySymbolProfile', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1MarketsBySymbolProfile(client, {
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
export function useGetApiV1MarketsCompare(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/markets/compare'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1MarketsCompare', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1MarketsCompare(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/markets/compare', operationId: 'getApiV1MarketsCompare' },
    });
}
export function useGetApiV1MarketsHeatmap(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/markets/heatmap'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1MarketsHeatmap', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1MarketsHeatmap(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/markets/heatmap', operationId: 'getApiV1MarketsHeatmap' },
    });
}
export function useGetApiV1MarketsMovers(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/markets/movers'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1MarketsMovers', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1MarketsMovers(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/markets/movers', operationId: 'getApiV1MarketsMovers' },
    });
}
export function useGetApiV1MarketsSearch(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/markets/search'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1MarketsSearch', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1MarketsSearch(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/markets/search', operationId: 'getApiV1MarketsSearch' },
    });
}
export function useGetApiV1MarketsWhatif(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/markets/whatif'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1MarketsWhatif', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1MarketsWhatif(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/markets/whatif', operationId: 'getApiV1MarketsWhatif' },
    });
}
export function useGetApiV1MeAdminAccess(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/me/admin-access'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1MeAdminAccess', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1MeAdminAccess(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/me/admin-access', operationId: 'getApiV1MeAdminAccess' },
    });
}
export function useGetApiV1MeAgenda(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/me/agenda'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1MeAgenda', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1MeAgenda(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/me/agenda', operationId: 'getApiV1MeAgenda' },
    });
}
export function useGetApiV1MeAlertRules(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/me/alert-rules'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1MeAlertRules', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1MeAlertRules(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/me/alert-rules', operationId: 'getApiV1MeAlertRules' },
    });
}
export function useGetApiV1MeAlerts(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/me/alerts'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1MeAlerts', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1MeAlerts(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/me/alerts', operationId: 'getApiV1MeAlerts' },
    });
}
export function useGetApiV1MeAnalyticsSettings(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/me/analytics-settings'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1MeAnalyticsSettings', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1MeAnalyticsSettings(client, {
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
export function useGetApiV1MeAutomations(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/me/automations'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1MeAutomations', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1MeAutomations(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/me/automations', operationId: 'getApiV1MeAutomations' },
    });
}
export function useGetApiV1MeAutomationsById(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/me/automations/{id}'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1MeAutomationsById', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1MeAutomationsById(client, {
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
export function useGetApiV1MeAutomationsByIdActions(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/me/automations/{id}/actions'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1MeAutomationsByIdActions', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1MeAutomationsByIdActions(client, {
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
export function useGetApiV1MeAutomationsByIdSchedule(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/me/automations/{id}/schedule'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1MeAutomationsByIdSchedule', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1MeAutomationsByIdSchedule(client, {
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
export function useGetApiV1MeAutomationsSavings(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/me/automations/savings'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1MeAutomationsSavings', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1MeAutomationsSavings(client, {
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
export function useGetApiV1MeCalendarsConnections(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/me/calendars/connections'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1MeCalendarsConnections', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1MeCalendarsConnections(client, {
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
export function useGetApiV1MeDevices(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/me/devices'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1MeDevices', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1MeDevices(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/me/devices', operationId: 'getApiV1MeDevices' },
    });
}
export function useGetApiV1MeDevicesByIdLogConsents(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/me/devices/{id}/log-consents'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1MeDevicesByIdLogConsents', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1MeDevicesByIdLogConsents(client, {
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
export function useGetApiV1MediaByKeyWebp(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/media/{key}.webp'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1MediaByKeyWebp', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1MediaByKeyWebp(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/media/{key}.webp', operationId: 'getApiV1MediaByKeyWebp' },
    });
}
export function useGetApiV1MeDigestToday(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/me/digest/today'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1MeDigestToday', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1MeDigestToday(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/me/digest/today', operationId: 'getApiV1MeDigestToday' },
    });
}
export function useGetApiV1MeDigestTodayAudio(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/me/digest/today/audio'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1MeDigestTodayAudio', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1MeDigestTodayAudio(client, {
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
export function useGetApiV1MeEmailSettings(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/me/email-settings'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1MeEmailSettings', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1MeEmailSettings(client, {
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
export function useGetApiV1MeEnergySettings(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/me/energy-settings'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1MeEnergySettings', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1MeEnergySettings(client, {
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
export function useGetApiV1MeExperiments(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/me/experiments'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1MeExperiments', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1MeExperiments(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/me/experiments', operationId: 'getApiV1MeExperiments' },
    });
}
export function useGetApiV1MeExport(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/me/export'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1MeExport', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1MeExport(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/me/export', operationId: 'getApiV1MeExport' },
    });
}
export function useGetApiV1MeFeatureFlags(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/me/feature-flags'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1MeFeatureFlags', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1MeFeatureFlags(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/me/feature-flags', operationId: 'getApiV1MeFeatureFlags' },
    });
}
export function useGetApiV1MeFeedback(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/me/feedback'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1MeFeedback', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1MeFeedback(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/me/feedback', operationId: 'getApiV1MeFeedback' },
    });
}
export function useGetApiV1MeForecastSettings(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/me/forecast-settings'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1MeForecastSettings', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1MeForecastSettings(client, {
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
export function useGetApiV1MeHistory(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/me/history'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1MeHistory', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1MeHistory(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/me/history', operationId: 'getApiV1MeHistory' },
    });
}
export function useGetApiV1MeHouseholds(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/me/households'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1MeHouseholds', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1MeHouseholds(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/me/households', operationId: 'getApiV1MeHouseholds' },
    });
}
export function useGetApiV1MeIntegrations(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/me/integrations'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1MeIntegrations', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1MeIntegrations(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/me/integrations', operationId: 'getApiV1MeIntegrations' },
    });
}
export function useGetApiV1MeIntegrationsActionsById(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/me/integrations/actions/{id}'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1MeIntegrationsActionsById', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1MeIntegrationsActionsById(client, {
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
export function useGetApiV1MeIntegrationsHomeassistant(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/me/integrations/homeassistant'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1MeIntegrationsHomeassistant', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1MeIntegrationsHomeassistant(client, {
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
export function useGetApiV1MeIntegrationsHomeassistantEntities(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/me/integrations/homeassistant/entities'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1MeIntegrationsHomeassistantEntities', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1MeIntegrationsHomeassistantEntities(client, {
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
export function useGetApiV1MeIntegrationsIndoor(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/me/integrations/indoor'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1MeIntegrationsIndoor', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1MeIntegrationsIndoor(client, {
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
export function useGetApiV1MeIntegrationsShelly(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/me/integrations/shelly'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1MeIntegrationsShelly', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1MeIntegrationsShelly(client, {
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
export function useGetApiV1MeIntegrationsShellyById(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/me/integrations/shelly/{id}'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1MeIntegrationsShellyById', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1MeIntegrationsShellyById(client, {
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
export function useGetApiV1MeNewsFilters(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/me/news-filters'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1MeNewsFilters', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1MeNewsFilters(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/me/news-filters', operationId: 'getApiV1MeNewsFilters' },
    });
}
export function useGetApiV1MeNotifications(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/me/notifications'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1MeNotifications', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1MeNotifications(client, {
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
export function useGetApiV1MeParcels(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/me/parcels'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1MeParcels', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1MeParcels(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/me/parcels', operationId: 'getApiV1MeParcels' },
    });
}
export function useGetApiV1MePortfolio(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/me/portfolio'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1MePortfolio', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1MePortfolio(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/me/portfolio', operationId: 'getApiV1MePortfolio' },
    });
}
export function useGetApiV1MePreferences(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/me/preferences'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1MePreferences', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1MePreferences(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/me/preferences', operationId: 'getApiV1MePreferences' },
    });
}
export function useGetApiV1MePushSettings(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/me/push-settings'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1MePushSettings', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1MePushSettings(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/me/push-settings', operationId: 'getApiV1MePushSettings' },
    });
}
export function useGetApiV1MePushSubscriptions(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/me/push-subscriptions'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1MePushSubscriptions', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1MePushSubscriptions(client, {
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
export function useGetApiV1MeRecommendations(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/me/recommendations'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1MeRecommendations', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1MeRecommendations(client, {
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
export function useGetApiV1MeSaved(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/me/saved'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1MeSaved', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1MeSaved(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/me/saved', operationId: 'getApiV1MeSaved' },
    });
}
export function useGetApiV1MeStops(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/me/stops'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1MeStops', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1MeStops(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/me/stops', operationId: 'getApiV1MeStops' },
    });
}
export function useGetApiV1Nameday(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/nameday'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1Nameday', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1Nameday(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/nameday', operationId: 'getApiV1Nameday' },
    });
}
export function useGetApiV1NarrationAudioById(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/narration/audio/{id}'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1NarrationAudioById', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1NarrationAudioById(client, {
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
export function useGetApiV1News(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/news'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1News', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1News(client, { ...request, signal: requestSignal(signal, request.signal) }),
        meta: { hommik: true, path: '/api/v1/news', operationId: 'getApiV1News' },
    });
}
export function useGetApiV1NewsByIdTranslation(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/news/{id}/translation'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1NewsByIdTranslation', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1NewsByIdTranslation(client, {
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
export function useGetApiV1NewsSources(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/news/sources'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1NewsSources', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1NewsSources(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/news/sources', operationId: 'getApiV1NewsSources' },
    });
}
export function useGetApiV1NewsStories(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/news/stories'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1NewsStories', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1NewsStories(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/news/stories', operationId: 'getApiV1NewsStories' },
    });
}
export function useGetApiV1NewsStoriesByIdCoverage(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/news/stories/{id}/coverage'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1NewsStoriesByIdCoverage', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1NewsStoriesByIdCoverage(client, {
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
export function useGetApiV1NewsStoriesByIdSummary(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/news/stories/{id}/summary'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1NewsStoriesByIdSummary', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1NewsStoriesByIdSummary(client, {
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
export function useGetApiV1NewsTrending(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/news/trending'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1NewsTrending', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1NewsTrending(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/news/trending', operationId: 'getApiV1NewsTrending' },
    });
}
export function useGetApiV1Onboarding(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/onboarding'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1Onboarding', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1Onboarding(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/onboarding', operationId: 'getApiV1Onboarding' },
    });
}
export function useGetApiV1ParcelsCarriers(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/parcels/carriers'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1ParcelsCarriers', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1ParcelsCarriers(client, {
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
export function useGetApiV1Presets(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/presets'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1Presets', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1Presets(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/presets', operationId: 'getApiV1Presets' },
    });
}
export function useGetApiV1PushKey(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/push/key'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1PushKey', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1PushKey(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/push/key', operationId: 'getApiV1PushKey' },
    });
}
export function useGetApiV1ReferenceCoverageRegions(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/reference/coverage-regions'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1ReferenceCoverageRegions', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1ReferenceCoverageRegions(client, {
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
export function useGetApiV1ReferenceOfficialSources(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/reference/official-sources'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1ReferenceOfficialSources', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1ReferenceOfficialSources(client, {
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
export function useGetApiV1Releases(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/releases'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1Releases', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1Releases(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/releases', operationId: 'getApiV1Releases' },
    });
}
export function useGetApiV1SByCode(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/s/{code}'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1SByCode', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1SByCode(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/s/{code}', operationId: 'getApiV1SByCode' },
    });
}
export function useGetApiV1Search(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/search'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1Search', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1Search(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/search', operationId: 'getApiV1Search' },
    });
}
export function useGetApiV1SignalsCentralBanks(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/signals/central-banks'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1SignalsCentralBanks', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1SignalsCentralBanks(client, {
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
export function useGetApiV1SignalsCommodities(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/signals/commodities'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1SignalsCommodities', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1SignalsCommodities(client, {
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
export function useGetApiV1SignalsMacro(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/signals/macro'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1SignalsMacro', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1SignalsMacro(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/signals/macro', operationId: 'getApiV1SignalsMacro' },
    });
}
export function useGetApiV1SignalsPredictions(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/signals/predictions'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1SignalsPredictions', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1SignalsPredictions(client, {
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
export function useGetApiV1TimelineSummary(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/timeline/summary'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1TimelineSummary', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1TimelineSummary(client, {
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
export function useGetApiV1TransportAirport(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/transport/airport'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1TransportAirport', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1TransportAirport(client, {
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
export function useGetApiV1TransportDepartures(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/transport/departures'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1TransportDepartures', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1TransportDepartures(client, {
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
export function useGetApiV1TransportFerries(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/transport/ferries'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1TransportFerries', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1TransportFerries(client, {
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
export function useGetApiV1TransportRoads(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/transport/roads'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1TransportRoads', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1TransportRoads(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/transport/roads', operationId: 'getApiV1TransportRoads' },
    });
}
export function useGetApiV1TransportStatus(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/transport/status'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1TransportStatus', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1TransportStatus(client, {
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
export function useGetApiV1TransportStops(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/transport/stops'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1TransportStops', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1TransportStops(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/transport/stops', operationId: 'getApiV1TransportStops' },
    });
}
export function useGetApiV1Weather(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/weather'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1Weather', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1Weather(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/weather', operationId: 'getApiV1Weather' },
    });
}
export function useGetApiV1WeatherCompare(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/weather/compare'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1WeatherCompare', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1WeatherCompare(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/weather/compare', operationId: 'getApiV1WeatherCompare' },
    });
}
export function useGetApiV1WeatherNature(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/weather/nature'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1WeatherNature', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1WeatherNature(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/weather/nature', operationId: 'getApiV1WeatherNature' },
    });
}
export function useGetApiV1WeatherNowcast(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/weather/nowcast'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1WeatherNowcast', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1WeatherNowcast(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/weather/nowcast', operationId: 'getApiV1WeatherNowcast' },
    });
}
export function useGetApiV1WeatherRadar(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/weather/radar'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1WeatherRadar', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1WeatherRadar(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/api/v1/weather/radar', operationId: 'getApiV1WeatherRadar' },
    });
}
export function useGetApiV1WeatherRadarTilesByTimeByZByXByYPng(request, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/api/v1/weather/radar/tiles/{time}/{z}/{x}/{y}.png'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getApiV1WeatherRadarTilesByTimeByZByXByYPng', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getApiV1WeatherRadarTilesByTimeByZByXByYPng(client, {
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
export function useGetHealth(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/health'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getHealth', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getHealth(client, { ...request, signal: requestSignal(signal, request.signal) }),
        meta: { hommik: true, path: '/health', operationId: 'getHealth' },
    });
}
export function useGetHealthReady(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/health/ready'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getHealthReady', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getHealthReady(client, {
                ...request,
                signal: requestSignal(signal, request.signal),
            }),
        meta: { hommik: true, path: '/health/ready', operationId: 'getHealthReady' },
    });
}
export function useGetLive(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/live'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getLive', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getLive(client, { ...request, signal: requestSignal(signal, request.signal) }),
        meta: { hommik: true, path: '/live', operationId: 'getLive' },
    });
}
export function useGetMetrics(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/metrics'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getMetrics', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getMetrics(client, { ...request, signal: requestSignal(signal, request.signal) }),
        meta: { hommik: true, path: '/metrics', operationId: 'getMetrics' },
    });
}
export function useGetReady(request = {}, options) {
    const client = useHommikClient();
    return useQuery({
        ...queryPolicy('/ready'),
        retry: queryRetry,
        retryDelay: queryRetryDelay,
        refetchIntervalInBackground: false,
        ...options,
        queryKey: client.queryKey('getReady', request === skipToken ? 'disabled' : request),
        queryFn: request === skipToken
            ? skipToken
            : ({ signal }) => api.getReady(client, { ...request, signal: requestSignal(signal, request.signal) }),
        meta: { hommik: true, path: '/ready', operationId: 'getReady' },
    });
}
export function usePatchApiV1AdminDeviceReleasesById(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePatchApiV1AdminExperimentsById(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePatchApiV1AdminFeedbackById(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePatchApiV1AdminUsersById(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePatchApiV1HouseholdsById(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePatchApiV1HouseholdsByIdListsByListId(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePatchApiV1HouseholdsByIdListsByListIdItemsByItemId(options) {
    const client = useHommikClient(), cache = useQueryClient();
    return useMutation({
        retry: false,
        gcTime: 0,
        ...options,
        mutationKey: [
            client.id,
            client.getSnapshot(),
            'patchApiV1HouseholdsByIdListsByListIdItemsByItemId',
        ],
        mutationFn: (request) => api.patchApiV1HouseholdsByIdListsByListIdItemsByItemId(client, request),
        onSuccess: (...args) => {
            void cache.invalidateQueries({ queryKey: [client.id] });
            return options?.onSuccess?.(...args);
        },
    });
}
export function usePatchApiV1HouseholdsByIdNotesByNoteId(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePatchApiV1HouseholdsByIdRemindersByReminderId(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePatchApiV1MeAutomationsById(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePatchApiV1MeCalendarsConnectionsById(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePatchApiV1MeDevicesById(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePatchApiV1MeNotificationsById(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1AdminBroadcasts(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1AdminClassifiersRetrain(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1AdminDataQualityAlertsByIdAck(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1AdminDeviceReleases(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1AdminDevicesByIdLogRequests(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1AdminExperiments(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1AdminFeatureFlags(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1AdminJobsByNameRuns(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1AdminReleases(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1AdminTariffsComponents(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1AdminTariffsNetwork(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1AnalyticsEvents(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1AuthForgot(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1AuthLogin(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1AuthLogout(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1AuthRegister(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1AuthResendVerification(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1AuthReset(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1AuthVerifyEmail(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1DevicesByIdActions(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1DevicesByIdActionsByActionIdAck(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1DevicesByIdAnalyticsEvents(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1DevicesByIdAutomationsByRuleIdOverride(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1DevicesByIdCoverage(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1DevicesByIdEvents(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1DevicesByIdExperimentsByExperimentIdEvents(options) {
    const client = useHommikClient(), cache = useQueryClient();
    return useMutation({
        retry: false,
        gcTime: 0,
        ...options,
        mutationKey: [
            client.id,
            client.getSnapshot(),
            'postApiV1DevicesByIdExperimentsByExperimentIdEvents',
        ],
        mutationFn: (request) => api.postApiV1DevicesByIdExperimentsByExperimentIdEvents(client, request),
        onSuccess: (...args) => {
            void cache.invalidateQueries({ queryKey: [client.id] });
            return options?.onSuccess?.(...args);
        },
    });
}
export function usePostApiV1DevicesByIdFeedback(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1DevicesByIdHeartbeat(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1DevicesByIdHomeActions(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1DevicesByIdHomeCommandsByCommandIdResult(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1DevicesByIdHomeCommandsClaim(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1DevicesByIdHouseholdActions(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1DevicesByIdLogRequestsByRequestIdResult(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1DevicesByIdNarration(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1DevicesByIdReleasesByReleaseIdSeen(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1DevicesByIdStorySummary(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1DevicesByIdTranslations(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1DevicesPair(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1DevicesPairingCode(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1DevicesRegister(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1EmailBounces(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1EmailUnsubscribe(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1HouseholdsByIdInvites(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1HouseholdsByIdLists(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1HouseholdsByIdListsByListIdItems(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1HouseholdsByIdNotes(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1HouseholdsByIdNoticesByNoticeIdRead(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1HouseholdsByIdReminders(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1HouseholdsByIdTransfer(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1MeAlertRules(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1MeAlerts(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1MeAutomations(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1MeAutomationsByIdOverride(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1MeCalendarsConnectionsByIdEvents(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1MeCalendarsIcs(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1MeCalendarsOauthByProviderComplete(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1MeCalendarsOauthByProviderStart(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1MeDevicesByIdLogConsents(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1MeExperimentsByIdEvents(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1MeFeedback(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1MeHistory(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1MeHouseholdInvitesAccept(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1MeHouseholds(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1MeIntegrationsHomeassistantServices(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1MeIntegrationsShelly(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1MeIntegrationsShellyByIdSwitch(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1MeIntegrationsShellyDiscover(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1MeNewsFilters(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1MeNotificationsByIdRead(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1MeParcels(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1MePortfolio(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1MePushSubscriptions(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1MeSaved(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1MeStops(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1NewsTranslations(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1OnboardingComplete(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1OnboardingPreview(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePostApiV1OnboardingSkip(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePutApiV1AdminCuratedStoriesByStoryId(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePutApiV1AdminFeatureFlagsById(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePutApiV1AdminFeedbackByIdLabel(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePutApiV1DevicesByIdDisplaySettings(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePutApiV1HouseholdsByIdDevicesByDeviceId(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePutApiV1MeAlertRules(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePutApiV1MeAlertRulesById(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePutApiV1MeAnalyticsSettings(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePutApiV1MeEmailSettings(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePutApiV1MeEnergySettings(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePutApiV1MeForecastSettings(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePutApiV1MeIntegrationsHomeassistant(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePutApiV1MePortfolioById(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePutApiV1MePreferences(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePutApiV1MePushSettings(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
export function usePutApiV1OnboardingStepsByStepId(options) {
    const client = useHommikClient(), cache = useQueryClient();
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
