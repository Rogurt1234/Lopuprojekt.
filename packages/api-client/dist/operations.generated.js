import { requestSignal } from './client.js';
export function deleteApiV1AdminBroadcastsById(client, options) {
    return client.execute((signal) => client.raw.DELETE('/api/v1/admin/broadcasts/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
    }), {
        id: 'deleteApiV1AdminBroadcastsById',
        method: 'delete',
        path: '/api/v1/admin/broadcasts/{id}',
    }, options.signal);
}
export function deleteApiV1AdminCuratedStoriesByStoryId(client, options) {
    return client.execute((signal) => client.raw.DELETE('/api/v1/admin/curated-stories/{storyId}', {
        ...options,
        signal: requestSignal(signal, options.signal),
    }), {
        id: 'deleteApiV1AdminCuratedStoriesByStoryId',
        method: 'delete',
        path: '/api/v1/admin/curated-stories/{storyId}',
    }, options.signal);
}
export function deleteApiV1AdminEmailSuppressionsById(client, options) {
    return client.execute((signal) => client.raw.DELETE('/api/v1/admin/email/suppressions/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
    }), {
        id: 'deleteApiV1AdminEmailSuppressionsById',
        method: 'delete',
        path: '/api/v1/admin/email/suppressions/{id}',
    }, options.signal);
}
export function deleteApiV1AdminFeatureFlagsById(client, options) {
    return client.execute((signal) => client.raw.DELETE('/api/v1/admin/feature-flags/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
    }), {
        id: 'deleteApiV1AdminFeatureFlagsById',
        method: 'delete',
        path: '/api/v1/admin/feature-flags/{id}',
    }, options.signal);
}
export function deleteApiV1HouseholdsById(client, options) {
    return client.execute((signal) => client.raw.DELETE('/api/v1/households/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
    }), { id: 'deleteApiV1HouseholdsById', method: 'delete', path: '/api/v1/households/{id}' }, options.signal);
}
export function deleteApiV1HouseholdsByIdDevicesByDeviceId(client, options) {
    return client.execute((signal) => client.raw.DELETE('/api/v1/households/{id}/devices/{deviceId}', {
        ...options,
        signal: requestSignal(signal, options.signal),
    }), {
        id: 'deleteApiV1HouseholdsByIdDevicesByDeviceId',
        method: 'delete',
        path: '/api/v1/households/{id}/devices/{deviceId}',
    }, options.signal);
}
export function deleteApiV1HouseholdsByIdInvitesByInviteId(client, options) {
    return client.execute((signal) => client.raw.DELETE('/api/v1/households/{id}/invites/{inviteId}', {
        ...options,
        signal: requestSignal(signal, options.signal),
    }), {
        id: 'deleteApiV1HouseholdsByIdInvitesByInviteId',
        method: 'delete',
        path: '/api/v1/households/{id}/invites/{inviteId}',
    }, options.signal);
}
export function deleteApiV1HouseholdsByIdListsByListId(client, options) {
    return client.execute((signal) => client.raw.DELETE('/api/v1/households/{id}/lists/{listId}', {
        ...options,
        signal: requestSignal(signal, options.signal),
    }), {
        id: 'deleteApiV1HouseholdsByIdListsByListId',
        method: 'delete',
        path: '/api/v1/households/{id}/lists/{listId}',
    }, options.signal);
}
export function deleteApiV1HouseholdsByIdListsByListIdItemsByItemId(client, options) {
    return client.execute((signal) => client.raw.DELETE('/api/v1/households/{id}/lists/{listId}/items/{itemId}', {
        ...options,
        signal: requestSignal(signal, options.signal),
    }), {
        id: 'deleteApiV1HouseholdsByIdListsByListIdItemsByItemId',
        method: 'delete',
        path: '/api/v1/households/{id}/lists/{listId}/items/{itemId}',
    }, options.signal);
}
export function deleteApiV1HouseholdsByIdMembersByUserId(client, options) {
    return client.execute((signal) => client.raw.DELETE('/api/v1/households/{id}/members/{userId}', {
        ...options,
        signal: requestSignal(signal, options.signal),
    }), {
        id: 'deleteApiV1HouseholdsByIdMembersByUserId',
        method: 'delete',
        path: '/api/v1/households/{id}/members/{userId}',
    }, options.signal);
}
export function deleteApiV1HouseholdsByIdNotesByNoteId(client, options) {
    return client.execute((signal) => client.raw.DELETE('/api/v1/households/{id}/notes/{noteId}', {
        ...options,
        signal: requestSignal(signal, options.signal),
    }), {
        id: 'deleteApiV1HouseholdsByIdNotesByNoteId',
        method: 'delete',
        path: '/api/v1/households/{id}/notes/{noteId}',
    }, options.signal);
}
export function deleteApiV1HouseholdsByIdRemindersByReminderId(client, options) {
    return client.execute((signal) => client.raw.DELETE('/api/v1/households/{id}/reminders/{reminderId}', {
        ...options,
        signal: requestSignal(signal, options.signal),
    }), {
        id: 'deleteApiV1HouseholdsByIdRemindersByReminderId',
        method: 'delete',
        path: '/api/v1/households/{id}/reminders/{reminderId}',
    }, options.signal);
}
export function deleteApiV1Me(client, options) {
    return client.execute((signal) => client.raw.DELETE('/api/v1/me', {
        ...options,
        signal: requestSignal(signal, options.signal),
    }), { id: 'deleteApiV1Me', method: 'delete', path: '/api/v1/me' }, options.signal);
}
export function deleteApiV1MeAlertRules(client, options) {
    return client.execute((signal) => client.raw.DELETE('/api/v1/me/alert-rules', {
        ...options,
        signal: requestSignal(signal, options.signal),
    }), { id: 'deleteApiV1MeAlertRules', method: 'delete', path: '/api/v1/me/alert-rules' }, options.signal);
}
export function deleteApiV1MeAlertRulesById(client, options) {
    return client.execute((signal) => client.raw.DELETE('/api/v1/me/alert-rules/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
    }), { id: 'deleteApiV1MeAlertRulesById', method: 'delete', path: '/api/v1/me/alert-rules/{id}' }, options.signal);
}
export function deleteApiV1MeAlertsById(client, options) {
    return client.execute((signal) => client.raw.DELETE('/api/v1/me/alerts/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
    }), { id: 'deleteApiV1MeAlertsById', method: 'delete', path: '/api/v1/me/alerts/{id}' }, options.signal);
}
export function deleteApiV1MeAutomationsById(client, options) {
    return client.execute((signal) => client.raw.DELETE('/api/v1/me/automations/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
    }), { id: 'deleteApiV1MeAutomationsById', method: 'delete', path: '/api/v1/me/automations/{id}' }, options.signal);
}
export function deleteApiV1MeCalendarsConnectionsById(client, options) {
    return client.execute((signal) => client.raw.DELETE('/api/v1/me/calendars/connections/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
    }), {
        id: 'deleteApiV1MeCalendarsConnectionsById',
        method: 'delete',
        path: '/api/v1/me/calendars/connections/{id}',
    }, options.signal);
}
export function deleteApiV1MeDevicesById(client, options) {
    return client.execute((signal) => client.raw.DELETE('/api/v1/me/devices/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
    }), { id: 'deleteApiV1MeDevicesById', method: 'delete', path: '/api/v1/me/devices/{id}' }, options.signal);
}
export function deleteApiV1MeDevicesByIdLogConsentsByConsentId(client, options) {
    return client.execute((signal) => client.raw.DELETE('/api/v1/me/devices/{id}/log-consents/{consentId}', {
        ...options,
        signal: requestSignal(signal, options.signal),
    }), {
        id: 'deleteApiV1MeDevicesByIdLogConsentsByConsentId',
        method: 'delete',
        path: '/api/v1/me/devices/{id}/log-consents/{consentId}',
    }, options.signal);
}
export function deleteApiV1MeHistory(client, options = {}) {
    return client.execute((signal) => client.raw.DELETE('/api/v1/me/history', {
        ...options,
        signal: requestSignal(signal, options.signal),
    }), { id: 'deleteApiV1MeHistory', method: 'delete', path: '/api/v1/me/history' }, options.signal);
}
export function deleteApiV1MeIntegrationsHomeassistant(client, options = {}) {
    return client.execute((signal) => client.raw.DELETE('/api/v1/me/integrations/homeassistant', {
        ...options,
        signal: requestSignal(signal, options.signal),
    }), {
        id: 'deleteApiV1MeIntegrationsHomeassistant',
        method: 'delete',
        path: '/api/v1/me/integrations/homeassistant',
    }, options.signal);
}
export function deleteApiV1MeIntegrationsShellyById(client, options) {
    return client.execute((signal) => client.raw.DELETE('/api/v1/me/integrations/shelly/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
    }), {
        id: 'deleteApiV1MeIntegrationsShellyById',
        method: 'delete',
        path: '/api/v1/me/integrations/shelly/{id}',
    }, options.signal);
}
export function deleteApiV1MeNewsFiltersById(client, options) {
    return client.execute((signal) => client.raw.DELETE('/api/v1/me/news-filters/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
    }), { id: 'deleteApiV1MeNewsFiltersById', method: 'delete', path: '/api/v1/me/news-filters/{id}' }, options.signal);
}
export function deleteApiV1MeParcelsById(client, options) {
    return client.execute((signal) => client.raw.DELETE('/api/v1/me/parcels/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
    }), { id: 'deleteApiV1MeParcelsById', method: 'delete', path: '/api/v1/me/parcels/{id}' }, options.signal);
}
export function deleteApiV1MePortfolioById(client, options) {
    return client.execute((signal) => client.raw.DELETE('/api/v1/me/portfolio/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
    }), { id: 'deleteApiV1MePortfolioById', method: 'delete', path: '/api/v1/me/portfolio/{id}' }, options.signal);
}
export function deleteApiV1MePushSubscriptionsById(client, options) {
    return client.execute((signal) => client.raw.DELETE('/api/v1/me/push-subscriptions/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
    }), {
        id: 'deleteApiV1MePushSubscriptionsById',
        method: 'delete',
        path: '/api/v1/me/push-subscriptions/{id}',
    }, options.signal);
}
export function deleteApiV1MeSavedByArticleId(client, options) {
    return client.execute((signal) => client.raw.DELETE('/api/v1/me/saved/{articleId}', {
        ...options,
        signal: requestSignal(signal, options.signal),
    }), { id: 'deleteApiV1MeSavedByArticleId', method: 'delete', path: '/api/v1/me/saved/{articleId}' }, options.signal);
}
export function deleteApiV1MeStopsByStopId(client, options) {
    return client.execute((signal) => client.raw.DELETE('/api/v1/me/stops/{stopId}', {
        ...options,
        signal: requestSignal(signal, options.signal),
    }), { id: 'deleteApiV1MeStopsByStopId', method: 'delete', path: '/api/v1/me/stops/{stopId}' }, options.signal);
}
export function getApiOpenapiJson(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/openapi.json', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiOpenapiJson', method: 'get', path: '/api/openapi.json' }, options.signal);
}
export function getApiV1AdminAnalytics(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/admin/analytics', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1AdminAnalytics', method: 'get', path: '/api/v1/admin/analytics' }, options.signal);
}
export function getApiV1AdminAuditLog(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/admin/audit-log', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1AdminAuditLog', method: 'get', path: '/api/v1/admin/audit-log' }, options.signal);
}
export function getApiV1AdminBroadcasts(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/admin/broadcasts', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1AdminBroadcasts', method: 'get', path: '/api/v1/admin/broadcasts' }, options.signal);
}
export function getApiV1AdminClassifierExamples(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/admin/classifier-examples', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'getApiV1AdminClassifierExamples',
        method: 'get',
        path: '/api/v1/admin/classifier-examples',
    }, options.signal);
}
export function getApiV1AdminClassifiersAccuracy(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/admin/classifiers/accuracy', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'getApiV1AdminClassifiersAccuracy',
        method: 'get',
        path: '/api/v1/admin/classifiers/accuracy',
    }, options.signal);
}
export function getApiV1AdminClassifiersStatus(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/admin/classifiers/status', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'getApiV1AdminClassifiersStatus',
        method: 'get',
        path: '/api/v1/admin/classifiers/status',
    }, options.signal);
}
export function getApiV1AdminCuratedStories(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/admin/curated-stories', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1AdminCuratedStories', method: 'get', path: '/api/v1/admin/curated-stories' }, options.signal);
}
export function getApiV1AdminDataQuality(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/admin/data-quality', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1AdminDataQuality', method: 'get', path: '/api/v1/admin/data-quality' }, options.signal);
}
export function getApiV1AdminDataQualityAlerts(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/admin/data-quality/alerts', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'getApiV1AdminDataQualityAlerts',
        method: 'get',
        path: '/api/v1/admin/data-quality/alerts',
    }, options.signal);
}
export function getApiV1AdminDataSources(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/admin/data-sources', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1AdminDataSources', method: 'get', path: '/api/v1/admin/data-sources' }, options.signal);
}
export function getApiV1AdminDeadLetters(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/admin/dead-letters', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1AdminDeadLetters', method: 'get', path: '/api/v1/admin/dead-letters' }, options.signal);
}
export function getApiV1AdminDeviceReleases(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/admin/device-releases', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1AdminDeviceReleases', method: 'get', path: '/api/v1/admin/device-releases' }, options.signal);
}
export function getApiV1AdminDevices(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/admin/devices', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1AdminDevices', method: 'get', path: '/api/v1/admin/devices' }, options.signal);
}
export function getApiV1AdminDevicesById(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/admin/devices/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1AdminDevicesById', method: 'get', path: '/api/v1/admin/devices/{id}' }, options.signal);
}
export function getApiV1AdminDevicesByIdLogRequests(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/admin/devices/{id}/log-requests', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'getApiV1AdminDevicesByIdLogRequests',
        method: 'get',
        path: '/api/v1/admin/devices/{id}/log-requests',
    }, options.signal);
}
export function getApiV1AdminDevicesByIdLogRequestsByRequestId(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/admin/devices/{id}/log-requests/{requestId}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'getApiV1AdminDevicesByIdLogRequestsByRequestId',
        method: 'get',
        path: '/api/v1/admin/devices/{id}/log-requests/{requestId}',
    }, options.signal);
}
export function getApiV1AdminEmailDeliveries(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/admin/email/deliveries', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1AdminEmailDeliveries', method: 'get', path: '/api/v1/admin/email/deliveries' }, options.signal);
}
export function getApiV1AdminEmailSuppressions(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/admin/email/suppressions', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'getApiV1AdminEmailSuppressions',
        method: 'get',
        path: '/api/v1/admin/email/suppressions',
    }, options.signal);
}
export function getApiV1AdminExperiments(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/admin/experiments', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1AdminExperiments', method: 'get', path: '/api/v1/admin/experiments' }, options.signal);
}
export function getApiV1AdminExperimentsByIdResults(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/admin/experiments/{id}/results', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'getApiV1AdminExperimentsByIdResults',
        method: 'get',
        path: '/api/v1/admin/experiments/{id}/results',
    }, options.signal);
}
export function getApiV1AdminFeatureFlags(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/admin/feature-flags', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1AdminFeatureFlags', method: 'get', path: '/api/v1/admin/feature-flags' }, options.signal);
}
export function getApiV1AdminFeatureFlagsCatalog(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/admin/feature-flags/catalog', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'getApiV1AdminFeatureFlagsCatalog',
        method: 'get',
        path: '/api/v1/admin/feature-flags/catalog',
    }, options.signal);
}
export function getApiV1AdminFeatureFlagsEvaluate(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/admin/feature-flags/evaluate', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'getApiV1AdminFeatureFlagsEvaluate',
        method: 'get',
        path: '/api/v1/admin/feature-flags/evaluate',
    }, options.signal);
}
export function getApiV1AdminFeedback(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/admin/feedback', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1AdminFeedback', method: 'get', path: '/api/v1/admin/feedback' }, options.signal);
}
export function getApiV1AdminFeeds(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/admin/feeds', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1AdminFeeds', method: 'get', path: '/api/v1/admin/feeds' }, options.signal);
}
export function getApiV1AdminForecast(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/admin/forecast', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1AdminForecast', method: 'get', path: '/api/v1/admin/forecast' }, options.signal);
}
export function getApiV1AdminJobCatalog(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/admin/job-catalog', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1AdminJobCatalog', method: 'get', path: '/api/v1/admin/job-catalog' }, options.signal);
}
export function getApiV1AdminJobRequests(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/admin/job-requests', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1AdminJobRequests', method: 'get', path: '/api/v1/admin/job-requests' }, options.signal);
}
export function getApiV1AdminJobs(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/admin/jobs', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1AdminJobs', method: 'get', path: '/api/v1/admin/jobs' }, options.signal);
}
export function getApiV1AdminStatus(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/admin/status', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1AdminStatus', method: 'get', path: '/api/v1/admin/status' }, options.signal);
}
export function getApiV1AdminUsers(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/admin/users', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1AdminUsers', method: 'get', path: '/api/v1/admin/users' }, options.signal);
}
export function getApiV1AuthMe(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/auth/me', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1AuthMe', method: 'get', path: '/api/v1/auth/me' }, options.signal);
}
export function getApiV1BalticGrid(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/baltic/grid', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1BalticGrid', method: 'get', path: '/api/v1/baltic/grid' }, options.signal);
}
export function getApiV1BalticIncidents(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/baltic/incidents', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1BalticIncidents', method: 'get', path: '/api/v1/baltic/incidents' }, options.signal);
}
export function getApiV1BalticInterconnectors(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/baltic/interconnectors', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1BalticInterconnectors', method: 'get', path: '/api/v1/baltic/interconnectors' }, options.signal);
}
export function getApiV1BalticShips(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/baltic/ships', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1BalticShips', method: 'get', path: '/api/v1/baltic/ships' }, options.signal);
}
export function getApiV1CalendarHolidays(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/calendar/holidays', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1CalendarHolidays', method: 'get', path: '/api/v1/calendar/holidays' }, options.signal);
}
export function getApiV1CalendarToday(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/calendar/today', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1CalendarToday', method: 'get', path: '/api/v1/calendar/today' }, options.signal);
}
export function getApiV1CatalogEnergy(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/catalog/energy', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1CatalogEnergy', method: 'get', path: '/api/v1/catalog/energy' }, options.signal);
}
export function getApiV1CatalogFeatures(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/catalog/features', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1CatalogFeatures', method: 'get', path: '/api/v1/catalog/features' }, options.signal);
}
export function getApiV1CatalogI18n(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/catalog/i18n', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1CatalogI18n', method: 'get', path: '/api/v1/catalog/i18n' }, options.signal);
}
export function getApiV1CatalogMap(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/catalog/map', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1CatalogMap', method: 'get', path: '/api/v1/catalog/map' }, options.signal);
}
export function getApiV1CatalogMarketsPresets(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/catalog/markets/presets', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1CatalogMarketsPresets', method: 'get', path: '/api/v1/catalog/markets/presets' }, options.signal);
}
export function getApiV1CatalogNews(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/catalog/news', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1CatalogNews', method: 'get', path: '/api/v1/catalog/news' }, options.signal);
}
export function getApiV1Chokepoints(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/chokepoints', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1Chokepoints', method: 'get', path: '/api/v1/chokepoints' }, options.signal);
}
export function getApiV1Cities(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/cities', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1Cities', method: 'get', path: '/api/v1/cities' }, options.signal);
}
export function getApiV1CitiesNearest(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/cities/nearest', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1CitiesNearest', method: 'get', path: '/api/v1/cities/nearest' }, options.signal);
}
export function getApiV1CountriesByIso2(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/countries/{iso2}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1CountriesByIso2', method: 'get', path: '/api/v1/countries/{iso2}' }, options.signal);
}
export function getApiV1CountriesByIso2Timeline(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/countries/{iso2}/timeline', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'getApiV1CountriesByIso2Timeline',
        method: 'get',
        path: '/api/v1/countries/{iso2}/timeline',
    }, options.signal);
}
export function getApiV1Currency(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/currency', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1Currency', method: 'get', path: '/api/v1/currency' }, options.signal);
}
export function getApiV1CurrencyConvert(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/currency/convert', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1CurrencyConvert', method: 'get', path: '/api/v1/currency/convert' }, options.signal);
}
export function getApiV1CurrencyHistory(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/currency/history', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1CurrencyHistory', method: 'get', path: '/api/v1/currency/history' }, options.signal);
}
export function getApiV1Dashboard(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/dashboard', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1Dashboard', method: 'get', path: '/api/v1/dashboard' }, options.signal);
}
export function getApiV1DevicesByIdActions(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/devices/{id}/actions', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1DevicesByIdActions', method: 'get', path: '/api/v1/devices/{id}/actions' }, options.signal);
}
export function getApiV1DevicesByIdAgenda(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/devices/{id}/agenda', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1DevicesByIdAgenda', method: 'get', path: '/api/v1/devices/{id}/agenda' }, options.signal);
}
export function getApiV1DevicesByIdAnalyticsSettings(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/devices/{id}/analytics-settings', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'getApiV1DevicesByIdAnalyticsSettings',
        method: 'get',
        path: '/api/v1/devices/{id}/analytics-settings',
    }, options.signal);
}
export function getApiV1DevicesByIdBroadcasts(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/devices/{id}/broadcasts', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1DevicesByIdBroadcasts', method: 'get', path: '/api/v1/devices/{id}/broadcasts' }, options.signal);
}
export function getApiV1DevicesByIdDisplaySettings(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/devices/{id}/display-settings', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'getApiV1DevicesByIdDisplaySettings',
        method: 'get',
        path: '/api/v1/devices/{id}/display-settings',
    }, options.signal);
}
export function getApiV1DevicesByIdExperiments(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/devices/{id}/experiments', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'getApiV1DevicesByIdExperiments',
        method: 'get',
        path: '/api/v1/devices/{id}/experiments',
    }, options.signal);
}
export function getApiV1DevicesByIdFeatureFlags(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/devices/{id}/feature-flags', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'getApiV1DevicesByIdFeatureFlags',
        method: 'get',
        path: '/api/v1/devices/{id}/feature-flags',
    }, options.signal);
}
export function getApiV1DevicesByIdFeed(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/devices/{id}/feed', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1DevicesByIdFeed', method: 'get', path: '/api/v1/devices/{id}/feed' }, options.signal);
}
export function getApiV1DevicesByIdHome(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/devices/{id}/home', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1DevicesByIdHome', method: 'get', path: '/api/v1/devices/{id}/home' }, options.signal);
}
export function getApiV1DevicesByIdHousehold(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/devices/{id}/household', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1DevicesByIdHousehold', method: 'get', path: '/api/v1/devices/{id}/household' }, options.signal);
}
export function getApiV1DevicesByIdLogRequests(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/devices/{id}/log-requests', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'getApiV1DevicesByIdLogRequests',
        method: 'get',
        path: '/api/v1/devices/{id}/log-requests',
    }, options.signal);
}
export function getApiV1DevicesByIdReleases(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/devices/{id}/releases', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1DevicesByIdReleases', method: 'get', path: '/api/v1/devices/{id}/releases' }, options.signal);
}
export function getApiV1DevicesByIdStatus(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/devices/{id}/status', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1DevicesByIdStatus', method: 'get', path: '/api/v1/devices/{id}/status' }, options.signal);
}
export function getApiV1DevicesByIdUpdate(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/devices/{id}/update', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1DevicesByIdUpdate', method: 'get', path: '/api/v1/devices/{id}/update' }, options.signal);
}
export function getApiV1Electricity(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/electricity', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1Electricity', method: 'get', path: '/api/v1/electricity' }, options.signal);
}
export function getApiV1ElectricityAppliances(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/electricity/appliances', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1ElectricityAppliances', method: 'get', path: '/api/v1/electricity/appliances' }, options.signal);
}
export function getApiV1ElectricityCost(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/electricity/cost', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1ElectricityCost', method: 'get', path: '/api/v1/electricity/cost' }, options.signal);
}
export function getApiV1ElectricityForecast(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/electricity/forecast', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1ElectricityForecast', method: 'get', path: '/api/v1/electricity/forecast' }, options.signal);
}
export function getApiV1ElectricityForecastAccuracy(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/electricity/forecast/accuracy', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'getApiV1ElectricityForecastAccuracy',
        method: 'get',
        path: '/api/v1/electricity/forecast/accuracy',
    }, options.signal);
}
export function getApiV1ElectricityForecastBestDays(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/electricity/forecast/best-days', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'getApiV1ElectricityForecastBestDays',
        method: 'get',
        path: '/api/v1/electricity/forecast/best-days',
    }, options.signal);
}
export function getApiV1ElectricityForecastSummary(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/electricity/forecast/summary', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'getApiV1ElectricityForecastSummary',
        method: 'get',
        path: '/api/v1/electricity/forecast/summary',
    }, options.signal);
}
export function getApiV1ElectricityMonthlyEstimate(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/electricity/monthly-estimate', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'getApiV1ElectricityMonthlyEstimate',
        method: 'get',
        path: '/api/v1/electricity/monthly-estimate',
    }, options.signal);
}
export function getApiV1ElectricityStats(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/electricity/stats', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1ElectricityStats', method: 'get', path: '/api/v1/electricity/stats' }, options.signal);
}
export function getApiV1ElectricityTariffs(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/electricity/tariffs', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1ElectricityTariffs', method: 'get', path: '/api/v1/electricity/tariffs' }, options.signal);
}
export function getApiV1ElectricityWindow(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/electricity/window', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1ElectricityWindow', method: 'get', path: '/api/v1/electricity/window' }, options.signal);
}
export function getApiV1EmailUnsubscribe(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/email/unsubscribe', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1EmailUnsubscribe', method: 'get', path: '/api/v1/email/unsubscribe' }, options.signal);
}
export function getApiV1Events(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/events', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1Events', method: 'get', path: '/api/v1/events' }, options.signal);
}
export function getApiV1EventsByIdBriefing(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/events/{id}/briefing', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1EventsByIdBriefing', method: 'get', path: '/api/v1/events/{id}/briefing' }, options.signal);
}
export function getApiV1EventsByIdBriefingAudio(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/events/{id}/briefing/audio', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'getApiV1EventsByIdBriefingAudio',
        method: 'get',
        path: '/api/v1/events/{id}/briefing/audio',
    }, options.signal);
}
export function getApiV1Health(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/health', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1Health', method: 'get', path: '/api/v1/health' }, options.signal);
}
export function getApiV1HouseholdsById(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/households/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1HouseholdsById', method: 'get', path: '/api/v1/households/{id}' }, options.signal);
}
export function getApiV1HouseholdsByIdInvites(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/households/{id}/invites', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1HouseholdsByIdInvites', method: 'get', path: '/api/v1/households/{id}/invites' }, options.signal);
}
export function getApiV1HouseholdsByIdSpace(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/households/{id}/space', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1HouseholdsByIdSpace', method: 'get', path: '/api/v1/households/{id}/space' }, options.signal);
}
export function getApiV1Layers(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/layers', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1Layers', method: 'get', path: '/api/v1/layers' }, options.signal);
}
export function getApiV1LayersById(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/layers/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1LayersById', method: 'get', path: '/api/v1/layers/{id}' }, options.signal);
}
export function getApiV1MapBasemap(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/map/basemap', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1MapBasemap', method: 'get', path: '/api/v1/map/basemap' }, options.signal);
}
export function getApiV1MapStyleJson(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/map/style.json', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1MapStyleJson', method: 'get', path: '/api/v1/map/style.json' }, options.signal);
}
export function getApiV1MapTilesByZByXByYMvt(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/map/tiles/{z}/{x}/{y}.mvt', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'arrayBuffer',
    }), {
        id: 'getApiV1MapTilesByZByXByYMvt',
        method: 'get',
        path: '/api/v1/map/tiles/{z}/{x}/{y}.mvt',
    }, options.signal);
}
export function getApiV1MapWorldPmtiles(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/map/world.pmtiles', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'arrayBuffer',
    }), { id: 'getApiV1MapWorldPmtiles', method: 'get', path: '/api/v1/map/world.pmtiles' }, options.signal);
}
export function getApiV1Markets(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/markets', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1Markets', method: 'get', path: '/api/v1/markets' }, options.signal);
}
export function getApiV1MarketsBySymbol(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/markets/{symbol}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1MarketsBySymbol', method: 'get', path: '/api/v1/markets/{symbol}' }, options.signal);
}
export function getApiV1MarketsBySymbolCandles(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/markets/{symbol}/candles', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'getApiV1MarketsBySymbolCandles',
        method: 'get',
        path: '/api/v1/markets/{symbol}/candles',
    }, options.signal);
}
export function getApiV1MarketsBySymbolNews(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/markets/{symbol}/news', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1MarketsBySymbolNews', method: 'get', path: '/api/v1/markets/{symbol}/news' }, options.signal);
}
export function getApiV1MarketsBySymbolProfile(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/markets/{symbol}/profile', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'getApiV1MarketsBySymbolProfile',
        method: 'get',
        path: '/api/v1/markets/{symbol}/profile',
    }, options.signal);
}
export function getApiV1MarketsCompare(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/markets/compare', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1MarketsCompare', method: 'get', path: '/api/v1/markets/compare' }, options.signal);
}
export function getApiV1MarketsHeatmap(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/markets/heatmap', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1MarketsHeatmap', method: 'get', path: '/api/v1/markets/heatmap' }, options.signal);
}
export function getApiV1MarketsMovers(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/markets/movers', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1MarketsMovers', method: 'get', path: '/api/v1/markets/movers' }, options.signal);
}
export function getApiV1MarketsSearch(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/markets/search', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1MarketsSearch', method: 'get', path: '/api/v1/markets/search' }, options.signal);
}
export function getApiV1MarketsWhatif(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/markets/whatif', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1MarketsWhatif', method: 'get', path: '/api/v1/markets/whatif' }, options.signal);
}
export function getApiV1MeAdminAccess(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/me/admin-access', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1MeAdminAccess', method: 'get', path: '/api/v1/me/admin-access' }, options.signal);
}
export function getApiV1MeAgenda(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/me/agenda', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1MeAgenda', method: 'get', path: '/api/v1/me/agenda' }, options.signal);
}
export function getApiV1MeAlertRules(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/me/alert-rules', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1MeAlertRules', method: 'get', path: '/api/v1/me/alert-rules' }, options.signal);
}
export function getApiV1MeAlerts(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/me/alerts', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1MeAlerts', method: 'get', path: '/api/v1/me/alerts' }, options.signal);
}
export function getApiV1MeAnalyticsSettings(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/me/analytics-settings', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1MeAnalyticsSettings', method: 'get', path: '/api/v1/me/analytics-settings' }, options.signal);
}
export function getApiV1MeAutomations(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/me/automations', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1MeAutomations', method: 'get', path: '/api/v1/me/automations' }, options.signal);
}
export function getApiV1MeAutomationsById(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/me/automations/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1MeAutomationsById', method: 'get', path: '/api/v1/me/automations/{id}' }, options.signal);
}
export function getApiV1MeAutomationsByIdActions(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/me/automations/{id}/actions', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'getApiV1MeAutomationsByIdActions',
        method: 'get',
        path: '/api/v1/me/automations/{id}/actions',
    }, options.signal);
}
export function getApiV1MeAutomationsByIdSchedule(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/me/automations/{id}/schedule', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'getApiV1MeAutomationsByIdSchedule',
        method: 'get',
        path: '/api/v1/me/automations/{id}/schedule',
    }, options.signal);
}
export function getApiV1MeAutomationsSavings(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/me/automations/savings', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1MeAutomationsSavings', method: 'get', path: '/api/v1/me/automations/savings' }, options.signal);
}
export function getApiV1MeCalendarsConnections(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/me/calendars/connections', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'getApiV1MeCalendarsConnections',
        method: 'get',
        path: '/api/v1/me/calendars/connections',
    }, options.signal);
}
export function getApiV1MeDevices(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/me/devices', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1MeDevices', method: 'get', path: '/api/v1/me/devices' }, options.signal);
}
export function getApiV1MeDevicesByIdLogConsents(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/me/devices/{id}/log-consents', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'getApiV1MeDevicesByIdLogConsents',
        method: 'get',
        path: '/api/v1/me/devices/{id}/log-consents',
    }, options.signal);
}
export function getApiV1MediaByKeyWebp(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/media/{key}.webp', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'arrayBuffer',
    }), { id: 'getApiV1MediaByKeyWebp', method: 'get', path: '/api/v1/media/{key}.webp' }, options.signal);
}
export function getApiV1MeDigestToday(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/me/digest/today', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1MeDigestToday', method: 'get', path: '/api/v1/me/digest/today' }, options.signal);
}
export function getApiV1MeDigestTodayAudio(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/me/digest/today/audio', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1MeDigestTodayAudio', method: 'get', path: '/api/v1/me/digest/today/audio' }, options.signal);
}
export function getApiV1MeEmailSettings(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/me/email-settings', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1MeEmailSettings', method: 'get', path: '/api/v1/me/email-settings' }, options.signal);
}
export function getApiV1MeEnergySettings(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/me/energy-settings', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1MeEnergySettings', method: 'get', path: '/api/v1/me/energy-settings' }, options.signal);
}
export function getApiV1MeExperiments(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/me/experiments', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1MeExperiments', method: 'get', path: '/api/v1/me/experiments' }, options.signal);
}
export function getApiV1MeExport(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/me/export', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1MeExport', method: 'get', path: '/api/v1/me/export' }, options.signal);
}
export function getApiV1MeFeatureFlags(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/me/feature-flags', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1MeFeatureFlags', method: 'get', path: '/api/v1/me/feature-flags' }, options.signal);
}
export function getApiV1MeFeedback(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/me/feedback', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1MeFeedback', method: 'get', path: '/api/v1/me/feedback' }, options.signal);
}
export function getApiV1MeForecastSettings(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/me/forecast-settings', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1MeForecastSettings', method: 'get', path: '/api/v1/me/forecast-settings' }, options.signal);
}
export function getApiV1MeHistory(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/me/history', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1MeHistory', method: 'get', path: '/api/v1/me/history' }, options.signal);
}
export function getApiV1MeHouseholds(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/me/households', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1MeHouseholds', method: 'get', path: '/api/v1/me/households' }, options.signal);
}
export function getApiV1MeIntegrations(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/me/integrations', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1MeIntegrations', method: 'get', path: '/api/v1/me/integrations' }, options.signal);
}
export function getApiV1MeIntegrationsActionsById(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/me/integrations/actions/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'getApiV1MeIntegrationsActionsById',
        method: 'get',
        path: '/api/v1/me/integrations/actions/{id}',
    }, options.signal);
}
export function getApiV1MeIntegrationsHomeassistant(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/me/integrations/homeassistant', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'getApiV1MeIntegrationsHomeassistant',
        method: 'get',
        path: '/api/v1/me/integrations/homeassistant',
    }, options.signal);
}
export function getApiV1MeIntegrationsHomeassistantEntities(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/me/integrations/homeassistant/entities', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'getApiV1MeIntegrationsHomeassistantEntities',
        method: 'get',
        path: '/api/v1/me/integrations/homeassistant/entities',
    }, options.signal);
}
export function getApiV1MeIntegrationsIndoor(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/me/integrations/indoor', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1MeIntegrationsIndoor', method: 'get', path: '/api/v1/me/integrations/indoor' }, options.signal);
}
export function getApiV1MeIntegrationsShelly(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/me/integrations/shelly', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1MeIntegrationsShelly', method: 'get', path: '/api/v1/me/integrations/shelly' }, options.signal);
}
export function getApiV1MeIntegrationsShellyById(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/me/integrations/shelly/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'getApiV1MeIntegrationsShellyById',
        method: 'get',
        path: '/api/v1/me/integrations/shelly/{id}',
    }, options.signal);
}
export function getApiV1MeNewsFilters(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/me/news-filters', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1MeNewsFilters', method: 'get', path: '/api/v1/me/news-filters' }, options.signal);
}
export function getApiV1MeNotifications(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/me/notifications', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1MeNotifications', method: 'get', path: '/api/v1/me/notifications' }, options.signal);
}
export function getApiV1MeParcels(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/me/parcels', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1MeParcels', method: 'get', path: '/api/v1/me/parcels' }, options.signal);
}
export function getApiV1MePortfolio(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/me/portfolio', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1MePortfolio', method: 'get', path: '/api/v1/me/portfolio' }, options.signal);
}
export function getApiV1MePreferences(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/me/preferences', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1MePreferences', method: 'get', path: '/api/v1/me/preferences' }, options.signal);
}
export function getApiV1MePushSettings(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/me/push-settings', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1MePushSettings', method: 'get', path: '/api/v1/me/push-settings' }, options.signal);
}
export function getApiV1MePushSubscriptions(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/me/push-subscriptions', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1MePushSubscriptions', method: 'get', path: '/api/v1/me/push-subscriptions' }, options.signal);
}
export function getApiV1MeRecommendations(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/me/recommendations', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1MeRecommendations', method: 'get', path: '/api/v1/me/recommendations' }, options.signal);
}
export function getApiV1MeSaved(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/me/saved', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1MeSaved', method: 'get', path: '/api/v1/me/saved' }, options.signal);
}
export function getApiV1MeStops(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/me/stops', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1MeStops', method: 'get', path: '/api/v1/me/stops' }, options.signal);
}
export function getApiV1Nameday(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/nameday', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1Nameday', method: 'get', path: '/api/v1/nameday' }, options.signal);
}
export function getApiV1NarrationAudioById(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/narration/audio/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'arrayBuffer',
    }), { id: 'getApiV1NarrationAudioById', method: 'get', path: '/api/v1/narration/audio/{id}' }, options.signal);
}
export function getApiV1News(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/news', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1News', method: 'get', path: '/api/v1/news' }, options.signal);
}
export function getApiV1NewsByIdTranslation(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/news/{id}/translation', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1NewsByIdTranslation', method: 'get', path: '/api/v1/news/{id}/translation' }, options.signal);
}
export function getApiV1NewsSources(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/news/sources', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1NewsSources', method: 'get', path: '/api/v1/news/sources' }, options.signal);
}
export function getApiV1NewsStories(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/news/stories', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1NewsStories', method: 'get', path: '/api/v1/news/stories' }, options.signal);
}
export function getApiV1NewsStoriesByIdCoverage(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/news/stories/{id}/coverage', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'getApiV1NewsStoriesByIdCoverage',
        method: 'get',
        path: '/api/v1/news/stories/{id}/coverage',
    }, options.signal);
}
export function getApiV1NewsStoriesByIdSummary(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/news/stories/{id}/summary', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'getApiV1NewsStoriesByIdSummary',
        method: 'get',
        path: '/api/v1/news/stories/{id}/summary',
    }, options.signal);
}
export function getApiV1NewsTrending(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/news/trending', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1NewsTrending', method: 'get', path: '/api/v1/news/trending' }, options.signal);
}
export function getApiV1Onboarding(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/onboarding', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1Onboarding', method: 'get', path: '/api/v1/onboarding' }, options.signal);
}
export function getApiV1ParcelsCarriers(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/parcels/carriers', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1ParcelsCarriers', method: 'get', path: '/api/v1/parcels/carriers' }, options.signal);
}
export function getApiV1Presets(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/presets', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1Presets', method: 'get', path: '/api/v1/presets' }, options.signal);
}
export function getApiV1PushKey(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/push/key', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1PushKey', method: 'get', path: '/api/v1/push/key' }, options.signal);
}
export function getApiV1ReferenceCoverageRegions(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/reference/coverage-regions', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'getApiV1ReferenceCoverageRegions',
        method: 'get',
        path: '/api/v1/reference/coverage-regions',
    }, options.signal);
}
export function getApiV1ReferenceOfficialSources(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/reference/official-sources', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'getApiV1ReferenceOfficialSources',
        method: 'get',
        path: '/api/v1/reference/official-sources',
    }, options.signal);
}
export function getApiV1Releases(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/releases', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1Releases', method: 'get', path: '/api/v1/releases' }, options.signal);
}
export function getApiV1SByCode(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/s/{code}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'text',
        redirect: 'manual',
    }), { id: 'getApiV1SByCode', method: 'get', path: '/api/v1/s/{code}' }, options.signal);
}
export function getApiV1Search(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/search', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1Search', method: 'get', path: '/api/v1/search' }, options.signal);
}
export function getApiV1SignalsCentralBanks(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/signals/central-banks', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1SignalsCentralBanks', method: 'get', path: '/api/v1/signals/central-banks' }, options.signal);
}
export function getApiV1SignalsCommodities(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/signals/commodities', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1SignalsCommodities', method: 'get', path: '/api/v1/signals/commodities' }, options.signal);
}
export function getApiV1SignalsMacro(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/signals/macro', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1SignalsMacro', method: 'get', path: '/api/v1/signals/macro' }, options.signal);
}
export function getApiV1SignalsPredictions(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/signals/predictions', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1SignalsPredictions', method: 'get', path: '/api/v1/signals/predictions' }, options.signal);
}
export function getApiV1Stream(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/stream', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'stream',
    }), { id: 'getApiV1Stream', method: 'get', path: '/api/v1/stream', stream: true }, options.signal);
}
export function getApiV1TimelineSummary(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/timeline/summary', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1TimelineSummary', method: 'get', path: '/api/v1/timeline/summary' }, options.signal);
}
export function getApiV1TransportAirport(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/transport/airport', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1TransportAirport', method: 'get', path: '/api/v1/transport/airport' }, options.signal);
}
export function getApiV1TransportDepartures(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/transport/departures', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1TransportDepartures', method: 'get', path: '/api/v1/transport/departures' }, options.signal);
}
export function getApiV1TransportFerries(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/transport/ferries', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1TransportFerries', method: 'get', path: '/api/v1/transport/ferries' }, options.signal);
}
export function getApiV1TransportRoads(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/transport/roads', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1TransportRoads', method: 'get', path: '/api/v1/transport/roads' }, options.signal);
}
export function getApiV1TransportStatus(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/transport/status', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1TransportStatus', method: 'get', path: '/api/v1/transport/status' }, options.signal);
}
export function getApiV1TransportStops(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/transport/stops', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1TransportStops', method: 'get', path: '/api/v1/transport/stops' }, options.signal);
}
export function getApiV1Weather(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/weather', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1Weather', method: 'get', path: '/api/v1/weather' }, options.signal);
}
export function getApiV1WeatherCompare(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/weather/compare', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1WeatherCompare', method: 'get', path: '/api/v1/weather/compare' }, options.signal);
}
export function getApiV1WeatherNature(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/weather/nature', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1WeatherNature', method: 'get', path: '/api/v1/weather/nature' }, options.signal);
}
export function getApiV1WeatherNowcast(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/weather/nowcast', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1WeatherNowcast', method: 'get', path: '/api/v1/weather/nowcast' }, options.signal);
}
export function getApiV1WeatherRadar(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/api/v1/weather/radar', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getApiV1WeatherRadar', method: 'get', path: '/api/v1/weather/radar' }, options.signal);
}
export function getApiV1WeatherRadarTilesByTimeByZByXByYPng(client, options) {
    return client.execute((signal) => client.raw.GET('/api/v1/weather/radar/tiles/{time}/{z}/{x}/{y}.png', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'arrayBuffer',
    }), {
        id: 'getApiV1WeatherRadarTilesByTimeByZByXByYPng',
        method: 'get',
        path: '/api/v1/weather/radar/tiles/{time}/{z}/{x}/{y}.png',
    }, options.signal);
}
export function getHealth(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/health', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getHealth', method: 'get', path: '/health' }, options.signal);
}
export function getHealthReady(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/health/ready', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getHealthReady', method: 'get', path: '/health/ready' }, options.signal);
}
export function getLive(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/live', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getLive', method: 'get', path: '/live' }, options.signal);
}
export function getMetrics(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/metrics', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'text',
    }), { id: 'getMetrics', method: 'get', path: '/metrics' }, options.signal);
}
export function getReady(client, options = {}) {
    return client.execute((signal) => client.raw.GET('/ready', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'getReady', method: 'get', path: '/ready' }, options.signal);
}
export function patchApiV1AdminDeviceReleasesById(client, options) {
    return client.execute((signal) => client.raw.PATCH('/api/v1/admin/device-releases/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'patchApiV1AdminDeviceReleasesById',
        method: 'patch',
        path: '/api/v1/admin/device-releases/{id}',
    }, options.signal);
}
export function patchApiV1AdminExperimentsById(client, options) {
    return client.execute((signal) => client.raw.PATCH('/api/v1/admin/experiments/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'patchApiV1AdminExperimentsById',
        method: 'patch',
        path: '/api/v1/admin/experiments/{id}',
    }, options.signal);
}
export function patchApiV1AdminFeedbackById(client, options) {
    return client.execute((signal) => client.raw.PATCH('/api/v1/admin/feedback/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'patchApiV1AdminFeedbackById', method: 'patch', path: '/api/v1/admin/feedback/{id}' }, options.signal);
}
export function patchApiV1AdminUsersById(client, options) {
    return client.execute((signal) => client.raw.PATCH('/api/v1/admin/users/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'patchApiV1AdminUsersById', method: 'patch', path: '/api/v1/admin/users/{id}' }, options.signal);
}
export function patchApiV1HouseholdsById(client, options) {
    return client.execute((signal) => client.raw.PATCH('/api/v1/households/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'patchApiV1HouseholdsById', method: 'patch', path: '/api/v1/households/{id}' }, options.signal);
}
export function patchApiV1HouseholdsByIdListsByListId(client, options) {
    return client.execute((signal) => client.raw.PATCH('/api/v1/households/{id}/lists/{listId}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'patchApiV1HouseholdsByIdListsByListId',
        method: 'patch',
        path: '/api/v1/households/{id}/lists/{listId}',
    }, options.signal);
}
export function patchApiV1HouseholdsByIdListsByListIdItemsByItemId(client, options) {
    return client.execute((signal) => client.raw.PATCH('/api/v1/households/{id}/lists/{listId}/items/{itemId}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'patchApiV1HouseholdsByIdListsByListIdItemsByItemId',
        method: 'patch',
        path: '/api/v1/households/{id}/lists/{listId}/items/{itemId}',
    }, options.signal);
}
export function patchApiV1HouseholdsByIdNotesByNoteId(client, options) {
    return client.execute((signal) => client.raw.PATCH('/api/v1/households/{id}/notes/{noteId}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'patchApiV1HouseholdsByIdNotesByNoteId',
        method: 'patch',
        path: '/api/v1/households/{id}/notes/{noteId}',
    }, options.signal);
}
export function patchApiV1HouseholdsByIdRemindersByReminderId(client, options) {
    return client.execute((signal) => client.raw.PATCH('/api/v1/households/{id}/reminders/{reminderId}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'patchApiV1HouseholdsByIdRemindersByReminderId',
        method: 'patch',
        path: '/api/v1/households/{id}/reminders/{reminderId}',
    }, options.signal);
}
export function patchApiV1MeAutomationsById(client, options) {
    return client.execute((signal) => client.raw.PATCH('/api/v1/me/automations/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'patchApiV1MeAutomationsById', method: 'patch', path: '/api/v1/me/automations/{id}' }, options.signal);
}
export function patchApiV1MeCalendarsConnectionsById(client, options) {
    return client.execute((signal) => client.raw.PATCH('/api/v1/me/calendars/connections/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'patchApiV1MeCalendarsConnectionsById',
        method: 'patch',
        path: '/api/v1/me/calendars/connections/{id}',
    }, options.signal);
}
export function patchApiV1MeDevicesById(client, options) {
    return client.execute((signal) => client.raw.PATCH('/api/v1/me/devices/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'patchApiV1MeDevicesById', method: 'patch', path: '/api/v1/me/devices/{id}' }, options.signal);
}
export function patchApiV1MeNotificationsById(client, options) {
    return client.execute((signal) => client.raw.PATCH('/api/v1/me/notifications/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'patchApiV1MeNotificationsById', method: 'patch', path: '/api/v1/me/notifications/{id}' }, options.signal);
}
export function postApiV1AdminBroadcasts(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/admin/broadcasts', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'postApiV1AdminBroadcasts', method: 'post', path: '/api/v1/admin/broadcasts' }, options.signal);
}
export function postApiV1AdminClassifiersRetrain(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/admin/classifiers/retrain', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'postApiV1AdminClassifiersRetrain',
        method: 'post',
        path: '/api/v1/admin/classifiers/retrain',
    }, options.signal);
}
export function postApiV1AdminDataQualityAlertsByIdAck(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/admin/data-quality/alerts/{id}/ack', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'postApiV1AdminDataQualityAlertsByIdAck',
        method: 'post',
        path: '/api/v1/admin/data-quality/alerts/{id}/ack',
    }, options.signal);
}
export function postApiV1AdminDeviceReleases(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/admin/device-releases', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'postApiV1AdminDeviceReleases', method: 'post', path: '/api/v1/admin/device-releases' }, options.signal);
}
export function postApiV1AdminDevicesByIdLogRequests(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/admin/devices/{id}/log-requests', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'postApiV1AdminDevicesByIdLogRequests',
        method: 'post',
        path: '/api/v1/admin/devices/{id}/log-requests',
    }, options.signal);
}
export function postApiV1AdminExperiments(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/admin/experiments', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'postApiV1AdminExperiments', method: 'post', path: '/api/v1/admin/experiments' }, options.signal);
}
export function postApiV1AdminFeatureFlags(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/admin/feature-flags', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'postApiV1AdminFeatureFlags', method: 'post', path: '/api/v1/admin/feature-flags' }, options.signal);
}
export function postApiV1AdminJobsByNameRuns(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/admin/jobs/{name}/runs', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'postApiV1AdminJobsByNameRuns', method: 'post', path: '/api/v1/admin/jobs/{name}/runs' }, options.signal);
}
export function postApiV1AdminReleases(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/admin/releases', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'postApiV1AdminReleases', method: 'post', path: '/api/v1/admin/releases' }, options.signal);
}
export function postApiV1AdminTariffsComponents(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/admin/tariffs/components', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'postApiV1AdminTariffsComponents',
        method: 'post',
        path: '/api/v1/admin/tariffs/components',
    }, options.signal);
}
export function postApiV1AdminTariffsNetwork(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/admin/tariffs/network', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'postApiV1AdminTariffsNetwork', method: 'post', path: '/api/v1/admin/tariffs/network' }, options.signal);
}
export function postApiV1AnalyticsEvents(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/analytics/events', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'postApiV1AnalyticsEvents', method: 'post', path: '/api/v1/analytics/events' }, options.signal);
}
export function postApiV1AuthForgot(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/auth/forgot', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'postApiV1AuthForgot', method: 'post', path: '/api/v1/auth/forgot' }, options.signal);
}
export function postApiV1AuthLogin(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/auth/login', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'postApiV1AuthLogin', method: 'post', path: '/api/v1/auth/login' }, options.signal);
}
export function postApiV1AuthLogout(client, options = {}) {
    return client.execute((signal) => client.raw.POST('/api/v1/auth/logout', {
        ...options,
        signal: requestSignal(signal, options.signal),
    }), { id: 'postApiV1AuthLogout', method: 'post', path: '/api/v1/auth/logout' }, options.signal);
}
export function postApiV1AuthRegister(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/auth/register', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'postApiV1AuthRegister', method: 'post', path: '/api/v1/auth/register' }, options.signal);
}
export function postApiV1AuthResendVerification(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/auth/resend-verification', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'postApiV1AuthResendVerification',
        method: 'post',
        path: '/api/v1/auth/resend-verification',
    }, options.signal);
}
export function postApiV1AuthReset(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/auth/reset', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'postApiV1AuthReset', method: 'post', path: '/api/v1/auth/reset' }, options.signal);
}
export function postApiV1AuthVerifyEmail(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/auth/verify-email', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'postApiV1AuthVerifyEmail', method: 'post', path: '/api/v1/auth/verify-email' }, options.signal);
}
export function postApiV1DevicesByIdActions(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/devices/{id}/actions', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'postApiV1DevicesByIdActions', method: 'post', path: '/api/v1/devices/{id}/actions' }, options.signal);
}
export function postApiV1DevicesByIdActionsByActionIdAck(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/devices/{id}/actions/{actionId}/ack', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'postApiV1DevicesByIdActionsByActionIdAck',
        method: 'post',
        path: '/api/v1/devices/{id}/actions/{actionId}/ack',
    }, options.signal);
}
export function postApiV1DevicesByIdAnalyticsEvents(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/devices/{id}/analytics/events', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'postApiV1DevicesByIdAnalyticsEvents',
        method: 'post',
        path: '/api/v1/devices/{id}/analytics/events',
    }, options.signal);
}
export function postApiV1DevicesByIdAutomationsByRuleIdOverride(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/devices/{id}/automations/{ruleId}/override', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'postApiV1DevicesByIdAutomationsByRuleIdOverride',
        method: 'post',
        path: '/api/v1/devices/{id}/automations/{ruleId}/override',
    }, options.signal);
}
export function postApiV1DevicesByIdCoverage(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/devices/{id}/coverage', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'postApiV1DevicesByIdCoverage', method: 'post', path: '/api/v1/devices/{id}/coverage' }, options.signal);
}
export function postApiV1DevicesByIdEvents(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/devices/{id}/events', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'postApiV1DevicesByIdEvents', method: 'post', path: '/api/v1/devices/{id}/events' }, options.signal);
}
export function postApiV1DevicesByIdExperimentsByExperimentIdEvents(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/devices/{id}/experiments/{experimentId}/events', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'postApiV1DevicesByIdExperimentsByExperimentIdEvents',
        method: 'post',
        path: '/api/v1/devices/{id}/experiments/{experimentId}/events',
    }, options.signal);
}
export function postApiV1DevicesByIdFeedback(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/devices/{id}/feedback', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'postApiV1DevicesByIdFeedback', method: 'post', path: '/api/v1/devices/{id}/feedback' }, options.signal);
}
export function postApiV1DevicesByIdHeartbeat(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/devices/{id}/heartbeat', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'postApiV1DevicesByIdHeartbeat', method: 'post', path: '/api/v1/devices/{id}/heartbeat' }, options.signal);
}
export function postApiV1DevicesByIdHomeActions(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/devices/{id}/home/actions', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'postApiV1DevicesByIdHomeActions',
        method: 'post',
        path: '/api/v1/devices/{id}/home/actions',
    }, options.signal);
}
export function postApiV1DevicesByIdHomeCommandsByCommandIdResult(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/devices/{id}/home-commands/{commandId}/result', {
        ...options,
        signal: requestSignal(signal, options.signal),
    }), {
        id: 'postApiV1DevicesByIdHomeCommandsByCommandIdResult',
        method: 'post',
        path: '/api/v1/devices/{id}/home-commands/{commandId}/result',
    }, options.signal);
}
export function postApiV1DevicesByIdHomeCommandsClaim(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/devices/{id}/home-commands/claim', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'postApiV1DevicesByIdHomeCommandsClaim',
        method: 'post',
        path: '/api/v1/devices/{id}/home-commands/claim',
    }, options.signal);
}
export function postApiV1DevicesByIdHouseholdActions(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/devices/{id}/household/actions', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'postApiV1DevicesByIdHouseholdActions',
        method: 'post',
        path: '/api/v1/devices/{id}/household/actions',
    }, options.signal);
}
export function postApiV1DevicesByIdLogRequestsByRequestIdResult(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/devices/{id}/log-requests/{requestId}/result', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'postApiV1DevicesByIdLogRequestsByRequestIdResult',
        method: 'post',
        path: '/api/v1/devices/{id}/log-requests/{requestId}/result',
    }, options.signal);
}
export function postApiV1DevicesByIdNarration(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/devices/{id}/narration', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'postApiV1DevicesByIdNarration', method: 'post', path: '/api/v1/devices/{id}/narration' }, options.signal);
}
export function postApiV1DevicesByIdReleasesByReleaseIdSeen(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/devices/{id}/releases/{releaseId}/seen', {
        ...options,
        signal: requestSignal(signal, options.signal),
    }), {
        id: 'postApiV1DevicesByIdReleasesByReleaseIdSeen',
        method: 'post',
        path: '/api/v1/devices/{id}/releases/{releaseId}/seen',
    }, options.signal);
}
export function postApiV1DevicesByIdStorySummary(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/devices/{id}/story-summary', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'postApiV1DevicesByIdStorySummary',
        method: 'post',
        path: '/api/v1/devices/{id}/story-summary',
    }, options.signal);
}
export function postApiV1DevicesByIdTranslations(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/devices/{id}/translations', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'postApiV1DevicesByIdTranslations',
        method: 'post',
        path: '/api/v1/devices/{id}/translations',
    }, options.signal);
}
export function postApiV1DevicesPair(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/devices/pair', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'postApiV1DevicesPair', method: 'post', path: '/api/v1/devices/pair' }, options.signal);
}
export function postApiV1DevicesPairingCode(client, options = {}) {
    return client.execute((signal) => client.raw.POST('/api/v1/devices/pairing-code', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'postApiV1DevicesPairingCode', method: 'post', path: '/api/v1/devices/pairing-code' }, options.signal);
}
export function postApiV1DevicesRegister(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/devices/register', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'postApiV1DevicesRegister', method: 'post', path: '/api/v1/devices/register' }, options.signal);
}
export function postApiV1EmailBounces(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/email/bounces', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'postApiV1EmailBounces', method: 'post', path: '/api/v1/email/bounces' }, options.signal);
}
export function postApiV1EmailUnsubscribe(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/email/unsubscribe', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'postApiV1EmailUnsubscribe', method: 'post', path: '/api/v1/email/unsubscribe' }, options.signal);
}
export function postApiV1HouseholdsByIdInvites(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/households/{id}/invites', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'postApiV1HouseholdsByIdInvites',
        method: 'post',
        path: '/api/v1/households/{id}/invites',
    }, options.signal);
}
export function postApiV1HouseholdsByIdLists(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/households/{id}/lists', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'postApiV1HouseholdsByIdLists', method: 'post', path: '/api/v1/households/{id}/lists' }, options.signal);
}
export function postApiV1HouseholdsByIdListsByListIdItems(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/households/{id}/lists/{listId}/items', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'postApiV1HouseholdsByIdListsByListIdItems',
        method: 'post',
        path: '/api/v1/households/{id}/lists/{listId}/items',
    }, options.signal);
}
export function postApiV1HouseholdsByIdNotes(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/households/{id}/notes', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'postApiV1HouseholdsByIdNotes', method: 'post', path: '/api/v1/households/{id}/notes' }, options.signal);
}
export function postApiV1HouseholdsByIdNoticesByNoticeIdRead(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/households/{id}/notices/{noticeId}/read', {
        ...options,
        signal: requestSignal(signal, options.signal),
    }), {
        id: 'postApiV1HouseholdsByIdNoticesByNoticeIdRead',
        method: 'post',
        path: '/api/v1/households/{id}/notices/{noticeId}/read',
    }, options.signal);
}
export function postApiV1HouseholdsByIdReminders(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/households/{id}/reminders', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'postApiV1HouseholdsByIdReminders',
        method: 'post',
        path: '/api/v1/households/{id}/reminders',
    }, options.signal);
}
export function postApiV1HouseholdsByIdTransfer(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/households/{id}/transfer', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'postApiV1HouseholdsByIdTransfer',
        method: 'post',
        path: '/api/v1/households/{id}/transfer',
    }, options.signal);
}
export function postApiV1MeAlertRules(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/me/alert-rules', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'postApiV1MeAlertRules', method: 'post', path: '/api/v1/me/alert-rules' }, options.signal);
}
export function postApiV1MeAlerts(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/me/alerts', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'postApiV1MeAlerts', method: 'post', path: '/api/v1/me/alerts' }, options.signal);
}
export function postApiV1MeAutomations(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/me/automations', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'postApiV1MeAutomations', method: 'post', path: '/api/v1/me/automations' }, options.signal);
}
export function postApiV1MeAutomationsByIdOverride(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/me/automations/{id}/override', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'postApiV1MeAutomationsByIdOverride',
        method: 'post',
        path: '/api/v1/me/automations/{id}/override',
    }, options.signal);
}
export function postApiV1MeCalendarsConnectionsByIdEvents(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/me/calendars/connections/{id}/events', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'postApiV1MeCalendarsConnectionsByIdEvents',
        method: 'post',
        path: '/api/v1/me/calendars/connections/{id}/events',
    }, options.signal);
}
export function postApiV1MeCalendarsIcs(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/me/calendars/ics', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'postApiV1MeCalendarsIcs', method: 'post', path: '/api/v1/me/calendars/ics' }, options.signal);
}
export function postApiV1MeCalendarsOauthByProviderComplete(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/me/calendars/oauth/{provider}/complete', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'postApiV1MeCalendarsOauthByProviderComplete',
        method: 'post',
        path: '/api/v1/me/calendars/oauth/{provider}/complete',
    }, options.signal);
}
export function postApiV1MeCalendarsOauthByProviderStart(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/me/calendars/oauth/{provider}/start', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'postApiV1MeCalendarsOauthByProviderStart',
        method: 'post',
        path: '/api/v1/me/calendars/oauth/{provider}/start',
    }, options.signal);
}
export function postApiV1MeDevicesByIdLogConsents(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/me/devices/{id}/log-consents', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'postApiV1MeDevicesByIdLogConsents',
        method: 'post',
        path: '/api/v1/me/devices/{id}/log-consents',
    }, options.signal);
}
export function postApiV1MeExperimentsByIdEvents(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/me/experiments/{id}/events', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'postApiV1MeExperimentsByIdEvents',
        method: 'post',
        path: '/api/v1/me/experiments/{id}/events',
    }, options.signal);
}
export function postApiV1MeFeedback(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/me/feedback', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'postApiV1MeFeedback', method: 'post', path: '/api/v1/me/feedback' }, options.signal);
}
export function postApiV1MeHistory(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/me/history', {
        ...options,
        signal: requestSignal(signal, options.signal),
    }), { id: 'postApiV1MeHistory', method: 'post', path: '/api/v1/me/history' }, options.signal);
}
export function postApiV1MeHouseholdInvitesAccept(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/me/household-invites/accept', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'postApiV1MeHouseholdInvitesAccept',
        method: 'post',
        path: '/api/v1/me/household-invites/accept',
    }, options.signal);
}
export function postApiV1MeHouseholds(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/me/households', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'postApiV1MeHouseholds', method: 'post', path: '/api/v1/me/households' }, options.signal);
}
export function postApiV1MeIntegrationsHomeassistantServices(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/me/integrations/homeassistant/services', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'postApiV1MeIntegrationsHomeassistantServices',
        method: 'post',
        path: '/api/v1/me/integrations/homeassistant/services',
    }, options.signal);
}
export function postApiV1MeIntegrationsShelly(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/me/integrations/shelly', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'postApiV1MeIntegrationsShelly', method: 'post', path: '/api/v1/me/integrations/shelly' }, options.signal);
}
export function postApiV1MeIntegrationsShellyByIdSwitch(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/me/integrations/shelly/{id}/switch', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'postApiV1MeIntegrationsShellyByIdSwitch',
        method: 'post',
        path: '/api/v1/me/integrations/shelly/{id}/switch',
    }, options.signal);
}
export function postApiV1MeIntegrationsShellyDiscover(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/me/integrations/shelly/discover', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'postApiV1MeIntegrationsShellyDiscover',
        method: 'post',
        path: '/api/v1/me/integrations/shelly/discover',
    }, options.signal);
}
export function postApiV1MeNewsFilters(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/me/news-filters', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'postApiV1MeNewsFilters', method: 'post', path: '/api/v1/me/news-filters' }, options.signal);
}
export function postApiV1MeNotificationsByIdRead(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/me/notifications/{id}/read', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'postApiV1MeNotificationsByIdRead',
        method: 'post',
        path: '/api/v1/me/notifications/{id}/read',
    }, options.signal);
}
export function postApiV1MeParcels(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/me/parcels', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'postApiV1MeParcels', method: 'post', path: '/api/v1/me/parcels' }, options.signal);
}
export function postApiV1MePortfolio(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/me/portfolio', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'postApiV1MePortfolio', method: 'post', path: '/api/v1/me/portfolio' }, options.signal);
}
export function postApiV1MePushSubscriptions(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/me/push-subscriptions', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'postApiV1MePushSubscriptions', method: 'post', path: '/api/v1/me/push-subscriptions' }, options.signal);
}
export function postApiV1MeSaved(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/me/saved', {
        ...options,
        signal: requestSignal(signal, options.signal),
    }), { id: 'postApiV1MeSaved', method: 'post', path: '/api/v1/me/saved' }, options.signal);
}
export function postApiV1MeStops(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/me/stops', {
        ...options,
        signal: requestSignal(signal, options.signal),
    }), { id: 'postApiV1MeStops', method: 'post', path: '/api/v1/me/stops' }, options.signal);
}
export function postApiV1NewsTranslations(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/news/translations', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'postApiV1NewsTranslations', method: 'post', path: '/api/v1/news/translations' }, options.signal);
}
export function postApiV1OnboardingComplete(client, options = {}) {
    return client.execute((signal) => client.raw.POST('/api/v1/onboarding/complete', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'postApiV1OnboardingComplete', method: 'post', path: '/api/v1/onboarding/complete' }, options.signal);
}
export function postApiV1OnboardingPreview(client, options) {
    return client.execute((signal) => client.raw.POST('/api/v1/onboarding/preview', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'postApiV1OnboardingPreview', method: 'post', path: '/api/v1/onboarding/preview' }, options.signal);
}
export function postApiV1OnboardingSkip(client, options = {}) {
    return client.execute((signal) => client.raw.POST('/api/v1/onboarding/skip', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'postApiV1OnboardingSkip', method: 'post', path: '/api/v1/onboarding/skip' }, options.signal);
}
export function putApiV1AdminCuratedStoriesByStoryId(client, options) {
    return client.execute((signal) => client.raw.PUT('/api/v1/admin/curated-stories/{storyId}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'putApiV1AdminCuratedStoriesByStoryId',
        method: 'put',
        path: '/api/v1/admin/curated-stories/{storyId}',
    }, options.signal);
}
export function putApiV1AdminFeatureFlagsById(client, options) {
    return client.execute((signal) => client.raw.PUT('/api/v1/admin/feature-flags/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'putApiV1AdminFeatureFlagsById',
        method: 'put',
        path: '/api/v1/admin/feature-flags/{id}',
    }, options.signal);
}
export function putApiV1AdminFeedbackByIdLabel(client, options) {
    return client.execute((signal) => client.raw.PUT('/api/v1/admin/feedback/{id}/label', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'putApiV1AdminFeedbackByIdLabel',
        method: 'put',
        path: '/api/v1/admin/feedback/{id}/label',
    }, options.signal);
}
export function putApiV1DevicesByIdDisplaySettings(client, options) {
    return client.execute((signal) => client.raw.PUT('/api/v1/devices/{id}/display-settings', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'putApiV1DevicesByIdDisplaySettings',
        method: 'put',
        path: '/api/v1/devices/{id}/display-settings',
    }, options.signal);
}
export function putApiV1HouseholdsByIdDevicesByDeviceId(client, options) {
    return client.execute((signal) => client.raw.PUT('/api/v1/households/{id}/devices/{deviceId}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'putApiV1HouseholdsByIdDevicesByDeviceId',
        method: 'put',
        path: '/api/v1/households/{id}/devices/{deviceId}',
    }, options.signal);
}
export function putApiV1MeAlertRules(client, options) {
    return client.execute((signal) => client.raw.PUT('/api/v1/me/alert-rules', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'putApiV1MeAlertRules', method: 'put', path: '/api/v1/me/alert-rules' }, options.signal);
}
export function putApiV1MeAlertRulesById(client, options) {
    return client.execute((signal) => client.raw.PUT('/api/v1/me/alert-rules/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'putApiV1MeAlertRulesById', method: 'put', path: '/api/v1/me/alert-rules/{id}' }, options.signal);
}
export function putApiV1MeAnalyticsSettings(client, options) {
    return client.execute((signal) => client.raw.PUT('/api/v1/me/analytics-settings', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'putApiV1MeAnalyticsSettings', method: 'put', path: '/api/v1/me/analytics-settings' }, options.signal);
}
export function putApiV1MeEmailSettings(client, options) {
    return client.execute((signal) => client.raw.PUT('/api/v1/me/email-settings', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'putApiV1MeEmailSettings', method: 'put', path: '/api/v1/me/email-settings' }, options.signal);
}
export function putApiV1MeEnergySettings(client, options) {
    return client.execute((signal) => client.raw.PUT('/api/v1/me/energy-settings', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'putApiV1MeEnergySettings', method: 'put', path: '/api/v1/me/energy-settings' }, options.signal);
}
export function putApiV1MeForecastSettings(client, options) {
    return client.execute((signal) => client.raw.PUT('/api/v1/me/forecast-settings', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'putApiV1MeForecastSettings', method: 'put', path: '/api/v1/me/forecast-settings' }, options.signal);
}
export function putApiV1MeIntegrationsHomeassistant(client, options) {
    return client.execute((signal) => client.raw.PUT('/api/v1/me/integrations/homeassistant', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'putApiV1MeIntegrationsHomeassistant',
        method: 'put',
        path: '/api/v1/me/integrations/homeassistant',
    }, options.signal);
}
export function putApiV1MePortfolioById(client, options) {
    return client.execute((signal) => client.raw.PUT('/api/v1/me/portfolio/{id}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'putApiV1MePortfolioById', method: 'put', path: '/api/v1/me/portfolio/{id}' }, options.signal);
}
export function putApiV1MePreferences(client, options) {
    return client.execute((signal) => client.raw.PUT('/api/v1/me/preferences', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'putApiV1MePreferences', method: 'put', path: '/api/v1/me/preferences' }, options.signal);
}
export function putApiV1MePushSettings(client, options) {
    return client.execute((signal) => client.raw.PUT('/api/v1/me/push-settings', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), { id: 'putApiV1MePushSettings', method: 'put', path: '/api/v1/me/push-settings' }, options.signal);
}
export function putApiV1OnboardingStepsByStepId(client, options) {
    return client.execute((signal) => client.raw.PUT('/api/v1/onboarding/steps/{stepId}', {
        ...options,
        signal: requestSignal(signal, options.signal),
        parseAs: 'json',
    }), {
        id: 'putApiV1OnboardingStepsByStepId',
        method: 'put',
        path: '/api/v1/onboarding/steps/{stepId}',
    }, options.signal);
}
