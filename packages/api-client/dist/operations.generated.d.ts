import type { FetchOptions } from 'openapi-fetch';
import type { operations } from './schema.generated.js';
import { type HommikClient } from './client.js';
export type DeleteApiV1AdminBroadcastsByIdRequest = Omit<FetchOptions<operations['deleteApiV1AdminBroadcastsById']>, 'parseAs'>;
export declare function deleteApiV1AdminBroadcastsById(client: HommikClient, options: DeleteApiV1AdminBroadcastsByIdRequest): Promise<undefined>;
export type DeleteApiV1AdminBroadcastsByIdResponse = Awaited<ReturnType<typeof deleteApiV1AdminBroadcastsById>>;
export type DeleteApiV1AdminCuratedStoriesByStoryIdRequest = Omit<FetchOptions<operations['deleteApiV1AdminCuratedStoriesByStoryId']>, 'parseAs'>;
export declare function deleteApiV1AdminCuratedStoriesByStoryId(client: HommikClient, options: DeleteApiV1AdminCuratedStoriesByStoryIdRequest): Promise<undefined>;
export type DeleteApiV1AdminCuratedStoriesByStoryIdResponse = Awaited<ReturnType<typeof deleteApiV1AdminCuratedStoriesByStoryId>>;
export type DeleteApiV1AdminEmailSuppressionsByIdRequest = Omit<FetchOptions<operations['deleteApiV1AdminEmailSuppressionsById']>, 'parseAs'>;
export declare function deleteApiV1AdminEmailSuppressionsById(client: HommikClient, options: DeleteApiV1AdminEmailSuppressionsByIdRequest): Promise<undefined>;
export type DeleteApiV1AdminEmailSuppressionsByIdResponse = Awaited<ReturnType<typeof deleteApiV1AdminEmailSuppressionsById>>;
export type DeleteApiV1AdminFeatureFlagsByIdRequest = Omit<FetchOptions<operations['deleteApiV1AdminFeatureFlagsById']>, 'parseAs'>;
export declare function deleteApiV1AdminFeatureFlagsById(client: HommikClient, options: DeleteApiV1AdminFeatureFlagsByIdRequest): Promise<undefined>;
export type DeleteApiV1AdminFeatureFlagsByIdResponse = Awaited<ReturnType<typeof deleteApiV1AdminFeatureFlagsById>>;
export type DeleteApiV1HouseholdsByIdRequest = Omit<FetchOptions<operations['deleteApiV1HouseholdsById']>, 'parseAs'>;
export declare function deleteApiV1HouseholdsById(client: HommikClient, options: DeleteApiV1HouseholdsByIdRequest): Promise<undefined>;
export type DeleteApiV1HouseholdsByIdResponse = Awaited<ReturnType<typeof deleteApiV1HouseholdsById>>;
export type DeleteApiV1HouseholdsByIdDevicesByDeviceIdRequest = Omit<FetchOptions<operations['deleteApiV1HouseholdsByIdDevicesByDeviceId']>, 'parseAs'>;
export declare function deleteApiV1HouseholdsByIdDevicesByDeviceId(client: HommikClient, options: DeleteApiV1HouseholdsByIdDevicesByDeviceIdRequest): Promise<undefined>;
export type DeleteApiV1HouseholdsByIdDevicesByDeviceIdResponse = Awaited<ReturnType<typeof deleteApiV1HouseholdsByIdDevicesByDeviceId>>;
export type DeleteApiV1HouseholdsByIdInvitesByInviteIdRequest = Omit<FetchOptions<operations['deleteApiV1HouseholdsByIdInvitesByInviteId']>, 'parseAs'>;
export declare function deleteApiV1HouseholdsByIdInvitesByInviteId(client: HommikClient, options: DeleteApiV1HouseholdsByIdInvitesByInviteIdRequest): Promise<undefined>;
export type DeleteApiV1HouseholdsByIdInvitesByInviteIdResponse = Awaited<ReturnType<typeof deleteApiV1HouseholdsByIdInvitesByInviteId>>;
export type DeleteApiV1HouseholdsByIdListsByListIdRequest = Omit<FetchOptions<operations['deleteApiV1HouseholdsByIdListsByListId']>, 'parseAs'>;
export declare function deleteApiV1HouseholdsByIdListsByListId(client: HommikClient, options: DeleteApiV1HouseholdsByIdListsByListIdRequest): Promise<undefined>;
export type DeleteApiV1HouseholdsByIdListsByListIdResponse = Awaited<ReturnType<typeof deleteApiV1HouseholdsByIdListsByListId>>;
export type DeleteApiV1HouseholdsByIdListsByListIdItemsByItemIdRequest = Omit<FetchOptions<operations['deleteApiV1HouseholdsByIdListsByListIdItemsByItemId']>, 'parseAs'>;
export declare function deleteApiV1HouseholdsByIdListsByListIdItemsByItemId(client: HommikClient, options: DeleteApiV1HouseholdsByIdListsByListIdItemsByItemIdRequest): Promise<undefined>;
export type DeleteApiV1HouseholdsByIdListsByListIdItemsByItemIdResponse = Awaited<ReturnType<typeof deleteApiV1HouseholdsByIdListsByListIdItemsByItemId>>;
export type DeleteApiV1HouseholdsByIdMembersByUserIdRequest = Omit<FetchOptions<operations['deleteApiV1HouseholdsByIdMembersByUserId']>, 'parseAs'>;
export declare function deleteApiV1HouseholdsByIdMembersByUserId(client: HommikClient, options: DeleteApiV1HouseholdsByIdMembersByUserIdRequest): Promise<undefined>;
export type DeleteApiV1HouseholdsByIdMembersByUserIdResponse = Awaited<ReturnType<typeof deleteApiV1HouseholdsByIdMembersByUserId>>;
export type DeleteApiV1HouseholdsByIdNotesByNoteIdRequest = Omit<FetchOptions<operations['deleteApiV1HouseholdsByIdNotesByNoteId']>, 'parseAs'>;
export declare function deleteApiV1HouseholdsByIdNotesByNoteId(client: HommikClient, options: DeleteApiV1HouseholdsByIdNotesByNoteIdRequest): Promise<undefined>;
export type DeleteApiV1HouseholdsByIdNotesByNoteIdResponse = Awaited<ReturnType<typeof deleteApiV1HouseholdsByIdNotesByNoteId>>;
export type DeleteApiV1HouseholdsByIdRemindersByReminderIdRequest = Omit<FetchOptions<operations['deleteApiV1HouseholdsByIdRemindersByReminderId']>, 'parseAs'>;
export declare function deleteApiV1HouseholdsByIdRemindersByReminderId(client: HommikClient, options: DeleteApiV1HouseholdsByIdRemindersByReminderIdRequest): Promise<undefined>;
export type DeleteApiV1HouseholdsByIdRemindersByReminderIdResponse = Awaited<ReturnType<typeof deleteApiV1HouseholdsByIdRemindersByReminderId>>;
export type DeleteApiV1MeRequest = Omit<FetchOptions<operations['deleteApiV1Me']>, 'parseAs'>;
export declare function deleteApiV1Me(client: HommikClient, options: DeleteApiV1MeRequest): Promise<undefined>;
export type DeleteApiV1MeResponse = Awaited<ReturnType<typeof deleteApiV1Me>>;
export type DeleteApiV1MeAlertRulesRequest = Omit<FetchOptions<operations['deleteApiV1MeAlertRules']>, 'parseAs'>;
export declare function deleteApiV1MeAlertRules(client: HommikClient, options: DeleteApiV1MeAlertRulesRequest): Promise<undefined>;
export type DeleteApiV1MeAlertRulesResponse = Awaited<ReturnType<typeof deleteApiV1MeAlertRules>>;
export type DeleteApiV1MeAlertRulesByIdRequest = Omit<FetchOptions<operations['deleteApiV1MeAlertRulesById']>, 'parseAs'>;
export declare function deleteApiV1MeAlertRulesById(client: HommikClient, options: DeleteApiV1MeAlertRulesByIdRequest): Promise<undefined>;
export type DeleteApiV1MeAlertRulesByIdResponse = Awaited<ReturnType<typeof deleteApiV1MeAlertRulesById>>;
export type DeleteApiV1MeAlertsByIdRequest = Omit<FetchOptions<operations['deleteApiV1MeAlertsById']>, 'parseAs'>;
export declare function deleteApiV1MeAlertsById(client: HommikClient, options: DeleteApiV1MeAlertsByIdRequest): Promise<undefined>;
export type DeleteApiV1MeAlertsByIdResponse = Awaited<ReturnType<typeof deleteApiV1MeAlertsById>>;
export type DeleteApiV1MeAutomationsByIdRequest = Omit<FetchOptions<operations['deleteApiV1MeAutomationsById']>, 'parseAs'>;
export declare function deleteApiV1MeAutomationsById(client: HommikClient, options: DeleteApiV1MeAutomationsByIdRequest): Promise<undefined>;
export type DeleteApiV1MeAutomationsByIdResponse = Awaited<ReturnType<typeof deleteApiV1MeAutomationsById>>;
export type DeleteApiV1MeCalendarsConnectionsByIdRequest = Omit<FetchOptions<operations['deleteApiV1MeCalendarsConnectionsById']>, 'parseAs'>;
export declare function deleteApiV1MeCalendarsConnectionsById(client: HommikClient, options: DeleteApiV1MeCalendarsConnectionsByIdRequest): Promise<undefined>;
export type DeleteApiV1MeCalendarsConnectionsByIdResponse = Awaited<ReturnType<typeof deleteApiV1MeCalendarsConnectionsById>>;
export type DeleteApiV1MeDevicesByIdRequest = Omit<FetchOptions<operations['deleteApiV1MeDevicesById']>, 'parseAs'>;
export declare function deleteApiV1MeDevicesById(client: HommikClient, options: DeleteApiV1MeDevicesByIdRequest): Promise<undefined>;
export type DeleteApiV1MeDevicesByIdResponse = Awaited<ReturnType<typeof deleteApiV1MeDevicesById>>;
export type DeleteApiV1MeDevicesByIdLogConsentsByConsentIdRequest = Omit<FetchOptions<operations['deleteApiV1MeDevicesByIdLogConsentsByConsentId']>, 'parseAs'>;
export declare function deleteApiV1MeDevicesByIdLogConsentsByConsentId(client: HommikClient, options: DeleteApiV1MeDevicesByIdLogConsentsByConsentIdRequest): Promise<undefined>;
export type DeleteApiV1MeDevicesByIdLogConsentsByConsentIdResponse = Awaited<ReturnType<typeof deleteApiV1MeDevicesByIdLogConsentsByConsentId>>;
export type DeleteApiV1MeHistoryRequest = Omit<FetchOptions<operations['deleteApiV1MeHistory']>, 'parseAs'>;
export declare function deleteApiV1MeHistory(client: HommikClient, options?: DeleteApiV1MeHistoryRequest): Promise<undefined>;
export type DeleteApiV1MeHistoryResponse = Awaited<ReturnType<typeof deleteApiV1MeHistory>>;
export type DeleteApiV1MeIntegrationsHomeassistantRequest = Omit<FetchOptions<operations['deleteApiV1MeIntegrationsHomeassistant']>, 'parseAs'>;
export declare function deleteApiV1MeIntegrationsHomeassistant(client: HommikClient, options?: DeleteApiV1MeIntegrationsHomeassistantRequest): Promise<undefined>;
export type DeleteApiV1MeIntegrationsHomeassistantResponse = Awaited<ReturnType<typeof deleteApiV1MeIntegrationsHomeassistant>>;
export type DeleteApiV1MeIntegrationsShellyByIdRequest = Omit<FetchOptions<operations['deleteApiV1MeIntegrationsShellyById']>, 'parseAs'>;
export declare function deleteApiV1MeIntegrationsShellyById(client: HommikClient, options: DeleteApiV1MeIntegrationsShellyByIdRequest): Promise<undefined>;
export type DeleteApiV1MeIntegrationsShellyByIdResponse = Awaited<ReturnType<typeof deleteApiV1MeIntegrationsShellyById>>;
export type DeleteApiV1MeNewsFiltersByIdRequest = Omit<FetchOptions<operations['deleteApiV1MeNewsFiltersById']>, 'parseAs'>;
export declare function deleteApiV1MeNewsFiltersById(client: HommikClient, options: DeleteApiV1MeNewsFiltersByIdRequest): Promise<undefined>;
export type DeleteApiV1MeNewsFiltersByIdResponse = Awaited<ReturnType<typeof deleteApiV1MeNewsFiltersById>>;
export type DeleteApiV1MeParcelsByIdRequest = Omit<FetchOptions<operations['deleteApiV1MeParcelsById']>, 'parseAs'>;
export declare function deleteApiV1MeParcelsById(client: HommikClient, options: DeleteApiV1MeParcelsByIdRequest): Promise<undefined>;
export type DeleteApiV1MeParcelsByIdResponse = Awaited<ReturnType<typeof deleteApiV1MeParcelsById>>;
export type DeleteApiV1MePortfolioByIdRequest = Omit<FetchOptions<operations['deleteApiV1MePortfolioById']>, 'parseAs'>;
export declare function deleteApiV1MePortfolioById(client: HommikClient, options: DeleteApiV1MePortfolioByIdRequest): Promise<undefined>;
export type DeleteApiV1MePortfolioByIdResponse = Awaited<ReturnType<typeof deleteApiV1MePortfolioById>>;
export type DeleteApiV1MePushSubscriptionsByIdRequest = Omit<FetchOptions<operations['deleteApiV1MePushSubscriptionsById']>, 'parseAs'>;
export declare function deleteApiV1MePushSubscriptionsById(client: HommikClient, options: DeleteApiV1MePushSubscriptionsByIdRequest): Promise<undefined>;
export type DeleteApiV1MePushSubscriptionsByIdResponse = Awaited<ReturnType<typeof deleteApiV1MePushSubscriptionsById>>;
export type DeleteApiV1MeSavedByArticleIdRequest = Omit<FetchOptions<operations['deleteApiV1MeSavedByArticleId']>, 'parseAs'>;
export declare function deleteApiV1MeSavedByArticleId(client: HommikClient, options: DeleteApiV1MeSavedByArticleIdRequest): Promise<undefined>;
export type DeleteApiV1MeSavedByArticleIdResponse = Awaited<ReturnType<typeof deleteApiV1MeSavedByArticleId>>;
export type DeleteApiV1MeStopsByStopIdRequest = Omit<FetchOptions<operations['deleteApiV1MeStopsByStopId']>, 'parseAs'>;
export declare function deleteApiV1MeStopsByStopId(client: HommikClient, options: DeleteApiV1MeStopsByStopIdRequest): Promise<undefined>;
export type DeleteApiV1MeStopsByStopIdResponse = Awaited<ReturnType<typeof deleteApiV1MeStopsByStopId>>;
export type GetApiOpenapiJsonRequest = Omit<FetchOptions<operations['getApiOpenapiJson']>, 'parseAs'>;
export declare function getApiOpenapiJson(client: HommikClient, options?: GetApiOpenapiJsonRequest): Promise<{
    components: {
        schemas: {
            [x: string]: unknown;
        };
        securitySchemes: {
            [x: string]: unknown;
        };
    };
    info: {
        title: "Hommik API";
        version: "26.0.0";
    };
    openapi: "3.1.0";
    paths: {
        [x: string]: {
            [x: string]: unknown;
        };
    };
    servers: {
        url: string;
    }[];
    'x-hommik-sse': {
        cursor: {
            expiredCode: "STREAM_CURSOR_EXPIRED";
            expiredStatus: 409;
            header: "Last-Event-ID";
            pattern: "^\\d{1,10}$";
            query: "lastEventId";
        };
        events: {
            [x: string]: {
                audience: "public" | "user" | "device";
                delivery: "durable" | "volatile";
                example: unknown;
                payload: {
                    $ref: string;
                };
            };
        };
        heartbeatSeconds: 25;
        path: "/api/v1/stream";
    };
}>;
export type GetApiOpenapiJsonResponse = Awaited<ReturnType<typeof getApiOpenapiJson>>;
export type GetApiV1AdminAnalyticsRequest = Omit<FetchOptions<operations['getApiV1AdminAnalytics']>, 'parseAs'>;
export declare function getApiV1AdminAnalytics(client: HommikClient, options?: GetApiV1AdminAnalyticsRequest): Promise<{
    days: {
        date: string;
        featureUses: number;
        qrScans: number;
        sceneViews: number;
        skips: number;
        taps: number;
    }[];
    features: {
        feature: "news" | "weather" | "electricity" | "markets" | "currency" | "events" | "map" | "baltic" | "signals" | "countries" | "transport" | "calendar" | "digest" | "household" | "home" | "settings" | "onboarding";
        featureUses: number;
        qrScans: number;
        sceneViews: number;
        skips: number;
        taps: number;
    }[];
    from: string;
    retentionMonths: 13;
    scenes: {
        featureUses: number;
        qrScans: number;
        scene: "news" | "weather" | "electricity" | "electricity-week" | "markets" | "world-event" | "baltic" | "transport" | "calendar" | "digest" | "signals";
        sceneViews: number;
        skips: number;
        taps: number;
    }[];
    stale: boolean;
    storage: "daily_aggregates";
    timezone: "Europe/Tallinn";
    to: string;
    totals: {
        featureUses: number;
        qrScans: number;
        sceneViews: number;
        skips: number;
        taps: number;
    };
    updatedAt: string;
}>;
export type GetApiV1AdminAnalyticsResponse = Awaited<ReturnType<typeof getApiV1AdminAnalytics>>;
export type GetApiV1AdminAuditLogRequest = Omit<FetchOptions<operations['getApiV1AdminAuditLog']>, 'parseAs'>;
export declare function getApiV1AdminAuditLog(client: HommikClient, options: GetApiV1AdminAuditLogRequest): Promise<{
    items: {
        action: string;
        actorId: string | null;
        createdAt: string;
        errorCode: string | null;
        finishedAt: string | null;
        id: string;
        method: string;
        requestId: string;
        status: number | null;
        targetId: string | null;
        targetType: string | null;
    }[];
    nextCursor: string | null;
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1AdminAuditLogResponse = Awaited<ReturnType<typeof getApiV1AdminAuditLog>>;
export type GetApiV1AdminBroadcastsRequest = Omit<FetchOptions<operations['getApiV1AdminBroadcasts']>, 'parseAs'>;
export declare function getApiV1AdminBroadcasts(client: HommikClient, options: GetApiV1AdminBroadcastsRequest): Promise<{
    broadcasts: {
        cancelledAt: string | null;
        createdAt: string;
        expiresAt: string;
        id: string;
        recipientCount: number;
        targetKind: "all" | "selected";
        text: {
            en: string;
            et: string;
            ru: string;
        };
    }[];
    nextCursor: string | null;
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1AdminBroadcastsResponse = Awaited<ReturnType<typeof getApiV1AdminBroadcasts>>;
export type GetApiV1AdminClassifierExamplesRequest = Omit<FetchOptions<operations['getApiV1AdminClassifierExamples']>, 'parseAs'>;
export declare function getApiV1AdminClassifierExamples(client: HommikClient, options: GetApiV1AdminClassifierExamplesRequest): Promise<{
    examples: {
        articleId: string;
        category: ("economy" | "tech" | "science" | "health" | "crime" | "accident" | "climate" | "culture" | "sport" | "politics" | "elections" | "conflict" | "muu") | null;
        contentHash: string;
        countryIso2: string | null;
        createdAt: string;
        current: boolean;
        feedbackId: string;
        id: string;
        kind: "category" | "location";
        language: string;
        location: {
            lat: number;
            lon: number;
            name: string;
        } | null;
        summary: string;
        title: string;
        updatedAt: string;
    }[];
    nextCursor: string | null;
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1AdminClassifierExamplesResponse = Awaited<ReturnType<typeof getApiV1AdminClassifierExamples>>;
export type GetApiV1AdminClassifiersAccuracyRequest = Omit<FetchOptions<operations['getApiV1AdminClassifiersAccuracy']>, 'parseAs'>;
export declare function getApiV1AdminClassifiersAccuracy(client: HommikClient, options: GetApiV1AdminClassifiersAccuracyRequest): Promise<{
    evaluations: {
        baselineAccuracy: number | null;
        candidateAccuracy: number | null;
        changedPredictions: number;
        controlSamples: number;
        corpusHash: string;
        coverage: number | null;
        createdAt: string;
        decision: "INSUFFICIENT_LABELS" | "INSUFFICIENT_CONTROLS" | "NO_RULES" | "NO_IMPROVEMENT" | "REGRESSION" | "WOULD_ACTIVATE" | "ACTIVATED" | "UNCHANGED" | "LABELS_CHANGED";
        decisionText: {
            en: string;
            et: string;
            ru: string;
        };
        evaluationGroups: number;
        evaluationSamples: number;
        id: string;
        improvedPredictions: number;
        kind: "category" | "location";
        mode: "evaluate" | "train";
        modelVersion: string | null;
        regressedPredictions: number;
        ruleCount: number;
        status: "evaluated" | "activated" | "retained" | "rejected" | "insufficient_data";
        trainingGroups: number;
        trainingSamples: number;
    }[];
    nextCursor: string | null;
    notice: {
        en: string;
        et: string;
        ru: string;
    };
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1AdminClassifiersAccuracyResponse = Awaited<ReturnType<typeof getApiV1AdminClassifiersAccuracy>>;
export type GetApiV1AdminClassifiersStatusRequest = Omit<FetchOptions<operations['getApiV1AdminClassifiersStatus']>, 'parseAs'>;
export declare function getApiV1AdminClassifiersStatus(client: HommikClient, options?: GetApiV1AdminClassifiersStatusRequest): Promise<{
    available: boolean;
    data: {
        current: number;
        reviewed: number;
        scanned: number;
        truncated: boolean;
    };
    enabled: boolean;
    models: {
        accuracy: {
            baseline: number;
            candidate: number;
            samples: number;
        } | null;
        available: boolean;
        kind: "category" | "location";
        reason: ("INSUFFICIENT_LABELS" | "INSUFFICIENT_CONTROLS" | "NO_VALID_MODEL" | "NOT_TRAINED" | "LABELS_CHANGED" | "BASELINE_CHANGED" | "FEATURE_DISABLED" | "FLAGS_UNAVAILABLE" | "DATA_UNAVAILABLE") | null;
        reasonText: {
            en: string;
            et: string;
            ru: string;
        } | null;
        ruleCount: number;
        trainedAt: string | null;
        version: string | null;
    }[];
    notice: {
        en: string;
        et: string;
        ru: string;
    };
    reason: ("INSUFFICIENT_LABELS" | "INSUFFICIENT_CONTROLS" | "NO_VALID_MODEL" | "NOT_TRAINED" | "LABELS_CHANGED" | "BASELINE_CHANGED" | "FEATURE_DISABLED" | "FLAGS_UNAVAILABLE" | "DATA_UNAVAILABLE") | null;
    reasonText: {
        en: string;
        et: string;
        ru: string;
    } | null;
    schedule: {
        cron: "0 4 * * 1";
        lastRun: {
            error: string | null;
            finishedAt: string | null;
            startedAt: string;
            status: string;
        } | null;
        timezone: "Europe/Tallinn";
    };
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1AdminClassifiersStatusResponse = Awaited<ReturnType<typeof getApiV1AdminClassifiersStatus>>;
export type GetApiV1AdminCuratedStoriesRequest = Omit<FetchOptions<operations['getApiV1AdminCuratedStories']>, 'parseAs'>;
export declare function getApiV1AdminCuratedStories(client: HommikClient, options: GetApiV1AdminCuratedStoriesRequest): Promise<{
    items: {
        createdAt: string;
        expiresAt: string;
        mode: "pin" | "hide";
        priority: number;
        storyId: string;
        updatedAt: string;
    }[];
    nextCursor: string | null;
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1AdminCuratedStoriesResponse = Awaited<ReturnType<typeof getApiV1AdminCuratedStories>>;
export type GetApiV1AdminDataQualityRequest = Omit<FetchOptions<operations['getApiV1AdminDataQuality']>, 'parseAs'>;
export declare function getApiV1AdminDataQuality(client: HommikClient, options: GetApiV1AdminDataQualityRequest): Promise<{
    policy: {
        alertRetentionDays: 90;
        baselineDays: 7;
        duplicateThreshold: 0.8;
        floodMinimumItems: 20;
        floodMultiplier: 5;
        minimumBaselineHours: 24;
        minimumBaselineSamples: 12;
        parseErrorThreshold: 0.2;
        sampleRetentionDays: 14;
        silentHours: 3;
        spotEurMwh: {
            max: 10000;
            min: -1000;
        };
        temperatureC: {
            max: 65;
            min: -100;
        };
        windMs: {
            max: 150;
            min: 0;
        };
    };
    sources: {
        available: boolean;
        id: string;
        issues: ("silent" | "flood" | "parse-errors" | "duplicates" | "implausible")[];
        kind: "rss" | "api" | "map";
        metrics: {
            baselineHours: number;
            baselineItemsPerHour: number | null;
            duplicateRate: number | null;
            invalidItemRate: number | null;
            itemsLast3Hours: number;
            itemsLastHour: number;
            lastSuccessAt: string | null;
            latestItemAgeSeconds: number | null;
            latestItemAt: string | null;
            parseErrorRate: number | null;
            sampleCount: number;
        };
        name: string;
        paused: boolean;
        state: "ok" | "warning" | "critical" | "unobserved" | "paused";
        unit: "articles" | "observations";
    }[];
    stale: boolean;
    updatedAt: string;
    windowHours: number;
}>;
export type GetApiV1AdminDataQualityResponse = Awaited<ReturnType<typeof getApiV1AdminDataQuality>>;
export type GetApiV1AdminDataQualityAlertsRequest = Omit<FetchOptions<operations['getApiV1AdminDataQualityAlerts']>, 'parseAs'>;
export declare function getApiV1AdminDataQualityAlerts(client: HommikClient, options: GetApiV1AdminDataQualityAlertsRequest): Promise<{
    alerts: {
        acknowledgedAt: string | null;
        code: "silent" | "flood" | "parse-errors" | "duplicates" | "implausible";
        id: string;
        lastSeenAt: string;
        openedAt: string;
        resolvedAt: string | null;
        severity: "warning" | "critical";
        sourceId: string;
        text: {
            en: string;
            et: string;
            ru: string;
        };
    }[];
    nextCursor: string | null;
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1AdminDataQualityAlertsResponse = Awaited<ReturnType<typeof getApiV1AdminDataQualityAlerts>>;
export type GetApiV1AdminDataSourcesRequest = Omit<FetchOptions<operations['getApiV1AdminDataSources']>, 'parseAs'>;
export declare function getApiV1AdminDataSources(client: HommikClient, options?: GetApiV1AdminDataSourcesRequest): Promise<{
    sources: {
        available: boolean;
        configured: boolean;
        errorRate24h: number | null;
        errorSamples24h: number;
        id: string;
        items24h: number | null;
        itemUnit: ("articles" | "features" | "cacheEntries") | null;
        kind: "rss" | "map" | "integration";
        lastAttemptAt: string | null;
        lastError: string | null;
        lastSuccessAt: string | null;
        metricsReason: string | null;
        name: string;
        storedItems: number | null;
    }[];
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1AdminDataSourcesResponse = Awaited<ReturnType<typeof getApiV1AdminDataSources>>;
export type GetApiV1AdminDeadLettersRequest = Omit<FetchOptions<operations['getApiV1AdminDeadLetters']>, 'parseAs'>;
export declare function getApiV1AdminDeadLetters(client: HommikClient, options: GetApiV1AdminDeadLettersRequest): Promise<{
    items: {
        attempts: number;
        code: string;
        firstFailedAt: string;
        id: string;
        lastFailedAt: string;
        operation: string;
        provider: string;
    }[];
    nextCursor: string | null;
    stale: false;
    updatedAt: string;
}>;
export type GetApiV1AdminDeadLettersResponse = Awaited<ReturnType<typeof getApiV1AdminDeadLetters>>;
export type GetApiV1AdminDeviceReleasesRequest = Omit<FetchOptions<operations['getApiV1AdminDeviceReleases']>, 'parseAs'>;
export declare function getApiV1AdminDeviceReleases(client: HommikClient, options?: GetApiV1AdminDeviceReleasesRequest): Promise<{
    releases: {
        active: boolean;
        channel: "stable" | "beta";
        createdAt: string;
        downloadUrl: string;
        id: string;
        rollback: boolean;
        rolloutPercent: number;
        sha256: string;
        sizeBytes: number;
        version: string;
    }[];
    stale: false;
    updatedAt: string;
}>;
export type GetApiV1AdminDeviceReleasesResponse = Awaited<ReturnType<typeof getApiV1AdminDeviceReleases>>;
export type GetApiV1AdminDevicesRequest = Omit<FetchOptions<operations['getApiV1AdminDevices']>, 'parseAs'>;
export declare function getApiV1AdminDevices(client: HommikClient, options?: GetApiV1AdminDevicesRequest): Promise<{
    devices: {
        createdAt: string;
        displaySettings: {
            burnInProtection: boolean;
            dayBrightness: number;
            fixedZones: {
                bottom: "ticker" | "none";
                top: "clock-weather-electricity";
            };
            idleReturnSec: number;
            nightMode: {
                behaviour: "dim" | "clock-only" | "off";
                brightness: number;
                enabled: boolean;
                from: string;
                to: string;
            };
            orientation: "portrait" | "landscape";
            performance: "auto" | "full" | "lite";
            revision: number;
            rotationDegrees: 0 | 90 | 180 | 270;
            sceneOrder: "smart" | "fixed";
            scenes: {
                durationSec: number;
                enabled: boolean;
                type: "news" | "weather" | "electricity" | "electricity-week" | "markets" | "world-event" | "baltic" | "transport" | "calendar" | "digest" | "signals";
            }[];
            screenSize: {
                diagonalInch: number | null;
                heightPx: number;
                widthPx: number;
            };
            updatedAt: string;
        };
        health: {
            agentVersion?: string | undefined;
            appVersion: string;
            cpuTempC: number | null;
            currentScene: string | null;
            freeDiskBytes: number | null;
            lastError: string | null;
            osVersion: string;
            uptimeSec: number;
            wifiSignalDbm: number | null;
        } | null;
        id: string;
        lastSeenAt: string | null;
        name: string;
        offline: boolean;
        paired: boolean;
        room: string | null;
        serialSuffix: string;
    }[];
    nextCursor: string | null;
    stale: false;
    updatedAt: string;
}>;
export type GetApiV1AdminDevicesResponse = Awaited<ReturnType<typeof getApiV1AdminDevices>>;
export type GetApiV1AdminDevicesByIdRequest = Omit<FetchOptions<operations['getApiV1AdminDevicesById']>, 'parseAs'>;
export declare function getApiV1AdminDevicesById(client: HommikClient, options: GetApiV1AdminDevicesByIdRequest): Promise<{
    device: {
        createdAt: string;
        displaySettings: {
            burnInProtection: boolean;
            dayBrightness: number;
            fixedZones: {
                bottom: "ticker" | "none";
                top: "clock-weather-electricity";
            };
            idleReturnSec: number;
            nightMode: {
                behaviour: "dim" | "clock-only" | "off";
                brightness: number;
                enabled: boolean;
                from: string;
                to: string;
            };
            orientation: "portrait" | "landscape";
            performance: "auto" | "full" | "lite";
            revision: number;
            rotationDegrees: 0 | 90 | 180 | 270;
            sceneOrder: "smart" | "fixed";
            scenes: {
                durationSec: number;
                enabled: boolean;
                type: "news" | "weather" | "electricity" | "electricity-week" | "markets" | "world-event" | "baltic" | "transport" | "calendar" | "digest" | "signals";
            }[];
            screenSize: {
                diagonalInch: number | null;
                heightPx: number;
                widthPx: number;
            };
            updatedAt: string;
        };
        health: {
            agentVersion?: string | undefined;
            appVersion: string;
            cpuTempC: number | null;
            currentScene: string | null;
            freeDiskBytes: number | null;
            lastError: string | null;
            osVersion: string;
            uptimeSec: number;
            wifiSignalDbm: number | null;
        } | null;
        id: string;
        lastSeenAt: string | null;
        name: string;
        offline: boolean;
        paired: boolean;
        room: string | null;
        serialSuffix: string;
    };
    diagnostics: {
        available: boolean;
        latestConsentExpiresAt: string | null;
        reason: string | null;
    };
    generation: number;
    owner: {
        disabledAt: string | null;
        displayName: string;
        email: string;
        id: string;
    } | null;
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1AdminDevicesByIdResponse = Awaited<ReturnType<typeof getApiV1AdminDevicesById>>;
export type GetApiV1AdminDevicesByIdLogRequestsRequest = Omit<FetchOptions<operations['getApiV1AdminDevicesByIdLogRequests']>, 'parseAs'>;
export declare function getApiV1AdminDevicesByIdLogRequests(client: HommikClient, options: GetApiV1AdminDevicesByIdLogRequestsRequest): Promise<{
    requests: {
        completedAt: string | null;
        consentId: string;
        createdAt: string;
        deviceId: string;
        expiresAt: string;
        generation: number;
        id: string;
        reason: string | null;
        status: "pending" | "completed" | "unavailable" | "expired";
    }[];
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1AdminDevicesByIdLogRequestsResponse = Awaited<ReturnType<typeof getApiV1AdminDevicesByIdLogRequests>>;
export type GetApiV1AdminDevicesByIdLogRequestsByRequestIdRequest = Omit<FetchOptions<operations['getApiV1AdminDevicesByIdLogRequestsByRequestId']>, 'parseAs'>;
export declare function getApiV1AdminDevicesByIdLogRequestsByRequestId(client: HommikClient, options: GetApiV1AdminDevicesByIdLogRequestsByRequestIdRequest): Promise<{
    records: {
        at: string;
        code: string | null;
        component: "agent" | "backend" | "network" | "display" | "ota";
        event: "agent.started" | "backend.online" | "backend.offline" | "display.settings" | "ota.started" | "ota.completed" | "ota.failed" | "device.action.started" | "device.action.completed" | "device.action.failed" | "diagnostics.snapshot";
        level: "info" | "warn" | "error";
    }[];
    request: {
        completedAt: string | null;
        consentId: string;
        createdAt: string;
        deviceId: string;
        expiresAt: string;
        generation: number;
        id: string;
        reason: string | null;
        status: "pending" | "completed" | "unavailable" | "expired";
    };
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1AdminDevicesByIdLogRequestsByRequestIdResponse = Awaited<ReturnType<typeof getApiV1AdminDevicesByIdLogRequestsByRequestId>>;
export type GetApiV1AdminEmailDeliveriesRequest = Omit<FetchOptions<operations['getApiV1AdminEmailDeliveries']>, 'parseAs'>;
export declare function getApiV1AdminEmailDeliveries(client: HommikClient, options: GetApiV1AdminEmailDeliveriesRequest): Promise<{
    items: {
        acceptedAt: string | null;
        attempts: number;
        createdAt: string;
        id: string;
        language: "et" | "en" | "ru";
        lastError: ("SMTP_FAILED" | "SUPPRESSED" | "HARD_BOUNCE" | "SOFT_BOUNCE" | "COMPLAINT") | null;
        status: "sending" | "accepted" | "failed" | "suppressed" | "bounced";
        template: "verification" | "reset" | "digest" | "alert" | "invite" | "weekly-recap";
        updatedAt: string;
    }[];
    nextCursor: string | null;
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1AdminEmailDeliveriesResponse = Awaited<ReturnType<typeof getApiV1AdminEmailDeliveries>>;
export type GetApiV1AdminEmailSuppressionsRequest = Omit<FetchOptions<operations['getApiV1AdminEmailSuppressions']>, 'parseAs'>;
export declare function getApiV1AdminEmailSuppressions(client: HommikClient, options: GetApiV1AdminEmailSuppressionsRequest): Promise<{
    items: {
        category: "digest" | "alerts" | "invites" | "weeklyRecap" | "all";
        createdAt: string;
        expiresAt: string;
        id: string;
        reason: "unsubscribe" | "hard_bounce" | "complaint";
    }[];
    nextCursor: string | null;
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1AdminEmailSuppressionsResponse = Awaited<ReturnType<typeof getApiV1AdminEmailSuppressions>>;
export type GetApiV1AdminExperimentsRequest = Omit<FetchOptions<operations['getApiV1AdminExperiments']>, 'parseAs'>;
export declare function getApiV1AdminExperiments(client: HommikClient, options: GetApiV1AdminExperimentsRequest): Promise<{
    experiments: {
        active: boolean;
        conversion: "tap" | "qr.scan" | "feature.use";
        createdAt: string;
        endsAt: string;
        id: string;
        key: string;
        kind: "scene_order" | "scene_duration";
        revision: number;
        startsAt: string;
        status: "draft" | "running" | "paused" | "completed";
        title: {
            en: string;
            et: string;
            ru: string;
        };
        unit: "user" | "device";
        updatedAt: string;
        variants: ({
            durationSec: number | null;
            id: "a" | "b";
            sceneOrder: ("electricity" | "digest" | "news" | "calendar" | "weather" | "electricity-week" | "markets" | "world-event" | "baltic" | "transport" | "signals")[] | null;
            weightBps: number;
        } | {
            durationSec: number | null;
            id: "a" | "b";
            sceneOrder: ("electricity" | "digest" | "news" | "calendar" | "weather" | "electricity-week" | "markets" | "world-event" | "baltic" | "transport" | "signals")[] | null;
            weightBps: number;
        })[];
    }[];
    nextCursor: string | null;
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1AdminExperimentsResponse = Awaited<ReturnType<typeof getApiV1AdminExperiments>>;
export type GetApiV1AdminExperimentsByIdResultsRequest = Omit<FetchOptions<operations['getApiV1AdminExperimentsByIdResults']>, 'parseAs'>;
export declare function getApiV1AdminExperimentsByIdResults(client: HommikClient, options: GetApiV1AdminExperimentsByIdResultsRequest): Promise<{
    confidenceMethod: "wilson_95_descriptive";
    days: {
        day: string;
        variants: {
            confidence95: {
                high: number;
                low: number;
            } | null;
            conversionRate: number | null;
            conversions: number;
            exposures: number;
            sufficientSample: boolean;
            variantId: "a" | "b";
        }[];
    }[];
    experiment: {
        active: boolean;
        conversion: "tap" | "qr.scan" | "feature.use";
        createdAt: string;
        endsAt: string;
        id: string;
        key: string;
        kind: "scene_order" | "scene_duration";
        revision: number;
        startsAt: string;
        status: "draft" | "running" | "paused" | "completed";
        title: {
            en: string;
            et: string;
            ru: string;
        };
        unit: "user" | "device";
        updatedAt: string;
        variants: ({
            durationSec: number | null;
            id: "a" | "b";
            sceneOrder: ("electricity" | "digest" | "news" | "calendar" | "weather" | "electricity-week" | "markets" | "world-event" | "baltic" | "transport" | "signals")[] | null;
            weightBps: number;
        } | {
            durationSec: number | null;
            id: "a" | "b";
            sceneOrder: ("electricity" | "digest" | "news" | "calendar" | "weather" | "electricity-week" | "markets" | "world-event" | "baltic" | "transport" | "signals")[] | null;
            weightBps: number;
        })[];
    };
    from: string;
    notice: {
        en: string;
        et: string;
        ru: string;
    };
    stale: boolean;
    timezone: "UTC";
    to: string;
    unit: "subject_day";
    updatedAt: string;
    variants: {
        confidence95: {
            high: number;
            low: number;
        } | null;
        conversionRate: number | null;
        conversions: number;
        exposures: number;
        sufficientSample: boolean;
        variantId: "a" | "b";
    }[];
}>;
export type GetApiV1AdminExperimentsByIdResultsResponse = Awaited<ReturnType<typeof getApiV1AdminExperimentsByIdResults>>;
export type GetApiV1AdminFeatureFlagsRequest = Omit<FetchOptions<operations['getApiV1AdminFeatureFlags']>, 'parseAs'>;
export declare function getApiV1AdminFeatureFlags(client: HommikClient, options?: GetApiV1AdminFeatureFlagsRequest): Promise<{
    flags: {
        createdAt: string;
        enabled: boolean;
        environment: string;
        id: string;
        key: string;
        revision: number;
        rolloutPercent: number;
        scopeId: string | null;
        scopeType: "global" | "org" | "user" | "device";
        updatedAt: string;
    }[];
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1AdminFeatureFlagsResponse = Awaited<ReturnType<typeof getApiV1AdminFeatureFlags>>;
export type GetApiV1AdminFeatureFlagsCatalogRequest = Omit<FetchOptions<operations['getApiV1AdminFeatureFlagsCatalog']>, 'parseAs'>;
export declare function getApiV1AdminFeatureFlagsCatalog(client: HommikClient, options?: GetApiV1AdminFeatureFlagsCatalogRequest): Promise<{
    environment: string;
    keys: {
        key: string;
        name_en: string;
        name_et: string;
        name_ru: string;
        prerequisites: string[];
    }[];
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1AdminFeatureFlagsCatalogResponse = Awaited<ReturnType<typeof getApiV1AdminFeatureFlagsCatalog>>;
export type GetApiV1AdminFeatureFlagsEvaluateRequest = Omit<FetchOptions<operations['getApiV1AdminFeatureFlagsEvaluate']>, 'parseAs'>;
export declare function getApiV1AdminFeatureFlagsEvaluate(client: HommikClient, options: GetApiV1AdminFeatureFlagsEvaluateRequest): Promise<{
    decision: {
        available: boolean;
        enabled: boolean;
        key: string;
        matchedScope: ("global" | "org" | "user" | "device") | null;
        reason: ("FEATURE_DISABLED" | "ROLLOUT_EXCLUDED" | "CONFIGURATION_REQUIRED" | "LICENSE_REQUIRED" | "UNKNOWN_FEATURE" | "FLAGS_UNAVAILABLE" | "ACCOUNT_DISABLED") | null;
        revision: number | null;
    };
    environment: string;
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1AdminFeatureFlagsEvaluateResponse = Awaited<ReturnType<typeof getApiV1AdminFeatureFlagsEvaluate>>;
export type GetApiV1AdminFeedbackRequest = Omit<FetchOptions<operations['getApiV1AdminFeedback']>, 'parseAs'>;
export declare function getApiV1AdminFeedback(client: HommikClient, options: GetApiV1AdminFeedbackRequest): Promise<{
    items: {
        comment: string;
        context: {
            expectedCategory: ("economy" | "tech" | "science" | "health" | "crime" | "accident" | "climate" | "culture" | "sport" | "politics" | "elections" | "conflict" | "muu" | "world" | "majandus" | "tehnoloogia" | "teadus" | "tervis" | "krimi" | "\u00F5nnetus" | "kliima" | "kultuur" | "poliitika" | "valimised" | "konflikt") | null;
            expectedCountry: string | null;
            expectedPriceCentsKwh: number | null;
            sourceId: string | null;
            title: string | null;
        };
        createdAt: string;
        id: string;
        issue: "category" | "location" | "price" | "source" | "other";
        itemId: string;
        itemType: "article" | "event" | "electricity" | "source" | "weather" | "market" | "transport" | "other";
        reporterKind: "user" | "device";
        status: "open" | "reviewed" | "dismissed";
        updatedAt: string;
    }[];
    nextCursor: string | null;
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1AdminFeedbackResponse = Awaited<ReturnType<typeof getApiV1AdminFeedback>>;
export type GetApiV1AdminFeedsRequest = Omit<FetchOptions<operations['getApiV1AdminFeeds']>, 'parseAs'>;
export declare function getApiV1AdminFeeds(client: HommikClient, options?: GetApiV1AdminFeedsRequest): Promise<{
    feeds: {
        active: boolean;
        category: "economy" | "tech" | "science" | "health" | "crime" | "accident" | "climate" | "culture" | "sport" | "politics" | "elections" | "conflict" | "muu" | "world" | "majandus" | "tehnoloogia" | "teadus" | "tervis" | "krimi" | "\u00F5nnetus" | "kliima" | "kultuur" | "poliitika" | "valimised" | "konflikt";
        feedUrl: string;
        id: string;
        lagging: boolean;
        language: "et" | "en" | "ru";
        lastAttemptAt: string | null;
        lastError: string | null;
        lastErrorAt: string | null;
        lastSuccessAt: string | null;
        name: string;
        newArticles24h: number;
        newestArticleAt: string | null;
        region: "ee" | "world";
        upstreamNewestAt: string | null;
    }[];
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1AdminFeedsResponse = Awaited<ReturnType<typeof getApiV1AdminFeeds>>;
export type GetApiV1AdminForecastRequest = Omit<FetchOptions<operations['getApiV1AdminForecast']>, 'parseAs'>;
export declare function getApiV1AdminForecast(client: HommikClient, options?: GetApiV1AdminForecastRequest): Promise<{
    datasets: {
        area: string;
        from: string | null;
        kind: string;
        rows: number;
        to: string | null;
    }[];
    models: {
        createdAt: string;
        reason: string | null;
        status: "candidate" | "active" | "rejected" | "retired";
        trainedThrough: string | null;
        version: string;
    }[];
    runs: {
        error: string | null;
        finishedAt: string | null;
        id: string;
        kind: string;
        startedAt: string;
        status: string;
    }[];
    sources: {
        attribution: string;
        available: boolean;
        configured: boolean;
        gaps: string[];
        id: string;
        lastAttemptAt: string | null;
        lastError: string | null;
        lastSuccessAt: string | null;
        licenseUrl: string;
        name: string;
    }[];
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1AdminForecastResponse = Awaited<ReturnType<typeof getApiV1AdminForecast>>;
export type GetApiV1AdminJobCatalogRequest = Omit<FetchOptions<operations['getApiV1AdminJobCatalog']>, 'parseAs'>;
export declare function getApiV1AdminJobCatalog(client: HommikClient, options?: GetApiV1AdminJobCatalogRequest): Promise<{
    jobs: {
        lastRun: {
            error: string | null;
            finishedAt: string | null;
            id: string;
            name: string;
            startedAt: string;
            status: "running" | "success" | "failed" | "skipped";
            trigger: string;
        } | null;
        manualAllowed: boolean;
        name: string;
        schedule: string | null;
        timeZone: string;
        title: {
            en: string;
            et: string;
            ru: string;
        };
    }[];
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1AdminJobCatalogResponse = Awaited<ReturnType<typeof getApiV1AdminJobCatalog>>;
export type GetApiV1AdminJobRequestsRequest = Omit<FetchOptions<operations['getApiV1AdminJobRequests']>, 'parseAs'>;
export declare function getApiV1AdminJobRequests(client: HommikClient, options: GetApiV1AdminJobRequestsRequest): Promise<{
    nextCursor: string | null;
    requests: {
        createdAt: string;
        errorCode: string | null;
        finishedAt: string | null;
        id: string;
        jobRunId: string | null;
        name: string;
        startedAt: string | null;
        status: "queued" | "running" | "success" | "failed" | "skipped";
    }[];
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1AdminJobRequestsResponse = Awaited<ReturnType<typeof getApiV1AdminJobRequests>>;
export type GetApiV1AdminJobsRequest = Omit<FetchOptions<operations['getApiV1AdminJobs']>, 'parseAs'>;
export declare function getApiV1AdminJobs(client: HommikClient, options?: GetApiV1AdminJobsRequest): Promise<{
    jobs: {
        error: string | null;
        finishedAt: string | null;
        id: string;
        name: string;
        startedAt: string;
        status: "running" | "success" | "failed" | "skipped";
        trigger: "manual" | "startup" | "cron" | "audit";
    }[];
}>;
export type GetApiV1AdminJobsResponse = Awaited<ReturnType<typeof getApiV1AdminJobs>>;
export type GetApiV1AdminStatusRequest = Omit<FetchOptions<operations['getApiV1AdminStatus']>, 'parseAs'>;
export declare function getApiV1AdminStatus(client: HommikClient, options?: GetApiV1AdminStatusRequest): Promise<{
    circuits: {
        failures: number;
        provider: string;
        retryAt: string | null;
        state: "closed" | "open" | "half-open";
    }[];
    connectedDevices: number;
    deadLetterCount: number;
    draining: boolean;
    jobs: {
        error: string | null;
        finishedAt: string | null;
        id: string;
        name: string;
        startedAt: string;
        status: "running" | "success" | "failed" | "skipped";
        trigger: string;
    }[];
    locks: {
        expiresAt: string;
        name: string;
    }[];
    node: string;
    ready: boolean;
    sseClients: number;
    stale: false;
    updatedAt: string;
    uptimeSeconds: number;
    version: "8.0.0";
}>;
export type GetApiV1AdminStatusResponse = Awaited<ReturnType<typeof getApiV1AdminStatus>>;
export type GetApiV1AdminUsersRequest = Omit<FetchOptions<operations['getApiV1AdminUsers']>, 'parseAs'>;
export declare function getApiV1AdminUsers(client: HommikClient, options: GetApiV1AdminUsersRequest): Promise<{
    nextCursor: string | null;
    stale: boolean;
    updatedAt: string;
    users: {
        createdAt: string;
        deviceCount: number;
        disabledAt: string | null;
        displayName: string;
        email: string;
        emailVerified: boolean;
        id: string;
        role: "user" | "admin";
    }[];
}>;
export type GetApiV1AdminUsersResponse = Awaited<ReturnType<typeof getApiV1AdminUsers>>;
export type GetApiV1AuthMeRequest = Omit<FetchOptions<operations['getApiV1AuthMe']>, 'parseAs'>;
export declare function getApiV1AuthMe(client: HommikClient, options?: GetApiV1AuthMeRequest): Promise<{
    redirectTo: "/";
    user: {
        displayName: string;
        email: string;
        emailVerified: boolean;
        id: string;
        onboardingCompletedAt: string | null;
        onboardingSkippedAt: string | null;
        onboardingStatus: "pending" | "in_progress" | "completed" | "skipped";
    };
}>;
export type GetApiV1AuthMeResponse = Awaited<ReturnType<typeof getApiV1AuthMe>>;
export type GetApiV1BalticGridRequest = Omit<FetchOptions<operations['getApiV1BalticGrid']>, 'parseAs'>;
export declare function getApiV1BalticGrid(client: HommikClient, options?: GetApiV1BalticGridRequest): Promise<{
    available: boolean;
    consumptionMw: number | null;
    country: "EE";
    exportMw: number | null;
    importMw: number | null;
    mix: {
        derived: boolean;
        id: string;
        mw: number;
        name_en: string;
        name_et: string;
    }[];
    observedAt: string | null;
    productionMw: number | null;
    source: string;
    sourceUrl: string;
    stale: boolean;
    systemBalanceMw: number | null;
    updatedAt: string;
}>;
export type GetApiV1BalticGridResponse = Awaited<ReturnType<typeof getApiV1BalticGrid>>;
export type GetApiV1BalticIncidentsRequest = Omit<FetchOptions<operations['getApiV1BalticIncidents']>, 'parseAs'>;
export declare function getApiV1BalticIncidents(client: HommikClient, options?: GetApiV1BalticIncidentsRequest): Promise<{
    available: boolean;
    incidents: {
        articleIds: string[];
        assetIds: string[];
        endedAt: string | null;
        id: string;
        location: {
            lat: number;
            lon: number;
            name: string;
        } | null;
        severity: number;
        source: string;
        sourceUrl: string;
        startedAt: string;
        status: "historical" | "reported";
        title: string;
    }[];
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1BalticIncidentsResponse = Awaited<ReturnType<typeof getApiV1BalticIncidents>>;
export type GetApiV1BalticInterconnectorsRequest = Omit<FetchOptions<operations['getApiV1BalticInterconnectors']>, 'parseAs'>;
export declare function getApiV1BalticInterconnectors(client: HommikClient, options?: GetApiV1BalticInterconnectorsRequest): Promise<{
    available: boolean;
    interconnectors: {
        available: boolean;
        capacityExportMw: number | null;
        capacityImportMw: number | null;
        flowMw: number | null;
        from: "EE";
        id: "estlink-1" | "estlink-2" | "ee-lv";
        name: string;
        nominalCapacityMw: number | null;
        observedAt: string | null;
        status: ("normal" | "reduced" | "outage") | null;
        statusBasis: string;
        to: "FI" | "LV";
    }[];
    source: string;
    sourceUrl: string;
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1BalticInterconnectorsResponse = Awaited<ReturnType<typeof getApiV1BalticInterconnectors>>;
export type GetApiV1BalticShipsRequest = Omit<FetchOptions<operations['getApiV1BalticShips']>, 'parseAs'>;
export declare function getApiV1BalticShips(client: HommikClient, options?: GetApiV1BalticShipsRequest): Promise<{
    area: "gulf-of-finland";
    available: boolean;
    byType: {
        code: number | null;
        count: number;
        name_en: string;
        name_et: string;
    }[];
    complete24h: boolean;
    coverageStartedAt: string | null;
    from: string;
    stale: boolean;
    to: string;
    totalVessels: number;
    updatedAt: string;
}>;
export type GetApiV1BalticShipsResponse = Awaited<ReturnType<typeof getApiV1BalticShips>>;
export type GetApiV1CalendarHolidaysRequest = Omit<FetchOptions<operations['getApiV1CalendarHolidays']>, 'parseAs'>;
export declare function getApiV1CalendarHolidays(client: HommikClient, options?: GetApiV1CalendarHolidaysRequest): Promise<{
    holidays: {
        date: string;
        name: string;
        name_en: string;
        name_et: string;
        name_ru: string;
    }[];
    sourceUrl: string;
    stale: false;
    updatedAt: string;
    year: number;
}>;
export type GetApiV1CalendarHolidaysResponse = Awaited<ReturnType<typeof getApiV1CalendarHolidays>>;
export type GetApiV1CalendarTodayRequest = Omit<FetchOptions<operations['getApiV1CalendarToday']>, 'parseAs'>;
export declare function getApiV1CalendarToday(client: HommikClient, options?: GetApiV1CalendarTodayRequest): Promise<{
    date: string;
    daysUntilNextHoliday: number;
    holidays: {
        date: string;
        name: string;
        nameEn: string;
    }[];
    names: string[];
    nextHoliday: {
        date: string;
        name: string;
        nameEn: string;
    };
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1CalendarTodayResponse = Awaited<ReturnType<typeof getApiV1CalendarToday>>;
export type GetApiV1CatalogEnergyRequest = Omit<FetchOptions<operations['getApiV1CatalogEnergy']>, 'parseAs'>;
export declare function getApiV1CatalogEnergy(client: HommikClient, options?: GetApiV1CatalogEnergyRequest): Promise<{
    components: {
        code: "renewable" | "supplySecurity" | "balancing" | "excise" | "vat";
        id: string;
        name_en: string;
        name_et: string;
        sourceUrl: string;
        unit: "c/kWh" | "\u20AC/month" | "%";
        validFrom: string;
        validTo: string | null;
        valueExVat: number;
    }[];
    operators: {
        billHint_en: string;
        billHint_et: string;
        billHint_ru: string;
        id: string;
        name: string;
        packages: {
            approvedSourceUrl: string;
            dayRate: number;
            id: string;
            monthlyFee: {
                fixedEur: number;
                fromAmps: number;
                perAmpEur: number;
                phaseCount: 1 | 3;
                toAmps: number;
            }[];
            nightRate: number;
            operator: string;
            operatorName: string;
            package: string;
            packageName: string;
            peakRate: number | null;
            rules: {
                day: {
                    clock: "local" | "standard";
                    from: string;
                    holidays: boolean;
                    months: number[];
                    to: string;
                    weekdays: number[];
                }[];
                peak: {
                    clock: "local" | "standard";
                    from: string;
                    holidays: boolean;
                    months: number[];
                    to: string;
                    weekdays: number[];
                }[];
                timezone: string;
                weekendPeak: {
                    clock: "local" | "standard";
                    from: string;
                    holidays: boolean;
                    months: number[];
                    to: string;
                    weekdays: number[];
                }[];
            };
            sourceUrl: string;
            validFrom: string;
            validTo: string | null;
            weekendPeakRate: number | null;
        }[];
    }[];
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1CatalogEnergyResponse = Awaited<ReturnType<typeof getApiV1CatalogEnergy>>;
export type GetApiV1CatalogFeaturesRequest = Omit<FetchOptions<operations['getApiV1CatalogFeatures']>, 'parseAs'>;
export declare function getApiV1CatalogFeatures(client: HommikClient, options?: GetApiV1CatalogFeaturesRequest): Promise<{
    features: {
        description_en: string;
        description_et: string;
        description_ru: string;
        id: "news" | "weather" | "electricity" | "markets" | "currency" | "map" | "baltic" | "signals" | "transport" | "digest";
        name_en: string;
        name_et: string;
        name_ru: string;
        requirements: string[];
        sample: unknown | null;
    }[];
    sections: {
        [x: string]: {
            data: string | number | boolean | {
                [x: string]: unknown;
            } | unknown[] | null;
            status: "ok" | "stale";
        } | {
            error: {
                code: string;
                message: string;
            };
            status: "error";
        };
    };
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1CatalogFeaturesResponse = Awaited<ReturnType<typeof getApiV1CatalogFeatures>>;
export type GetApiV1CatalogI18nRequest = Omit<FetchOptions<operations['getApiV1CatalogI18n']>, 'parseAs'>;
export declare function getApiV1CatalogI18n(client: HommikClient, options?: GetApiV1CatalogI18nRequest): Promise<{
    language: "et" | "en" | "ru";
    messages: {
        [x: string]: string;
    };
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1CatalogI18nResponse = Awaited<ReturnType<typeof getApiV1CatalogI18n>>;
export type GetApiV1CatalogMapRequest = Omit<FetchOptions<operations['getApiV1CatalogMap']>, 'parseAs'>;
export declare function getApiV1CatalogMap(client: HommikClient, options?: GetApiV1CatalogMapRequest): Promise<{
    layers: {
        attribution: string;
        available: boolean;
        category: string;
        id: "earthquakes" | "natural" | "disasters" | "wildfires" | "news-events" | "conflict" | "weather-alerts" | "flights" | "ships" | "cables" | "energy";
        name_en: string;
        name_et: string;
        name_ru: string;
        reason: string | null;
        sourceIds: string[];
        unavailableReasons: {
            code: "KEY_NOT_CONFIGURED" | "LICENSE_REQUIRED" | "NOT_FETCHED" | "UPSTREAM_FAILED" | "SOURCE_NOT_SELECTED" | "FEATURE_DISABLED" | "FEATURE_FLAGS_UNAVAILABLE";
            message_en: string;
            message_et: string;
            message_ru: string;
            sourceId: string;
        }[];
        updateInterval: number;
    }[];
    presets: {
        bbox: number[];
        id: string;
        name_en: string;
        name_et: string;
        name_ru: string;
        zoom: number;
    }[];
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1CatalogMapResponse = Awaited<ReturnType<typeof getApiV1CatalogMap>>;
export type GetApiV1CatalogMarketsPresetsRequest = Omit<FetchOptions<operations['getApiV1CatalogMarketsPresets']>, 'parseAs'>;
export declare function getApiV1CatalogMarketsPresets(client: HommikClient, options?: GetApiV1CatalogMarketsPresetsRequest): Promise<{
    presets: {
        id: string;
        name_en: string;
        name_et: string;
        name_ru: string;
        symbols: string[];
    }[];
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1CatalogMarketsPresetsResponse = Awaited<ReturnType<typeof getApiV1CatalogMarketsPresets>>;
export type GetApiV1CatalogNewsRequest = Omit<FetchOptions<operations['getApiV1CatalogNews']>, 'parseAs'>;
export declare function getApiV1CatalogNews(client: HommikClient, options?: GetApiV1CatalogNewsRequest): Promise<{
    categories: {
        id: string;
        name_en: string;
        name_et: string;
        name_ru: string;
    }[];
    sources: {
        articlesPerDay: number;
        id: string;
        initials: string;
        language: "et" | "en" | "ru";
        logoUrl: string | null;
        name: string;
        region: "ee" | "world";
    }[];
    stale: boolean;
    suggestedMutedTopics: {
        count: number;
        keyword: string;
    }[];
    updatedAt: string;
}>;
export type GetApiV1CatalogNewsResponse = Awaited<ReturnType<typeof getApiV1CatalogNews>>;
export type GetApiV1ChokepointsRequest = Omit<FetchOptions<operations['getApiV1Chokepoints']>, 'parseAs'>;
export declare function getApiV1Chokepoints(client: HommikClient, options?: GetApiV1ChokepointsRequest): Promise<{
    available: boolean;
    chokepoints: {
        average7d: number | null;
        complete7d: boolean;
        currentVesselCount: number;
        geometry: {
            coordinates: number[];
            type: "Point";
        } | {
            coordinates: number[][];
            type: "MultiPoint";
        } | {
            coordinates: number[][];
            type: "LineString";
        } | {
            coordinates: number[][][];
            type: "MultiLineString";
        } | {
            coordinates: number[][][];
            type: "Polygon";
        } | {
            coordinates: number[][][][];
            type: "MultiPolygon";
        };
        id: string;
        name_en: string;
        name_et: string;
        observedHours: number;
        updatedAt: string;
    }[];
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1ChokepointsResponse = Awaited<ReturnType<typeof getApiV1Chokepoints>>;
export type GetApiV1CitiesRequest = Omit<FetchOptions<operations['getApiV1Cities']>, 'parseAs'>;
export declare function getApiV1Cities(client: HommikClient, options?: GetApiV1CitiesRequest): Promise<{
    cities: {
        id: string;
        lat: number;
        lon: number;
        name: string;
    }[];
}>;
export type GetApiV1CitiesResponse = Awaited<ReturnType<typeof getApiV1Cities>>;
export type GetApiV1CitiesNearestRequest = Omit<FetchOptions<operations['getApiV1CitiesNearest']>, 'parseAs'>;
export declare function getApiV1CitiesNearest(client: HommikClient, options: GetApiV1CitiesNearestRequest): Promise<{
    city: {
        id: string;
        lat: number;
        lon: number;
        name: string;
    };
    distanceKm: number;
    stale: boolean;
    timezone: string;
    updatedAt: string;
}>;
export type GetApiV1CitiesNearestResponse = Awaited<ReturnType<typeof getApiV1CitiesNearest>>;
export type GetApiV1CountriesByIso2Request = Omit<FetchOptions<operations['getApiV1CountriesByIso2']>, 'parseAs'>;
export declare function getApiV1CountriesByIso2(client: HommikClient, options: GetApiV1CountriesByIso2Request): Promise<{
    available: boolean;
    estonia: {
        trade: {
            available: boolean;
            exportsEur: number | null;
            importsEur: number | null;
            source: string;
            sourceUrl: string;
            stale: boolean;
            updatedAt: string;
            year: number | null;
        };
        travelAdvisory: {
            available: boolean;
            exists: boolean | null;
            source: string;
            stale: boolean;
            title: string | null;
            updatedAt: string;
            url: string | null;
        };
    };
    events: {
        articles: {
            category: "economy" | "tech" | "science" | "health" | "crime" | "accident" | "climate" | "culture" | "sport" | "politics" | "elections" | "conflict" | "muu";
            countries: {
                confidence: number;
                iso2: string;
            }[];
            id: string;
            imageUrl: string | null;
            location: {
                lat: number;
                lon: number;
                name: string;
            } | null;
            mentionedCountries: {
                confidence: number;
                iso2: string;
            }[];
            official?: true | undefined;
            primaryCountry: string | null;
            publishedAt: string;
            publishedAtEstimated: boolean;
            region: "ee" | "world";
            saved: boolean;
            source: string;
            sourceName: string;
            storyId: string | null;
            summary: string;
            title: string;
            topic: string | null;
            url: string;
        }[];
        category: string;
        countries: {
            confidence: number;
            iso2: string;
        }[];
        id: string;
        importance: number;
        isBreaking: boolean;
        location: {
            lat: number;
            lon: number;
            name: string;
        };
        outletCount: number;
        startedAt: string;
        title: string;
        updatedAt: string;
    }[];
    exchangeRate: {
        available: boolean;
        base: "EUR";
        code: string | null;
        date: string | null;
        rate: number | null;
        source: string;
        stale: boolean;
        updatedAt: string;
    };
    indicators: {
        available: boolean;
        items: {
            id: string;
            name: string;
            unit: string;
            values: {
                value: number | null;
                year: number;
            }[];
        }[];
        source: string;
        sourceUrl: string;
        stale: boolean;
        updatedAt: string;
    };
    iso2: string;
    language: "et" | "en" | "ru";
    layers: {
        attribution: string;
        available: boolean;
        bbox?: number[] | undefined;
        coverage: {
            earliest: string | null;
            latest: string | null;
        };
        features: {
            geometry: {
                coordinates: number[];
                type: "Point";
            } | {
                coordinates: number[][];
                type: "MultiPoint";
            } | {
                coordinates: number[][];
                type: "LineString";
            } | {
                coordinates: number[][][];
                type: "MultiLineString";
            } | {
                coordinates: number[][][];
                type: "Polygon";
            } | {
                coordinates: number[][][][];
                type: "MultiPolygon";
            };
            id: string;
            properties: {
                data: {
                    [x: string]: unknown;
                };
                id: string;
                layer: "earthquakes" | "natural" | "disasters" | "wildfires" | "news-events" | "conflict" | "weather-alerts" | "flights" | "ships" | "cables" | "energy";
                severity: number;
                source: string;
                sourceUrl: string;
                startedAt: string;
                title: string;
                updatedAt: string;
            };
            type: "Feature";
        }[];
        layer: ("earthquakes" | "natural" | "disasters" | "wildfires" | "news-events" | "conflict" | "weather-alerts" | "flights" | "ships" | "cables" | "energy") | null;
        limit: number;
        query: {
            bbox: number[] | null;
            from: string;
            to: string;
        };
        rendering?: {
            cellSizeDegrees: number | null;
            mode: "grid" | "features";
            pointCount: number;
            zoom: number;
        } | undefined;
        stale: boolean;
        total: number;
        truncated: boolean;
        type: "FeatureCollection";
        unavailableReasons: {
            code: "KEY_NOT_CONFIGURED" | "LICENSE_REQUIRED" | "NOT_FETCHED" | "UPSTREAM_FAILED" | "SOURCE_NOT_SELECTED" | "FEATURE_DISABLED" | "FEATURE_FLAGS_UNAVAILABLE";
            message_en: string;
            message_et: string;
            message_ru: string;
            sourceId: string;
        }[];
        updatedAt: string;
    };
    name: string;
    name_en: string;
    name_et: string;
    name_ru: string;
    profile: {
        available: boolean;
        capital: string | null;
        currencies: {
            code: string;
            name: string | null;
        }[];
        flagSvgUrl: string | null;
        languages: string[];
        lat: number;
        lon: number;
        population: number | null;
        populationYear: number | null;
        source: string;
        sourceUrl: string;
        stale: boolean;
        updatedAt: string;
    };
    sections: {
        events: {
            data: string | number | boolean | unknown[] | {
                [x: string]: unknown;
            } | null;
            status: "ok" | "stale";
        } | {
            error: {
                code: string;
                message: string;
            };
            status: "error";
        };
        exchangeRate: {
            data: string | number | boolean | unknown[] | {
                [x: string]: unknown;
            } | null;
            status: "ok" | "stale";
        } | {
            error: {
                code: string;
                message: string;
            };
            status: "error";
        };
        indicators: {
            data: string | number | boolean | unknown[] | {
                [x: string]: unknown;
            } | null;
            status: "ok" | "stale";
        } | {
            error: {
                code: string;
                message: string;
            };
            status: "error";
        };
        layers: {
            data: string | number | boolean | unknown[] | {
                [x: string]: unknown;
            } | null;
            status: "ok" | "stale";
        } | {
            error: {
                code: string;
                message: string;
            };
            status: "error";
        };
        profile: {
            data: string | number | boolean | unknown[] | {
                [x: string]: unknown;
            } | null;
            status: "ok" | "stale";
        } | {
            error: {
                code: string;
                message: string;
            };
            status: "error";
        };
        trade: {
            data: string | number | boolean | unknown[] | {
                [x: string]: unknown;
            } | null;
            status: "ok" | "stale";
        } | {
            error: {
                code: string;
                message: string;
            };
            status: "error";
        };
        travelAdvisory: {
            data: string | number | boolean | unknown[] | {
                [x: string]: unknown;
            } | null;
            status: "ok" | "stale";
        } | {
            error: {
                code: string;
                message: string;
            };
            status: "error";
        };
        weather: {
            data: string | number | boolean | unknown[] | {
                [x: string]: unknown;
            } | null;
            status: "ok" | "stale";
        } | {
            error: {
                code: string;
                message: string;
            };
            status: "error";
        };
    };
    stale: boolean;
    updatedAt: string;
    weather: {
        available: boolean;
        capital: string | null;
        code: number | null;
        description: string | null;
        description_en: string | null;
        description_et: string | null;
        description_ru: string | null;
        observedAt: string | null;
        source: string;
        stale: boolean;
        tempC: number | null;
        updatedAt: string;
        windMs: number | null;
    };
}>;
export type GetApiV1CountriesByIso2Response = Awaited<ReturnType<typeof getApiV1CountriesByIso2>>;
export type GetApiV1CountriesByIso2TimelineRequest = Omit<FetchOptions<operations['getApiV1CountriesByIso2Timeline']>, 'parseAs'>;
export declare function getApiV1CountriesByIso2Timeline(client: HommikClient, options: GetApiV1CountriesByIso2TimelineRequest): Promise<{
    available: boolean;
    events: {
        articles: {
            category: "economy" | "tech" | "science" | "health" | "crime" | "accident" | "climate" | "culture" | "sport" | "politics" | "elections" | "conflict" | "muu";
            countries: {
                confidence: number;
                iso2: string;
            }[];
            id: string;
            imageUrl: string | null;
            location: {
                lat: number;
                lon: number;
                name: string;
            } | null;
            mentionedCountries: {
                confidence: number;
                iso2: string;
            }[];
            official?: true | undefined;
            primaryCountry: string | null;
            publishedAt: string;
            publishedAtEstimated: boolean;
            region: "ee" | "world";
            saved: boolean;
            source: string;
            sourceName: string;
            storyId: string | null;
            summary: string;
            title: string;
            topic: string | null;
            url: string;
        }[];
        category: string;
        countries: {
            confidence: number;
            iso2: string;
        }[];
        id: string;
        importance: number;
        isBreaking: boolean;
        location: {
            lat: number;
            lon: number;
            name: string;
        };
        outletCount: number;
        startedAt: string;
        title: string;
        updatedAt: string;
    }[];
    from: string;
    iso2: string;
    language: "et" | "en" | "ru";
    news: {
        category: "economy" | "tech" | "science" | "health" | "crime" | "accident" | "climate" | "culture" | "sport" | "politics" | "elections" | "conflict" | "muu";
        countries: {
            confidence: number;
            iso2: string;
        }[];
        id: string;
        imageUrl: string | null;
        location: {
            lat: number;
            lon: number;
            name: string;
        } | null;
        mentionedCountries: {
            confidence: number;
            iso2: string;
        }[];
        official?: true | undefined;
        primaryCountry: string | null;
        publishedAt: string;
        publishedAtEstimated: boolean;
        region: "ee" | "world";
        saved: boolean;
        source: string;
        sourceName: string;
        storyId: string | null;
        summary: string;
        title: string;
        topic: string | null;
        url: string;
    }[];
    stale: boolean;
    to: string;
    truncated: boolean;
    updatedAt: string;
}>;
export type GetApiV1CountriesByIso2TimelineResponse = Awaited<ReturnType<typeof getApiV1CountriesByIso2Timeline>>;
export type GetApiV1CurrencyRequest = Omit<FetchOptions<operations['getApiV1Currency']>, 'parseAs'>;
export declare function getApiV1Currency(client: HommikClient, options?: GetApiV1CurrencyRequest): Promise<{
    base: "EUR";
    date: string;
    rates: {
        changePct: number;
        code: string;
        rate: number;
    }[];
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1CurrencyResponse = Awaited<ReturnType<typeof getApiV1Currency>>;
export type GetApiV1CurrencyConvertRequest = Omit<FetchOptions<operations['getApiV1CurrencyConvert']>, 'parseAs'>;
export declare function getApiV1CurrencyConvert(client: HommikClient, options?: GetApiV1CurrencyConvertRequest): Promise<{
    amount: number;
    convertedAmount: number;
    date: string;
    from: string;
    rate: number;
    stale: boolean;
    to: string;
    updatedAt: string;
}>;
export type GetApiV1CurrencyConvertResponse = Awaited<ReturnType<typeof getApiV1CurrencyConvert>>;
export type GetApiV1CurrencyHistoryRequest = Omit<FetchOptions<operations['getApiV1CurrencyHistory']>, 'parseAs'>;
export declare function getApiV1CurrencyHistory(client: HommikClient, options?: GetApiV1CurrencyHistoryRequest): Promise<{
    base: "EUR";
    code: string;
    history: {
        date: string;
        rate: number;
    }[];
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1CurrencyHistoryResponse = Awaited<ReturnType<typeof getApiV1CurrencyHistory>>;
export type GetApiV1DashboardRequest = Omit<FetchOptions<operations['getApiV1Dashboard']>, 'parseAs'>;
export declare function getApiV1Dashboard(client: HommikClient, options?: GetApiV1DashboardRequest): Promise<{
    city: {
        id: string;
        lat: number;
        lon: number;
        name: string;
    };
    layout: ("electricity" | "digest" | "news" | "weather" | "markets" | "baltic" | "transport" | "signals" | "currency" | "map")[];
    sections: {
        currency: {
            data: string | number | boolean | unknown[] | {
                [x: string]: unknown;
            } | null;
            status: "ok" | "stale";
        } | {
            error: {
                code: string;
                message: string;
            };
            status: "error";
        };
        electricity: {
            data: string | number | boolean | unknown[] | {
                [x: string]: unknown;
            } | null;
            status: "ok" | "stale";
        } | {
            error: {
                code: string;
                message: string;
            };
            status: "error";
        };
        markets: {
            data: string | number | boolean | unknown[] | {
                [x: string]: unknown;
            } | null;
            status: "ok" | "stale";
        } | {
            error: {
                code: string;
                message: string;
            };
            status: "error";
        };
        nameday: {
            data: string | number | boolean | unknown[] | {
                [x: string]: unknown;
            } | null;
            status: "ok" | "stale";
        } | {
            error: {
                code: string;
                message: string;
            };
            status: "error";
        };
        news: {
            data: string | number | boolean | unknown[] | {
                [x: string]: unknown;
            } | null;
            status: "ok" | "stale";
        } | {
            error: {
                code: string;
                message: string;
            };
            status: "error";
        };
        weather: {
            data: string | number | boolean | unknown[] | {
                [x: string]: unknown;
            } | null;
            status: "ok" | "stale";
        } | {
            error: {
                code: string;
                message: string;
            };
            status: "error";
        };
    };
    sources: string[];
    stale: boolean;
    updatedAt: string;
    watchlist: string[];
}>;
export type GetApiV1DashboardResponse = Awaited<ReturnType<typeof getApiV1Dashboard>>;
export type GetApiV1DevicesByIdActionsRequest = Omit<FetchOptions<operations['getApiV1DevicesByIdActions']>, 'parseAs'>;
export declare function getApiV1DevicesByIdActions(client: HommikClient, options: GetApiV1DevicesByIdActionsRequest): Promise<{
    actions: {
        createdAt: string;
        expiresAt: string;
        id: string;
        type: "reload" | "reboot" | "identify";
    }[];
    stale: false;
    updatedAt: string;
}>;
export type GetApiV1DevicesByIdActionsResponse = Awaited<ReturnType<typeof getApiV1DevicesByIdActions>>;
export type GetApiV1DevicesByIdAgendaRequest = Omit<FetchOptions<operations['getApiV1DevicesByIdAgenda']>, 'parseAs'>;
export declare function getApiV1DevicesByIdAgenda(client: HommikClient, options: GetApiV1DevicesByIdAgendaRequest): Promise<{
    available: boolean;
    calendars: {
        color: string;
        id: string;
        name: string;
        ownerId: string;
        ownerName: string;
    }[];
    from: string;
    items: {
        allDay: boolean;
        calendarIds: string[];
        description: string | null;
        from: string;
        id: string;
        location: string | null;
        title: string;
        to: string;
        url: string | null;
    }[];
    stale: boolean;
    timezone: string;
    to: string;
    truncated: boolean;
    unavailableConnectionIds: string[];
    updatedAt: string;
}>;
export type GetApiV1DevicesByIdAgendaResponse = Awaited<ReturnType<typeof getApiV1DevicesByIdAgenda>>;
export type GetApiV1DevicesByIdAnalyticsSettingsRequest = Omit<FetchOptions<operations['getApiV1DevicesByIdAnalyticsSettings']>, 'parseAs'>;
export declare function getApiV1DevicesByIdAnalyticsSettings(client: HommikClient, options: GetApiV1DevicesByIdAnalyticsSettingsRequest): Promise<{
    available: boolean;
    enabled: boolean;
    generation: number;
    notice: {
        en: string;
        et: string;
        ru: string;
    };
    reason: ("CONSENT_REQUIRED" | "FEATURE_DISABLED" | "FLAGS_UNAVAILABLE") | null;
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1DevicesByIdAnalyticsSettingsResponse = Awaited<ReturnType<typeof getApiV1DevicesByIdAnalyticsSettings>>;
export type GetApiV1DevicesByIdBroadcastsRequest = Omit<FetchOptions<operations['getApiV1DevicesByIdBroadcasts']>, 'parseAs'>;
export declare function getApiV1DevicesByIdBroadcasts(client: HommikClient, options: GetApiV1DevicesByIdBroadcastsRequest): Promise<{
    broadcasts: {
        createdAt: string;
        expiresAt: string;
        id: string;
        text: {
            en: string;
            et: string;
            ru: string;
        };
    }[];
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1DevicesByIdBroadcastsResponse = Awaited<ReturnType<typeof getApiV1DevicesByIdBroadcasts>>;
export type GetApiV1DevicesByIdDisplaySettingsRequest = Omit<FetchOptions<operations['getApiV1DevicesByIdDisplaySettings']>, 'parseAs'>;
export declare function getApiV1DevicesByIdDisplaySettings(client: HommikClient, options: GetApiV1DevicesByIdDisplaySettingsRequest): Promise<{
    burnInProtection: boolean;
    dayBrightness: number;
    fixedZones: {
        bottom: "ticker" | "none";
        top: "clock-weather-electricity";
    };
    idleReturnSec: number;
    nightMode: {
        behaviour: "dim" | "clock-only" | "off";
        brightness: number;
        enabled: boolean;
        from: string;
        to: string;
    };
    orientation: "portrait" | "landscape";
    performance: "auto" | "full" | "lite";
    revision: number;
    rotationDegrees: 0 | 90 | 180 | 270;
    sceneOrder: "smart" | "fixed";
    scenes: {
        durationSec: number;
        enabled: boolean;
        type: "news" | "weather" | "electricity" | "electricity-week" | "markets" | "world-event" | "baltic" | "transport" | "calendar" | "digest" | "signals";
    }[];
    screenSize: {
        diagonalInch: number | null;
        heightPx: number;
        widthPx: number;
    };
    updatedAt: string;
}>;
export type GetApiV1DevicesByIdDisplaySettingsResponse = Awaited<ReturnType<typeof getApiV1DevicesByIdDisplaySettings>>;
export type GetApiV1DevicesByIdExperimentsRequest = Omit<FetchOptions<operations['getApiV1DevicesByIdExperiments']>, 'parseAs'>;
export declare function getApiV1DevicesByIdExperiments(client: HommikClient, options: GetApiV1DevicesByIdExperimentsRequest): Promise<{
    assignments: {
        conversion: "tap" | "qr.scan" | "feature.use";
        endsAt: string;
        experimentId: string;
        key: string;
        kind: "scene_order" | "scene_duration";
        revision: number;
        title: {
            en: string;
            et: string;
            ru: string;
        };
        unit: "user" | "device";
        variant: {
            durationSec: number | null;
            id: "a" | "b";
            sceneOrder: ("electricity" | "digest" | "news" | "calendar" | "weather" | "electricity-week" | "markets" | "world-event" | "baltic" | "transport" | "signals")[] | null;
            weightBps: number;
        };
    }[];
    available: boolean;
    generation: number;
    notice: {
        en: string;
        et: string;
        ru: string;
    };
    reason: ("CONSENT_REQUIRED" | "FEATURE_DISABLED" | "FLAGS_UNAVAILABLE" | "EXPERIMENT_INACTIVE") | null;
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1DevicesByIdExperimentsResponse = Awaited<ReturnType<typeof getApiV1DevicesByIdExperiments>>;
export type GetApiV1DevicesByIdFeatureFlagsRequest = Omit<FetchOptions<operations['getApiV1DevicesByIdFeatureFlags']>, 'parseAs'>;
export declare function getApiV1DevicesByIdFeatureFlags(client: HommikClient, options: GetApiV1DevicesByIdFeatureFlagsRequest): Promise<{
    environment: string;
    flags: {
        available: boolean;
        enabled: boolean;
        key: string;
        matchedScope: ("global" | "org" | "user" | "device") | null;
        reason: ("FEATURE_DISABLED" | "ROLLOUT_EXCLUDED" | "CONFIGURATION_REQUIRED" | "LICENSE_REQUIRED" | "UNKNOWN_FEATURE" | "FLAGS_UNAVAILABLE" | "ACCOUNT_DISABLED") | null;
        revision: number | null;
    }[];
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1DevicesByIdFeatureFlagsResponse = Awaited<ReturnType<typeof getApiV1DevicesByIdFeatureFlags>>;
export type GetApiV1DevicesByIdFeedRequest = Omit<FetchOptions<operations['getApiV1DevicesByIdFeed']>, 'parseAs'>;
export declare function getApiV1DevicesByIdFeed(client: HommikClient, options: GetApiV1DevicesByIdFeedRequest): Promise<{
    available: boolean;
    deviceId: string;
    displaySettings: {
        burnInProtection: boolean;
        dayBrightness: number;
        fixedZones: {
            bottom: "ticker" | "none";
            top: "clock-weather-electricity";
        };
        idleReturnSec: number;
        nightMode: {
            behaviour: "dim" | "clock-only" | "off";
            brightness: number;
            enabled: boolean;
            from: string;
            to: string;
        };
        orientation: "portrait" | "landscape";
        performance: "auto" | "full" | "lite";
        revision: number;
        rotationDegrees: 0 | 90 | 180 | 270;
        sceneOrder: "smart" | "fixed";
        scenes: {
            durationSec: number;
            enabled: boolean;
            type: "news" | "weather" | "electricity" | "electricity-week" | "markets" | "world-event" | "baltic" | "transport" | "calendar" | "digest" | "signals";
        }[];
        screenSize: {
            diagonalInch: number | null;
            heightPx: number;
            widthPx: number;
        };
        updatedAt: string;
    };
    generatedAt: string;
    generation: number;
    ownerLeaseExpiresAt: string;
    planId: string;
    scenes: ({
        articleIds: string[];
        createdAt: string;
        data: {
            articleId: string;
            headline: string;
            imageUrl: string | null;
            importance: number;
            shortUrl: string;
            source: string;
            sourceName: string;
            storyId: string | null;
            summary: string;
            summarySentences: {
                articleId: string;
                text: string;
            }[];
            time: string;
        };
        durationSec: number;
        expiresAt: string;
        id: string;
        majorUpdate: boolean;
        type: "news";
    } | {
        articleIds: string[];
        createdAt: string;
        data: {
            city: {
                id: string;
                lat: number;
                lon: number;
                name: string;
            };
            current: {
                code: number;
                description: string;
                feelsLikeC: number;
                precipMm: number;
                tempC: number;
                windDir: number;
                windMs: number;
            };
            daily: {
                code: number;
                date: string;
                maxC: number;
                minC: number;
                precipMm: number;
                sunrise: string;
                sunset: string;
            }[];
            extras: {
                airQuality: {
                    alderPollen: number | null;
                    available: boolean;
                    birchPollen: number | null;
                    europeanAqi: number | null;
                    grassPollen: number | null;
                    pm10: number | null;
                    pm25: number | null;
                    stale: boolean;
                };
                stale: boolean;
                sun: {
                    dayLengthMinutes: number;
                    sunrise: string;
                    sunset: string;
                    uvIndexMax: number | null;
                };
                warnings: {
                    description: string;
                    from: string | null;
                    id: string;
                    severity: string;
                    title: string;
                    to: string | null;
                }[];
                warningsAvailable: boolean;
            };
            hourly: {
                code: number;
                precipProb: number;
                tempC: number;
                time: string;
            }[];
            stale: boolean;
            updatedAt: string;
        };
        durationSec: number;
        expiresAt: string;
        id: string;
        majorUpdate: boolean;
        type: "weather";
    } | {
        articleIds: string[];
        createdAt: string;
        data: {
            area: "ee";
            available: boolean;
            cheapestWindow: {
                avgBreakdown: {
                    balancing: number;
                    energy: number;
                    excise: number;
                    network: number;
                    renewable: number;
                    sellerMargin: number;
                    supplySecurity: number;
                    vat: number;
                };
                avgFinalCentsKwh: number;
                avgPrice: number;
                avgPriceCentsKwh: number;
                avgPriceCentsKwhWithVat: number;
                avgPriceEurMwh: number;
                from: string;
                hours: number;
                to: string;
            } | null;
            current: {
                breakdown: {
                    balancing: number;
                    energy: number;
                    excise: number;
                    network: number;
                    renewable: number;
                    sellerMargin: number;
                    supplySecurity: number;
                    vat: number;
                };
                finalCentsKwh: number;
                from: string;
                networkBand: "day" | "night" | "peak" | "weekend-peak";
                networkPeriod: "day" | "night";
                price: number;
                priceCentsKwh: number;
                priceCentsKwhWithVat: number;
                priceEurMwh: number;
                spotCentsKwh: number;
                to: string;
            } | null;
            energySettings: {
                contract: "spot" | "fixed";
                fixedPriceCentsKwh: number | null;
                fuseAmps: number;
                monthlyConsumptionKwh: number | null;
                operator: string;
                package: string;
                phaseCount: 1 | 3;
                sellerMarginCentsKwh: number;
                showVat: true;
            };
            hourlyAverage: {
                breakdown: {
                    balancing: number;
                    energy: number;
                    excise: number;
                    network: number;
                    renewable: number;
                    sellerMargin: number;
                    supplySecurity: number;
                    vat: number;
                };
                finalCentsKwh: number;
                from: string;
                networkBand: "day" | "night" | "peak" | "weekend-peak";
                networkPeriod: "day" | "night";
                price: number;
                priceCentsKwh: number;
                priceCentsKwhWithVat: number;
                priceEurMwh: number;
                spotCentsKwh: number;
                to: string;
            }[];
            monthlyFixedCosts: {
                networkExVatEur: number;
                totalEur: number;
                vatEur: number;
            };
            prices: {
                breakdown: {
                    balancing: number;
                    energy: number;
                    excise: number;
                    network: number;
                    renewable: number;
                    sellerMargin: number;
                    supplySecurity: number;
                    vat: number;
                };
                finalCentsKwh: number;
                from: string;
                networkBand: "day" | "night" | "peak" | "weekend-peak";
                networkPeriod: "day" | "night";
                price: number;
                priceCentsKwh: number;
                priceCentsKwhWithVat: number;
                priceEurMwh: number;
                spotCentsKwh: number;
                to: string;
            }[];
            resolutionMinutes: 15 | 60;
            stale: boolean;
            unit: "EUR/MWh";
            updatedAt: string;
            vatRate: number;
        };
        durationSec: number;
        expiresAt: string;
        id: string;
        majorUpdate: boolean;
        type: "electricity";
    } | {
        articleIds: string[];
        createdAt: string;
        data: {
            available: boolean;
            days: {
                avgFinalCentsKwh: number;
                avgSpotEurMwh: number;
                confidence: "high" | "medium" | "low";
                date: string;
                maxFinalCentsKwh: number;
                minFinalCentsKwh: number;
                outlook: "cheap" | "typical" | "expensive";
                source: "official" | "forecast" | "mixed";
                text: string;
            }[];
            generatedAt: string | null;
            language: "et" | "en" | "ru";
            modelVersion: string | null;
            stale: boolean;
            updatedAt: string;
            warnings: string[];
        };
        durationSec: number;
        expiresAt: string;
        id: string;
        majorUpdate: boolean;
        type: "electricity-week";
    } | {
        articleIds: string[];
        createdAt: string;
        data: {
            quotes: {
                change: number;
                changePct: number;
                currency: string;
                exchange: string;
                name: string;
                price: number;
                sparkline: number[];
                symbol: string;
            }[];
            stale: boolean;
            updatedAt: string;
        };
        durationSec: number;
        expiresAt: string;
        id: string;
        majorUpdate: boolean;
        type: "markets";
    } | {
        articleIds: string[];
        createdAt: string;
        data: {
            articles: {
                category: "economy" | "tech" | "science" | "health" | "crime" | "accident" | "climate" | "culture" | "sport" | "politics" | "elections" | "conflict" | "muu";
                countries: {
                    confidence: number;
                    iso2: string;
                }[];
                id: string;
                imageUrl: string | null;
                location: {
                    lat: number;
                    lon: number;
                    name: string;
                } | null;
                mentionedCountries: {
                    confidence: number;
                    iso2: string;
                }[];
                official?: true | undefined;
                primaryCountry: string | null;
                publishedAt: string;
                publishedAtEstimated: boolean;
                region: "ee" | "world";
                saved: boolean;
                source: string;
                sourceName: string;
                storyId: string | null;
                summary: string;
                title: string;
                topic: string | null;
                url: string;
            }[];
            category: string;
            countries: {
                confidence: number;
                iso2: string;
            }[];
            id: string;
            importance: number;
            isBreaking: boolean;
            location: {
                lat: number;
                lon: number;
                name: string;
            };
            outletCount: number;
            startedAt: string;
            title: string;
            updatedAt: string;
        };
        durationSec: number;
        expiresAt: string;
        id: string;
        majorUpdate: boolean;
        type: "world-event";
    } | {
        articleIds: string[];
        createdAt: string;
        data: {
            grid: {
                available: boolean;
                consumptionMw: number | null;
                country: "EE";
                exportMw: number | null;
                importMw: number | null;
                mix: {
                    derived: boolean;
                    id: string;
                    mw: number;
                    name_en: string;
                    name_et: string;
                }[];
                observedAt: string | null;
                productionMw: number | null;
                source: string;
                sourceUrl: string;
                stale: boolean;
                systemBalanceMw: number | null;
                updatedAt: string;
            } | null;
            incidents: {
                available: boolean;
                incidents: {
                    articleIds: string[];
                    assetIds: string[];
                    endedAt: string | null;
                    id: string;
                    location: {
                        lat: number;
                        lon: number;
                        name: string;
                    } | null;
                    severity: number;
                    source: string;
                    sourceUrl: string;
                    startedAt: string;
                    status: "historical" | "reported";
                    title: string;
                }[];
                stale: boolean;
                updatedAt: string;
            } | null;
            interconnectors: {
                available: boolean;
                interconnectors: {
                    available: boolean;
                    capacityExportMw: number | null;
                    capacityImportMw: number | null;
                    flowMw: number | null;
                    from: "EE";
                    id: "estlink-1" | "estlink-2" | "ee-lv";
                    name: string;
                    nominalCapacityMw: number | null;
                    observedAt: string | null;
                    status: ("normal" | "reduced" | "outage") | null;
                    statusBasis: string;
                    to: "FI" | "LV";
                }[];
                source: string;
                sourceUrl: string;
                stale: boolean;
                updatedAt: string;
            } | null;
        };
        durationSec: number;
        expiresAt: string;
        id: string;
        majorUpdate: boolean;
        type: "baltic";
    } | {
        articleIds: string[];
        createdAt: string;
        data: {
            stops: {
                departures: {
                    departures: {
                        delaySeconds: number;
                        destination: string;
                        expectedAt: string;
                        mode: string;
                        realtime: boolean;
                        route: string;
                        scheduledAt: string;
                    }[];
                    stale: boolean;
                    stop: {
                        code: string | null;
                        id: string;
                        lat: number;
                        lon: number;
                        name: string;
                    };
                    updatedAt: string;
                };
                id: string;
                name: string;
            }[];
        };
        durationSec: number;
        expiresAt: string;
        id: string;
        majorUpdate: boolean;
        type: "transport";
    } | {
        articleIds: string[];
        createdAt: string;
        data: {
            date: string;
            daysUntilNextHoliday: number;
            holidays: {
                date: string;
                name: string;
                nameEn: string;
            }[];
            names: string[];
            nextHoliday: {
                date: string;
                name: string;
                nameEn: string;
            };
            stale: boolean;
            updatedAt: string;
        };
        durationSec: number;
        expiresAt: string;
        id: string;
        majorUpdate: boolean;
        type: "calendar";
    } | {
        articleIds: string[];
        createdAt: string;
        data: {
            content: {
                agenda: {
                    available: boolean;
                    calendars: {
                        color: string;
                        id: string;
                        name: string;
                        ownerId: string;
                        ownerName: string;
                    }[];
                    from: string;
                    items: {
                        allDay: boolean;
                        calendarIds: string[];
                        description: string | null;
                        from: string;
                        id: string;
                        location: string | null;
                        title: string;
                        to: string;
                        url: string | null;
                    }[];
                    stale: boolean;
                    timezone: string;
                    to: string;
                    truncated: boolean;
                    unavailableConnectionIds: string[];
                    updatedAt: string;
                } | null;
                electricity: {
                    avgBreakdown?: {
                        balancing: number;
                        energy: number;
                        excise: number;
                        network: number;
                        renewable: number;
                        sellerMargin: number;
                        supplySecurity: number;
                        vat: number;
                    } | undefined;
                    avgFinalCentsKwh?: number | undefined;
                    avgPrice: number;
                    avgPriceCentsKwh: number;
                    avgPriceCentsKwhWithVat: number;
                    avgPriceEurMwh: number;
                    from: string;
                    hours: number;
                    to: string;
                } | null;
                forecast: {
                    available: boolean;
                    days: {
                        avgFinalCentsKwh: number;
                        avgSpotEurMwh: number;
                        confidence: "high" | "medium" | "low";
                        date: string;
                        maxFinalCentsKwh: number;
                        minFinalCentsKwh: number;
                        outlook: "cheap" | "typical" | "expensive";
                        source: "official" | "forecast" | "mixed";
                        text: string;
                    }[];
                    generatedAt: string | null;
                    language: "et" | "en" | "ru";
                    modelVersion: string | null;
                    stale: boolean;
                    updatedAt: string;
                    warnings: string[];
                } | null;
                language: "et" | "en" | "ru";
                portfolioChangeEur: number | null;
                schemaVersion: 10;
                stories: {
                    articles: {
                        category: "economy" | "tech" | "science" | "health" | "crime" | "accident" | "climate" | "culture" | "sport" | "politics" | "elections" | "conflict" | "muu";
                        countries: {
                            confidence: number;
                            iso2: string;
                        }[];
                        id: string;
                        imageUrl: string | null;
                        location: {
                            lat: number;
                            lon: number;
                            name: string;
                        } | null;
                        mentionedCountries: {
                            confidence: number;
                            iso2: string;
                        }[];
                        official?: true | undefined;
                        primaryCountry: string | null;
                        publishedAt: string;
                        publishedAtEstimated: boolean;
                        region: "ee" | "world";
                        saved: boolean;
                        source: string;
                        sourceName: string;
                        storyId: string | null;
                        summary: string;
                        title: string;
                        topic: string | null;
                        url: string;
                    }[];
                    id: string;
                    lead: {
                        category: "economy" | "tech" | "science" | "health" | "crime" | "accident" | "climate" | "culture" | "sport" | "politics" | "elections" | "conflict" | "muu";
                        countries: {
                            confidence: number;
                            iso2: string;
                        }[];
                        id: string;
                        imageUrl: string | null;
                        location: {
                            lat: number;
                            lon: number;
                            name: string;
                        } | null;
                        mentionedCountries: {
                            confidence: number;
                            iso2: string;
                        }[];
                        official?: true | undefined;
                        primaryCountry: string | null;
                        publishedAt: string;
                        publishedAtEstimated: boolean;
                        region: "ee" | "world";
                        saved: boolean;
                        source: string;
                        sourceName: string;
                        storyId: string | null;
                        summary: string;
                        title: string;
                        topic: string | null;
                        url: string;
                    };
                    outletCount: number;
                    title: string;
                    updatedAt: string;
                }[];
                text: string;
                unavailable: string[];
                weather: {
                    city: {
                        id: string;
                        lat: number;
                        lon: number;
                        name: string;
                    };
                    current: {
                        code: number;
                        description: string;
                        feelsLikeC: number;
                        precipMm: number;
                        tempC: number;
                        windDir: number;
                        windMs: number;
                    };
                    daily: {
                        code: number;
                        date: string;
                        maxC: number;
                        minC: number;
                        precipMm: number;
                        sunrise: string;
                        sunset: string;
                    }[];
                    extras: {
                        airQuality: {
                            alderPollen: number | null;
                            available: boolean;
                            birchPollen: number | null;
                            europeanAqi: number | null;
                            grassPollen: number | null;
                            pm10: number | null;
                            pm25: number | null;
                            stale: boolean;
                        };
                        stale: boolean;
                        sun: {
                            dayLengthMinutes: number;
                            sunrise: string;
                            sunset: string;
                            uvIndexMax: number | null;
                        };
                        warnings: {
                            description: string;
                            from: string | null;
                            id: string;
                            severity: string;
                            title: string;
                            to: string | null;
                        }[];
                        warningsAvailable: boolean;
                    };
                    hourly: {
                        code: number;
                        precipProb: number;
                        tempC: number;
                        time: string;
                    }[];
                    stale: boolean;
                    updatedAt: string;
                } | null;
            };
            createdAt: string;
            date: string;
            sections: {
                agenda: {
                    data: string | number | boolean | unknown[] | {
                        [x: string]: unknown;
                    } | null;
                    status: "ok" | "stale";
                } | {
                    error: {
                        code: string;
                        message: string;
                    };
                    status: "error";
                };
                electricity: {
                    data: string | number | boolean | unknown[] | {
                        [x: string]: unknown;
                    } | null;
                    status: "ok" | "stale";
                } | {
                    error: {
                        code: string;
                        message: string;
                    };
                    status: "error";
                };
                forecast: {
                    data: string | number | boolean | unknown[] | {
                        [x: string]: unknown;
                    } | null;
                    status: "ok" | "stale";
                } | {
                    error: {
                        code: string;
                        message: string;
                    };
                    status: "error";
                };
                portfolio: {
                    data: string | number | boolean | unknown[] | {
                        [x: string]: unknown;
                    } | null;
                    status: "ok" | "stale";
                } | {
                    error: {
                        code: string;
                        message: string;
                    };
                    status: "error";
                };
                stories: {
                    data: string | number | boolean | unknown[] | {
                        [x: string]: unknown;
                    } | null;
                    status: "ok" | "stale";
                } | {
                    error: {
                        code: string;
                        message: string;
                    };
                    status: "error";
                };
                weather: {
                    data: string | number | boolean | unknown[] | {
                        [x: string]: unknown;
                    } | null;
                    status: "ok" | "stale";
                } | {
                    error: {
                        code: string;
                        message: string;
                    };
                    status: "error";
                };
            };
            stale: boolean;
            updatedAt: string;
        };
        durationSec: number;
        expiresAt: string;
        id: string;
        majorUpdate: boolean;
        type: "digest";
    } | {
        articleIds: string[];
        createdAt: string;
        data: {
            centralBanks: {
                available: boolean;
                banks: {
                    available: boolean;
                    id: "ecb" | "fed" | "boe";
                    meetingSourceUrl: string;
                    name: string;
                    nextMeeting: string | null;
                    rates: {
                        from: string | null;
                        id: string;
                        name: string;
                        ratePct: number;
                    }[];
                    source: string;
                    sourceUrl: string;
                    stale: boolean;
                    updatedAt: string;
                }[];
                stale: boolean;
                updatedAt: string;
            } | null;
            commodities: {
                available: boolean;
                items: {
                    attribution: string;
                    available: boolean;
                    changePct: number | null;
                    currency: string;
                    id: "brent" | "ttf" | "gold" | "wheat";
                    name_en: string;
                    name_et: string;
                    name_ru: string;
                    observedAt: string | null;
                    price: number | null;
                    source: string;
                    sourceUrl: string;
                    stale: boolean;
                    symbol: string;
                    unit: string;
                    updatedAt: string;
                }[];
                stale: boolean;
                updatedAt: string;
            } | null;
            macro: {
                available: boolean;
                geo: "EE" | "EU27_2020";
                indicators: {
                    available: boolean;
                    frequency: "month" | "quarter";
                    id: "inflation" | "unemployment" | "gdp-growth";
                    name_en: string;
                    name_et: string;
                    name_ru: string;
                    stale: boolean;
                    unit: string;
                    updatedAt: string;
                    values: {
                        period: string;
                        value: number | null;
                    }[];
                }[];
                region: "ee" | "eu";
                source: "Eurostat";
                sourceUrl: string;
                stale: boolean;
                updatedAt: string;
            } | null;
        };
        durationSec: number;
        expiresAt: string;
        id: string;
        majorUpdate: boolean;
        type: "signals";
    })[];
    stale: boolean;
    updatedAt: string;
    validUntil: string;
}>;
export type GetApiV1DevicesByIdFeedResponse = Awaited<ReturnType<typeof getApiV1DevicesByIdFeed>>;
export type GetApiV1DevicesByIdHomeRequest = Omit<FetchOptions<operations['getApiV1DevicesByIdHome']>, 'parseAs'>;
export declare function getApiV1DevicesByIdHome(client: HommikClient, options: GetApiV1DevicesByIdHomeRequest): Promise<{
    automations: {
        createdAt: string;
        enabled: boolean;
        entityId: string;
        id: string;
        integrationId: string;
        kind: "cheapest_hours" | "charge" | "price_limit";
        name: string;
        override: {
            mode: "auto" | "on" | "off";
            until: string | null;
        };
        params: {
            allowForecast: boolean;
            deadline: string | null;
            energyEntityId: string | null;
            hours: number | null;
            maxRuntimeMinutes: number;
            minOnMinutesPerDay: number;
            planning: "daily" | "deadline";
            powerEntityId: string | null;
            powerKw: number | null;
            priceLimitCentsKwh: number | null;
            targetKwh: number | null;
            windowFrom: string;
            windowTo: string;
        };
        updatedAt: string;
    }[];
    entities: {
        available: boolean;
        deviceClass: string | null;
        domain: "light" | "switch" | "climate" | "sensor";
        energyKwh: number | null;
        humidityPct: number | null;
        id: string;
        integrationId: string;
        maxC: number | null;
        minC: number | null;
        name: string;
        powerW: number | null;
        stale: boolean;
        state: string;
        targetC: number | null;
        temperatureC: number | null;
        unit: string | null;
        updatedAt: string;
    }[];
    indoor: {
        available: boolean;
        humidityPct: number | null;
        sensors: {
            available: boolean;
            entityId: string;
            integrationId: string;
            kind: "temperature" | "humidity";
        }[];
        stale: boolean;
        temperatureC: number | null;
        updatedAt: string;
    };
    integrations: {
        automationReady: boolean;
        connected: boolean;
        createdAt: string;
        deviceId: string | null;
        id: string;
        indoorHumidityEntityId: string | null;
        indoorTemperatureEntityId: string | null;
        kind: "homeassistant" | "shelly";
        lastError: string | null;
        lastSuccessAt: string | null;
        name: string;
        transport: "public" | "agent";
        updatedAt: string;
        url: string;
    }[];
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1DevicesByIdHomeResponse = Awaited<ReturnType<typeof getApiV1DevicesByIdHome>>;
export type GetApiV1DevicesByIdHouseholdRequest = Omit<FetchOptions<operations['getApiV1DevicesByIdHousehold']>, 'parseAs'>;
export declare function getApiV1DevicesByIdHousehold(client: HommikClient, options: GetApiV1DevicesByIdHouseholdRequest): Promise<{
    household: {
        createdAt: string;
        id: string;
        name: string;
        ownerId: string;
        role: "owner" | "member";
        updatedAt: string;
    } | null;
    lists: {
        createdAt: string;
        householdId: string;
        id: string;
        items: {
            createdAt: string;
            done: boolean;
            id: string;
            listId: string;
            quantity: string | null;
            text: string;
            updatedAt: string;
            version: number;
        }[];
        kind: "todo" | "shopping";
        name: string;
        updatedAt: string;
        version: number;
    }[];
    notes: {
        createdAt: string;
        householdId: string;
        id: string;
        pinned: boolean;
        text: string;
        updatedAt: string;
        version: number;
    }[];
    notices: {
        createdAt: string;
        householdId: string;
        id: string;
        late: boolean;
        readAt: string | null;
        reminderId: string;
        scheduledFor: string;
        title: string;
    }[];
    parcels: {
        carrier: "omniva" | "dpd" | "smartposti";
        createdAt: string;
        householdId: string | null;
        id: string;
        label: string;
        mode: "manual";
        ownerId: string;
        trackingCode: string;
        trackingUrl: string;
    }[];
    reminders: {
        createdAt: string;
        enabled: boolean;
        householdId: string;
        id: string;
        lastError: string | null;
        lastTriggeredAt: string | null;
        nextAt: string | null;
        schedule: {
            monthDay: number | null;
            repeat: "once" | "daily" | "weekly" | "monthly";
            startDate: string;
            time: string;
            timezone: string;
            weekdays: number[];
        };
        title: string;
        updatedAt: string;
        version: number;
    }[];
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1DevicesByIdHouseholdResponse = Awaited<ReturnType<typeof getApiV1DevicesByIdHousehold>>;
export type GetApiV1DevicesByIdLogRequestsRequest = Omit<FetchOptions<operations['getApiV1DevicesByIdLogRequests']>, 'parseAs'>;
export declare function getApiV1DevicesByIdLogRequests(client: HommikClient, options: GetApiV1DevicesByIdLogRequestsRequest): Promise<{
    requests: {
        completedAt: string | null;
        consentId: string;
        createdAt: string;
        deviceId: string;
        expiresAt: string;
        generation: number;
        id: string;
        reason: string | null;
        status: "pending" | "completed" | "unavailable" | "expired";
    }[];
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1DevicesByIdLogRequestsResponse = Awaited<ReturnType<typeof getApiV1DevicesByIdLogRequests>>;
export type GetApiV1DevicesByIdReleasesRequest = Omit<FetchOptions<operations['getApiV1DevicesByIdReleases']>, 'parseAs'>;
export declare function getApiV1DevicesByIdReleases(client: HommikClient, options: GetApiV1DevicesByIdReleasesRequest): Promise<{
    available: boolean;
    channel: "stable" | "beta";
    generation: number;
    reason: ("FEATURE_DISABLED" | "FLAGS_UNAVAILABLE") | null;
    releases: {
        channel: "stable" | "beta";
        id: string;
        notes: {
            en: string[];
            et: string[];
            ru: string[];
        };
        publishedAt: string;
        title: {
            en: string;
            et: string;
            ru: string;
        };
        version: string;
    }[];
    stale: boolean;
    updatedAt: string;
    version: string;
}>;
export type GetApiV1DevicesByIdReleasesResponse = Awaited<ReturnType<typeof getApiV1DevicesByIdReleases>>;
export type GetApiV1DevicesByIdStatusRequest = Omit<FetchOptions<operations['getApiV1DevicesByIdStatus']>, 'parseAs'>;
export declare function getApiV1DevicesByIdStatus(client: HommikClient, options: GetApiV1DevicesByIdStatusRequest): Promise<{
    device: {
        createdAt: string;
        displaySettings: {
            burnInProtection: boolean;
            dayBrightness: number;
            fixedZones: {
                bottom: "ticker" | "none";
                top: "clock-weather-electricity";
            };
            idleReturnSec: number;
            nightMode: {
                behaviour: "dim" | "clock-only" | "off";
                brightness: number;
                enabled: boolean;
                from: string;
                to: string;
            };
            orientation: "portrait" | "landscape";
            performance: "auto" | "full" | "lite";
            revision: number;
            rotationDegrees: 0 | 90 | 180 | 270;
            sceneOrder: "smart" | "fixed";
            scenes: {
                durationSec: number;
                enabled: boolean;
                type: "news" | "weather" | "electricity" | "electricity-week" | "markets" | "world-event" | "baltic" | "transport" | "calendar" | "digest" | "signals";
            }[];
            screenSize: {
                diagonalInch: number | null;
                heightPx: number;
                widthPx: number;
            };
            updatedAt: string;
        };
        health: {
            agentVersion?: string | undefined;
            appVersion: string;
            cpuTempC: number | null;
            currentScene: string | null;
            freeDiskBytes: number | null;
            lastError: string | null;
            osVersion: string;
            uptimeSec: number;
            wifiSignalDbm: number | null;
        } | null;
        id: string;
        lastSeenAt: string | null;
        name: string;
        offline: boolean;
        paired: boolean;
        room: string | null;
        serialSuffix: string;
    };
    generation: number;
    owner: {
        displayName: string;
    } | null;
}>;
export type GetApiV1DevicesByIdStatusResponse = Awaited<ReturnType<typeof getApiV1DevicesByIdStatus>>;
export type GetApiV1DevicesByIdUpdateRequest = Omit<FetchOptions<operations['getApiV1DevicesByIdUpdate']>, 'parseAs'>;
export declare function getApiV1DevicesByIdUpdate(client: HommikClient, options: GetApiV1DevicesByIdUpdateRequest): Promise<{
    available: boolean;
    release: {
        channel: "stable" | "beta";
        downloadUrl: string;
        id: string;
        rollback: boolean;
        sha256: string;
        sizeBytes: number;
        version: string;
    } | null;
    stale: false;
    updatedAt: string;
}>;
export type GetApiV1DevicesByIdUpdateResponse = Awaited<ReturnType<typeof getApiV1DevicesByIdUpdate>>;
export type GetApiV1ElectricityRequest = Omit<FetchOptions<operations['getApiV1Electricity']>, 'parseAs'>;
export declare function getApiV1Electricity(client: HommikClient, options?: GetApiV1ElectricityRequest): Promise<{
    area: "ee";
    available: boolean;
    cheapestWindow: {
        avgBreakdown: {
            balancing: number;
            energy: number;
            excise: number;
            network: number;
            renewable: number;
            sellerMargin: number;
            supplySecurity: number;
            vat: number;
        };
        avgFinalCentsKwh: number;
        avgPrice: number;
        avgPriceCentsKwh: number;
        avgPriceCentsKwhWithVat: number;
        avgPriceEurMwh: number;
        from: string;
        hours: number;
        to: string;
    } | null;
    current: {
        breakdown: {
            balancing: number;
            energy: number;
            excise: number;
            network: number;
            renewable: number;
            sellerMargin: number;
            supplySecurity: number;
            vat: number;
        };
        finalCentsKwh: number;
        from: string;
        networkBand: "day" | "night" | "peak" | "weekend-peak";
        networkPeriod: "day" | "night";
        price: number;
        priceCentsKwh: number;
        priceCentsKwhWithVat: number;
        priceEurMwh: number;
        spotCentsKwh: number;
        to: string;
    } | null;
    energySettings: {
        contract: "spot" | "fixed";
        fixedPriceCentsKwh: number | null;
        fuseAmps: number;
        monthlyConsumptionKwh: number | null;
        operator: string;
        package: string;
        phaseCount: 1 | 3;
        sellerMarginCentsKwh: number;
        showVat: true;
    };
    hourlyAverage: {
        breakdown: {
            balancing: number;
            energy: number;
            excise: number;
            network: number;
            renewable: number;
            sellerMargin: number;
            supplySecurity: number;
            vat: number;
        };
        finalCentsKwh: number;
        from: string;
        networkBand: "day" | "night" | "peak" | "weekend-peak";
        networkPeriod: "day" | "night";
        price: number;
        priceCentsKwh: number;
        priceCentsKwhWithVat: number;
        priceEurMwh: number;
        spotCentsKwh: number;
        to: string;
    }[];
    monthlyFixedCosts: {
        networkExVatEur: number;
        totalEur: number;
        vatEur: number;
    };
    prices: {
        breakdown: {
            balancing: number;
            energy: number;
            excise: number;
            network: number;
            renewable: number;
            sellerMargin: number;
            supplySecurity: number;
            vat: number;
        };
        finalCentsKwh: number;
        from: string;
        networkBand: "day" | "night" | "peak" | "weekend-peak";
        networkPeriod: "day" | "night";
        price: number;
        priceCentsKwh: number;
        priceCentsKwhWithVat: number;
        priceEurMwh: number;
        spotCentsKwh: number;
        to: string;
    }[];
    resolutionMinutes: 15 | 60;
    stale: boolean;
    unit: "EUR/MWh";
    updatedAt: string;
    vatRate: number;
}>;
export type GetApiV1ElectricityResponse = Awaited<ReturnType<typeof getApiV1Electricity>>;
export type GetApiV1ElectricityAppliancesRequest = Omit<FetchOptions<operations['getApiV1ElectricityAppliances']>, 'parseAs'>;
export declare function getApiV1ElectricityAppliances(client: HommikClient, options?: GetApiV1ElectricityAppliancesRequest): Promise<{
    appliances: {
        durationMinutes: number;
        id: string;
        kwh: number;
        name: string;
        nameEn: string;
    }[];
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1ElectricityAppliancesResponse = Awaited<ReturnType<typeof getApiV1ElectricityAppliances>>;
export type GetApiV1ElectricityCostRequest = Omit<FetchOptions<operations['getApiV1ElectricityCost']>, 'parseAs'>;
export declare function getApiV1ElectricityCost(client: HommikClient, options: GetApiV1ElectricityCostRequest): Promise<{
    cheapest: {
        avgPriceCentsKwhWithVat: number;
        avgPriceEurMwh: number;
        costEur: number;
        costEurWithVat: number;
        from: string;
        to: string;
    } | null;
    durationMinutes: number;
    kwh: number;
    mostExpensive: {
        avgPriceCentsKwhWithVat: number;
        avgPriceEurMwh: number;
        costEur: number;
        costEurWithVat: number;
        from: string;
        to: string;
    } | null;
    now: {
        avgPriceCentsKwhWithVat: number;
        avgPriceEurMwh: number;
        costEur: number;
        costEurWithVat: number;
        from: string;
        to: string;
    } | null;
    stale: boolean;
    updatedAt: string;
    vatRate: number;
}>;
export type GetApiV1ElectricityCostResponse = Awaited<ReturnType<typeof getApiV1ElectricityCost>>;
export type GetApiV1ElectricityForecastRequest = Omit<FetchOptions<operations['getApiV1ElectricityForecast']>, 'parseAs'>;
export declare function getApiV1ElectricityForecast(client: HommikClient, options?: GetApiV1ElectricityForecastRequest): Promise<{
    area: "ee";
    available: boolean;
    engine: "lightgbm" | "baseline" | "mixed" | "unavailable";
    generatedAt: string | null;
    missingDates: string[];
    modelVersion: string | null;
    resolutionMinutes: (15 | 60) | null;
    slots: {
        confidence: "high" | "medium" | "low";
        finalCentsKwhP50: number;
        from: string;
        modelVersion: string | null;
        p10: number;
        p50: number;
        p90: number;
        source: "official" | "forecast";
        to: string;
    }[];
    stale: boolean;
    timezone: "Europe/Tallinn";
    unit: "EUR/MWh";
    updatedAt: string;
    warnings: string[];
}>;
export type GetApiV1ElectricityForecastResponse = Awaited<ReturnType<typeof getApiV1ElectricityForecast>>;
export type GetApiV1ElectricityForecastAccuracyRequest = Omit<FetchOptions<operations['getApiV1ElectricityForecastAccuracy']>, 'parseAs'>;
export declare function getApiV1ElectricityForecastAccuracy(client: HommikClient, options?: GetApiV1ElectricityForecastAccuracyRequest): Promise<{
    area: "ee";
    available: boolean;
    evaluatedAt: string | null;
    method: "walk-forward";
    metrics: {
        beatsBothBaselines: boolean;
        cheapest3hHitRate: number | null;
        coverageP10P90: number | null;
        days: number;
        deployedEngine: "lightgbm" | "baseline" | "unavailable";
        horizon: number;
        lastWeek: {
            cheapest3hHitRate: number | null;
            mae: number | null;
            rmse: number | null;
        };
        mae: number | null;
        rmse: number | null;
        samples: number;
        yesterday: {
            cheapest3hHitRate: number | null;
            mae: number | null;
            rmse: number | null;
        };
    }[];
    modelVersion: string | null;
    originHourUtc: 8;
    period: {
        from: string;
        to: string;
    } | null;
    stale: boolean;
    unit: "EUR/MWh";
    updatedAt: string;
    warnings: string[];
    weatherPolicy: "as-issued-only";
}>;
export type GetApiV1ElectricityForecastAccuracyResponse = Awaited<ReturnType<typeof getApiV1ElectricityForecastAccuracy>>;
export type GetApiV1ElectricityForecastBestDaysRequest = Omit<FetchOptions<operations['getApiV1ElectricityForecastBestDays']>, 'parseAs'>;
export declare function getApiV1ElectricityForecastBestDays(client: HommikClient, options?: GetApiV1ElectricityForecastBestDaysRequest): Promise<{
    available: boolean;
    generatedAt: string | null;
    modelVersion: string | null;
    stale: boolean;
    updatedAt: string;
    warnings: string[];
    windows: {
        avgFinalCentsKwhP50: number;
        confidence: "high" | "medium" | "low";
        costEurP10: number | null;
        costEurP50: number | null;
        costEurP90: number | null;
        date: string;
        from: string;
        hours: number;
        kwh: number | null;
        source: "official" | "forecast" | "mixed";
        to: string;
    }[];
}>;
export type GetApiV1ElectricityForecastBestDaysResponse = Awaited<ReturnType<typeof getApiV1ElectricityForecastBestDays>>;
export type GetApiV1ElectricityForecastSummaryRequest = Omit<FetchOptions<operations['getApiV1ElectricityForecastSummary']>, 'parseAs'>;
export declare function getApiV1ElectricityForecastSummary(client: HommikClient, options?: GetApiV1ElectricityForecastSummaryRequest): Promise<{
    available: boolean;
    days: {
        avgFinalCentsKwh: number;
        avgSpotEurMwh: number;
        confidence: "high" | "medium" | "low";
        date: string;
        maxFinalCentsKwh: number;
        minFinalCentsKwh: number;
        outlook: "cheap" | "typical" | "expensive";
        source: "official" | "forecast" | "mixed";
        text: string;
    }[];
    generatedAt: string | null;
    language: "et" | "en" | "ru";
    modelVersion: string | null;
    stale: boolean;
    updatedAt: string;
    warnings: string[];
}>;
export type GetApiV1ElectricityForecastSummaryResponse = Awaited<ReturnType<typeof getApiV1ElectricityForecastSummary>>;
export type GetApiV1ElectricityMonthlyEstimateRequest = Omit<FetchOptions<operations['getApiV1ElectricityMonthlyEstimate']>, 'parseAs'>;
export declare function getApiV1ElectricityMonthlyEstimate(client: HommikClient, options?: GetApiV1ElectricityMonthlyEstimateRequest): Promise<{
    assumptions: string[];
    breakdownEur: {
        balancing: number;
        energy: number;
        excise: number;
        network: number;
        renewable: number;
        sellerMargin: number;
        supplySecurity: number;
        vat: number;
    };
    consumptionKwh: number;
    estimated: true;
    month: string;
    networkFixedExVatEur: number;
    networkFixedVatEur: number;
    spotReference: {
        avgSpotCentsKwh: number;
        from: string;
        observedSlots: number;
        to: string;
    };
    stale: boolean;
    totalEur: number;
    updatedAt: string;
}>;
export type GetApiV1ElectricityMonthlyEstimateResponse = Awaited<ReturnType<typeof getApiV1ElectricityMonthlyEstimate>>;
export type GetApiV1ElectricityStatsRequest = Omit<FetchOptions<operations['getApiV1ElectricityStats']>, 'parseAs'>;
export declare function getApiV1ElectricityStats(client: HommikClient, options?: GetApiV1ElectricityStatsRequest): Promise<{
    changePct: number | null;
    current: {
        avgPriceCentsKwhWithVat: number;
        avgPriceEurMwh: number;
        coveragePct: number;
        maxPriceEurMwh: number;
        minPriceEurMwh: number;
        slotCount: number;
    } | null;
    from: string;
    period: string;
    previousYear: {
        avgPriceCentsKwhWithVat: number;
        avgPriceEurMwh: number;
        coveragePct: number;
        maxPriceEurMwh: number;
        minPriceEurMwh: number;
        slotCount: number;
    } | null;
    stale: boolean;
    to: string;
    updatedAt: string;
}>;
export type GetApiV1ElectricityStatsResponse = Awaited<ReturnType<typeof getApiV1ElectricityStats>>;
export type GetApiV1ElectricityTariffsRequest = Omit<FetchOptions<operations['getApiV1ElectricityTariffs']>, 'parseAs'>;
export declare function getApiV1ElectricityTariffs(client: HommikClient, options?: GetApiV1ElectricityTariffsRequest): Promise<{
    components: {
        code: "renewable" | "supplySecurity" | "balancing" | "excise" | "vat";
        id: string;
        name_en: string;
        name_et: string;
        sourceUrl: string;
        unit: "c/kWh" | "\u20AC/month" | "%";
        validFrom: string;
        validTo: string | null;
        valueExVat: number;
    }[];
    networks: {
        approvedSourceUrl: string;
        dayRate: number;
        id: string;
        monthlyFee: {
            fixedEur: number;
            fromAmps: number;
            perAmpEur: number;
            phaseCount: 1 | 3;
            toAmps: number;
        }[];
        nightRate: number;
        operator: string;
        operatorName: string;
        package: string;
        packageName: string;
        peakRate: number | null;
        rules: {
            day: {
                clock: "local" | "standard";
                from: string;
                holidays: boolean;
                months: number[];
                to: string;
                weekdays: number[];
            }[];
            peak: {
                clock: "local" | "standard";
                from: string;
                holidays: boolean;
                months: number[];
                to: string;
                weekdays: number[];
            }[];
            timezone: string;
            weekendPeak: {
                clock: "local" | "standard";
                from: string;
                holidays: boolean;
                months: number[];
                to: string;
                weekdays: number[];
            }[];
        };
        sourceUrl: string;
        validFrom: string;
        validTo: string | null;
        weekendPeakRate: number | null;
    }[];
    stale: false;
    updatedAt: string;
}>;
export type GetApiV1ElectricityTariffsResponse = Awaited<ReturnType<typeof getApiV1ElectricityTariffs>>;
export type GetApiV1ElectricityWindowRequest = Omit<FetchOptions<operations['getApiV1ElectricityWindow']>, 'parseAs'>;
export declare function getApiV1ElectricityWindow(client: HommikClient, options?: GetApiV1ElectricityWindowRequest): Promise<{
    avgBreakdown: {
        balancing: number;
        energy: number;
        excise: number;
        network: number;
        renewable: number;
        sellerMargin: number;
        supplySecurity: number;
        vat: number;
    };
    avgFinalCentsKwh: number;
    avgPrice: number;
    avgPriceCentsKwh: number;
    avgPriceCentsKwhWithVat: number;
    avgPriceEurMwh: number;
    from: string;
    to: string;
}>;
export type GetApiV1ElectricityWindowResponse = Awaited<ReturnType<typeof getApiV1ElectricityWindow>>;
export type GetApiV1EmailUnsubscribeRequest = Omit<FetchOptions<operations['getApiV1EmailUnsubscribe']>, 'parseAs'>;
export declare function getApiV1EmailUnsubscribe(client: HommikClient, options: GetApiV1EmailUnsubscribeRequest): Promise<{
    canUnsubscribe: true;
    category: "digest" | "alerts" | "invites" | "weeklyRecap";
    notice: {
        en: string;
        et: string;
        ru: string;
    };
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1EmailUnsubscribeResponse = Awaited<ReturnType<typeof getApiV1EmailUnsubscribe>>;
export type GetApiV1EventsRequest = Omit<FetchOptions<operations['getApiV1Events']>, 'parseAs'>;
export declare function getApiV1Events(client: HommikClient, options?: GetApiV1EventsRequest): Promise<{
    events: {
        articles: {
            category: "economy" | "tech" | "science" | "health" | "crime" | "accident" | "climate" | "culture" | "sport" | "politics" | "elections" | "conflict" | "muu";
            countries: {
                confidence: number;
                iso2: string;
            }[];
            id: string;
            imageUrl: string | null;
            location: {
                lat: number;
                lon: number;
                name: string;
            } | null;
            mentionedCountries: {
                confidence: number;
                iso2: string;
            }[];
            official?: true | undefined;
            primaryCountry: string | null;
            publishedAt: string;
            publishedAtEstimated: boolean;
            region: "ee" | "world";
            saved: boolean;
            source: string;
            sourceName: string;
            storyId: string | null;
            summary: string;
            title: string;
            topic: string | null;
            url: string;
        }[];
        category: string;
        countries: {
            confidence: number;
            iso2: string;
        }[];
        id: string;
        importance: number;
        isBreaking: boolean;
        location: {
            lat: number;
            lon: number;
            name: string;
        };
        outletCount: number;
        startedAt: string;
        title: string;
        updatedAt: string;
    }[];
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1EventsResponse = Awaited<ReturnType<typeof getApiV1Events>>;
export type GetApiV1EventsByIdBriefingRequest = Omit<FetchOptions<operations['getApiV1EventsByIdBriefing']>, 'parseAs'>;
export declare function getApiV1EventsByIdBriefing(client: HommikClient, options: GetApiV1EventsByIdBriefingRequest): Promise<{
    eventId: string;
    language: "et" | "en" | "ru";
    mode: "extractive";
    stale: boolean;
    steps: {
        articleIds: string[];
        focus?: {
            lat: number;
            lon: number;
            zoom: number;
        } | undefined;
        kind: "where" | "what" | "sources" | "context" | "timeline";
        sentences: {
            articleIds: string[];
            text: string;
        }[];
        text: string;
    }[];
    updatedAt: string;
}>;
export type GetApiV1EventsByIdBriefingResponse = Awaited<ReturnType<typeof getApiV1EventsByIdBriefing>>;
export type GetApiV1EventsByIdBriefingAudioRequest = Omit<FetchOptions<operations['getApiV1EventsByIdBriefingAudio']>, 'parseAs'>;
export declare function getApiV1EventsByIdBriefingAudio(client: HommikClient, options: GetApiV1EventsByIdBriefingAudioRequest): Promise<{
    audio: {
        bytes: number;
        contentType: "audio/wav";
        durationSeconds: number;
        expiresAt: string;
        id: string;
        sha256: string;
        url: string;
    } | null;
    available: boolean;
    contextId: string;
    fallback: {
        available: boolean;
        language: "et-EE";
    };
    kind: "event" | "digest";
    language: "et";
    notice: {
        en: string;
        et: string;
        ru: string;
    };
    reason: ("FEATURE_DISABLED" | "FLAGS_UNAVAILABLE" | "NOT_CONFIGURED" | "LICENSE_REQUIRED" | "AUDIO_PENDING" | "UPSTREAM_UNAVAILABLE" | "TEXT_TOO_LONG" | "DISK_LOW" | "CAPACITY_EXCEEDED") | null;
    segments: {
        articleIds: string[];
        text: string;
    }[];
    stale: boolean;
    text: string;
    updatedAt: string;
}>;
export type GetApiV1EventsByIdBriefingAudioResponse = Awaited<ReturnType<typeof getApiV1EventsByIdBriefingAudio>>;
export type GetApiV1HealthRequest = Omit<FetchOptions<operations['getApiV1Health']>, 'parseAs'>;
export declare function getApiV1Health(client: HommikClient, options?: GetApiV1HealthRequest): Promise<{
    database: "ok" | "error";
    dataSources: {
        attribution: string;
        available: boolean;
        configured: boolean;
        id: string;
        lastAttemptAt: string | null;
        lastError: string | null;
        lastSuccessAt: string | null;
        licenseUrl: string;
        name: string;
    }[];
    forecast: {
        available: boolean;
        checkedAt: string;
        configured: boolean;
        lastError: string | null;
    };
    integrations: {
        enabled: boolean;
        id: string;
        missing: string[];
    }[];
    jobs: {
        lastSuccessfulAt: string | null;
        name: string;
    }[];
    jobsEnabled: boolean;
    lastSuccessfulJobAt: string | null;
    mode: "real" | "mock";
    readiness: {
        checkedAt: string | null;
        draining: boolean;
        ready: boolean;
        reason: string;
    };
    status: "ok" | "degraded";
    upstreams: {
        lastSuccessAt: string | null;
        name: string;
        status: "ok" | "stale" | "unknown";
    }[];
}>;
export type GetApiV1HealthResponse = Awaited<ReturnType<typeof getApiV1Health>>;
export type GetApiV1HouseholdsByIdRequest = Omit<FetchOptions<operations['getApiV1HouseholdsById']>, 'parseAs'>;
export declare function getApiV1HouseholdsById(client: HommikClient, options: GetApiV1HouseholdsByIdRequest): Promise<{
    devices: {
        id: string;
        name: string;
        ownerId: string;
        room: string | null;
    }[];
    household: {
        createdAt: string;
        id: string;
        name: string;
        ownerId: string;
        role: "owner" | "member";
        updatedAt: string;
    };
    members: {
        displayName: string;
        joinedAt: string;
        role: "owner" | "member";
        userId: string;
    }[];
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1HouseholdsByIdResponse = Awaited<ReturnType<typeof getApiV1HouseholdsById>>;
export type GetApiV1HouseholdsByIdInvitesRequest = Omit<FetchOptions<operations['getApiV1HouseholdsByIdInvites']>, 'parseAs'>;
export declare function getApiV1HouseholdsByIdInvites(client: HommikClient, options: GetApiV1HouseholdsByIdInvitesRequest): Promise<{
    invites: {
        createdAt: string;
        delivery: "queued" | "sent" | "failed";
        email: string;
        expiresAt: string;
        id: string;
        lastError: string | null;
        status: "pending" | "accepted" | "revoked" | "expired";
    }[];
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1HouseholdsByIdInvitesResponse = Awaited<ReturnType<typeof getApiV1HouseholdsByIdInvites>>;
export type GetApiV1HouseholdsByIdSpaceRequest = Omit<FetchOptions<operations['getApiV1HouseholdsByIdSpace']>, 'parseAs'>;
export declare function getApiV1HouseholdsByIdSpace(client: HommikClient, options: GetApiV1HouseholdsByIdSpaceRequest): Promise<{
    household: {
        createdAt: string;
        id: string;
        name: string;
        ownerId: string;
        role: "owner" | "member";
        updatedAt: string;
    } | null;
    lists: {
        createdAt: string;
        householdId: string;
        id: string;
        items: {
            createdAt: string;
            done: boolean;
            id: string;
            listId: string;
            quantity: string | null;
            text: string;
            updatedAt: string;
            version: number;
        }[];
        kind: "todo" | "shopping";
        name: string;
        updatedAt: string;
        version: number;
    }[];
    notes: {
        createdAt: string;
        householdId: string;
        id: string;
        pinned: boolean;
        text: string;
        updatedAt: string;
        version: number;
    }[];
    notices: {
        createdAt: string;
        householdId: string;
        id: string;
        late: boolean;
        readAt: string | null;
        reminderId: string;
        scheduledFor: string;
        title: string;
    }[];
    parcels: {
        carrier: "omniva" | "dpd" | "smartposti";
        createdAt: string;
        householdId: string | null;
        id: string;
        label: string;
        mode: "manual";
        ownerId: string;
        trackingCode: string;
        trackingUrl: string;
    }[];
    reminders: {
        createdAt: string;
        enabled: boolean;
        householdId: string;
        id: string;
        lastError: string | null;
        lastTriggeredAt: string | null;
        nextAt: string | null;
        schedule: {
            monthDay: number | null;
            repeat: "once" | "daily" | "weekly" | "monthly";
            startDate: string;
            time: string;
            timezone: string;
            weekdays: number[];
        };
        title: string;
        updatedAt: string;
        version: number;
    }[];
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1HouseholdsByIdSpaceResponse = Awaited<ReturnType<typeof getApiV1HouseholdsByIdSpace>>;
export type GetApiV1LayersRequest = Omit<FetchOptions<operations['getApiV1Layers']>, 'parseAs'>;
export declare function getApiV1Layers(client: HommikClient, options?: GetApiV1LayersRequest): Promise<{
    layers: {
        attribution: string;
        available: boolean;
        category: string;
        id: "earthquakes" | "natural" | "disasters" | "wildfires" | "news-events" | "conflict" | "weather-alerts" | "flights" | "ships" | "cables" | "energy";
        name_en: string;
        name_et: string;
        name_ru: string;
        reason: string | null;
        sourceIds: string[];
        unavailableReasons: {
            code: "KEY_NOT_CONFIGURED" | "LICENSE_REQUIRED" | "NOT_FETCHED" | "UPSTREAM_FAILED" | "SOURCE_NOT_SELECTED" | "FEATURE_DISABLED" | "FEATURE_FLAGS_UNAVAILABLE";
            message_en: string;
            message_et: string;
            message_ru: string;
            sourceId: string;
        }[];
        updateInterval: number;
    }[];
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1LayersResponse = Awaited<ReturnType<typeof getApiV1Layers>>;
export type GetApiV1LayersByIdRequest = Omit<FetchOptions<operations['getApiV1LayersById']>, 'parseAs'>;
export declare function getApiV1LayersById(client: HommikClient, options: GetApiV1LayersByIdRequest): Promise<{
    attribution: string;
    available: boolean;
    bbox?: number[] | undefined;
    coverage: {
        earliest: string | null;
        latest: string | null;
    };
    features: {
        geometry: {
            coordinates: number[];
            type: "Point";
        } | {
            coordinates: number[][];
            type: "MultiPoint";
        } | {
            coordinates: number[][];
            type: "LineString";
        } | {
            coordinates: number[][][];
            type: "MultiLineString";
        } | {
            coordinates: number[][][];
            type: "Polygon";
        } | {
            coordinates: number[][][][];
            type: "MultiPolygon";
        };
        id: string;
        properties: {
            data: {
                [x: string]: unknown;
            };
            id: string;
            layer: "earthquakes" | "natural" | "disasters" | "wildfires" | "news-events" | "conflict" | "weather-alerts" | "flights" | "ships" | "cables" | "energy";
            severity: number;
            source: string;
            sourceUrl: string;
            startedAt: string;
            title: string;
            updatedAt: string;
        };
        type: "Feature";
    }[];
    layer: ("earthquakes" | "natural" | "disasters" | "wildfires" | "news-events" | "conflict" | "weather-alerts" | "flights" | "ships" | "cables" | "energy") | null;
    limit: number;
    query: {
        bbox: number[] | null;
        from: string;
        to: string;
    };
    rendering?: {
        cellSizeDegrees: number | null;
        mode: "grid" | "features";
        pointCount: number;
        zoom: number;
    } | undefined;
    stale: boolean;
    total: number;
    truncated: boolean;
    type: "FeatureCollection";
    unavailableReasons: {
        code: "KEY_NOT_CONFIGURED" | "LICENSE_REQUIRED" | "NOT_FETCHED" | "UPSTREAM_FAILED" | "SOURCE_NOT_SELECTED" | "FEATURE_DISABLED" | "FEATURE_FLAGS_UNAVAILABLE";
        message_en: string;
        message_et: string;
        message_ru: string;
        sourceId: string;
    }[];
    updatedAt: string;
}>;
export type GetApiV1LayersByIdResponse = Awaited<ReturnType<typeof getApiV1LayersById>>;
export type GetApiV1MapBasemapRequest = Omit<FetchOptions<operations['getApiV1MapBasemap']>, 'parseAs'>;
export declare function getApiV1MapBasemap(client: HommikClient, options?: GetApiV1MapBasemapRequest): Promise<{
    attribution: "Made with Natural Earth";
    bounds: (180 | -180 | 85 | -85)[];
    format: "pmtiles";
    id: "natural-earth";
    licenseUrl: "https://www.naturalearthdata.com/about/terms-of-use/";
    maxZoom: 5;
    minZoom: 0;
    stale: false;
    styleUrl: "/api/v1/map/style.json";
    updatedAt: string;
    url: "/api/v1/map/world.pmtiles";
}>;
export type GetApiV1MapBasemapResponse = Awaited<ReturnType<typeof getApiV1MapBasemap>>;
export type GetApiV1MapStyleJsonRequest = Omit<FetchOptions<operations['getApiV1MapStyleJson']>, 'parseAs'>;
export declare function getApiV1MapStyleJson(client: HommikClient, options?: GetApiV1MapStyleJsonRequest): Promise<{
    layers: ({
        id: "ocean";
        paint: {
            'background-color': "#dce8ee";
        };
        type: "background";
    } | {
        id: "land";
        paint: {
            'fill-color': "#edf0e7";
        };
        source: "countries";
        'source-layer': "countries";
        type: "fill";
    } | {
        id: "borders";
        paint: {
            'line-color': "#9aa99e";
            'line-width': 0.6;
        };
        source: "countries";
        'source-layer': "countries";
        type: "line";
    })[];
    name: "Hommik offline world";
    sources: {
        countries: {
            attribution: "Made with Natural Earth";
            maxzoom: 5;
            minzoom: 0;
            tiles: "/api/v1/map/tiles/{z}/{x}/{y}.mvt"[];
            type: "vector";
        };
    };
    version: 8;
}>;
export type GetApiV1MapStyleJsonResponse = Awaited<ReturnType<typeof getApiV1MapStyleJson>>;
export type GetApiV1MapTilesByZByXByYMvtRequest = Omit<FetchOptions<operations['getApiV1MapTilesByZByXByYMvt']>, 'parseAs'>;
export declare function getApiV1MapTilesByZByXByYMvt(client: HommikClient, options: GetApiV1MapTilesByZByXByYMvtRequest): Promise<ArrayBuffer>;
export type GetApiV1MapTilesByZByXByYMvtResponse = Awaited<ReturnType<typeof getApiV1MapTilesByZByXByYMvt>>;
export type GetApiV1MapWorldPmtilesRequest = Omit<FetchOptions<operations['getApiV1MapWorldPmtiles']>, 'parseAs'>;
export declare function getApiV1MapWorldPmtiles(client: HommikClient, options?: GetApiV1MapWorldPmtilesRequest): Promise<ArrayBuffer>;
export type GetApiV1MapWorldPmtilesResponse = Awaited<ReturnType<typeof getApiV1MapWorldPmtiles>>;
export type GetApiV1MarketsRequest = Omit<FetchOptions<operations['getApiV1Markets']>, 'parseAs'>;
export declare function getApiV1Markets(client: HommikClient, options?: GetApiV1MarketsRequest): Promise<{
    quotes: {
        change: number;
        changePct: number;
        currency: string;
        exchange: string;
        name: string;
        price: number;
        sparkline: number[];
        symbol: string;
    }[];
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1MarketsResponse = Awaited<ReturnType<typeof getApiV1Markets>>;
export type GetApiV1MarketsBySymbolRequest = Omit<FetchOptions<operations['getApiV1MarketsBySymbol']>, 'parseAs'>;
export declare function getApiV1MarketsBySymbol(client: HommikClient, options: GetApiV1MarketsBySymbolRequest): Promise<{
    history: {
        close: number;
        high: number;
        low: number;
        open: number;
        time: string;
        volume: number | null;
    }[];
    instrument: {
        active: boolean;
        currency: string;
        exchange: string;
        kind: "stock" | "etf" | "index" | "crypto" | "commodity";
        name: string;
        providerSymbol: string;
        symbol: string;
    };
    quote: {
        change: number;
        changePct: number;
        currency: string;
        exchange: string;
        name: string;
        price: number;
        sparkline: number[];
        symbol: string;
    } | null;
    range: string;
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1MarketsBySymbolResponse = Awaited<ReturnType<typeof getApiV1MarketsBySymbol>>;
export type GetApiV1MarketsBySymbolCandlesRequest = Omit<FetchOptions<operations['getApiV1MarketsBySymbolCandles']>, 'parseAs'>;
export declare function getApiV1MarketsBySymbolCandles(client: HommikClient, options: GetApiV1MarketsBySymbolCandlesRequest): Promise<{
    candles: {
        close: number;
        high: number;
        low: number;
        open: number;
        time: string;
        volume: number | null;
    }[];
    currency: string;
    interval: "1m" | "5m" | "15m" | "30m" | "1h" | "1d" | "1wk" | "1mo";
    provider: string;
    range: "1D" | "5D" | "1M" | "6M" | "1Y" | "5Y";
    stale: boolean;
    symbol: string;
    updatedAt: string;
}>;
export type GetApiV1MarketsBySymbolCandlesResponse = Awaited<ReturnType<typeof getApiV1MarketsBySymbolCandles>>;
export type GetApiV1MarketsBySymbolNewsRequest = Omit<FetchOptions<operations['getApiV1MarketsBySymbolNews']>, 'parseAs'>;
export declare function getApiV1MarketsBySymbolNews(client: HommikClient, options: GetApiV1MarketsBySymbolNewsRequest): Promise<{
    items: {
        category: "economy" | "tech" | "science" | "health" | "crime" | "accident" | "climate" | "culture" | "sport" | "politics" | "elections" | "conflict" | "muu";
        countries: {
            confidence: number;
            iso2: string;
        }[];
        id: string;
        imageUrl: string | null;
        location: {
            lat: number;
            lon: number;
            name: string;
        } | null;
        mentionedCountries: {
            confidence: number;
            iso2: string;
        }[];
        official?: true | undefined;
        primaryCountry: string | null;
        publishedAt: string;
        publishedAtEstimated: boolean;
        region: "ee" | "world";
        saved: boolean;
        source: string;
        sourceName: string;
        storyId: string | null;
        summary: string;
        title: string;
        topic: string | null;
        url: string;
    }[];
    stale: boolean;
    symbol: string;
    updatedAt: string;
}>;
export type GetApiV1MarketsBySymbolNewsResponse = Awaited<ReturnType<typeof getApiV1MarketsBySymbolNews>>;
export type GetApiV1MarketsBySymbolProfileRequest = Omit<FetchOptions<operations['getApiV1MarketsBySymbolProfile']>, 'parseAs'>;
export declare function getApiV1MarketsBySymbolProfile(client: HommikClient, options: GetApiV1MarketsBySymbolProfileRequest): Promise<{
    currency: string;
    dividendYield: number | null;
    exchange: string;
    fiftyTwoWeekHigh: number | null;
    fiftyTwoWeekLow: number | null;
    marketCap: number | null;
    name: string;
    peRatio: number | null;
    provider: string;
    sector: string | null;
    sectorId: string | null;
    sectorNames: {
        en: string;
        et: string;
        ru: string;
    } | null;
    stale: boolean;
    symbol: string;
    updatedAt: string;
}>;
export type GetApiV1MarketsBySymbolProfileResponse = Awaited<ReturnType<typeof getApiV1MarketsBySymbolProfile>>;
export type GetApiV1MarketsCompareRequest = Omit<FetchOptions<operations['getApiV1MarketsCompare']>, 'parseAs'>;
export declare function getApiV1MarketsCompare(client: HommikClient, options: GetApiV1MarketsCompareRequest): Promise<{
    range: "1D" | "5D" | "1M" | "6M" | "1Y" | "5Y";
    series: {
        baselineTime: string | null;
        currency: string;
        error: string | null;
        points: {
            changePct: number;
            time: string;
        }[];
        symbol: string;
    }[];
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1MarketsCompareResponse = Awaited<ReturnType<typeof getApiV1MarketsCompare>>;
export type GetApiV1MarketsHeatmapRequest = Omit<FetchOptions<operations['getApiV1MarketsHeatmap']>, 'parseAs'>;
export declare function getApiV1MarketsHeatmap(client: HommikClient, options?: GetApiV1MarketsHeatmapRequest): Promise<{
    sectors: {
        sector: string;
        sectorId: string;
        sectorNames: {
            en: string;
            et: string;
            ru: string;
        };
        symbols: {
            changePct: number | null;
            currency: string;
            marketCap: number | null;
            name: string;
            price: number | null;
            symbol: string;
        }[];
    }[];
    stale: boolean;
    universe: "baltic" | "us" | "eu";
    updatedAt: string;
}>;
export type GetApiV1MarketsHeatmapResponse = Awaited<ReturnType<typeof getApiV1MarketsHeatmap>>;
export type GetApiV1MarketsMoversRequest = Omit<FetchOptions<operations['getApiV1MarketsMovers']>, 'parseAs'>;
export declare function getApiV1MarketsMovers(client: HommikClient, options?: GetApiV1MarketsMoversRequest): Promise<{
    gainers: {
        changePct: number;
        currency: string;
        name: string;
        price: number;
        symbol: string;
        volume: number | null;
    }[];
    losers: {
        changePct: number;
        currency: string;
        name: string;
        price: number;
        symbol: string;
        volume: number | null;
    }[];
    mostActive: {
        changePct: number;
        currency: string;
        name: string;
        price: number;
        symbol: string;
        volume: number | null;
    }[];
    stale: boolean;
    universe: "baltic" | "us" | "eu";
    updatedAt: string;
}>;
export type GetApiV1MarketsMoversResponse = Awaited<ReturnType<typeof getApiV1MarketsMovers>>;
export type GetApiV1MarketsSearchRequest = Omit<FetchOptions<operations['getApiV1MarketsSearch']>, 'parseAs'>;
export declare function getApiV1MarketsSearch(client: HommikClient, options?: GetApiV1MarketsSearchRequest): Promise<{
    instruments: {
        active: boolean;
        currency: string;
        exchange: string;
        kind: "stock" | "etf" | "index" | "crypto" | "commodity";
        name: string;
        providerSymbol: string;
        symbol: string;
    }[];
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1MarketsSearchResponse = Awaited<ReturnType<typeof getApiV1MarketsSearch>>;
export type GetApiV1MarketsWhatifRequest = Omit<FetchOptions<operations['getApiV1MarketsWhatif']>, 'parseAs'>;
export declare function getApiV1MarketsWhatif(client: HommikClient, options: GetApiV1MarketsWhatifRequest): Promise<{
    amountEur: number;
    currency: string;
    currentFxRate: number;
    currentPrice: number;
    dividendMethod: "cash-no-reinvestment" | "unavailable";
    dividendsEur: number | null;
    dividendsIncluded: boolean;
    finalValueEur: number;
    gainEur: number;
    initialFxRate: number;
    priceValueEur: number;
    purchaseDate: string;
    purchasePrice: number;
    requestedDate: string;
    returnPct: number;
    shares: number;
    stale: boolean;
    symbol: string;
    updatedAt: string;
    valuationDate: string;
}>;
export type GetApiV1MarketsWhatifResponse = Awaited<ReturnType<typeof getApiV1MarketsWhatif>>;
export type GetApiV1MeAdminAccessRequest = Omit<FetchOptions<operations['getApiV1MeAdminAccess']>, 'parseAs'>;
export declare function getApiV1MeAdminAccess(client: HommikClient, options?: GetApiV1MeAdminAccessRequest): Promise<{
    admin: boolean;
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1MeAdminAccessResponse = Awaited<ReturnType<typeof getApiV1MeAdminAccess>>;
export type GetApiV1MeAgendaRequest = Omit<FetchOptions<operations['getApiV1MeAgenda']>, 'parseAs'>;
export declare function getApiV1MeAgenda(client: HommikClient, options: GetApiV1MeAgendaRequest): Promise<{
    available: boolean;
    calendars: {
        color: string;
        id: string;
        name: string;
        ownerId: string;
        ownerName: string;
    }[];
    from: string;
    items: {
        allDay: boolean;
        calendarIds: string[];
        description: string | null;
        from: string;
        id: string;
        location: string | null;
        title: string;
        to: string;
        url: string | null;
    }[];
    stale: boolean;
    timezone: string;
    to: string;
    truncated: boolean;
    unavailableConnectionIds: string[];
    updatedAt: string;
}>;
export type GetApiV1MeAgendaResponse = Awaited<ReturnType<typeof getApiV1MeAgenda>>;
export type GetApiV1MeAlertRulesRequest = Omit<FetchOptions<operations['getApiV1MeAlertRules']>, 'parseAs'>;
export declare function getApiV1MeAlertRules(client: HommikClient, options?: GetApiV1MeAlertRulesRequest): Promise<{
    rules: {
        createdAt: string;
        enabled: boolean;
        id: string;
        lastEvaluatedAt: string | null;
        minSeverity: number;
        params: {
            [x: string]: unknown;
        };
        type: "aurora" | "layer" | "country" | "keyword" | "interconnector" | "electricity" | "price";
        updatedAt: string;
    }[];
    stale: false;
    updatedAt: string;
}>;
export type GetApiV1MeAlertRulesResponse = Awaited<ReturnType<typeof getApiV1MeAlertRules>>;
export type GetApiV1MeAlertsRequest = Omit<FetchOptions<operations['getApiV1MeAlerts']>, 'parseAs'>;
export declare function getApiV1MeAlerts(client: HommikClient, options?: GetApiV1MeAlertsRequest): Promise<{
    alerts: {
        createdAt: string;
        enabled: boolean;
        id: string;
        thresholdCentsKwhWithVat: number;
    }[];
}>;
export type GetApiV1MeAlertsResponse = Awaited<ReturnType<typeof getApiV1MeAlerts>>;
export type GetApiV1MeAnalyticsSettingsRequest = Omit<FetchOptions<operations['getApiV1MeAnalyticsSettings']>, 'parseAs'>;
export declare function getApiV1MeAnalyticsSettings(client: HommikClient, options?: GetApiV1MeAnalyticsSettingsRequest): Promise<{
    available: boolean;
    enabled: boolean;
    notice: {
        en: string;
        et: string;
        ru: string;
    };
    reason: ("CONSENT_REQUIRED" | "FEATURE_DISABLED" | "FLAGS_UNAVAILABLE") | null;
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1MeAnalyticsSettingsResponse = Awaited<ReturnType<typeof getApiV1MeAnalyticsSettings>>;
export type GetApiV1MeAutomationsRequest = Omit<FetchOptions<operations['getApiV1MeAutomations']>, 'parseAs'>;
export declare function getApiV1MeAutomations(client: HommikClient, options?: GetApiV1MeAutomationsRequest): Promise<{
    rules: {
        createdAt: string;
        enabled: boolean;
        entityId: string;
        id: string;
        integrationId: string;
        kind: "cheapest_hours" | "charge" | "price_limit";
        name: string;
        override: {
            mode: "auto" | "on" | "off";
            until: string | null;
        };
        params: {
            allowForecast: boolean;
            deadline: string | null;
            energyEntityId: string | null;
            hours: number | null;
            maxRuntimeMinutes: number;
            minOnMinutesPerDay: number;
            planning: "daily" | "deadline";
            powerEntityId: string | null;
            powerKw: number | null;
            priceLimitCentsKwh: number | null;
            targetKwh: number | null;
            windowFrom: string;
            windowTo: string;
        };
        updatedAt: string;
    }[];
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1MeAutomationsResponse = Awaited<ReturnType<typeof getApiV1MeAutomations>>;
export type GetApiV1MeAutomationsByIdRequest = Omit<FetchOptions<operations['getApiV1MeAutomationsById']>, 'parseAs'>;
export declare function getApiV1MeAutomationsById(client: HommikClient, options: GetApiV1MeAutomationsByIdRequest): Promise<{
    rule: {
        createdAt: string;
        enabled: boolean;
        entityId: string;
        id: string;
        integrationId: string;
        kind: "cheapest_hours" | "charge" | "price_limit";
        name: string;
        override: {
            mode: "auto" | "on" | "off";
            until: string | null;
        };
        params: {
            allowForecast: boolean;
            deadline: string | null;
            energyEntityId: string | null;
            hours: number | null;
            maxRuntimeMinutes: number;
            minOnMinutesPerDay: number;
            planning: "daily" | "deadline";
            powerEntityId: string | null;
            powerKw: number | null;
            priceLimitCentsKwh: number | null;
            targetKwh: number | null;
            windowFrom: string;
            windowTo: string;
        };
        updatedAt: string;
    };
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1MeAutomationsByIdResponse = Awaited<ReturnType<typeof getApiV1MeAutomationsById>>;
export type GetApiV1MeAutomationsByIdActionsRequest = Omit<FetchOptions<operations['getApiV1MeAutomationsByIdActions']>, 'parseAs'>;
export declare function getApiV1MeAutomationsByIdActions(client: HommikClient, options: GetApiV1MeAutomationsByIdActionsRequest): Promise<{
    items: {
        attempts: number;
        error: string | null;
        expiresAt: string;
        finishedAt: string | null;
        id: string;
        on: boolean;
        plannedAt: string;
        ruleId: string;
        status: "queued" | "running" | "succeeded" | "failed" | "expired" | "cancelled";
    }[];
    nextCursor: string | null;
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1MeAutomationsByIdActionsResponse = Awaited<ReturnType<typeof getApiV1MeAutomationsByIdActions>>;
export type GetApiV1MeAutomationsByIdScheduleRequest = Omit<FetchOptions<operations['getApiV1MeAutomationsByIdSchedule']>, 'parseAs'>;
export declare function getApiV1MeAutomationsByIdSchedule(client: HommikClient, options: GetApiV1MeAutomationsByIdScheduleRequest): Promise<{
    basis: "official" | "forecast" | "mixed" | "unavailable";
    date: string;
    deadline: string | null;
    expectedKwh: number | null;
    expectedSavingsEur: number | null;
    intervals: {
        avgFinalCentsKwh: number;
        costEur: number | null;
        from: string;
        kwh: number | null;
        reason: "cheapest" | "minimum_runtime";
        to: string;
    }[];
    modelVersion: string | null;
    reason: string | null;
    ruleId: string;
    stale: boolean;
    status: "planned" | "partial" | "unavailable";
    tentative: boolean;
    timezone: string;
    totalCostEur: number | null;
    uniformCostEur: number | null;
    updatedAt: string;
}>;
export type GetApiV1MeAutomationsByIdScheduleResponse = Awaited<ReturnType<typeof getApiV1MeAutomationsByIdSchedule>>;
export type GetApiV1MeAutomationsSavingsRequest = Omit<FetchOptions<operations['getApiV1MeAutomationsSavings']>, 'parseAs'>;
export declare function getApiV1MeAutomationsSavings(client: HommikClient, options?: GetApiV1MeAutomationsSavingsRequest): Promise<{
    month: string;
    rules: {
        actualCostEur: number | null;
        coverageMinutes: number;
        measuredKwh: number | null;
        measurement: "meter" | "power-integration" | "unavailable";
        name: string;
        projectedSavingsEur: number | null;
        ruleId: string;
        savingsEur: number | null;
        shiftedKwh: number | null;
        uniformCostEur: number | null;
    }[];
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1MeAutomationsSavingsResponse = Awaited<ReturnType<typeof getApiV1MeAutomationsSavings>>;
export type GetApiV1MeCalendarsConnectionsRequest = Omit<FetchOptions<operations['getApiV1MeCalendarsConnections']>, 'parseAs'>;
export declare function getApiV1MeCalendarsConnections(client: HommikClient, options?: GetApiV1MeCalendarsConnectionsRequest): Promise<{
    connections: {
        canCreate: boolean;
        color: string;
        connected: boolean;
        createdAt: string;
        displayOnDevices: boolean;
        householdId: string | null;
        id: string;
        kind: "google" | "outlook" | "ics";
        lastError: string | null;
        lastSuccessAt: string | null;
        name: string;
        ownerId: string;
        ownerName: string;
        sourceHost: string;
        updatedAt: string;
    }[];
    providers: {
        available: boolean;
        creationEnabled: boolean;
        id: "google" | "outlook" | "ics";
    }[];
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1MeCalendarsConnectionsResponse = Awaited<ReturnType<typeof getApiV1MeCalendarsConnections>>;
export type GetApiV1MeDevicesRequest = Omit<FetchOptions<operations['getApiV1MeDevices']>, 'parseAs'>;
export declare function getApiV1MeDevices(client: HommikClient, options?: GetApiV1MeDevicesRequest): Promise<{
    devices: {
        createdAt: string;
        displaySettings: {
            burnInProtection: boolean;
            dayBrightness: number;
            fixedZones: {
                bottom: "ticker" | "none";
                top: "clock-weather-electricity";
            };
            idleReturnSec: number;
            nightMode: {
                behaviour: "dim" | "clock-only" | "off";
                brightness: number;
                enabled: boolean;
                from: string;
                to: string;
            };
            orientation: "portrait" | "landscape";
            performance: "auto" | "full" | "lite";
            revision: number;
            rotationDegrees: 0 | 90 | 180 | 270;
            sceneOrder: "smart" | "fixed";
            scenes: {
                durationSec: number;
                enabled: boolean;
                type: "news" | "weather" | "electricity" | "electricity-week" | "markets" | "world-event" | "baltic" | "transport" | "calendar" | "digest" | "signals";
            }[];
            screenSize: {
                diagonalInch: number | null;
                heightPx: number;
                widthPx: number;
            };
            updatedAt: string;
        };
        health: {
            agentVersion?: string | undefined;
            appVersion: string;
            cpuTempC: number | null;
            currentScene: string | null;
            freeDiskBytes: number | null;
            lastError: string | null;
            osVersion: string;
            uptimeSec: number;
            wifiSignalDbm: number | null;
        } | null;
        id: string;
        lastSeenAt: string | null;
        name: string;
        offline: boolean;
        paired: boolean;
        room: string | null;
        serialSuffix: string;
    }[];
    stale: false;
    updatedAt: string;
}>;
export type GetApiV1MeDevicesResponse = Awaited<ReturnType<typeof getApiV1MeDevices>>;
export type GetApiV1MeDevicesByIdLogConsentsRequest = Omit<FetchOptions<operations['getApiV1MeDevicesByIdLogConsents']>, 'parseAs'>;
export declare function getApiV1MeDevicesByIdLogConsents(client: HommikClient, options: GetApiV1MeDevicesByIdLogConsentsRequest): Promise<{
    consents: {
        createdAt: string;
        deviceId: string;
        expiresAt: string;
        generation: number;
        id: string;
        revokedAt: string | null;
        usedAt: string | null;
    }[];
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1MeDevicesByIdLogConsentsResponse = Awaited<ReturnType<typeof getApiV1MeDevicesByIdLogConsents>>;
export type GetApiV1MediaByKeyWebpRequest = Omit<FetchOptions<operations['getApiV1MediaByKeyWebp']>, 'parseAs'>;
export declare function getApiV1MediaByKeyWebp(client: HommikClient, options: GetApiV1MediaByKeyWebpRequest): Promise<ArrayBuffer>;
export type GetApiV1MediaByKeyWebpResponse = Awaited<ReturnType<typeof getApiV1MediaByKeyWebp>>;
export type GetApiV1MeDigestTodayRequest = Omit<FetchOptions<operations['getApiV1MeDigestToday']>, 'parseAs'>;
export declare function getApiV1MeDigestToday(client: HommikClient, options?: GetApiV1MeDigestTodayRequest): Promise<{
    content: {
        agenda: {
            available: boolean;
            calendars: {
                color: string;
                id: string;
                name: string;
                ownerId: string;
                ownerName: string;
            }[];
            from: string;
            items: {
                allDay: boolean;
                calendarIds: string[];
                description: string | null;
                from: string;
                id: string;
                location: string | null;
                title: string;
                to: string;
                url: string | null;
            }[];
            stale: boolean;
            timezone: string;
            to: string;
            truncated: boolean;
            unavailableConnectionIds: string[];
            updatedAt: string;
        } | null;
        electricity: {
            avgBreakdown?: {
                balancing: number;
                energy: number;
                excise: number;
                network: number;
                renewable: number;
                sellerMargin: number;
                supplySecurity: number;
                vat: number;
            } | undefined;
            avgFinalCentsKwh?: number | undefined;
            avgPrice: number;
            avgPriceCentsKwh: number;
            avgPriceCentsKwhWithVat: number;
            avgPriceEurMwh: number;
            from: string;
            hours: number;
            to: string;
        } | null;
        forecast: {
            available: boolean;
            days: {
                avgFinalCentsKwh: number;
                avgSpotEurMwh: number;
                confidence: "high" | "medium" | "low";
                date: string;
                maxFinalCentsKwh: number;
                minFinalCentsKwh: number;
                outlook: "cheap" | "typical" | "expensive";
                source: "official" | "forecast" | "mixed";
                text: string;
            }[];
            generatedAt: string | null;
            language: "et" | "en" | "ru";
            modelVersion: string | null;
            stale: boolean;
            updatedAt: string;
            warnings: string[];
        } | null;
        language: "et" | "en" | "ru";
        portfolioChangeEur: number | null;
        schemaVersion: 10;
        stories: {
            articles: {
                category: "economy" | "tech" | "science" | "health" | "crime" | "accident" | "climate" | "culture" | "sport" | "politics" | "elections" | "conflict" | "muu";
                countries: {
                    confidence: number;
                    iso2: string;
                }[];
                id: string;
                imageUrl: string | null;
                location: {
                    lat: number;
                    lon: number;
                    name: string;
                } | null;
                mentionedCountries: {
                    confidence: number;
                    iso2: string;
                }[];
                official?: true | undefined;
                primaryCountry: string | null;
                publishedAt: string;
                publishedAtEstimated: boolean;
                region: "ee" | "world";
                saved: boolean;
                source: string;
                sourceName: string;
                storyId: string | null;
                summary: string;
                title: string;
                topic: string | null;
                url: string;
            }[];
            id: string;
            lead: {
                category: "economy" | "tech" | "science" | "health" | "crime" | "accident" | "climate" | "culture" | "sport" | "politics" | "elections" | "conflict" | "muu";
                countries: {
                    confidence: number;
                    iso2: string;
                }[];
                id: string;
                imageUrl: string | null;
                location: {
                    lat: number;
                    lon: number;
                    name: string;
                } | null;
                mentionedCountries: {
                    confidence: number;
                    iso2: string;
                }[];
                official?: true | undefined;
                primaryCountry: string | null;
                publishedAt: string;
                publishedAtEstimated: boolean;
                region: "ee" | "world";
                saved: boolean;
                source: string;
                sourceName: string;
                storyId: string | null;
                summary: string;
                title: string;
                topic: string | null;
                url: string;
            };
            outletCount: number;
            title: string;
            updatedAt: string;
        }[];
        text: string;
        unavailable: string[];
        weather: {
            city: {
                id: string;
                lat: number;
                lon: number;
                name: string;
            };
            current: {
                code: number;
                description: string;
                feelsLikeC: number;
                precipMm: number;
                tempC: number;
                windDir: number;
                windMs: number;
            };
            daily: {
                code: number;
                date: string;
                maxC: number;
                minC: number;
                precipMm: number;
                sunrise: string;
                sunset: string;
            }[];
            extras: {
                airQuality: {
                    alderPollen: number | null;
                    available: boolean;
                    birchPollen: number | null;
                    europeanAqi: number | null;
                    grassPollen: number | null;
                    pm10: number | null;
                    pm25: number | null;
                    stale: boolean;
                };
                stale: boolean;
                sun: {
                    dayLengthMinutes: number;
                    sunrise: string;
                    sunset: string;
                    uvIndexMax: number | null;
                };
                warnings: {
                    description: string;
                    from: string | null;
                    id: string;
                    severity: string;
                    title: string;
                    to: string | null;
                }[];
                warningsAvailable: boolean;
            };
            hourly: {
                code: number;
                precipProb: number;
                tempC: number;
                time: string;
            }[];
            stale: boolean;
            updatedAt: string;
        } | null;
    };
    createdAt: string;
    date: string;
    sections: {
        agenda: {
            data: string | number | boolean | unknown[] | {
                [x: string]: unknown;
            } | null;
            status: "ok" | "stale";
        } | {
            error: {
                code: string;
                message: string;
            };
            status: "error";
        };
        electricity: {
            data: string | number | boolean | unknown[] | {
                [x: string]: unknown;
            } | null;
            status: "ok" | "stale";
        } | {
            error: {
                code: string;
                message: string;
            };
            status: "error";
        };
        forecast: {
            data: string | number | boolean | unknown[] | {
                [x: string]: unknown;
            } | null;
            status: "ok" | "stale";
        } | {
            error: {
                code: string;
                message: string;
            };
            status: "error";
        };
        portfolio: {
            data: string | number | boolean | unknown[] | {
                [x: string]: unknown;
            } | null;
            status: "ok" | "stale";
        } | {
            error: {
                code: string;
                message: string;
            };
            status: "error";
        };
        stories: {
            data: string | number | boolean | unknown[] | {
                [x: string]: unknown;
            } | null;
            status: "ok" | "stale";
        } | {
            error: {
                code: string;
                message: string;
            };
            status: "error";
        };
        weather: {
            data: string | number | boolean | unknown[] | {
                [x: string]: unknown;
            } | null;
            status: "ok" | "stale";
        } | {
            error: {
                code: string;
                message: string;
            };
            status: "error";
        };
    };
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1MeDigestTodayResponse = Awaited<ReturnType<typeof getApiV1MeDigestToday>>;
export type GetApiV1MeDigestTodayAudioRequest = Omit<FetchOptions<operations['getApiV1MeDigestTodayAudio']>, 'parseAs'>;
export declare function getApiV1MeDigestTodayAudio(client: HommikClient, options: GetApiV1MeDigestTodayAudioRequest): Promise<{
    audio: {
        bytes: number;
        contentType: "audio/wav";
        durationSeconds: number;
        expiresAt: string;
        id: string;
        sha256: string;
        url: string;
    } | null;
    available: boolean;
    contextId: string;
    fallback: {
        available: boolean;
        language: "et-EE";
    };
    kind: "event" | "digest";
    language: "et";
    notice: {
        en: string;
        et: string;
        ru: string;
    };
    reason: ("FEATURE_DISABLED" | "FLAGS_UNAVAILABLE" | "NOT_CONFIGURED" | "LICENSE_REQUIRED" | "AUDIO_PENDING" | "UPSTREAM_UNAVAILABLE" | "TEXT_TOO_LONG" | "DISK_LOW" | "CAPACITY_EXCEEDED") | null;
    segments: {
        articleIds: string[];
        text: string;
    }[];
    stale: boolean;
    text: string;
    updatedAt: string;
}>;
export type GetApiV1MeDigestTodayAudioResponse = Awaited<ReturnType<typeof getApiV1MeDigestTodayAudio>>;
export type GetApiV1MeEmailSettingsRequest = Omit<FetchOptions<operations['getApiV1MeEmailSettings']>, 'parseAs'>;
export declare function getApiV1MeEmailSettings(client: HommikClient, options?: GetApiV1MeEmailSettingsRequest): Promise<{
    available: boolean;
    categories: {
        alerts: boolean;
        digest: boolean;
        invites: boolean;
        weeklyRecap: boolean;
    };
    notice: {
        en: string;
        et: string;
        ru: string;
    };
    reason: ("NOT_CONFIGURED" | "FEATURE_DISABLED" | "FLAGS_UNAVAILABLE" | "HARD_BOUNCE" | "COMPLAINT") | null;
    stale: boolean;
    suppressed: boolean;
    updatedAt: string;
}>;
export type GetApiV1MeEmailSettingsResponse = Awaited<ReturnType<typeof getApiV1MeEmailSettings>>;
export type GetApiV1MeEnergySettingsRequest = Omit<FetchOptions<operations['getApiV1MeEnergySettings']>, 'parseAs'>;
export declare function getApiV1MeEnergySettings(client: HommikClient, options?: GetApiV1MeEnergySettingsRequest): Promise<{
    contract: "spot" | "fixed";
    fixedPriceCentsKwh: number | null;
    fuseAmps: number;
    monthlyConsumptionKwh: number | null;
    operator: string;
    package: string;
    phaseCount: 1 | 3;
    sellerMarginCentsKwh: number;
    showVat: true;
}>;
export type GetApiV1MeEnergySettingsResponse = Awaited<ReturnType<typeof getApiV1MeEnergySettings>>;
export type GetApiV1MeExperimentsRequest = Omit<FetchOptions<operations['getApiV1MeExperiments']>, 'parseAs'>;
export declare function getApiV1MeExperiments(client: HommikClient, options?: GetApiV1MeExperimentsRequest): Promise<{
    assignments: {
        conversion: "tap" | "qr.scan" | "feature.use";
        endsAt: string;
        experimentId: string;
        key: string;
        kind: "scene_order" | "scene_duration";
        revision: number;
        title: {
            en: string;
            et: string;
            ru: string;
        };
        unit: "user" | "device";
        variant: {
            durationSec: number | null;
            id: "a" | "b";
            sceneOrder: ("electricity" | "digest" | "news" | "calendar" | "weather" | "electricity-week" | "markets" | "world-event" | "baltic" | "transport" | "signals")[] | null;
            weightBps: number;
        };
    }[];
    available: boolean;
    notice: {
        en: string;
        et: string;
        ru: string;
    };
    reason: ("CONSENT_REQUIRED" | "FEATURE_DISABLED" | "FLAGS_UNAVAILABLE" | "EXPERIMENT_INACTIVE") | null;
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1MeExperimentsResponse = Awaited<ReturnType<typeof getApiV1MeExperiments>>;
export type GetApiV1MeExportRequest = Omit<FetchOptions<operations['getApiV1MeExport']>, 'parseAs'>;
export declare function getApiV1MeExport(client: HommikClient, options?: GetApiV1MeExportRequest): Promise<{
    additionalData: {
        excluded: ("passwordHashes" | "authenticationSecrets" | "otherUsersPrivateCalendars" | "historicalSharedAgenda" | "cachedPlaylistPayloads" | "privateReplayPayloads")[];
        records: {
            items: unknown[];
            kind: "account" | "sessions" | "securityTokens" | "newsFilters" | "newsRankings" | "interests" | "favoriteStops" | "priceAlerts" | "articleSaves" | "alertRules" | "alertMatches" | "notificationDeliveries" | "pushSubscriptions" | "digests" | "deviceActivity" | "integrations" | "homeActions" | "automationRules" | "automationPlans" | "automationActions" | "automationEnergy" | "automationRuntime" | "calendarConnections" | "calendarSnapshots" | "calendarMutations" | "calendarAuthorizations" | "parcelBookmarks" | "householdMemberships" | "households" | "householdInvitations" | "householdDevices" | "sharedLists" | "sharedItems" | "householdNotes" | "householdReminders" | "householdNotices" | "forecastSettings" | "forecastNotices" | "privateStreamHistory" | "adminActions" | "featureFlags" | "broadcasts" | "storyCurations" | "feedback" | "diagnosticConsents" | "diagnosticRequests" | "adminJobRequests" | "organizationMemberships" | "organizationDevices" | "classifierExamples" | "analyticsConsent" | "emailPreferences" | "emailDeliveries" | "emailSuppressions" | "pushPreferences" | "pushDeliveries" | "releaseAcknowledgements";
        }[];
        schemaVersion: 19;
    };
    alerts: unknown[];
    devices: unknown[];
    engagement: unknown[];
    exportedAt: string;
    history: unknown[];
    holdings: unknown[];
    notifications: unknown[];
    preferences: {
        city: {
            id: string;
            lat: number;
            lon: number;
            name: string;
        };
        digestEmailEnabled: boolean;
        display: {
            density: "compact" | "comfortable";
            language: "et" | "en" | "ru";
            narrationVoice: string | null;
            reducedMotion: "system" | "on" | "off";
            theme: "light" | "dark" | "system";
        };
        energy: {
            contract: "spot" | "fixed";
            fixedPriceCentsKwh: number | null;
            fuseAmps: number;
            monthlyConsumptionKwh: number | null;
            operator: string;
            package: string;
            paysForElectricity: boolean;
            phaseCount: 1 | 3;
            sellerMarginCentsKwh: number;
            showVat: true;
        };
        features: {
            enabled: ("electricity" | "digest" | "news" | "weather" | "markets" | "baltic" | "transport" | "signals" | "currency" | "map")[];
            hidden: ("electricity" | "digest" | "news" | "weather" | "markets" | "baltic" | "transport" | "signals" | "currency" | "map")[];
        };
        language: "et" | "en" | "ru";
        layout: ("electricity" | "digest" | "news" | "weather" | "markets" | "baltic" | "transport" | "signals" | "currency" | "map")[];
        location: {
            cityId: string;
            lat: number;
            lon: number;
            timezone: string;
            useGeolocation: boolean;
        };
        map: {
            defaultView: {
                bbox: number[];
                zoom: number;
            };
            layers: ("conflict" | "earthquakes" | "natural" | "disasters" | "wildfires" | "news-events" | "weather-alerts" | "flights" | "ships" | "cables" | "energy")[];
            regionsOfInterest: string[];
        };
        markets: {
            baseCurrency: string;
            presets: string[];
            showCommodities: boolean;
            showCrypto: boolean;
            watchlist: string[];
        };
        news: {
            categories: string[];
            languages: ("et" | "en" | "ru")[];
            mutedCategories: string[];
            mutedKeywords: string[];
            mutedSources: string[];
            regionBalance: number;
            sources: string[];
        };
        notifications: {
            breakingMinImportance: number | null;
            digest: {
                channel: "email" | "push" | "in-app";
                enabled: boolean;
                time: string;
            };
            electricityAboveCents: number | null;
            electricityBelowCents: number | null;
            emailEnabled: boolean;
            quietHours: {
                from: string;
                to: string;
            };
        };
        readingHistoryEnabled: boolean;
        sources: string[];
        topics: ("science" | "health" | "culture" | "world" | "estonia" | "business" | "technology" | "sports")[];
        transport: {
            favouriteStops: string[];
        };
        version: 6;
        watchlist: string[];
    };
    savedArticles: {
        category: "economy" | "tech" | "science" | "health" | "crime" | "accident" | "climate" | "culture" | "sport" | "politics" | "elections" | "conflict" | "muu";
        countries: {
            confidence: number;
            iso2: string;
        }[];
        id: string;
        imageUrl: string | null;
        location: {
            lat: number;
            lon: number;
            name: string;
        } | null;
        mentionedCountries: {
            confidence: number;
            iso2: string;
        }[];
        official?: true | undefined;
        primaryCountry: string | null;
        publishedAt: string;
        publishedAtEstimated: boolean;
        region: "ee" | "world";
        saved: boolean;
        source: string;
        sourceName: string;
        storyId: string | null;
        summary: string;
        title: string;
        topic: string | null;
        url: string;
    }[];
    user: {
        displayName: string;
        email: string;
        emailVerified: boolean;
        id: string;
        onboardingCompletedAt: string | null;
        onboardingSkippedAt: string | null;
        onboardingStatus: "pending" | "in_progress" | "completed" | "skipped";
    };
}>;
export type GetApiV1MeExportResponse = Awaited<ReturnType<typeof getApiV1MeExport>>;
export type GetApiV1MeFeatureFlagsRequest = Omit<FetchOptions<operations['getApiV1MeFeatureFlags']>, 'parseAs'>;
export declare function getApiV1MeFeatureFlags(client: HommikClient, options?: GetApiV1MeFeatureFlagsRequest): Promise<{
    environment: string;
    flags: {
        available: boolean;
        enabled: boolean;
        key: string;
        matchedScope: ("global" | "org" | "user" | "device") | null;
        reason: ("FEATURE_DISABLED" | "ROLLOUT_EXCLUDED" | "CONFIGURATION_REQUIRED" | "LICENSE_REQUIRED" | "UNKNOWN_FEATURE" | "FLAGS_UNAVAILABLE" | "ACCOUNT_DISABLED") | null;
        revision: number | null;
    }[];
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1MeFeatureFlagsResponse = Awaited<ReturnType<typeof getApiV1MeFeatureFlags>>;
export type GetApiV1MeFeedbackRequest = Omit<FetchOptions<operations['getApiV1MeFeedback']>, 'parseAs'>;
export declare function getApiV1MeFeedback(client: HommikClient, options: GetApiV1MeFeedbackRequest): Promise<{
    items: {
        comment: string;
        context: {
            expectedCategory: ("economy" | "tech" | "science" | "health" | "crime" | "accident" | "climate" | "culture" | "sport" | "politics" | "elections" | "conflict" | "muu" | "world" | "majandus" | "tehnoloogia" | "teadus" | "tervis" | "krimi" | "\u00F5nnetus" | "kliima" | "kultuur" | "poliitika" | "valimised" | "konflikt") | null;
            expectedCountry: string | null;
            expectedPriceCentsKwh: number | null;
            sourceId: string | null;
            title: string | null;
        };
        createdAt: string;
        id: string;
        issue: "category" | "location" | "price" | "source" | "other";
        itemId: string;
        itemType: "article" | "event" | "electricity" | "source" | "weather" | "market" | "transport" | "other";
        reporterKind: "user" | "device";
        status: "open" | "reviewed" | "dismissed";
        updatedAt: string;
    }[];
    nextCursor: string | null;
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1MeFeedbackResponse = Awaited<ReturnType<typeof getApiV1MeFeedback>>;
export type GetApiV1MeForecastSettingsRequest = Omit<FetchOptions<operations['getApiV1MeForecastSettings']>, 'parseAs'>;
export declare function getApiV1MeForecastSettings(client: HommikClient, options?: GetApiV1MeForecastSettingsRequest): Promise<{
    settings: {
        minChangeCentsKwh: number;
        minChangePercent: number;
        notifyChanges: boolean;
    };
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1MeForecastSettingsResponse = Awaited<ReturnType<typeof getApiV1MeForecastSettings>>;
export type GetApiV1MeHistoryRequest = Omit<FetchOptions<operations['getApiV1MeHistory']>, 'parseAs'>;
export declare function getApiV1MeHistory(client: HommikClient, options?: GetApiV1MeHistoryRequest): Promise<{
    items: {
        article: {
            category: "economy" | "tech" | "science" | "health" | "crime" | "accident" | "climate" | "culture" | "sport" | "politics" | "elections" | "conflict" | "muu";
            countries: {
                confidence: number;
                iso2: string;
            }[];
            id: string;
            imageUrl: string | null;
            location: {
                lat: number;
                lon: number;
                name: string;
            } | null;
            mentionedCountries: {
                confidence: number;
                iso2: string;
            }[];
            official?: true | undefined;
            primaryCountry: string | null;
            publishedAt: string;
            publishedAtEstimated: boolean;
            region: "ee" | "world";
            saved: boolean;
            source: string;
            sourceName: string;
            storyId: string | null;
            summary: string;
            title: string;
            topic: string | null;
            url: string;
        };
        openedAt: string;
    }[];
    trackingEnabled: boolean;
}>;
export type GetApiV1MeHistoryResponse = Awaited<ReturnType<typeof getApiV1MeHistory>>;
export type GetApiV1MeHouseholdsRequest = Omit<FetchOptions<operations['getApiV1MeHouseholds']>, 'parseAs'>;
export declare function getApiV1MeHouseholds(client: HommikClient, options?: GetApiV1MeHouseholdsRequest): Promise<{
    households: {
        createdAt: string;
        id: string;
        name: string;
        ownerId: string;
        role: "owner" | "member";
        updatedAt: string;
    }[];
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1MeHouseholdsResponse = Awaited<ReturnType<typeof getApiV1MeHouseholds>>;
export type GetApiV1MeIntegrationsRequest = Omit<FetchOptions<operations['getApiV1MeIntegrations']>, 'parseAs'>;
export declare function getApiV1MeIntegrations(client: HommikClient, options?: GetApiV1MeIntegrationsRequest): Promise<{
    integrations: {
        automationReady: boolean;
        connected: boolean;
        createdAt: string;
        deviceId: string | null;
        id: string;
        indoorHumidityEntityId: string | null;
        indoorTemperatureEntityId: string | null;
        kind: "homeassistant" | "shelly";
        lastError: string | null;
        lastSuccessAt: string | null;
        name: string;
        transport: "public" | "agent";
        updatedAt: string;
        url: string;
    }[];
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1MeIntegrationsResponse = Awaited<ReturnType<typeof getApiV1MeIntegrations>>;
export type GetApiV1MeIntegrationsActionsByIdRequest = Omit<FetchOptions<operations['getApiV1MeIntegrationsActionsById']>, 'parseAs'>;
export declare function getApiV1MeIntegrationsActionsById(client: HommikClient, options: GetApiV1MeIntegrationsActionsByIdRequest): Promise<{
    action: {
        createdAt: string;
        entityId: string | null;
        error: string | null;
        finishedAt: string | null;
        id: string;
        integrationId: string | null;
        kind: "refresh" | "switch" | "temperature" | "discover";
        result: {
            automationReady: boolean;
            entities: {
                available: boolean;
                deviceClass: string | null;
                domain: "light" | "switch" | "climate" | "sensor";
                energyKwh: number | null;
                humidityPct: number | null;
                id: string;
                integrationId: string;
                maxC: number | null;
                minC: number | null;
                name: string;
                powerW: number | null;
                stale: boolean;
                state: string;
                targetC: number | null;
                temperatureC: number | null;
                unit: string | null;
                updatedAt: string;
            }[];
            kind: "refresh";
            truncated: boolean;
        } | {
            devices: {
                gen: number | null;
                mac: string | null;
                model: string | null;
                name: string;
                url: string;
            }[];
            kind: "discovery";
        } | {
            entity: {
                available: boolean;
                deviceClass: string | null;
                domain: "light" | "switch" | "climate" | "sensor";
                energyKwh: number | null;
                humidityPct: number | null;
                id: string;
                integrationId: string;
                maxC: number | null;
                minC: number | null;
                name: string;
                powerW: number | null;
                stale: boolean;
                state: string;
                targetC: number | null;
                temperatureC: number | null;
                unit: string | null;
                updatedAt: string;
            };
            kind: "service";
        } | null;
        status: "queued" | "running" | "succeeded" | "failed" | "expired";
    };
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1MeIntegrationsActionsByIdResponse = Awaited<ReturnType<typeof getApiV1MeIntegrationsActionsById>>;
export type GetApiV1MeIntegrationsHomeassistantRequest = Omit<FetchOptions<operations['getApiV1MeIntegrationsHomeassistant']>, 'parseAs'>;
export declare function getApiV1MeIntegrationsHomeassistant(client: HommikClient, options?: GetApiV1MeIntegrationsHomeassistantRequest): Promise<{
    available: boolean;
    integration: {
        automationReady: boolean;
        connected: boolean;
        createdAt: string;
        deviceId: string | null;
        id: string;
        indoorHumidityEntityId: string | null;
        indoorTemperatureEntityId: string | null;
        kind: "homeassistant" | "shelly";
        lastError: string | null;
        lastSuccessAt: string | null;
        name: string;
        transport: "public" | "agent";
        updatedAt: string;
        url: string;
    } | null;
    reason: string | null;
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1MeIntegrationsHomeassistantResponse = Awaited<ReturnType<typeof getApiV1MeIntegrationsHomeassistant>>;
export type GetApiV1MeIntegrationsHomeassistantEntitiesRequest = Omit<FetchOptions<operations['getApiV1MeIntegrationsHomeassistantEntities']>, 'parseAs'>;
export declare function getApiV1MeIntegrationsHomeassistantEntities(client: HommikClient, options?: GetApiV1MeIntegrationsHomeassistantEntitiesRequest): Promise<{
    available: boolean;
    items: {
        available: boolean;
        deviceClass: string | null;
        domain: "light" | "switch" | "climate" | "sensor";
        energyKwh: number | null;
        humidityPct: number | null;
        id: string;
        integrationId: string;
        maxC: number | null;
        minC: number | null;
        name: string;
        powerW: number | null;
        stale: boolean;
        state: string;
        targetC: number | null;
        temperatureC: number | null;
        unit: string | null;
        updatedAt: string;
    }[];
    stale: boolean;
    truncated: boolean;
    updatedAt: string;
}>;
export type GetApiV1MeIntegrationsHomeassistantEntitiesResponse = Awaited<ReturnType<typeof getApiV1MeIntegrationsHomeassistantEntities>>;
export type GetApiV1MeIntegrationsIndoorRequest = Omit<FetchOptions<operations['getApiV1MeIntegrationsIndoor']>, 'parseAs'>;
export declare function getApiV1MeIntegrationsIndoor(client: HommikClient, options?: GetApiV1MeIntegrationsIndoorRequest): Promise<{
    available: boolean;
    humidityPct: number | null;
    sensors: {
        available: boolean;
        entityId: string;
        integrationId: string;
        kind: "temperature" | "humidity";
    }[];
    stale: boolean;
    temperatureC: number | null;
    updatedAt: string;
}>;
export type GetApiV1MeIntegrationsIndoorResponse = Awaited<ReturnType<typeof getApiV1MeIntegrationsIndoor>>;
export type GetApiV1MeIntegrationsShellyRequest = Omit<FetchOptions<operations['getApiV1MeIntegrationsShelly']>, 'parseAs'>;
export declare function getApiV1MeIntegrationsShelly(client: HommikClient, options?: GetApiV1MeIntegrationsShellyRequest): Promise<{
    integrations: {
        automationReady: boolean;
        connected: boolean;
        createdAt: string;
        deviceId: string | null;
        id: string;
        indoorHumidityEntityId: string | null;
        indoorTemperatureEntityId: string | null;
        kind: "homeassistant" | "shelly";
        lastError: string | null;
        lastSuccessAt: string | null;
        name: string;
        transport: "public" | "agent";
        updatedAt: string;
        url: string;
    }[];
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1MeIntegrationsShellyResponse = Awaited<ReturnType<typeof getApiV1MeIntegrationsShelly>>;
export type GetApiV1MeIntegrationsShellyByIdRequest = Omit<FetchOptions<operations['getApiV1MeIntegrationsShellyById']>, 'parseAs'>;
export declare function getApiV1MeIntegrationsShellyById(client: HommikClient, options: GetApiV1MeIntegrationsShellyByIdRequest): Promise<{
    integration: {
        automationReady: boolean;
        connected: boolean;
        createdAt: string;
        deviceId: string | null;
        id: string;
        indoorHumidityEntityId: string | null;
        indoorTemperatureEntityId: string | null;
        kind: "homeassistant" | "shelly";
        lastError: string | null;
        lastSuccessAt: string | null;
        name: string;
        transport: "public" | "agent";
        updatedAt: string;
        url: string;
    };
    items: {
        available: boolean;
        deviceClass: string | null;
        domain: "light" | "switch" | "climate" | "sensor";
        energyKwh: number | null;
        humidityPct: number | null;
        id: string;
        integrationId: string;
        maxC: number | null;
        minC: number | null;
        name: string;
        powerW: number | null;
        stale: boolean;
        state: string;
        targetC: number | null;
        temperatureC: number | null;
        unit: string | null;
        updatedAt: string;
    }[];
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1MeIntegrationsShellyByIdResponse = Awaited<ReturnType<typeof getApiV1MeIntegrationsShellyById>>;
export type GetApiV1MeNewsFiltersRequest = Omit<FetchOptions<operations['getApiV1MeNewsFilters']>, 'parseAs'>;
export declare function getApiV1MeNewsFilters(client: HommikClient, options?: GetApiV1MeNewsFiltersRequest): Promise<{
    filters: {
        createdAt: string;
        id: string;
        kind: "source" | "category" | "keyword";
        value: string;
    }[];
}>;
export type GetApiV1MeNewsFiltersResponse = Awaited<ReturnType<typeof getApiV1MeNewsFilters>>;
export type GetApiV1MeNotificationsRequest = Omit<FetchOptions<operations['getApiV1MeNotifications']>, 'parseAs'>;
export declare function getApiV1MeNotifications(client: HommikClient, options?: GetApiV1MeNotificationsRequest): Promise<{
    notifications: {
        alertId: string | null;
        body: string;
        createdAt: string;
        data: {
            [x: string]: unknown;
        } | null;
        id: string;
        readAt: string | null;
        ruleId: string | null;
        severity: number | null;
        title: string;
        type: "aurora" | "electricity" | "layer" | "country" | "keyword" | "interconnector" | "price" | "digest" | "automation" | "reminder" | "forecast";
    }[];
    stale: boolean;
    unreadCount: number;
    updatedAt: string;
}>;
export type GetApiV1MeNotificationsResponse = Awaited<ReturnType<typeof getApiV1MeNotifications>>;
export type GetApiV1MeParcelsRequest = Omit<FetchOptions<operations['getApiV1MeParcels']>, 'parseAs'>;
export declare function getApiV1MeParcels(client: HommikClient, options?: GetApiV1MeParcelsRequest): Promise<{
    items: {
        carrier: "omniva" | "dpd" | "smartposti";
        createdAt: string;
        householdId: string | null;
        id: string;
        label: string;
        mode: "manual";
        ownerId: string;
        trackingCode: string;
        trackingUrl: string;
    }[];
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1MeParcelsResponse = Awaited<ReturnType<typeof getApiV1MeParcels>>;
export type GetApiV1MePortfolioRequest = Omit<FetchOptions<operations['getApiV1MePortfolio']>, 'parseAs'>;
export declare function getApiV1MePortfolio(client: HommikClient, options?: GetApiV1MePortfolioRequest): Promise<{
    holdings: {
        allocationPct: number | null;
        boughtAt: string;
        buyPrice: number;
        costEur: number | null;
        currency: "EUR" | "USD" | "GBP" | "SEK" | "NOK" | "PLN";
        currentPrice: number | null;
        currentValueEur: number | null;
        id: string;
        profitLossEur: number | null;
        profitLossPct: number | null;
        quantity: number;
        symbol: string;
    }[];
    partial: boolean;
    profitLossEur: number;
    profitLossPct: number | null;
    stale: boolean;
    totalCostEur: number;
    totalValueEur: number;
    updatedAt: string;
}>;
export type GetApiV1MePortfolioResponse = Awaited<ReturnType<typeof getApiV1MePortfolio>>;
export type GetApiV1MePreferencesRequest = Omit<FetchOptions<operations['getApiV1MePreferences']>, 'parseAs'>;
export declare function getApiV1MePreferences(client: HommikClient, options?: GetApiV1MePreferencesRequest): Promise<{
    city: {
        id: string;
        lat: number;
        lon: number;
        name: string;
    };
    digestEmailEnabled: boolean;
    display: {
        density: "compact" | "comfortable";
        language: "et" | "en" | "ru";
        narrationVoice: string | null;
        reducedMotion: "system" | "on" | "off";
        theme: "light" | "dark" | "system";
    };
    energy: {
        contract: "spot" | "fixed";
        fixedPriceCentsKwh: number | null;
        fuseAmps: number;
        monthlyConsumptionKwh: number | null;
        operator: string;
        package: string;
        paysForElectricity: boolean;
        phaseCount: 1 | 3;
        sellerMarginCentsKwh: number;
        showVat: true;
    };
    features: {
        enabled: ("electricity" | "digest" | "news" | "weather" | "markets" | "baltic" | "transport" | "signals" | "currency" | "map")[];
        hidden: ("electricity" | "digest" | "news" | "weather" | "markets" | "baltic" | "transport" | "signals" | "currency" | "map")[];
    };
    language: "et" | "en" | "ru";
    layout: ("electricity" | "digest" | "news" | "weather" | "markets" | "baltic" | "transport" | "signals" | "currency" | "map")[];
    location: {
        cityId: string;
        lat: number;
        lon: number;
        timezone: string;
        useGeolocation: boolean;
    };
    map: {
        defaultView: {
            bbox: number[];
            zoom: number;
        };
        layers: ("conflict" | "earthquakes" | "natural" | "disasters" | "wildfires" | "news-events" | "weather-alerts" | "flights" | "ships" | "cables" | "energy")[];
        regionsOfInterest: string[];
    };
    markets: {
        baseCurrency: string;
        presets: string[];
        showCommodities: boolean;
        showCrypto: boolean;
        watchlist: string[];
    };
    news: {
        categories: string[];
        languages: ("et" | "en" | "ru")[];
        mutedCategories: string[];
        mutedKeywords: string[];
        mutedSources: string[];
        regionBalance: number;
        sources: string[];
    };
    notifications: {
        breakingMinImportance: number | null;
        digest: {
            channel: "email" | "push" | "in-app";
            enabled: boolean;
            time: string;
        };
        electricityAboveCents: number | null;
        electricityBelowCents: number | null;
        emailEnabled: boolean;
        quietHours: {
            from: string;
            to: string;
        };
    };
    readingHistoryEnabled: boolean;
    sources: string[];
    topics: ("science" | "health" | "culture" | "world" | "estonia" | "business" | "technology" | "sports")[];
    transport: {
        favouriteStops: string[];
    };
    version: 6;
    watchlist: string[];
}>;
export type GetApiV1MePreferencesResponse = Awaited<ReturnType<typeof getApiV1MePreferences>>;
export type GetApiV1MePushSettingsRequest = Omit<FetchOptions<operations['getApiV1MePushSettings']>, 'parseAs'>;
export declare function getApiV1MePushSettings(client: HommikClient, options?: GetApiV1MePushSettingsRequest): Promise<{
    available: boolean;
    categories: {
        automation: boolean;
        calendar: boolean;
        digest: boolean;
        electricity: boolean;
        forecast: boolean;
        household: boolean;
        system: boolean;
        transport: boolean;
        world: boolean;
    };
    notice: {
        en: string;
        et: string;
        ru: string;
    };
    quietHours: {
        from: string;
        to: string;
    };
    reason: ("NOT_CONFIGURED" | "FEATURE_DISABLED" | "FLAGS_UNAVAILABLE") | null;
    stale: boolean;
    timezone: string;
    updatedAt: string;
    vapidPublicKey: string | null;
}>;
export type GetApiV1MePushSettingsResponse = Awaited<ReturnType<typeof getApiV1MePushSettings>>;
export type GetApiV1MePushSubscriptionsRequest = Omit<FetchOptions<operations['getApiV1MePushSubscriptions']>, 'parseAs'>;
export declare function getApiV1MePushSubscriptions(client: HommikClient, options?: GetApiV1MePushSubscriptionsRequest): Promise<{
    stale: boolean;
    subscriptions: {
        active: boolean;
        createdAt: string;
        expiresAt: string | null;
        id: string;
        lastErrorCode: ("FAILED" | "RATE_LIMITED") | null;
        lastSuccessAt: string | null;
        service: "google" | "mozilla" | "apple" | "windows";
    }[];
    updatedAt: string;
}>;
export type GetApiV1MePushSubscriptionsResponse = Awaited<ReturnType<typeof getApiV1MePushSubscriptions>>;
export type GetApiV1MeRecommendationsRequest = Omit<FetchOptions<operations['getApiV1MeRecommendations']>, 'parseAs'>;
export declare function getApiV1MeRecommendations(client: HommikClient, options?: GetApiV1MeRecommendationsRequest): Promise<{
    items: {
        category: "economy" | "tech" | "science" | "health" | "crime" | "accident" | "climate" | "culture" | "sport" | "politics" | "elections" | "conflict" | "muu";
        countries: {
            confidence: number;
            iso2: string;
        }[];
        id: string;
        imageUrl: string | null;
        location: {
            lat: number;
            lon: number;
            name: string;
        } | null;
        mentionedCountries: {
            confidence: number;
            iso2: string;
        }[];
        official?: true | undefined;
        primaryCountry: string | null;
        publishedAt: string;
        publishedAtEstimated: boolean;
        region: "ee" | "world";
        saved: boolean;
        source: string;
        sourceName: string;
        storyId: string | null;
        summary: string;
        title: string;
        topic: string | null;
        url: string;
    }[];
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1MeRecommendationsResponse = Awaited<ReturnType<typeof getApiV1MeRecommendations>>;
export type GetApiV1MeSavedRequest = Omit<FetchOptions<operations['getApiV1MeSaved']>, 'parseAs'>;
export declare function getApiV1MeSaved(client: HommikClient, options?: GetApiV1MeSavedRequest): Promise<{
    items: {
        category: "economy" | "tech" | "science" | "health" | "crime" | "accident" | "climate" | "culture" | "sport" | "politics" | "elections" | "conflict" | "muu";
        countries: {
            confidence: number;
            iso2: string;
        }[];
        id: string;
        imageUrl: string | null;
        location: {
            lat: number;
            lon: number;
            name: string;
        } | null;
        mentionedCountries: {
            confidence: number;
            iso2: string;
        }[];
        official?: true | undefined;
        primaryCountry: string | null;
        publishedAt: string;
        publishedAtEstimated: boolean;
        region: "ee" | "world";
        saved: boolean;
        source: string;
        sourceName: string;
        storyId: string | null;
        summary: string;
        title: string;
        topic: string | null;
        url: string;
    }[];
}>;
export type GetApiV1MeSavedResponse = Awaited<ReturnType<typeof getApiV1MeSaved>>;
export type GetApiV1MeStopsRequest = Omit<FetchOptions<operations['getApiV1MeStops']>, 'parseAs'>;
export declare function getApiV1MeStops(client: HommikClient, options?: GetApiV1MeStopsRequest): Promise<{
    stops: {
        code: string | null;
        id: string;
        lat: number;
        lon: number;
        name: string;
    }[];
}>;
export type GetApiV1MeStopsResponse = Awaited<ReturnType<typeof getApiV1MeStops>>;
export type GetApiV1NamedayRequest = Omit<FetchOptions<operations['getApiV1Nameday']>, 'parseAs'>;
export declare function getApiV1Nameday(client: HommikClient, options?: GetApiV1NamedayRequest): Promise<{
    date: string;
    names: string[];
}>;
export type GetApiV1NamedayResponse = Awaited<ReturnType<typeof getApiV1Nameday>>;
export type GetApiV1NarrationAudioByIdRequest = Omit<FetchOptions<operations['getApiV1NarrationAudioById']>, 'parseAs'>;
export declare function getApiV1NarrationAudioById(client: HommikClient, options: GetApiV1NarrationAudioByIdRequest): Promise<ArrayBuffer>;
export type GetApiV1NarrationAudioByIdResponse = Awaited<ReturnType<typeof getApiV1NarrationAudioById>>;
export type GetApiV1NewsRequest = Omit<FetchOptions<operations['getApiV1News']>, 'parseAs'>;
export declare function getApiV1News(client: HommikClient, options?: GetApiV1NewsRequest): Promise<{
    items: {
        category: "economy" | "tech" | "science" | "health" | "crime" | "accident" | "climate" | "culture" | "sport" | "politics" | "elections" | "conflict" | "muu";
        countries: {
            confidence: number;
            iso2: string;
        }[];
        id: string;
        imageUrl: string | null;
        location: {
            lat: number;
            lon: number;
            name: string;
        } | null;
        mentionedCountries: {
            confidence: number;
            iso2: string;
        }[];
        official?: true | undefined;
        primaryCountry: string | null;
        publishedAt: string;
        publishedAtEstimated: boolean;
        region: "ee" | "world";
        saved: boolean;
        source: string;
        sourceName: string;
        storyId: string | null;
        summary: string;
        title: string;
        topic: string | null;
        url: string;
    }[];
    nextCursor: string | null;
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1NewsResponse = Awaited<ReturnType<typeof getApiV1News>>;
export type GetApiV1NewsByIdTranslationRequest = Omit<FetchOptions<operations['getApiV1NewsByIdTranslation']>, 'parseAs'>;
export declare function getApiV1NewsByIdTranslation(client: HommikClient, options: GetApiV1NewsByIdTranslationRequest): Promise<{
    articleId: string;
    available: boolean;
    notice: {
        en: string;
        et: string;
        ru: string;
    };
    original: {
        language: string | null;
        summary: string;
        title: string;
    };
    reason: ("FEATURE_DISABLED" | "FLAGS_UNAVAILABLE" | "NOT_CONFIGURED" | "UPSTREAM_UNAVAILABLE" | "MODEL_NOT_INSTALLED" | "UNSUPPORTED_LANGUAGE") | null;
    stale: boolean;
    targetLanguage: "et" | "ru";
    translation: {
        attribution: {
            name: string;
            url: string;
        };
        language: "et" | "ru";
        machineTranslated: true;
        provider: "tartunlp" | "argos";
        summary: string;
        title: string;
    } | null;
    updatedAt: string;
}>;
export type GetApiV1NewsByIdTranslationResponse = Awaited<ReturnType<typeof getApiV1NewsByIdTranslation>>;
export type GetApiV1NewsSourcesRequest = Omit<FetchOptions<operations['getApiV1NewsSources']>, 'parseAs'>;
export declare function getApiV1NewsSources(client: HommikClient, options?: GetApiV1NewsSourcesRequest): Promise<{
    sources: {
        category: "economy" | "tech" | "science" | "health" | "crime" | "accident" | "climate" | "culture" | "sport" | "politics" | "elections" | "conflict" | "muu" | "world" | "majandus" | "tehnoloogia" | "teadus" | "tervis" | "krimi" | "\u00F5nnetus" | "kliima" | "kultuur" | "poliitika" | "valimised" | "konflikt";
        id: string;
        language: "et" | "en" | "ru";
        name: string;
        official?: true | undefined;
        region: "ee" | "world";
    }[];
}>;
export type GetApiV1NewsSourcesResponse = Awaited<ReturnType<typeof getApiV1NewsSources>>;
export type GetApiV1NewsStoriesRequest = Omit<FetchOptions<operations['getApiV1NewsStories']>, 'parseAs'>;
export declare function getApiV1NewsStories(client: HommikClient, options?: GetApiV1NewsStoriesRequest): Promise<{
    stale: boolean;
    stories: {
        articles: {
            category: "economy" | "tech" | "science" | "health" | "crime" | "accident" | "climate" | "culture" | "sport" | "politics" | "elections" | "conflict" | "muu";
            countries: {
                confidence: number;
                iso2: string;
            }[];
            id: string;
            imageUrl: string | null;
            location: {
                lat: number;
                lon: number;
                name: string;
            } | null;
            mentionedCountries: {
                confidence: number;
                iso2: string;
            }[];
            official?: true | undefined;
            primaryCountry: string | null;
            publishedAt: string;
            publishedAtEstimated: boolean;
            region: "ee" | "world";
            saved: boolean;
            source: string;
            sourceName: string;
            storyId: string | null;
            summary: string;
            title: string;
            topic: string | null;
            url: string;
        }[];
        id: string;
        lead: {
            category: "economy" | "tech" | "science" | "health" | "crime" | "accident" | "climate" | "culture" | "sport" | "politics" | "elections" | "conflict" | "muu";
            countries: {
                confidence: number;
                iso2: string;
            }[];
            id: string;
            imageUrl: string | null;
            location: {
                lat: number;
                lon: number;
                name: string;
            } | null;
            mentionedCountries: {
                confidence: number;
                iso2: string;
            }[];
            official?: true | undefined;
            primaryCountry: string | null;
            publishedAt: string;
            publishedAtEstimated: boolean;
            region: "ee" | "world";
            saved: boolean;
            source: string;
            sourceName: string;
            storyId: string | null;
            summary: string;
            title: string;
            topic: string | null;
            url: string;
        };
        outletCount: number;
        title: string;
        updatedAt: string;
    }[];
    updatedAt: string;
}>;
export type GetApiV1NewsStoriesResponse = Awaited<ReturnType<typeof getApiV1NewsStories>>;
export type GetApiV1NewsStoriesByIdCoverageRequest = Omit<FetchOptions<operations['getApiV1NewsStoriesByIdCoverage']>, 'parseAs'>;
export declare function getApiV1NewsStoriesByIdCoverage(client: HommikClient, options: GetApiV1NewsStoriesByIdCoverageRequest): Promise<{
    articleCount: number;
    attribution: {
        dataUrl: "/api/v1/reference/coverage-regions";
        license: "ODbL-1.0";
        licenseUrl: "https://opendatacommons.org/licenses/odbl/1-0/";
        name: "mledoze/countries";
        url: "https://github.com/mledoze/countries";
    };
    firstReportedAt: string;
    latestReportedAt: string;
    notice: {
        en: string;
        et: string;
        ru: string;
    };
    outletCount: number;
    outlets: {
        articleCount: number;
        countryIso2: string | null;
        firstObservedAt: string;
        firstReportedAt: string;
        firstReportedEstimated: boolean;
        headlines: {
            articleId: string;
            firstSeenAt: string;
            language: string | null;
            publishedAt: string;
            publishedAtEstimated: boolean;
            sourceId: string;
            sourceName: string;
            title: string;
            url: string;
        }[];
        headlinesTruncated: boolean;
        id: string;
        name: string;
        region: "estonia" | "europe" | "americas" | "asia" | "africa" | "oceania" | "antarctica" | "unknown";
        sourceIds: string[];
        sourceNames: string[];
    }[];
    regions: {
        id: "estonia" | "europe" | "americas" | "asia" | "africa" | "oceania" | "antarctica" | "unknown";
        name: {
            en: string;
            et: string;
            ru: string;
        };
        outletCount: number;
        outletIds: string[];
    }[];
    stale: boolean;
    storyId: string;
    title: string;
    updatedAt: string;
}>;
export type GetApiV1NewsStoriesByIdCoverageResponse = Awaited<ReturnType<typeof getApiV1NewsStoriesByIdCoverage>>;
export type GetApiV1NewsStoriesByIdSummaryRequest = Omit<FetchOptions<operations['getApiV1NewsStoriesByIdSummary']>, 'parseAs'>;
export declare function getApiV1NewsStoriesByIdSummary(client: HommikClient, options: GetApiV1NewsStoriesByIdSummaryRequest): Promise<{
    algorithm: "rss-mmr-2";
    available: boolean;
    candidateOutlets: number;
    mode: "extractive";
    notice: {
        en: string;
        et: string;
        ru: string;
    };
    outletCount: number;
    reason: ("INSUFFICIENT_OUTLETS" | "INSUFFICIENT_SOURCE_TEXT") | null;
    selectedOutlets: number;
    selectionTruncated: boolean;
    sentences: {
        articleId: string;
        end: number;
        language: string | null;
        outletId: string;
        publishedAt: string;
        sourceId: string;
        sourceName: string;
        start: number;
        text: string;
        url: string;
    }[];
    stale: boolean;
    storyId: string;
    text: string;
    title: string;
    updatedAt: string;
}>;
export type GetApiV1NewsStoriesByIdSummaryResponse = Awaited<ReturnType<typeof getApiV1NewsStoriesByIdSummary>>;
export type GetApiV1NewsTrendingRequest = Omit<FetchOptions<operations['getApiV1NewsTrending']>, 'parseAs'>;
export declare function getApiV1NewsTrending(client: HommikClient, options?: GetApiV1NewsTrendingRequest): Promise<{
    stale: boolean;
    topics: {
        baselineDaily: number;
        count: number;
        growthPct: number;
        keyword: string;
    }[];
    updatedAt: string;
}>;
export type GetApiV1NewsTrendingResponse = Awaited<ReturnType<typeof getApiV1NewsTrending>>;
export type GetApiV1OnboardingRequest = Omit<FetchOptions<operations['getApiV1Onboarding']>, 'parseAs'>;
export declare function getApiV1Onboarding(client: HommikClient, options?: GetApiV1OnboardingRequest): Promise<{
    completedSteps: ("news" | "markets" | "transport" | "energy" | "features" | "map" | "location" | "display" | "notifications")[];
    currentStep: ("location" | "features" | "news" | "energy" | "markets" | "map" | "transport" | "notifications" | "display") | null;
    guestSessionId: string | null;
    shouldPrompt: boolean;
    skippedSteps: ("news" | "markets" | "transport" | "energy" | "features" | "map" | "location" | "display" | "notifications")[];
    status: "pending" | "in_progress" | "completed" | "skipped";
}>;
export type GetApiV1OnboardingResponse = Awaited<ReturnType<typeof getApiV1Onboarding>>;
export type GetApiV1ParcelsCarriersRequest = Omit<FetchOptions<operations['getApiV1ParcelsCarriers']>, 'parseAs'>;
export declare function getApiV1ParcelsCarriers(client: HommikClient, options?: GetApiV1ParcelsCarriersRequest): Promise<{
    carriers: {
        automaticTracking: false;
        id: "omniva" | "dpd" | "smartposti";
        name: string;
        reason: "NO_VERIFIED_FREE_API";
        trackingUrl: string;
    }[];
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1ParcelsCarriersResponse = Awaited<ReturnType<typeof getApiV1ParcelsCarriers>>;
export type GetApiV1PresetsRequest = Omit<FetchOptions<operations['getApiV1Presets']>, 'parseAs'>;
export declare function getApiV1Presets(client: HommikClient, options?: GetApiV1PresetsRequest): Promise<{
    presets: {
        bbox: number[];
        id: string;
        name_en: string;
        name_et: string;
        name_ru: string;
        zoom: number;
    }[];
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1PresetsResponse = Awaited<ReturnType<typeof getApiV1Presets>>;
export type GetApiV1PushKeyRequest = Omit<FetchOptions<operations['getApiV1PushKey']>, 'parseAs'>;
export declare function getApiV1PushKey(client: HommikClient, options?: GetApiV1PushKeyRequest): Promise<{
    enabled: boolean;
    publicKey: string | null;
}>;
export type GetApiV1PushKeyResponse = Awaited<ReturnType<typeof getApiV1PushKey>>;
export type GetApiV1ReferenceCoverageRegionsRequest = Omit<FetchOptions<operations['getApiV1ReferenceCoverageRegions']>, 'parseAs'>;
export declare function getApiV1ReferenceCoverageRegions(client: HommikClient, options?: GetApiV1ReferenceCoverageRegionsRequest): Promise<{
    attribution: {
        dataUrl: "/api/v1/reference/coverage-regions";
        license: "ODbL-1.0";
        licenseUrl: "https://opendatacommons.org/licenses/odbl/1-0/";
        name: "mledoze/countries";
        url: "https://github.com/mledoze/countries";
    };
    mappings: {
        iso2: string;
        region: "Europe" | "Americas" | "Asia" | "Africa" | "Oceania" | "Antarctic";
    }[];
    sourceSha256: string;
    stale: false;
    updatedAt: string;
    version: 1;
}>;
export type GetApiV1ReferenceCoverageRegionsResponse = Awaited<ReturnType<typeof getApiV1ReferenceCoverageRegions>>;
export type GetApiV1ReferenceOfficialSourcesRequest = Omit<FetchOptions<operations['getApiV1ReferenceOfficialSources']>, 'parseAs'>;
export declare function getApiV1ReferenceOfficialSources(client: HommikClient, options?: GetApiV1ReferenceOfficialSourcesRequest): Promise<{
    label: {
        en: string;
        et: string;
        ru: string;
    };
    notice: {
        en: string;
        et: string;
        ru: string;
    };
    sources: {
        attribution: string;
        available: boolean;
        feedUrl: string | null;
        id: "ppa" | "rescue" | "government" | "health";
        lastFetch: {
            finishedAt: string | null;
            startedAt: string;
            status: "running" | "success" | "failed";
        } | null;
        lastSuccessfulFetch: string | null;
        license: {
            commercialUse: "yes" | "no" | "unclear";
            name: string | null;
            url: string | null;
        };
        name: {
            en: string;
            et: string;
            ru: string;
        };
        official: true;
        reason: ("RSS_NOT_VERIFIED" | "FEATURE_DISABLED" | "FEATURE_FLAGS_UNAVAILABLE" | "NOT_CONFIGURED" | "SOURCE_DISABLED" | "UPSTREAM_UNAVAILABLE") | null;
        reasonText: {
            en: string;
            et: string;
            ru: string;
        } | null;
        sourceId: string | null;
        verification: {
            checkedAt: string;
            items: number | null;
            newestItemAt: string | null;
            rssSha256: string | null;
        };
        websiteUrl: string;
    }[];
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1ReferenceOfficialSourcesResponse = Awaited<ReturnType<typeof getApiV1ReferenceOfficialSources>>;
export type GetApiV1ReleasesRequest = Omit<FetchOptions<operations['getApiV1Releases']>, 'parseAs'>;
export declare function getApiV1Releases(client: HommikClient, options: GetApiV1ReleasesRequest): Promise<{
    nextCursor: string | null;
    releases: {
        channel: "stable" | "beta";
        id: string;
        notes: {
            en: string[];
            et: string[];
            ru: string[];
        };
        publishedAt: string;
        title: {
            en: string;
            et: string;
            ru: string;
        };
        version: string;
    }[];
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1ReleasesResponse = Awaited<ReturnType<typeof getApiV1Releases>>;
export type GetApiV1SByCodeRequest = Omit<FetchOptions<operations['getApiV1SByCode']>, 'parseAs'>;
export declare function getApiV1SByCode(client: HommikClient, options: GetApiV1SByCodeRequest): Promise<string>;
export type GetApiV1SByCodeResponse = Awaited<ReturnType<typeof getApiV1SByCode>>;
export type GetApiV1SearchRequest = Omit<FetchOptions<operations['getApiV1Search']>, 'parseAs'>;
export declare function getApiV1Search(client: HommikClient, options: GetApiV1SearchRequest): Promise<{
    groups: {
        articles: {
            items: {
                category: "economy" | "tech" | "science" | "health" | "crime" | "accident" | "climate" | "culture" | "sport" | "politics" | "elections" | "conflict" | "muu";
                countries: {
                    confidence: number;
                    iso2: string;
                }[];
                id: string;
                imageUrl: string | null;
                location: {
                    lat: number;
                    lon: number;
                    name: string;
                } | null;
                mentionedCountries: {
                    confidence: number;
                    iso2: string;
                }[];
                official?: true | undefined;
                primaryCountry: string | null;
                publishedAt: string;
                publishedAtEstimated: boolean;
                region: "ee" | "world";
                saved: boolean;
                source: string;
                sourceName: string;
                storyId: string | null;
                summary: string;
                title: string;
                topic: string | null;
                url: string;
            }[];
            match: "exact" | "fuzzy" | "none";
            total: number;
            totalExact: boolean;
        };
        countries: {
            items: {
                capital: string | null;
                iso2: string;
                lat: number;
                lon: number;
                name: string;
                name_en: string;
                name_et: string;
                name_ru: string;
            }[];
            match: "exact" | "fuzzy" | "none";
            total: number;
            totalExact: boolean;
        };
        stocks: {
            items: {
                currency: string;
                exchange: string;
                kind: string;
                name: string;
                symbol: string;
            }[];
            match: "exact" | "fuzzy" | "none";
            total: number;
            totalExact: boolean;
        };
        stops: {
            items: {
                code: string | null;
                id: string;
                lat: number;
                lon: number;
                name: string;
            }[];
            match: "exact" | "fuzzy" | "none";
            total: number;
            totalExact: boolean;
        };
    };
    items: {
        category: "economy" | "tech" | "science" | "health" | "crime" | "accident" | "climate" | "culture" | "sport" | "politics" | "elections" | "conflict" | "muu";
        countries: {
            confidence: number;
            iso2: string;
        }[];
        id: string;
        imageUrl: string | null;
        location: {
            lat: number;
            lon: number;
            name: string;
        } | null;
        mentionedCountries: {
            confidence: number;
            iso2: string;
        }[];
        official?: true | undefined;
        primaryCountry: string | null;
        publishedAt: string;
        publishedAtEstimated: boolean;
        region: "ee" | "world";
        saved: boolean;
        source: string;
        sourceName: string;
        storyId: string | null;
        summary: string;
        title: string;
        topic: string | null;
        url: string;
    }[];
    language: "et" | "en" | "ru";
    query: string;
    stale: boolean;
    total: number;
    updatedAt: string;
}>;
export type GetApiV1SearchResponse = Awaited<ReturnType<typeof getApiV1Search>>;
export type GetApiV1SignalsCentralBanksRequest = Omit<FetchOptions<operations['getApiV1SignalsCentralBanks']>, 'parseAs'>;
export declare function getApiV1SignalsCentralBanks(client: HommikClient, options?: GetApiV1SignalsCentralBanksRequest): Promise<{
    available: boolean;
    banks: {
        available: boolean;
        id: "ecb" | "fed" | "boe";
        meetingSourceUrl: string;
        name: string;
        nextMeeting: string | null;
        rates: {
            from: string | null;
            id: string;
            name: string;
            ratePct: number;
        }[];
        source: string;
        sourceUrl: string;
        stale: boolean;
        updatedAt: string;
    }[];
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1SignalsCentralBanksResponse = Awaited<ReturnType<typeof getApiV1SignalsCentralBanks>>;
export type GetApiV1SignalsCommoditiesRequest = Omit<FetchOptions<operations['getApiV1SignalsCommodities']>, 'parseAs'>;
export declare function getApiV1SignalsCommodities(client: HommikClient, options?: GetApiV1SignalsCommoditiesRequest): Promise<{
    available: boolean;
    items: {
        attribution: string;
        available: boolean;
        changePct: number | null;
        currency: string;
        id: "brent" | "ttf" | "gold" | "wheat";
        name_en: string;
        name_et: string;
        name_ru: string;
        observedAt: string | null;
        price: number | null;
        source: string;
        sourceUrl: string;
        stale: boolean;
        symbol: string;
        unit: string;
        updatedAt: string;
    }[];
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1SignalsCommoditiesResponse = Awaited<ReturnType<typeof getApiV1SignalsCommodities>>;
export type GetApiV1SignalsMacroRequest = Omit<FetchOptions<operations['getApiV1SignalsMacro']>, 'parseAs'>;
export declare function getApiV1SignalsMacro(client: HommikClient, options?: GetApiV1SignalsMacroRequest): Promise<{
    available: boolean;
    geo: "EE" | "EU27_2020";
    indicators: {
        available: boolean;
        frequency: "month" | "quarter";
        id: "inflation" | "unemployment" | "gdp-growth";
        name_en: string;
        name_et: string;
        name_ru: string;
        stale: boolean;
        unit: string;
        updatedAt: string;
        values: {
            period: string;
            value: number | null;
        }[];
    }[];
    region: "ee" | "eu";
    source: "Eurostat";
    sourceUrl: string;
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1SignalsMacroResponse = Awaited<ReturnType<typeof getApiV1SignalsMacro>>;
export type GetApiV1SignalsPredictionsRequest = Omit<FetchOptions<operations['getApiV1SignalsPredictions']>, 'parseAs'>;
export declare function getApiV1SignalsPredictions(client: HommikClient, options?: GetApiV1SignalsPredictionsRequest): Promise<{
    attribution: string;
    available: boolean;
    informationalOnly: true;
    markets: {
        change7d: number | null;
        id: string;
        observedAt: string;
        probability: number;
        provider: "polymarket" | "manifold";
        title: string;
    }[];
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1SignalsPredictionsResponse = Awaited<ReturnType<typeof getApiV1SignalsPredictions>>;
export type GetApiV1StreamRequest = Omit<FetchOptions<operations['getApiV1Stream']>, 'parseAs'>;
export declare function getApiV1Stream(client: HommikClient, options?: GetApiV1StreamRequest): Promise<ReadableStream<Uint8Array<ArrayBuffer>> | null>;
export type GetApiV1StreamResponse = Awaited<ReturnType<typeof getApiV1Stream>>;
export type GetApiV1TimelineSummaryRequest = Omit<FetchOptions<operations['getApiV1TimelineSummary']>, 'parseAs'>;
export declare function getApiV1TimelineSummary(client: HommikClient, options?: GetApiV1TimelineSummaryRequest): Promise<{
    available: boolean;
    bucket: "hour" | "day";
    buckets: {
        counts: {
            cables: number;
            conflict: number;
            disasters: number;
            earthquakes: number;
            energy: number;
            flights: number;
            natural: number;
            'news-events': number;
            ships: number;
            'weather-alerts': number;
            wildfires: number;
        };
        from: string;
        to: string;
    }[];
    from: string;
    stale: boolean;
    to: string;
    updatedAt: string;
}>;
export type GetApiV1TimelineSummaryResponse = Awaited<ReturnType<typeof getApiV1TimelineSummary>>;
export type GetApiV1TransportAirportRequest = Omit<FetchOptions<operations['getApiV1TransportAirport']>, 'parseAs'>;
export declare function getApiV1TransportAirport(client: HommikClient, options?: GetApiV1TransportAirportRequest): Promise<{
    airport: "TLL";
    attribution: string;
    available: boolean;
    date: string;
    direction: "departures" | "arrivals";
    flights: {
        airline: string | null;
        destination: string;
        estimatedAt: string | null;
        id: string;
        number: string;
        scheduledAt: string;
        status: string | null;
    }[];
    reason: string | null;
    source: string;
    sourceUrl: string;
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1TransportAirportResponse = Awaited<ReturnType<typeof getApiV1TransportAirport>>;
export type GetApiV1TransportDeparturesRequest = Omit<FetchOptions<operations['getApiV1TransportDepartures']>, 'parseAs'>;
export declare function getApiV1TransportDepartures(client: HommikClient, options: GetApiV1TransportDeparturesRequest): Promise<{
    departures: {
        delaySeconds: number;
        destination: string;
        expectedAt: string;
        mode: string;
        realtime: boolean;
        route: string;
        scheduledAt: string;
    }[];
    stale: boolean;
    stop: {
        code: string | null;
        id: string;
        lat: number;
        lon: number;
        name: string;
    };
    updatedAt: string;
}>;
export type GetApiV1TransportDeparturesResponse = Awaited<ReturnType<typeof getApiV1TransportDepartures>>;
export type GetApiV1TransportFerriesRequest = Omit<FetchOptions<operations['getApiV1TransportFerries']>, 'parseAs'>;
export declare function getApiV1TransportFerries(client: HommikClient, options?: GetApiV1TransportFerriesRequest): Promise<{
    attribution: string;
    available: boolean;
    capacityAvailable: false;
    date: string;
    departures: {
        from: string;
        id: string;
        realtime: false;
        route: string;
        routeId: string;
        scheduledAt: string;
        to: string;
    }[];
    reason: string | null;
    routes: {
        id: string;
        name: string;
    }[];
    source: string;
    sourceUrl: string;
    stale: boolean;
    timezone: "Europe/Tallinn";
    updatedAt: string;
}>;
export type GetApiV1TransportFerriesResponse = Awaited<ReturnType<typeof getApiV1TransportFerries>>;
export type GetApiV1TransportRoadsRequest = Omit<FetchOptions<operations['getApiV1TransportRoads']>, 'parseAs'>;
export declare function getApiV1TransportRoads(client: HommikClient, options?: GetApiV1TransportRoadsRequest): Promise<{
    attribution: string;
    available: boolean;
    iceRoads: {
        description: string;
        id: string;
        maxWeightTonnes: number | null;
        open: boolean | null;
        updatedAt: string | null;
    }[];
    iceRoadsReason: string | null;
    reason: string | null;
    source: string;
    sourceUrl: string;
    stale: boolean;
    updatedAt: string;
    warnings: {
        description: string;
        id: string;
        lat: number | null;
        lon: number | null;
        title: string;
        updatedAt: string | null;
    }[];
    weather: {
        airTempC: number | null;
        id: string;
        lat: number;
        lon: number;
        name: string;
        observedAt: string | null;
        roadTempC: number | null;
        surface: string | null;
    }[];
}>;
export type GetApiV1TransportRoadsResponse = Awaited<ReturnType<typeof getApiV1TransportRoads>>;
export type GetApiV1TransportStatusRequest = Omit<FetchOptions<operations['getApiV1TransportStatus']>, 'parseAs'>;
export declare function getApiV1TransportStatus(client: HommikClient, options?: GetApiV1TransportStatusRequest): Promise<{
    attribution: string;
    available: boolean;
    feed: {
        coverageFrom: string | null;
        coverageTo: string | null;
        departureCount: number;
        id: "national-gtfs";
        importedAt: string | null;
        stopCount: number;
    };
    reason: string | null;
    source: string;
    sourceUrl: string;
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1TransportStatusResponse = Awaited<ReturnType<typeof getApiV1TransportStatus>>;
export type GetApiV1TransportStopsRequest = Omit<FetchOptions<operations['getApiV1TransportStops']>, 'parseAs'>;
export declare function getApiV1TransportStops(client: HommikClient, options?: GetApiV1TransportStopsRequest): Promise<{
    stale: boolean;
    stops: {
        code: string | null;
        id: string;
        lat: number;
        lon: number;
        name: string;
    }[];
    updatedAt: string;
}>;
export type GetApiV1TransportStopsResponse = Awaited<ReturnType<typeof getApiV1TransportStops>>;
export type GetApiV1WeatherRequest = Omit<FetchOptions<operations['getApiV1Weather']>, 'parseAs'>;
export declare function getApiV1Weather(client: HommikClient, options?: GetApiV1WeatherRequest): Promise<{
    city: {
        id: string;
        lat: number;
        lon: number;
        name: string;
    };
    current: {
        code: number;
        description: string;
        feelsLikeC: number;
        precipMm: number;
        tempC: number;
        windDir: number;
        windMs: number;
    };
    daily: {
        code: number;
        date: string;
        maxC: number;
        minC: number;
        precipMm: number;
        sunrise: string;
        sunset: string;
    }[];
    extras: {
        airQuality: {
            alderPollen: number | null;
            available: boolean;
            birchPollen: number | null;
            europeanAqi: number | null;
            grassPollen: number | null;
            pm10: number | null;
            pm25: number | null;
            stale: boolean;
        };
        stale: boolean;
        sun: {
            dayLengthMinutes: number;
            sunrise: string;
            sunset: string;
            uvIndexMax: number | null;
        };
        warnings: {
            description: string;
            from: string | null;
            id: string;
            severity: string;
            title: string;
            to: string | null;
        }[];
        warningsAvailable: boolean;
    };
    hourly: {
        code: number;
        precipProb: number;
        tempC: number;
        time: string;
    }[];
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1WeatherResponse = Awaited<ReturnType<typeof getApiV1Weather>>;
export type GetApiV1WeatherCompareRequest = Omit<FetchOptions<operations['getApiV1WeatherCompare']>, 'parseAs'>;
export declare function getApiV1WeatherCompare(client: HommikClient, options: GetApiV1WeatherCompareRequest): Promise<{
    cities: {
        city: {
            id: string;
            lat: number;
            lon: number;
            name: string;
        };
        current: {
            code: number;
            description: string;
            feelsLikeC: number;
            precipMm: number;
            tempC: number;
            windDir: number;
            windMs: number;
        } | null;
        error: string | null;
        extras: {
            airQuality: {
                alderPollen: number | null;
                available: boolean;
                birchPollen: number | null;
                europeanAqi: number | null;
                grassPollen: number | null;
                pm10: number | null;
                pm25: number | null;
                stale: boolean;
            };
            stale: boolean;
            sun: {
                dayLengthMinutes: number;
                sunrise: string;
                sunset: string;
                uvIndexMax: number | null;
            };
            warnings: {
                description: string;
                from: string | null;
                id: string;
                severity: string;
                title: string;
                to: string | null;
            }[];
            warningsAvailable: boolean;
        } | null;
    }[];
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1WeatherCompareResponse = Awaited<ReturnType<typeof getApiV1WeatherCompare>>;
export type GetApiV1WeatherNatureRequest = Omit<FetchOptions<operations['getApiV1WeatherNature']>, 'parseAs'>;
export declare function getApiV1WeatherNature(client: HommikClient, options?: GetApiV1WeatherNatureRequest): Promise<{
    air: {
        alderPollen: number | null;
        attribution: string;
        available: boolean;
        birchPollen: number | null;
        europeanAqi: number | null;
        grassPollen: number | null;
        pm10: number | null;
        pm25: number | null;
        reason: string | null;
        source: string;
        sourceUrl: string;
        stale: boolean;
        updatedAt: string;
    };
    aurora: {
        attribution: string;
        available: boolean;
        current: {
            kp: number;
            time: string;
        } | null;
        forecast: {
            kind: "observed" | "estimated" | "predicted";
            kp: number;
            time: string;
        }[];
        reason: string | null;
        source: string;
        sourceUrl: string;
        stale: boolean;
        updatedAt: string;
    };
    city: {
        id: string;
        lat: number;
        lon: number;
        name: string;
    };
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1WeatherNatureResponse = Awaited<ReturnType<typeof getApiV1WeatherNature>>;
export type GetApiV1WeatherNowcastRequest = Omit<FetchOptions<operations['getApiV1WeatherNowcast']>, 'parseAs'>;
export declare function getApiV1WeatherNowcast(client: HommikClient, options?: GetApiV1WeatherNowcastRequest): Promise<{
    attribution: string;
    available: boolean;
    location: {
        lat: number;
        lon: number;
    };
    method: "model";
    rainStartsAt: string | null;
    rainStartsInMinutes: number | null;
    reason: string | null;
    resolutionMinutes: 15;
    slots: {
        precipMm: number | null;
        time: string;
    }[];
    source: string;
    sourceUrl: string;
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1WeatherNowcastResponse = Awaited<ReturnType<typeof getApiV1WeatherNowcast>>;
export type GetApiV1WeatherRadarRequest = Omit<FetchOptions<operations['getApiV1WeatherRadar']>, 'parseAs'>;
export declare function getApiV1WeatherRadar(client: HommikClient, options?: GetApiV1WeatherRadarRequest): Promise<{
    attribution: string;
    available: boolean;
    bounds: (180 | -180 | 85 | -85)[];
    forecastAvailable: false;
    frames: {
        kind: "observed";
        tileUrl: string;
        time: string;
    }[];
    maxZoom: 7;
    reason: string | null;
    source: string;
    sourceUrl: string;
    stale: boolean;
    updatedAt: string;
}>;
export type GetApiV1WeatherRadarResponse = Awaited<ReturnType<typeof getApiV1WeatherRadar>>;
export type GetApiV1WeatherRadarTilesByTimeByZByXByYPngRequest = Omit<FetchOptions<operations['getApiV1WeatherRadarTilesByTimeByZByXByYPng']>, 'parseAs'>;
export declare function getApiV1WeatherRadarTilesByTimeByZByXByYPng(client: HommikClient, options: GetApiV1WeatherRadarTilesByTimeByZByXByYPngRequest): Promise<ArrayBuffer>;
export type GetApiV1WeatherRadarTilesByTimeByZByXByYPngResponse = Awaited<ReturnType<typeof getApiV1WeatherRadarTilesByTimeByZByXByYPng>>;
export type GetHealthRequest = Omit<FetchOptions<operations['getHealth']>, 'parseAs'>;
export declare function getHealth(client: HommikClient, options?: GetHealthRequest): Promise<{
    database: "ok" | "error";
    dataSources: {
        attribution: string;
        available: boolean;
        configured: boolean;
        id: string;
        lastAttemptAt: string | null;
        lastError: string | null;
        lastSuccessAt: string | null;
        licenseUrl: string;
        name: string;
    }[];
    forecast: {
        available: boolean;
        checkedAt: string;
        configured: boolean;
        lastError: string | null;
    };
    integrations: {
        enabled: boolean;
        id: string;
        missing: string[];
    }[];
    jobs: {
        lastSuccessfulAt: string | null;
        name: string;
    }[];
    jobsEnabled: boolean;
    lastSuccessfulJobAt: string | null;
    mode: "real" | "mock";
    readiness: {
        checkedAt: string | null;
        draining: boolean;
        ready: boolean;
        reason: string;
    };
    status: "ok" | "degraded";
    upstreams: {
        lastSuccessAt: string | null;
        name: string;
        status: "ok" | "stale" | "unknown";
    }[];
}>;
export type GetHealthResponse = Awaited<ReturnType<typeof getHealth>>;
export type GetHealthReadyRequest = Omit<FetchOptions<operations['getHealthReady']>, 'parseAs'>;
export declare function getHealthReady(client: HommikClient, options?: GetHealthReadyRequest): Promise<{
    status: "ready";
}>;
export type GetHealthReadyResponse = Awaited<ReturnType<typeof getHealthReady>>;
export type GetLiveRequest = Omit<FetchOptions<operations['getLive']>, 'parseAs'>;
export declare function getLive(client: HommikClient, options?: GetLiveRequest): Promise<{
    status: "ok";
    uptimeSeconds: number;
}>;
export type GetLiveResponse = Awaited<ReturnType<typeof getLive>>;
export type GetMetricsRequest = Omit<FetchOptions<operations['getMetrics']>, 'parseAs'>;
export declare function getMetrics(client: HommikClient, options?: GetMetricsRequest): Promise<string>;
export type GetMetricsResponse = Awaited<ReturnType<typeof getMetrics>>;
export type GetReadyRequest = Omit<FetchOptions<operations['getReady']>, 'parseAs'>;
export declare function getReady(client: HommikClient, options?: GetReadyRequest): Promise<{
    status: "ready";
}>;
export type GetReadyResponse = Awaited<ReturnType<typeof getReady>>;
export type PatchApiV1AdminDeviceReleasesByIdRequest = Omit<FetchOptions<operations['patchApiV1AdminDeviceReleasesById']>, 'parseAs'>;
export declare function patchApiV1AdminDeviceReleasesById(client: HommikClient, options: PatchApiV1AdminDeviceReleasesByIdRequest): Promise<{
    release: {
        active: boolean;
        channel: "stable" | "beta";
        createdAt: string;
        downloadUrl: string;
        id: string;
        rollback: boolean;
        rolloutPercent: number;
        sha256: string;
        sizeBytes: number;
        version: string;
    };
}>;
export type PatchApiV1AdminDeviceReleasesByIdResponse = Awaited<ReturnType<typeof patchApiV1AdminDeviceReleasesById>>;
export type PatchApiV1AdminExperimentsByIdRequest = Omit<FetchOptions<operations['patchApiV1AdminExperimentsById']>, 'parseAs'>;
export declare function patchApiV1AdminExperimentsById(client: HommikClient, options: PatchApiV1AdminExperimentsByIdRequest): Promise<{
    experiment: {
        active: boolean;
        conversion: "tap" | "qr.scan" | "feature.use";
        createdAt: string;
        endsAt: string;
        id: string;
        key: string;
        kind: "scene_order" | "scene_duration";
        revision: number;
        startsAt: string;
        status: "draft" | "running" | "paused" | "completed";
        title: {
            en: string;
            et: string;
            ru: string;
        };
        unit: "user" | "device";
        updatedAt: string;
        variants: ({
            durationSec: number | null;
            id: "a" | "b";
            sceneOrder: ("electricity" | "digest" | "news" | "calendar" | "weather" | "electricity-week" | "markets" | "world-event" | "baltic" | "transport" | "signals")[] | null;
            weightBps: number;
        } | {
            durationSec: number | null;
            id: "a" | "b";
            sceneOrder: ("electricity" | "digest" | "news" | "calendar" | "weather" | "electricity-week" | "markets" | "world-event" | "baltic" | "transport" | "signals")[] | null;
            weightBps: number;
        })[];
    };
    stale: boolean;
    updatedAt: string;
}>;
export type PatchApiV1AdminExperimentsByIdResponse = Awaited<ReturnType<typeof patchApiV1AdminExperimentsById>>;
export type PatchApiV1AdminFeedbackByIdRequest = Omit<FetchOptions<operations['patchApiV1AdminFeedbackById']>, 'parseAs'>;
export declare function patchApiV1AdminFeedbackById(client: HommikClient, options: PatchApiV1AdminFeedbackByIdRequest): Promise<{
    feedback: {
        comment: string;
        context: {
            expectedCategory: ("economy" | "tech" | "science" | "health" | "crime" | "accident" | "climate" | "culture" | "sport" | "politics" | "elections" | "conflict" | "muu" | "world" | "majandus" | "tehnoloogia" | "teadus" | "tervis" | "krimi" | "\u00F5nnetus" | "kliima" | "kultuur" | "poliitika" | "valimised" | "konflikt") | null;
            expectedCountry: string | null;
            expectedPriceCentsKwh: number | null;
            sourceId: string | null;
            title: string | null;
        };
        createdAt: string;
        id: string;
        issue: "category" | "location" | "price" | "source" | "other";
        itemId: string;
        itemType: "article" | "event" | "electricity" | "source" | "weather" | "market" | "transport" | "other";
        reporterKind: "user" | "device";
        status: "open" | "reviewed" | "dismissed";
        updatedAt: string;
    };
    stale: boolean;
    updatedAt: string;
}>;
export type PatchApiV1AdminFeedbackByIdResponse = Awaited<ReturnType<typeof patchApiV1AdminFeedbackById>>;
export type PatchApiV1AdminUsersByIdRequest = Omit<FetchOptions<operations['patchApiV1AdminUsersById']>, 'parseAs'>;
export declare function patchApiV1AdminUsersById(client: HommikClient, options: PatchApiV1AdminUsersByIdRequest): Promise<{
    stale: boolean;
    updatedAt: string;
    user: {
        createdAt: string;
        deviceCount: number;
        disabledAt: string | null;
        displayName: string;
        email: string;
        emailVerified: boolean;
        id: string;
        role: "user" | "admin";
    };
}>;
export type PatchApiV1AdminUsersByIdResponse = Awaited<ReturnType<typeof patchApiV1AdminUsersById>>;
export type PatchApiV1HouseholdsByIdRequest = Omit<FetchOptions<operations['patchApiV1HouseholdsById']>, 'parseAs'>;
export declare function patchApiV1HouseholdsById(client: HommikClient, options: PatchApiV1HouseholdsByIdRequest): Promise<{
    household: {
        createdAt: string;
        id: string;
        name: string;
        ownerId: string;
        role: "owner" | "member";
        updatedAt: string;
    };
    stale: boolean;
    updatedAt: string;
}>;
export type PatchApiV1HouseholdsByIdResponse = Awaited<ReturnType<typeof patchApiV1HouseholdsById>>;
export type PatchApiV1HouseholdsByIdListsByListIdRequest = Omit<FetchOptions<operations['patchApiV1HouseholdsByIdListsByListId']>, 'parseAs'>;
export declare function patchApiV1HouseholdsByIdListsByListId(client: HommikClient, options: PatchApiV1HouseholdsByIdListsByListIdRequest): Promise<{
    list: {
        createdAt: string;
        householdId: string;
        id: string;
        items: {
            createdAt: string;
            done: boolean;
            id: string;
            listId: string;
            quantity: string | null;
            text: string;
            updatedAt: string;
            version: number;
        }[];
        kind: "todo" | "shopping";
        name: string;
        updatedAt: string;
        version: number;
    };
    stale: boolean;
    updatedAt: string;
}>;
export type PatchApiV1HouseholdsByIdListsByListIdResponse = Awaited<ReturnType<typeof patchApiV1HouseholdsByIdListsByListId>>;
export type PatchApiV1HouseholdsByIdListsByListIdItemsByItemIdRequest = Omit<FetchOptions<operations['patchApiV1HouseholdsByIdListsByListIdItemsByItemId']>, 'parseAs'>;
export declare function patchApiV1HouseholdsByIdListsByListIdItemsByItemId(client: HommikClient, options: PatchApiV1HouseholdsByIdListsByListIdItemsByItemIdRequest): Promise<{
    item: {
        createdAt: string;
        done: boolean;
        id: string;
        listId: string;
        quantity: string | null;
        text: string;
        updatedAt: string;
        version: number;
    };
    stale: boolean;
    updatedAt: string;
}>;
export type PatchApiV1HouseholdsByIdListsByListIdItemsByItemIdResponse = Awaited<ReturnType<typeof patchApiV1HouseholdsByIdListsByListIdItemsByItemId>>;
export type PatchApiV1HouseholdsByIdNotesByNoteIdRequest = Omit<FetchOptions<operations['patchApiV1HouseholdsByIdNotesByNoteId']>, 'parseAs'>;
export declare function patchApiV1HouseholdsByIdNotesByNoteId(client: HommikClient, options: PatchApiV1HouseholdsByIdNotesByNoteIdRequest): Promise<{
    note: {
        createdAt: string;
        householdId: string;
        id: string;
        pinned: boolean;
        text: string;
        updatedAt: string;
        version: number;
    };
    stale: boolean;
    updatedAt: string;
}>;
export type PatchApiV1HouseholdsByIdNotesByNoteIdResponse = Awaited<ReturnType<typeof patchApiV1HouseholdsByIdNotesByNoteId>>;
export type PatchApiV1HouseholdsByIdRemindersByReminderIdRequest = Omit<FetchOptions<operations['patchApiV1HouseholdsByIdRemindersByReminderId']>, 'parseAs'>;
export declare function patchApiV1HouseholdsByIdRemindersByReminderId(client: HommikClient, options: PatchApiV1HouseholdsByIdRemindersByReminderIdRequest): Promise<{
    reminder: {
        createdAt: string;
        enabled: boolean;
        householdId: string;
        id: string;
        lastError: string | null;
        lastTriggeredAt: string | null;
        nextAt: string | null;
        schedule: {
            monthDay: number | null;
            repeat: "once" | "daily" | "weekly" | "monthly";
            startDate: string;
            time: string;
            timezone: string;
            weekdays: number[];
        };
        title: string;
        updatedAt: string;
        version: number;
    };
    stale: boolean;
    updatedAt: string;
}>;
export type PatchApiV1HouseholdsByIdRemindersByReminderIdResponse = Awaited<ReturnType<typeof patchApiV1HouseholdsByIdRemindersByReminderId>>;
export type PatchApiV1MeAutomationsByIdRequest = Omit<FetchOptions<operations['patchApiV1MeAutomationsById']>, 'parseAs'>;
export declare function patchApiV1MeAutomationsById(client: HommikClient, options: PatchApiV1MeAutomationsByIdRequest): Promise<{
    rule: {
        createdAt: string;
        enabled: boolean;
        entityId: string;
        id: string;
        integrationId: string;
        kind: "cheapest_hours" | "charge" | "price_limit";
        name: string;
        override: {
            mode: "auto" | "on" | "off";
            until: string | null;
        };
        params: {
            allowForecast: boolean;
            deadline: string | null;
            energyEntityId: string | null;
            hours: number | null;
            maxRuntimeMinutes: number;
            minOnMinutesPerDay: number;
            planning: "daily" | "deadline";
            powerEntityId: string | null;
            powerKw: number | null;
            priceLimitCentsKwh: number | null;
            targetKwh: number | null;
            windowFrom: string;
            windowTo: string;
        };
        updatedAt: string;
    };
    stale: boolean;
    updatedAt: string;
}>;
export type PatchApiV1MeAutomationsByIdResponse = Awaited<ReturnType<typeof patchApiV1MeAutomationsById>>;
export type PatchApiV1MeCalendarsConnectionsByIdRequest = Omit<FetchOptions<operations['patchApiV1MeCalendarsConnectionsById']>, 'parseAs'>;
export declare function patchApiV1MeCalendarsConnectionsById(client: HommikClient, options: PatchApiV1MeCalendarsConnectionsByIdRequest): Promise<{
    connection: {
        canCreate: boolean;
        color: string;
        connected: boolean;
        createdAt: string;
        displayOnDevices: boolean;
        householdId: string | null;
        id: string;
        kind: "google" | "outlook" | "ics";
        lastError: string | null;
        lastSuccessAt: string | null;
        name: string;
        ownerId: string;
        ownerName: string;
        sourceHost: string;
        updatedAt: string;
    };
    stale: boolean;
    updatedAt: string;
}>;
export type PatchApiV1MeCalendarsConnectionsByIdResponse = Awaited<ReturnType<typeof patchApiV1MeCalendarsConnectionsById>>;
export type PatchApiV1MeDevicesByIdRequest = Omit<FetchOptions<operations['patchApiV1MeDevicesById']>, 'parseAs'>;
export declare function patchApiV1MeDevicesById(client: HommikClient, options: PatchApiV1MeDevicesByIdRequest): Promise<{
    device: {
        createdAt: string;
        displaySettings: {
            burnInProtection: boolean;
            dayBrightness: number;
            fixedZones: {
                bottom: "ticker" | "none";
                top: "clock-weather-electricity";
            };
            idleReturnSec: number;
            nightMode: {
                behaviour: "dim" | "clock-only" | "off";
                brightness: number;
                enabled: boolean;
                from: string;
                to: string;
            };
            orientation: "portrait" | "landscape";
            performance: "auto" | "full" | "lite";
            revision: number;
            rotationDegrees: 0 | 90 | 180 | 270;
            sceneOrder: "smart" | "fixed";
            scenes: {
                durationSec: number;
                enabled: boolean;
                type: "news" | "weather" | "electricity" | "electricity-week" | "markets" | "world-event" | "baltic" | "transport" | "calendar" | "digest" | "signals";
            }[];
            screenSize: {
                diagonalInch: number | null;
                heightPx: number;
                widthPx: number;
            };
            updatedAt: string;
        };
        health: {
            agentVersion?: string | undefined;
            appVersion: string;
            cpuTempC: number | null;
            currentScene: string | null;
            freeDiskBytes: number | null;
            lastError: string | null;
            osVersion: string;
            uptimeSec: number;
            wifiSignalDbm: number | null;
        } | null;
        id: string;
        lastSeenAt: string | null;
        name: string;
        offline: boolean;
        paired: boolean;
        room: string | null;
        serialSuffix: string;
    };
}>;
export type PatchApiV1MeDevicesByIdResponse = Awaited<ReturnType<typeof patchApiV1MeDevicesById>>;
export type PatchApiV1MeNotificationsByIdRequest = Omit<FetchOptions<operations['patchApiV1MeNotificationsById']>, 'parseAs'>;
export declare function patchApiV1MeNotificationsById(client: HommikClient, options: PatchApiV1MeNotificationsByIdRequest): Promise<{
    notification: {
        alertId: string | null;
        body: string;
        createdAt: string;
        data: {
            [x: string]: unknown;
        } | null;
        id: string;
        readAt: string | null;
        ruleId: string | null;
        severity: number | null;
        title: string;
        type: "aurora" | "electricity" | "layer" | "country" | "keyword" | "interconnector" | "price" | "digest" | "automation" | "reminder" | "forecast";
    };
}>;
export type PatchApiV1MeNotificationsByIdResponse = Awaited<ReturnType<typeof patchApiV1MeNotificationsById>>;
export type PostApiV1AdminBroadcastsRequest = Omit<FetchOptions<operations['postApiV1AdminBroadcasts']>, 'parseAs'>;
export declare function postApiV1AdminBroadcasts(client: HommikClient, options: PostApiV1AdminBroadcastsRequest): Promise<{
    broadcast: {
        cancelledAt: string | null;
        createdAt: string;
        expiresAt: string;
        id: string;
        recipientCount: number;
        targetKind: "all" | "selected";
        text: {
            en: string;
            et: string;
            ru: string;
        };
    };
    stale: boolean;
    updatedAt: string;
}>;
export type PostApiV1AdminBroadcastsResponse = Awaited<ReturnType<typeof postApiV1AdminBroadcasts>>;
export type PostApiV1AdminClassifiersRetrainRequest = Omit<FetchOptions<operations['postApiV1AdminClassifiersRetrain']>, 'parseAs'>;
export declare function postApiV1AdminClassifiersRetrain(client: HommikClient, options: PostApiV1AdminClassifiersRetrainRequest): Promise<{
    request: {
        createdAt: string;
        errorCode: string | null;
        finishedAt: string | null;
        id: string;
        jobRunId: string | null;
        name: string;
        startedAt: string | null;
        status: "queued" | "running" | "success" | "failed" | "skipped";
    };
    stale: boolean;
    updatedAt: string;
}>;
export type PostApiV1AdminClassifiersRetrainResponse = Awaited<ReturnType<typeof postApiV1AdminClassifiersRetrain>>;
export type PostApiV1AdminDataQualityAlertsByIdAckRequest = Omit<FetchOptions<operations['postApiV1AdminDataQualityAlertsByIdAck']>, 'parseAs'>;
export declare function postApiV1AdminDataQualityAlertsByIdAck(client: HommikClient, options: PostApiV1AdminDataQualityAlertsByIdAckRequest): Promise<{
    alert: {
        acknowledgedAt: string | null;
        code: "silent" | "flood" | "parse-errors" | "duplicates" | "implausible";
        id: string;
        lastSeenAt: string;
        openedAt: string;
        resolvedAt: string | null;
        severity: "warning" | "critical";
        sourceId: string;
        text: {
            en: string;
            et: string;
            ru: string;
        };
    };
    stale: boolean;
    updatedAt: string;
}>;
export type PostApiV1AdminDataQualityAlertsByIdAckResponse = Awaited<ReturnType<typeof postApiV1AdminDataQualityAlertsByIdAck>>;
export type PostApiV1AdminDeviceReleasesRequest = Omit<FetchOptions<operations['postApiV1AdminDeviceReleases']>, 'parseAs'>;
export declare function postApiV1AdminDeviceReleases(client: HommikClient, options: PostApiV1AdminDeviceReleasesRequest): Promise<{
    release: {
        active: boolean;
        channel: "stable" | "beta";
        createdAt: string;
        downloadUrl: string;
        id: string;
        rollback: boolean;
        rolloutPercent: number;
        sha256: string;
        sizeBytes: number;
        version: string;
    };
}>;
export type PostApiV1AdminDeviceReleasesResponse = Awaited<ReturnType<typeof postApiV1AdminDeviceReleases>>;
export type PostApiV1AdminDevicesByIdLogRequestsRequest = Omit<FetchOptions<operations['postApiV1AdminDevicesByIdLogRequests']>, 'parseAs'>;
export declare function postApiV1AdminDevicesByIdLogRequests(client: HommikClient, options: PostApiV1AdminDevicesByIdLogRequestsRequest): Promise<{
    request: {
        completedAt: string | null;
        consentId: string;
        createdAt: string;
        deviceId: string;
        expiresAt: string;
        generation: number;
        id: string;
        reason: string | null;
        status: "pending" | "completed" | "unavailable" | "expired";
    };
    stale: boolean;
    updatedAt: string;
}>;
export type PostApiV1AdminDevicesByIdLogRequestsResponse = Awaited<ReturnType<typeof postApiV1AdminDevicesByIdLogRequests>>;
export type PostApiV1AdminExperimentsRequest = Omit<FetchOptions<operations['postApiV1AdminExperiments']>, 'parseAs'>;
export declare function postApiV1AdminExperiments(client: HommikClient, options: PostApiV1AdminExperimentsRequest): Promise<{
    experiment: {
        active: boolean;
        conversion: "tap" | "qr.scan" | "feature.use";
        createdAt: string;
        endsAt: string;
        id: string;
        key: string;
        kind: "scene_order" | "scene_duration";
        revision: number;
        startsAt: string;
        status: "draft" | "running" | "paused" | "completed";
        title: {
            en: string;
            et: string;
            ru: string;
        };
        unit: "user" | "device";
        updatedAt: string;
        variants: ({
            durationSec: number | null;
            id: "a" | "b";
            sceneOrder: ("electricity" | "digest" | "news" | "calendar" | "weather" | "electricity-week" | "markets" | "world-event" | "baltic" | "transport" | "signals")[] | null;
            weightBps: number;
        } | {
            durationSec: number | null;
            id: "a" | "b";
            sceneOrder: ("electricity" | "digest" | "news" | "calendar" | "weather" | "electricity-week" | "markets" | "world-event" | "baltic" | "transport" | "signals")[] | null;
            weightBps: number;
        })[];
    };
    stale: boolean;
    updatedAt: string;
}>;
export type PostApiV1AdminExperimentsResponse = Awaited<ReturnType<typeof postApiV1AdminExperiments>>;
export type PostApiV1AdminFeatureFlagsRequest = Omit<FetchOptions<operations['postApiV1AdminFeatureFlags']>, 'parseAs'>;
export declare function postApiV1AdminFeatureFlags(client: HommikClient, options: PostApiV1AdminFeatureFlagsRequest): Promise<{
    flag: {
        createdAt: string;
        enabled: boolean;
        environment: string;
        id: string;
        key: string;
        revision: number;
        rolloutPercent: number;
        scopeId: string | null;
        scopeType: "global" | "org" | "user" | "device";
        updatedAt: string;
    };
    stale: boolean;
    updatedAt: string;
}>;
export type PostApiV1AdminFeatureFlagsResponse = Awaited<ReturnType<typeof postApiV1AdminFeatureFlags>>;
export type PostApiV1AdminJobsByNameRunsRequest = Omit<FetchOptions<operations['postApiV1AdminJobsByNameRuns']>, 'parseAs'>;
export declare function postApiV1AdminJobsByNameRuns(client: HommikClient, options: PostApiV1AdminJobsByNameRunsRequest): Promise<{
    request: {
        createdAt: string;
        errorCode: string | null;
        finishedAt: string | null;
        id: string;
        jobRunId: string | null;
        name: string;
        startedAt: string | null;
        status: "queued" | "running" | "success" | "failed" | "skipped";
    };
    stale: boolean;
    updatedAt: string;
}>;
export type PostApiV1AdminJobsByNameRunsResponse = Awaited<ReturnType<typeof postApiV1AdminJobsByNameRuns>>;
export type PostApiV1AdminReleasesRequest = Omit<FetchOptions<operations['postApiV1AdminReleases']>, 'parseAs'>;
export declare function postApiV1AdminReleases(client: HommikClient, options: PostApiV1AdminReleasesRequest): Promise<{
    release: {
        channel: "stable" | "beta";
        id: string;
        notes: {
            en: string[];
            et: string[];
            ru: string[];
        };
        publishedAt: string;
        title: {
            en: string;
            et: string;
            ru: string;
        };
        version: string;
    };
    stale: boolean;
    updatedAt: string;
}>;
export type PostApiV1AdminReleasesResponse = Awaited<ReturnType<typeof postApiV1AdminReleases>>;
export type PostApiV1AdminTariffsComponentsRequest = Omit<FetchOptions<operations['postApiV1AdminTariffsComponents']>, 'parseAs'>;
export declare function postApiV1AdminTariffsComponents(client: HommikClient, options: PostApiV1AdminTariffsComponentsRequest): Promise<{
    component: {
        code: "renewable" | "supplySecurity" | "balancing" | "excise" | "vat";
        id: string;
        name_en: string;
        name_et: string;
        sourceUrl: string;
        unit: "c/kWh" | "\u20AC/month" | "%";
        validFrom: string;
        validTo: string | null;
        valueExVat: number;
    };
}>;
export type PostApiV1AdminTariffsComponentsResponse = Awaited<ReturnType<typeof postApiV1AdminTariffsComponents>>;
export type PostApiV1AdminTariffsNetworkRequest = Omit<FetchOptions<operations['postApiV1AdminTariffsNetwork']>, 'parseAs'>;
export declare function postApiV1AdminTariffsNetwork(client: HommikClient, options: PostApiV1AdminTariffsNetworkRequest): Promise<{
    tariff: {
        approvedSourceUrl: string;
        dayRate: number;
        id: string;
        monthlyFee: {
            fixedEur: number;
            fromAmps: number;
            perAmpEur: number;
            phaseCount: 1 | 3;
            toAmps: number;
        }[];
        nightRate: number;
        operator: string;
        operatorName: string;
        package: string;
        packageName: string;
        peakRate: number | null;
        rules: {
            day: {
                clock: "local" | "standard";
                from: string;
                holidays: boolean;
                months: number[];
                to: string;
                weekdays: number[];
            }[];
            peak: {
                clock: "local" | "standard";
                from: string;
                holidays: boolean;
                months: number[];
                to: string;
                weekdays: number[];
            }[];
            timezone: string;
            weekendPeak: {
                clock: "local" | "standard";
                from: string;
                holidays: boolean;
                months: number[];
                to: string;
                weekdays: number[];
            }[];
        };
        sourceUrl: string;
        validFrom: string;
        validTo: string | null;
        weekendPeakRate: number | null;
    };
}>;
export type PostApiV1AdminTariffsNetworkResponse = Awaited<ReturnType<typeof postApiV1AdminTariffsNetwork>>;
export type PostApiV1AnalyticsEventsRequest = Omit<FetchOptions<operations['postApiV1AnalyticsEvents']>, 'parseAs'>;
export declare function postApiV1AnalyticsEvents(client: HommikClient, options: PostApiV1AnalyticsEventsRequest): Promise<{
    accepted: number;
    available: boolean;
    duplicate: boolean;
    ignored: number;
    reason: ("CONSENT_REQUIRED" | "FEATURE_DISABLED" | "FLAGS_UNAVAILABLE") | null;
    stale: boolean;
    updatedAt: string;
}>;
export type PostApiV1AnalyticsEventsResponse = Awaited<ReturnType<typeof postApiV1AnalyticsEvents>>;
export type PostApiV1AuthForgotRequest = Omit<FetchOptions<operations['postApiV1AuthForgot']>, 'parseAs'>;
export declare function postApiV1AuthForgot(client: HommikClient, options: PostApiV1AuthForgotRequest): Promise<{
    accepted: true;
}>;
export type PostApiV1AuthForgotResponse = Awaited<ReturnType<typeof postApiV1AuthForgot>>;
export type PostApiV1AuthLoginRequest = Omit<FetchOptions<operations['postApiV1AuthLogin']>, 'parseAs'>;
export declare function postApiV1AuthLogin(client: HommikClient, options: PostApiV1AuthLoginRequest): Promise<{
    redirectTo: "/";
    user: {
        displayName: string;
        email: string;
        emailVerified: boolean;
        id: string;
        onboardingCompletedAt: string | null;
        onboardingSkippedAt: string | null;
        onboardingStatus: "pending" | "in_progress" | "completed" | "skipped";
    };
}>;
export type PostApiV1AuthLoginResponse = Awaited<ReturnType<typeof postApiV1AuthLogin>>;
export type PostApiV1AuthLogoutRequest = Omit<FetchOptions<operations['postApiV1AuthLogout']>, 'parseAs'>;
export declare function postApiV1AuthLogout(client: HommikClient, options?: PostApiV1AuthLogoutRequest): Promise<undefined>;
export type PostApiV1AuthLogoutResponse = Awaited<ReturnType<typeof postApiV1AuthLogout>>;
export type PostApiV1AuthRegisterRequest = Omit<FetchOptions<operations['postApiV1AuthRegister']>, 'parseAs'>;
export declare function postApiV1AuthRegister(client: HommikClient, options: PostApiV1AuthRegisterRequest): Promise<{
    redirectTo: "/" | "/alusta";
    user: {
        displayName: string;
        email: string;
        emailVerified: boolean;
        id: string;
        onboardingCompletedAt: string | null;
        onboardingSkippedAt: string | null;
        onboardingStatus: "pending" | "in_progress" | "completed" | "skipped";
    };
}>;
export type PostApiV1AuthRegisterResponse = Awaited<ReturnType<typeof postApiV1AuthRegister>>;
export type PostApiV1AuthResendVerificationRequest = Omit<FetchOptions<operations['postApiV1AuthResendVerification']>, 'parseAs'>;
export declare function postApiV1AuthResendVerification(client: HommikClient, options: PostApiV1AuthResendVerificationRequest): Promise<{
    accepted: true;
}>;
export type PostApiV1AuthResendVerificationResponse = Awaited<ReturnType<typeof postApiV1AuthResendVerification>>;
export type PostApiV1AuthResetRequest = Omit<FetchOptions<operations['postApiV1AuthReset']>, 'parseAs'>;
export declare function postApiV1AuthReset(client: HommikClient, options: PostApiV1AuthResetRequest): Promise<{
    reset: true;
}>;
export type PostApiV1AuthResetResponse = Awaited<ReturnType<typeof postApiV1AuthReset>>;
export type PostApiV1AuthVerifyEmailRequest = Omit<FetchOptions<operations['postApiV1AuthVerifyEmail']>, 'parseAs'>;
export declare function postApiV1AuthVerifyEmail(client: HommikClient, options: PostApiV1AuthVerifyEmailRequest): Promise<{
    user: {
        displayName: string;
        email: string;
        emailVerified: boolean;
        id: string;
        onboardingCompletedAt: string | null;
        onboardingSkippedAt: string | null;
        onboardingStatus: "pending" | "in_progress" | "completed" | "skipped";
    };
    verified: true;
}>;
export type PostApiV1AuthVerifyEmailResponse = Awaited<ReturnType<typeof postApiV1AuthVerifyEmail>>;
export type PostApiV1DevicesByIdActionsRequest = Omit<FetchOptions<operations['postApiV1DevicesByIdActions']>, 'parseAs'>;
export declare function postApiV1DevicesByIdActions(client: HommikClient, options: PostApiV1DevicesByIdActionsRequest): Promise<{
    action: {
        createdAt: string;
        expiresAt: string;
        id: string;
        type: "reload" | "reboot" | "identify";
    };
}>;
export type PostApiV1DevicesByIdActionsResponse = Awaited<ReturnType<typeof postApiV1DevicesByIdActions>>;
export type PostApiV1DevicesByIdActionsByActionIdAckRequest = Omit<FetchOptions<operations['postApiV1DevicesByIdActionsByActionIdAck']>, 'parseAs'>;
export declare function postApiV1DevicesByIdActionsByActionIdAck(client: HommikClient, options: PostApiV1DevicesByIdActionsByActionIdAckRequest): Promise<{
    acknowledged: true;
}>;
export type PostApiV1DevicesByIdActionsByActionIdAckResponse = Awaited<ReturnType<typeof postApiV1DevicesByIdActionsByActionIdAck>>;
export type PostApiV1DevicesByIdAnalyticsEventsRequest = Omit<FetchOptions<operations['postApiV1DevicesByIdAnalyticsEvents']>, 'parseAs'>;
export declare function postApiV1DevicesByIdAnalyticsEvents(client: HommikClient, options: PostApiV1DevicesByIdAnalyticsEventsRequest): Promise<{
    accepted: number;
    available: boolean;
    duplicate: boolean;
    ignored: number;
    reason: ("CONSENT_REQUIRED" | "FEATURE_DISABLED" | "FLAGS_UNAVAILABLE") | null;
    stale: boolean;
    updatedAt: string;
}>;
export type PostApiV1DevicesByIdAnalyticsEventsResponse = Awaited<ReturnType<typeof postApiV1DevicesByIdAnalyticsEvents>>;
export type PostApiV1DevicesByIdAutomationsByRuleIdOverrideRequest = Omit<FetchOptions<operations['postApiV1DevicesByIdAutomationsByRuleIdOverride']>, 'parseAs'>;
export declare function postApiV1DevicesByIdAutomationsByRuleIdOverride(client: HommikClient, options: PostApiV1DevicesByIdAutomationsByRuleIdOverrideRequest): Promise<{
    rule: {
        createdAt: string;
        enabled: boolean;
        entityId: string;
        id: string;
        integrationId: string;
        kind: "cheapest_hours" | "charge" | "price_limit";
        name: string;
        override: {
            mode: "auto" | "on" | "off";
            until: string | null;
        };
        params: {
            allowForecast: boolean;
            deadline: string | null;
            energyEntityId: string | null;
            hours: number | null;
            maxRuntimeMinutes: number;
            minOnMinutesPerDay: number;
            planning: "daily" | "deadline";
            powerEntityId: string | null;
            powerKw: number | null;
            priceLimitCentsKwh: number | null;
            targetKwh: number | null;
            windowFrom: string;
            windowTo: string;
        };
        updatedAt: string;
    };
    stale: boolean;
    updatedAt: string;
}>;
export type PostApiV1DevicesByIdAutomationsByRuleIdOverrideResponse = Awaited<ReturnType<typeof postApiV1DevicesByIdAutomationsByRuleIdOverride>>;
export type PostApiV1DevicesByIdCoverageRequest = Omit<FetchOptions<operations['postApiV1DevicesByIdCoverage']>, 'parseAs'>;
export declare function postApiV1DevicesByIdCoverage(client: HommikClient, options: PostApiV1DevicesByIdCoverageRequest): Promise<{
    articleCount: number;
    attribution: {
        dataUrl: "/api/v1/reference/coverage-regions";
        license: "ODbL-1.0";
        licenseUrl: "https://opendatacommons.org/licenses/odbl/1-0/";
        name: "mledoze/countries";
        url: "https://github.com/mledoze/countries";
    };
    firstReportedAt: string;
    generation: number;
    latestReportedAt: string;
    notice: {
        en: string;
        et: string;
        ru: string;
    };
    outletCount: number;
    outlets: {
        articleCount: number;
        countryIso2: string | null;
        firstObservedAt: string;
        firstReportedAt: string;
        firstReportedEstimated: boolean;
        headlines: {
            articleId: string;
            firstSeenAt: string;
            language: string | null;
            publishedAt: string;
            publishedAtEstimated: boolean;
            sourceId: string;
            sourceName: string;
            title: string;
            url: string;
        }[];
        headlinesTruncated: boolean;
        id: string;
        name: string;
        region: "estonia" | "europe" | "americas" | "asia" | "africa" | "oceania" | "antarctica" | "unknown";
        sourceIds: string[];
        sourceNames: string[];
    }[];
    regions: {
        id: "estonia" | "europe" | "americas" | "asia" | "africa" | "oceania" | "antarctica" | "unknown";
        name: {
            en: string;
            et: string;
            ru: string;
        };
        outletCount: number;
        outletIds: string[];
    }[];
    stale: boolean;
    storyId: string;
    title: string;
    updatedAt: string;
}>;
export type PostApiV1DevicesByIdCoverageResponse = Awaited<ReturnType<typeof postApiV1DevicesByIdCoverage>>;
export type PostApiV1DevicesByIdEventsRequest = Omit<FetchOptions<operations['postApiV1DevicesByIdEvents']>, 'parseAs'>;
export declare function postApiV1DevicesByIdEvents(client: HommikClient, options: PostApiV1DevicesByIdEventsRequest): Promise<{
    accepted: number;
    duplicates: number;
}>;
export type PostApiV1DevicesByIdEventsResponse = Awaited<ReturnType<typeof postApiV1DevicesByIdEvents>>;
export type PostApiV1DevicesByIdExperimentsByExperimentIdEventsRequest = Omit<FetchOptions<operations['postApiV1DevicesByIdExperimentsByExperimentIdEvents']>, 'parseAs'>;
export declare function postApiV1DevicesByIdExperimentsByExperimentIdEvents(client: HommikClient, options: PostApiV1DevicesByIdExperimentsByExperimentIdEventsRequest): Promise<{
    available: boolean;
    counted: boolean;
    duplicate: boolean;
    reason: ("CONSENT_REQUIRED" | "FEATURE_DISABLED" | "FLAGS_UNAVAILABLE" | "EXPERIMENT_INACTIVE") | null;
    stale: boolean;
    updatedAt: string;
}>;
export type PostApiV1DevicesByIdExperimentsByExperimentIdEventsResponse = Awaited<ReturnType<typeof postApiV1DevicesByIdExperimentsByExperimentIdEvents>>;
export type PostApiV1DevicesByIdFeedbackRequest = Omit<FetchOptions<operations['postApiV1DevicesByIdFeedback']>, 'parseAs'>;
export declare function postApiV1DevicesByIdFeedback(client: HommikClient, options: PostApiV1DevicesByIdFeedbackRequest): Promise<{
    feedback: {
        comment: string;
        context: {
            expectedCategory: ("economy" | "tech" | "science" | "health" | "crime" | "accident" | "climate" | "culture" | "sport" | "politics" | "elections" | "conflict" | "muu" | "world" | "majandus" | "tehnoloogia" | "teadus" | "tervis" | "krimi" | "\u00F5nnetus" | "kliima" | "kultuur" | "poliitika" | "valimised" | "konflikt") | null;
            expectedCountry: string | null;
            expectedPriceCentsKwh: number | null;
            sourceId: string | null;
            title: string | null;
        };
        createdAt: string;
        id: string;
        issue: "category" | "location" | "price" | "source" | "other";
        itemId: string;
        itemType: "article" | "event" | "electricity" | "source" | "weather" | "market" | "transport" | "other";
        reporterKind: "user" | "device";
        status: "open" | "reviewed" | "dismissed";
        updatedAt: string;
    };
    stale: boolean;
    updatedAt: string;
}>;
export type PostApiV1DevicesByIdFeedbackResponse = Awaited<ReturnType<typeof postApiV1DevicesByIdFeedback>>;
export type PostApiV1DevicesByIdHeartbeatRequest = Omit<FetchOptions<operations['postApiV1DevicesByIdHeartbeat']>, 'parseAs'>;
export declare function postApiV1DevicesByIdHeartbeat(client: HommikClient, options: PostApiV1DevicesByIdHeartbeatRequest): Promise<{
    actions: {
        createdAt: string;
        expiresAt: string;
        id: string;
        type: "reload" | "reboot" | "identify";
    }[];
    displayRevision: number;
    generation: number;
    paired: boolean;
    serverTime: string;
}>;
export type PostApiV1DevicesByIdHeartbeatResponse = Awaited<ReturnType<typeof postApiV1DevicesByIdHeartbeat>>;
export type PostApiV1DevicesByIdHomeActionsRequest = Omit<FetchOptions<operations['postApiV1DevicesByIdHomeActions']>, 'parseAs'>;
export declare function postApiV1DevicesByIdHomeActions(client: HommikClient, options: PostApiV1DevicesByIdHomeActionsRequest): Promise<{
    action: {
        createdAt: string;
        entityId: string | null;
        error: string | null;
        finishedAt: string | null;
        id: string;
        integrationId: string | null;
        kind: "refresh" | "switch" | "temperature" | "discover";
        result: {
            automationReady: boolean;
            entities: {
                available: boolean;
                deviceClass: string | null;
                domain: "light" | "switch" | "climate" | "sensor";
                energyKwh: number | null;
                humidityPct: number | null;
                id: string;
                integrationId: string;
                maxC: number | null;
                minC: number | null;
                name: string;
                powerW: number | null;
                stale: boolean;
                state: string;
                targetC: number | null;
                temperatureC: number | null;
                unit: string | null;
                updatedAt: string;
            }[];
            kind: "refresh";
            truncated: boolean;
        } | {
            devices: {
                gen: number | null;
                mac: string | null;
                model: string | null;
                name: string;
                url: string;
            }[];
            kind: "discovery";
        } | {
            entity: {
                available: boolean;
                deviceClass: string | null;
                domain: "light" | "switch" | "climate" | "sensor";
                energyKwh: number | null;
                humidityPct: number | null;
                id: string;
                integrationId: string;
                maxC: number | null;
                minC: number | null;
                name: string;
                powerW: number | null;
                stale: boolean;
                state: string;
                targetC: number | null;
                temperatureC: number | null;
                unit: string | null;
                updatedAt: string;
            };
            kind: "service";
        } | null;
        status: "queued" | "running" | "succeeded" | "failed" | "expired";
    };
    stale: boolean;
    updatedAt: string;
}>;
export type PostApiV1DevicesByIdHomeActionsResponse = Awaited<ReturnType<typeof postApiV1DevicesByIdHomeActions>>;
export type PostApiV1DevicesByIdHomeCommandsByCommandIdResultRequest = Omit<FetchOptions<operations['postApiV1DevicesByIdHomeCommandsByCommandIdResult']>, 'parseAs'>;
export declare function postApiV1DevicesByIdHomeCommandsByCommandIdResult(client: HommikClient, options: PostApiV1DevicesByIdHomeCommandsByCommandIdResultRequest): Promise<undefined>;
export type PostApiV1DevicesByIdHomeCommandsByCommandIdResultResponse = Awaited<ReturnType<typeof postApiV1DevicesByIdHomeCommandsByCommandIdResult>>;
export type PostApiV1DevicesByIdHomeCommandsClaimRequest = Omit<FetchOptions<operations['postApiV1DevicesByIdHomeCommandsClaim']>, 'parseAs'>;
export declare function postApiV1DevicesByIdHomeCommandsClaim(client: HommikClient, options: PostApiV1DevicesByIdHomeCommandsClaimRequest): Promise<{
    commands: {
        claimToken: string;
        entityId: string | null;
        expiresAt: string;
        generation: number;
        id: string;
        integrationId: string | null;
        kind: "homeassistant" | "shelly" | "discover";
        maxRuntimeSeconds: number | null;
        on: boolean | null;
        operation: "refresh" | "switch" | "temperature" | "discover";
        preferred: string[];
        secret: string | null;
        serverTime: string;
        temperatureC: number | null;
        url: string | null;
    }[];
    stale: boolean;
    updatedAt: string;
}>;
export type PostApiV1DevicesByIdHomeCommandsClaimResponse = Awaited<ReturnType<typeof postApiV1DevicesByIdHomeCommandsClaim>>;
export type PostApiV1DevicesByIdHouseholdActionsRequest = Omit<FetchOptions<operations['postApiV1DevicesByIdHouseholdActions']>, 'parseAs'>;
export declare function postApiV1DevicesByIdHouseholdActions(client: HommikClient, options: PostApiV1DevicesByIdHouseholdActionsRequest): Promise<{
    id: string;
    resource: "item" | "note" | "notice";
    stale: boolean;
    updatedAt: string;
    version: number | null;
}>;
export type PostApiV1DevicesByIdHouseholdActionsResponse = Awaited<ReturnType<typeof postApiV1DevicesByIdHouseholdActions>>;
export type PostApiV1DevicesByIdLogRequestsByRequestIdResultRequest = Omit<FetchOptions<operations['postApiV1DevicesByIdLogRequestsByRequestIdResult']>, 'parseAs'>;
export declare function postApiV1DevicesByIdLogRequestsByRequestIdResult(client: HommikClient, options: PostApiV1DevicesByIdLogRequestsByRequestIdResultRequest): Promise<{
    accepted: true;
    stale: boolean;
    updatedAt: string;
}>;
export type PostApiV1DevicesByIdLogRequestsByRequestIdResultResponse = Awaited<ReturnType<typeof postApiV1DevicesByIdLogRequestsByRequestIdResult>>;
export type PostApiV1DevicesByIdNarrationRequest = Omit<FetchOptions<operations['postApiV1DevicesByIdNarration']>, 'parseAs'>;
export declare function postApiV1DevicesByIdNarration(client: HommikClient, options: PostApiV1DevicesByIdNarrationRequest): Promise<{
    audio: {
        bytes: number;
        contentType: "audio/wav";
        durationSeconds: number;
        expiresAt: string;
        id: string;
        sha256: string;
        url: string;
    } | null;
    available: boolean;
    contextId: string;
    fallback: {
        available: boolean;
        language: "et-EE";
    };
    generation: number;
    kind: "event" | "digest";
    language: "et";
    notice: {
        en: string;
        et: string;
        ru: string;
    };
    reason: ("FEATURE_DISABLED" | "FLAGS_UNAVAILABLE" | "NOT_CONFIGURED" | "LICENSE_REQUIRED" | "AUDIO_PENDING" | "UPSTREAM_UNAVAILABLE" | "TEXT_TOO_LONG" | "DISK_LOW" | "CAPACITY_EXCEEDED") | null;
    segments: {
        articleIds: string[];
        text: string;
    }[];
    stale: boolean;
    text: string;
    updatedAt: string;
}>;
export type PostApiV1DevicesByIdNarrationResponse = Awaited<ReturnType<typeof postApiV1DevicesByIdNarration>>;
export type PostApiV1DevicesByIdReleasesByReleaseIdSeenRequest = Omit<FetchOptions<operations['postApiV1DevicesByIdReleasesByReleaseIdSeen']>, 'parseAs'>;
export declare function postApiV1DevicesByIdReleasesByReleaseIdSeen(client: HommikClient, options: PostApiV1DevicesByIdReleasesByReleaseIdSeenRequest): Promise<undefined>;
export type PostApiV1DevicesByIdReleasesByReleaseIdSeenResponse = Awaited<ReturnType<typeof postApiV1DevicesByIdReleasesByReleaseIdSeen>>;
export type PostApiV1DevicesByIdStorySummaryRequest = Omit<FetchOptions<operations['postApiV1DevicesByIdStorySummary']>, 'parseAs'>;
export declare function postApiV1DevicesByIdStorySummary(client: HommikClient, options: PostApiV1DevicesByIdStorySummaryRequest): Promise<{
    algorithm: "rss-mmr-2";
    available: boolean;
    candidateOutlets: number;
    generation: number;
    mode: "extractive";
    notice: {
        en: string;
        et: string;
        ru: string;
    };
    outletCount: number;
    reason: ("INSUFFICIENT_OUTLETS" | "INSUFFICIENT_SOURCE_TEXT") | null;
    selectedOutlets: number;
    selectionTruncated: boolean;
    sentences: {
        articleId: string;
        end: number;
        language: string | null;
        outletId: string;
        publishedAt: string;
        sourceId: string;
        sourceName: string;
        start: number;
        text: string;
        url: string;
    }[];
    stale: boolean;
    storyId: string;
    text: string;
    title: string;
    updatedAt: string;
}>;
export type PostApiV1DevicesByIdStorySummaryResponse = Awaited<ReturnType<typeof postApiV1DevicesByIdStorySummary>>;
export type PostApiV1DevicesByIdTranslationsRequest = Omit<FetchOptions<operations['postApiV1DevicesByIdTranslations']>, 'parseAs'>;
export declare function postApiV1DevicesByIdTranslations(client: HommikClient, options: PostApiV1DevicesByIdTranslationsRequest): Promise<{
    generation: number;
    items: {
        articleId: string;
        available: boolean;
        original: {
            language: string | null;
            summary: string;
            title: string;
        };
        reason: ("FEATURE_DISABLED" | "FLAGS_UNAVAILABLE" | "NOT_CONFIGURED" | "UPSTREAM_UNAVAILABLE" | "MODEL_NOT_INSTALLED" | "UNSUPPORTED_LANGUAGE") | null;
        stale: boolean;
        targetLanguage: "et" | "ru";
        translation: {
            attribution: {
                name: string;
                url: string;
            };
            language: "et" | "ru";
            machineTranslated: true;
            provider: "tartunlp" | "argos";
            summary: string;
            title: string;
        } | null;
        updatedAt: string;
    }[];
    notFound: string[];
    notice: {
        en: string;
        et: string;
        ru: string;
    };
    stale: boolean;
    updatedAt: string;
}>;
export type PostApiV1DevicesByIdTranslationsResponse = Awaited<ReturnType<typeof postApiV1DevicesByIdTranslations>>;
export type PostApiV1DevicesPairRequest = Omit<FetchOptions<operations['postApiV1DevicesPair']>, 'parseAs'>;
export declare function postApiV1DevicesPair(client: HommikClient, options: PostApiV1DevicesPairRequest): Promise<{
    device: {
        createdAt: string;
        displaySettings: {
            burnInProtection: boolean;
            dayBrightness: number;
            fixedZones: {
                bottom: "ticker" | "none";
                top: "clock-weather-electricity";
            };
            idleReturnSec: number;
            nightMode: {
                behaviour: "dim" | "clock-only" | "off";
                brightness: number;
                enabled: boolean;
                from: string;
                to: string;
            };
            orientation: "portrait" | "landscape";
            performance: "auto" | "full" | "lite";
            revision: number;
            rotationDegrees: 0 | 90 | 180 | 270;
            sceneOrder: "smart" | "fixed";
            scenes: {
                durationSec: number;
                enabled: boolean;
                type: "news" | "weather" | "electricity" | "electricity-week" | "markets" | "world-event" | "baltic" | "transport" | "calendar" | "digest" | "signals";
            }[];
            screenSize: {
                diagonalInch: number | null;
                heightPx: number;
                widthPx: number;
            };
            updatedAt: string;
        };
        health: {
            agentVersion?: string | undefined;
            appVersion: string;
            cpuTempC: number | null;
            currentScene: string | null;
            freeDiskBytes: number | null;
            lastError: string | null;
            osVersion: string;
            uptimeSec: number;
            wifiSignalDbm: number | null;
        } | null;
        id: string;
        lastSeenAt: string | null;
        name: string;
        offline: boolean;
        paired: boolean;
        room: string | null;
        serialSuffix: string;
    };
}>;
export type PostApiV1DevicesPairResponse = Awaited<ReturnType<typeof postApiV1DevicesPair>>;
export type PostApiV1DevicesPairingCodeRequest = Omit<FetchOptions<operations['postApiV1DevicesPairingCode']>, 'parseAs'>;
export declare function postApiV1DevicesPairingCode(client: HommikClient, options?: PostApiV1DevicesPairingCodeRequest): Promise<{
    code: string;
    expiresAt: string;
    qrUrl: string;
}>;
export type PostApiV1DevicesPairingCodeResponse = Awaited<ReturnType<typeof postApiV1DevicesPairingCode>>;
export type PostApiV1DevicesRegisterRequest = Omit<FetchOptions<operations['postApiV1DevicesRegister']>, 'parseAs'>;
export declare function postApiV1DevicesRegister(client: HommikClient, options: PostApiV1DevicesRegisterRequest): Promise<{
    deviceId: string;
    deviceToken: string;
}>;
export type PostApiV1DevicesRegisterResponse = Awaited<ReturnType<typeof postApiV1DevicesRegister>>;
export type PostApiV1EmailBouncesRequest = Omit<FetchOptions<operations['postApiV1EmailBounces']>, 'parseAs'>;
export declare function postApiV1EmailBounces(client: HommikClient, options: PostApiV1EmailBouncesRequest): Promise<{
    accepted: boolean;
    duplicate: boolean;
    stale: boolean;
    updatedAt: string;
}>;
export type PostApiV1EmailBouncesResponse = Awaited<ReturnType<typeof postApiV1EmailBounces>>;
export type PostApiV1EmailUnsubscribeRequest = Omit<FetchOptions<operations['postApiV1EmailUnsubscribe']>, 'parseAs'>;
export declare function postApiV1EmailUnsubscribe(client: HommikClient, options: PostApiV1EmailUnsubscribeRequest): Promise<{
    category: "digest" | "alerts" | "invites" | "weeklyRecap";
    stale: boolean;
    unsubscribed: true;
    updatedAt: string;
}>;
export type PostApiV1EmailUnsubscribeResponse = Awaited<ReturnType<typeof postApiV1EmailUnsubscribe>>;
export type PostApiV1HouseholdsByIdInvitesRequest = Omit<FetchOptions<operations['postApiV1HouseholdsByIdInvites']>, 'parseAs'>;
export declare function postApiV1HouseholdsByIdInvites(client: HommikClient, options: PostApiV1HouseholdsByIdInvitesRequest): Promise<{
    invite: {
        createdAt: string;
        delivery: "queued" | "sent" | "failed";
        email: string;
        expiresAt: string;
        id: string;
        lastError: string | null;
        status: "pending" | "accepted" | "revoked" | "expired";
    };
    stale: boolean;
    updatedAt: string;
}>;
export type PostApiV1HouseholdsByIdInvitesResponse = Awaited<ReturnType<typeof postApiV1HouseholdsByIdInvites>>;
export type PostApiV1HouseholdsByIdListsRequest = Omit<FetchOptions<operations['postApiV1HouseholdsByIdLists']>, 'parseAs'>;
export declare function postApiV1HouseholdsByIdLists(client: HommikClient, options: PostApiV1HouseholdsByIdListsRequest): Promise<{
    list: {
        createdAt: string;
        householdId: string;
        id: string;
        items: {
            createdAt: string;
            done: boolean;
            id: string;
            listId: string;
            quantity: string | null;
            text: string;
            updatedAt: string;
            version: number;
        }[];
        kind: "todo" | "shopping";
        name: string;
        updatedAt: string;
        version: number;
    };
    stale: boolean;
    updatedAt: string;
}>;
export type PostApiV1HouseholdsByIdListsResponse = Awaited<ReturnType<typeof postApiV1HouseholdsByIdLists>>;
export type PostApiV1HouseholdsByIdListsByListIdItemsRequest = Omit<FetchOptions<operations['postApiV1HouseholdsByIdListsByListIdItems']>, 'parseAs'>;
export declare function postApiV1HouseholdsByIdListsByListIdItems(client: HommikClient, options: PostApiV1HouseholdsByIdListsByListIdItemsRequest): Promise<{
    item: {
        createdAt: string;
        done: boolean;
        id: string;
        listId: string;
        quantity: string | null;
        text: string;
        updatedAt: string;
        version: number;
    };
    stale: boolean;
    updatedAt: string;
}>;
export type PostApiV1HouseholdsByIdListsByListIdItemsResponse = Awaited<ReturnType<typeof postApiV1HouseholdsByIdListsByListIdItems>>;
export type PostApiV1HouseholdsByIdNotesRequest = Omit<FetchOptions<operations['postApiV1HouseholdsByIdNotes']>, 'parseAs'>;
export declare function postApiV1HouseholdsByIdNotes(client: HommikClient, options: PostApiV1HouseholdsByIdNotesRequest): Promise<{
    note: {
        createdAt: string;
        householdId: string;
        id: string;
        pinned: boolean;
        text: string;
        updatedAt: string;
        version: number;
    };
    stale: boolean;
    updatedAt: string;
}>;
export type PostApiV1HouseholdsByIdNotesResponse = Awaited<ReturnType<typeof postApiV1HouseholdsByIdNotes>>;
export type PostApiV1HouseholdsByIdNoticesByNoticeIdReadRequest = Omit<FetchOptions<operations['postApiV1HouseholdsByIdNoticesByNoticeIdRead']>, 'parseAs'>;
export declare function postApiV1HouseholdsByIdNoticesByNoticeIdRead(client: HommikClient, options: PostApiV1HouseholdsByIdNoticesByNoticeIdReadRequest): Promise<undefined>;
export type PostApiV1HouseholdsByIdNoticesByNoticeIdReadResponse = Awaited<ReturnType<typeof postApiV1HouseholdsByIdNoticesByNoticeIdRead>>;
export type PostApiV1HouseholdsByIdRemindersRequest = Omit<FetchOptions<operations['postApiV1HouseholdsByIdReminders']>, 'parseAs'>;
export declare function postApiV1HouseholdsByIdReminders(client: HommikClient, options: PostApiV1HouseholdsByIdRemindersRequest): Promise<{
    reminder: {
        createdAt: string;
        enabled: boolean;
        householdId: string;
        id: string;
        lastError: string | null;
        lastTriggeredAt: string | null;
        nextAt: string | null;
        schedule: {
            monthDay: number | null;
            repeat: "once" | "daily" | "weekly" | "monthly";
            startDate: string;
            time: string;
            timezone: string;
            weekdays: number[];
        };
        title: string;
        updatedAt: string;
        version: number;
    };
    stale: boolean;
    updatedAt: string;
}>;
export type PostApiV1HouseholdsByIdRemindersResponse = Awaited<ReturnType<typeof postApiV1HouseholdsByIdReminders>>;
export type PostApiV1HouseholdsByIdTransferRequest = Omit<FetchOptions<operations['postApiV1HouseholdsByIdTransfer']>, 'parseAs'>;
export declare function postApiV1HouseholdsByIdTransfer(client: HommikClient, options: PostApiV1HouseholdsByIdTransferRequest): Promise<{
    household: {
        createdAt: string;
        id: string;
        name: string;
        ownerId: string;
        role: "owner" | "member";
        updatedAt: string;
    };
    stale: boolean;
    updatedAt: string;
}>;
export type PostApiV1HouseholdsByIdTransferResponse = Awaited<ReturnType<typeof postApiV1HouseholdsByIdTransfer>>;
export type PostApiV1MeAlertRulesRequest = Omit<FetchOptions<operations['postApiV1MeAlertRules']>, 'parseAs'>;
export declare function postApiV1MeAlertRules(client: HommikClient, options: PostApiV1MeAlertRulesRequest): Promise<{
    rule: {
        createdAt: string;
        enabled: boolean;
        id: string;
        lastEvaluatedAt: string | null;
        minSeverity: number;
        params: {
            [x: string]: unknown;
        };
        type: "aurora" | "layer" | "country" | "keyword" | "interconnector" | "electricity" | "price";
        updatedAt: string;
    };
}>;
export type PostApiV1MeAlertRulesResponse = Awaited<ReturnType<typeof postApiV1MeAlertRules>>;
export type PostApiV1MeAlertsRequest = Omit<FetchOptions<operations['postApiV1MeAlerts']>, 'parseAs'>;
export declare function postApiV1MeAlerts(client: HommikClient, options: PostApiV1MeAlertsRequest): Promise<{
    alert: {
        createdAt: string;
        enabled: boolean;
        id: string;
        thresholdCentsKwhWithVat: number;
    };
}>;
export type PostApiV1MeAlertsResponse = Awaited<ReturnType<typeof postApiV1MeAlerts>>;
export type PostApiV1MeAutomationsRequest = Omit<FetchOptions<operations['postApiV1MeAutomations']>, 'parseAs'>;
export declare function postApiV1MeAutomations(client: HommikClient, options: PostApiV1MeAutomationsRequest): Promise<{
    rule: {
        createdAt: string;
        enabled: boolean;
        entityId: string;
        id: string;
        integrationId: string;
        kind: "cheapest_hours" | "charge" | "price_limit";
        name: string;
        override: {
            mode: "auto" | "on" | "off";
            until: string | null;
        };
        params: {
            allowForecast: boolean;
            deadline: string | null;
            energyEntityId: string | null;
            hours: number | null;
            maxRuntimeMinutes: number;
            minOnMinutesPerDay: number;
            planning: "daily" | "deadline";
            powerEntityId: string | null;
            powerKw: number | null;
            priceLimitCentsKwh: number | null;
            targetKwh: number | null;
            windowFrom: string;
            windowTo: string;
        };
        updatedAt: string;
    };
    stale: boolean;
    updatedAt: string;
}>;
export type PostApiV1MeAutomationsResponse = Awaited<ReturnType<typeof postApiV1MeAutomations>>;
export type PostApiV1MeAutomationsByIdOverrideRequest = Omit<FetchOptions<operations['postApiV1MeAutomationsByIdOverride']>, 'parseAs'>;
export declare function postApiV1MeAutomationsByIdOverride(client: HommikClient, options: PostApiV1MeAutomationsByIdOverrideRequest): Promise<{
    rule: {
        createdAt: string;
        enabled: boolean;
        entityId: string;
        id: string;
        integrationId: string;
        kind: "cheapest_hours" | "charge" | "price_limit";
        name: string;
        override: {
            mode: "auto" | "on" | "off";
            until: string | null;
        };
        params: {
            allowForecast: boolean;
            deadline: string | null;
            energyEntityId: string | null;
            hours: number | null;
            maxRuntimeMinutes: number;
            minOnMinutesPerDay: number;
            planning: "daily" | "deadline";
            powerEntityId: string | null;
            powerKw: number | null;
            priceLimitCentsKwh: number | null;
            targetKwh: number | null;
            windowFrom: string;
            windowTo: string;
        };
        updatedAt: string;
    };
    stale: boolean;
    updatedAt: string;
}>;
export type PostApiV1MeAutomationsByIdOverrideResponse = Awaited<ReturnType<typeof postApiV1MeAutomationsByIdOverride>>;
export type PostApiV1MeCalendarsConnectionsByIdEventsRequest = Omit<FetchOptions<operations['postApiV1MeCalendarsConnectionsByIdEvents']>, 'parseAs'>;
export declare function postApiV1MeCalendarsConnectionsByIdEvents(client: HommikClient, options: PostApiV1MeCalendarsConnectionsByIdEventsRequest): Promise<{
    event: {
        allDay: boolean;
        calendarIds: string[];
        description: string | null;
        from: string;
        id: string;
        location: string | null;
        title: string;
        to: string;
        url: string | null;
    };
    stale: boolean;
    updatedAt: string;
}>;
export type PostApiV1MeCalendarsConnectionsByIdEventsResponse = Awaited<ReturnType<typeof postApiV1MeCalendarsConnectionsByIdEvents>>;
export type PostApiV1MeCalendarsIcsRequest = Omit<FetchOptions<operations['postApiV1MeCalendarsIcs']>, 'parseAs'>;
export declare function postApiV1MeCalendarsIcs(client: HommikClient, options: PostApiV1MeCalendarsIcsRequest): Promise<{
    connection: {
        canCreate: boolean;
        color: string;
        connected: boolean;
        createdAt: string;
        displayOnDevices: boolean;
        householdId: string | null;
        id: string;
        kind: "google" | "outlook" | "ics";
        lastError: string | null;
        lastSuccessAt: string | null;
        name: string;
        ownerId: string;
        ownerName: string;
        sourceHost: string;
        updatedAt: string;
    };
    stale: boolean;
    updatedAt: string;
}>;
export type PostApiV1MeCalendarsIcsResponse = Awaited<ReturnType<typeof postApiV1MeCalendarsIcs>>;
export type PostApiV1MeCalendarsOauthByProviderCompleteRequest = Omit<FetchOptions<operations['postApiV1MeCalendarsOauthByProviderComplete']>, 'parseAs'>;
export declare function postApiV1MeCalendarsOauthByProviderComplete(client: HommikClient, options: PostApiV1MeCalendarsOauthByProviderCompleteRequest): Promise<{
    connection: {
        canCreate: boolean;
        color: string;
        connected: boolean;
        createdAt: string;
        displayOnDevices: boolean;
        householdId: string | null;
        id: string;
        kind: "google" | "outlook" | "ics";
        lastError: string | null;
        lastSuccessAt: string | null;
        name: string;
        ownerId: string;
        ownerName: string;
        sourceHost: string;
        updatedAt: string;
    };
    stale: boolean;
    updatedAt: string;
}>;
export type PostApiV1MeCalendarsOauthByProviderCompleteResponse = Awaited<ReturnType<typeof postApiV1MeCalendarsOauthByProviderComplete>>;
export type PostApiV1MeCalendarsOauthByProviderStartRequest = Omit<FetchOptions<operations['postApiV1MeCalendarsOauthByProviderStart']>, 'parseAs'>;
export declare function postApiV1MeCalendarsOauthByProviderStart(client: HommikClient, options: PostApiV1MeCalendarsOauthByProviderStartRequest): Promise<{
    authorizationUrl: string;
    stale: boolean;
    stateExpiresAt: string;
    updatedAt: string;
}>;
export type PostApiV1MeCalendarsOauthByProviderStartResponse = Awaited<ReturnType<typeof postApiV1MeCalendarsOauthByProviderStart>>;
export type PostApiV1MeDevicesByIdLogConsentsRequest = Omit<FetchOptions<operations['postApiV1MeDevicesByIdLogConsents']>, 'parseAs'>;
export declare function postApiV1MeDevicesByIdLogConsents(client: HommikClient, options: PostApiV1MeDevicesByIdLogConsentsRequest): Promise<{
    consent: {
        createdAt: string;
        deviceId: string;
        expiresAt: string;
        generation: number;
        id: string;
        revokedAt: string | null;
        usedAt: string | null;
    };
    stale: boolean;
    updatedAt: string;
}>;
export type PostApiV1MeDevicesByIdLogConsentsResponse = Awaited<ReturnType<typeof postApiV1MeDevicesByIdLogConsents>>;
export type PostApiV1MeExperimentsByIdEventsRequest = Omit<FetchOptions<operations['postApiV1MeExperimentsByIdEvents']>, 'parseAs'>;
export declare function postApiV1MeExperimentsByIdEvents(client: HommikClient, options: PostApiV1MeExperimentsByIdEventsRequest): Promise<{
    available: boolean;
    counted: boolean;
    duplicate: boolean;
    reason: ("CONSENT_REQUIRED" | "FEATURE_DISABLED" | "FLAGS_UNAVAILABLE" | "EXPERIMENT_INACTIVE") | null;
    stale: boolean;
    updatedAt: string;
}>;
export type PostApiV1MeExperimentsByIdEventsResponse = Awaited<ReturnType<typeof postApiV1MeExperimentsByIdEvents>>;
export type PostApiV1MeFeedbackRequest = Omit<FetchOptions<operations['postApiV1MeFeedback']>, 'parseAs'>;
export declare function postApiV1MeFeedback(client: HommikClient, options: PostApiV1MeFeedbackRequest): Promise<{
    feedback: {
        comment: string;
        context: {
            expectedCategory: ("economy" | "tech" | "science" | "health" | "crime" | "accident" | "climate" | "culture" | "sport" | "politics" | "elections" | "conflict" | "muu" | "world" | "majandus" | "tehnoloogia" | "teadus" | "tervis" | "krimi" | "\u00F5nnetus" | "kliima" | "kultuur" | "poliitika" | "valimised" | "konflikt") | null;
            expectedCountry: string | null;
            expectedPriceCentsKwh: number | null;
            sourceId: string | null;
            title: string | null;
        };
        createdAt: string;
        id: string;
        issue: "category" | "location" | "price" | "source" | "other";
        itemId: string;
        itemType: "article" | "event" | "electricity" | "source" | "weather" | "market" | "transport" | "other";
        reporterKind: "user" | "device";
        status: "open" | "reviewed" | "dismissed";
        updatedAt: string;
    };
    stale: boolean;
    updatedAt: string;
}>;
export type PostApiV1MeFeedbackResponse = Awaited<ReturnType<typeof postApiV1MeFeedback>>;
export type PostApiV1MeHistoryRequest = Omit<FetchOptions<operations['postApiV1MeHistory']>, 'parseAs'>;
export declare function postApiV1MeHistory(client: HommikClient, options: PostApiV1MeHistoryRequest): Promise<undefined>;
export type PostApiV1MeHistoryResponse = Awaited<ReturnType<typeof postApiV1MeHistory>>;
export type PostApiV1MeHouseholdInvitesAcceptRequest = Omit<FetchOptions<operations['postApiV1MeHouseholdInvitesAccept']>, 'parseAs'>;
export declare function postApiV1MeHouseholdInvitesAccept(client: HommikClient, options: PostApiV1MeHouseholdInvitesAcceptRequest): Promise<{
    household: {
        createdAt: string;
        id: string;
        name: string;
        ownerId: string;
        role: "owner" | "member";
        updatedAt: string;
    };
    stale: boolean;
    updatedAt: string;
}>;
export type PostApiV1MeHouseholdInvitesAcceptResponse = Awaited<ReturnType<typeof postApiV1MeHouseholdInvitesAccept>>;
export type PostApiV1MeHouseholdsRequest = Omit<FetchOptions<operations['postApiV1MeHouseholds']>, 'parseAs'>;
export declare function postApiV1MeHouseholds(client: HommikClient, options: PostApiV1MeHouseholdsRequest): Promise<{
    household: {
        createdAt: string;
        id: string;
        name: string;
        ownerId: string;
        role: "owner" | "member";
        updatedAt: string;
    };
    stale: boolean;
    updatedAt: string;
}>;
export type PostApiV1MeHouseholdsResponse = Awaited<ReturnType<typeof postApiV1MeHouseholds>>;
export type PostApiV1MeIntegrationsHomeassistantServicesRequest = Omit<FetchOptions<operations['postApiV1MeIntegrationsHomeassistantServices']>, 'parseAs'>;
export declare function postApiV1MeIntegrationsHomeassistantServices(client: HommikClient, options: PostApiV1MeIntegrationsHomeassistantServicesRequest): Promise<{
    action: {
        createdAt: string;
        entityId: string | null;
        error: string | null;
        finishedAt: string | null;
        id: string;
        integrationId: string | null;
        kind: "refresh" | "switch" | "temperature" | "discover";
        result: {
            automationReady: boolean;
            entities: {
                available: boolean;
                deviceClass: string | null;
                domain: "light" | "switch" | "climate" | "sensor";
                energyKwh: number | null;
                humidityPct: number | null;
                id: string;
                integrationId: string;
                maxC: number | null;
                minC: number | null;
                name: string;
                powerW: number | null;
                stale: boolean;
                state: string;
                targetC: number | null;
                temperatureC: number | null;
                unit: string | null;
                updatedAt: string;
            }[];
            kind: "refresh";
            truncated: boolean;
        } | {
            devices: {
                gen: number | null;
                mac: string | null;
                model: string | null;
                name: string;
                url: string;
            }[];
            kind: "discovery";
        } | {
            entity: {
                available: boolean;
                deviceClass: string | null;
                domain: "light" | "switch" | "climate" | "sensor";
                energyKwh: number | null;
                humidityPct: number | null;
                id: string;
                integrationId: string;
                maxC: number | null;
                minC: number | null;
                name: string;
                powerW: number | null;
                stale: boolean;
                state: string;
                targetC: number | null;
                temperatureC: number | null;
                unit: string | null;
                updatedAt: string;
            };
            kind: "service";
        } | null;
        status: "queued" | "running" | "succeeded" | "failed" | "expired";
    };
    stale: boolean;
    updatedAt: string;
}>;
export type PostApiV1MeIntegrationsHomeassistantServicesResponse = Awaited<ReturnType<typeof postApiV1MeIntegrationsHomeassistantServices>>;
export type PostApiV1MeIntegrationsShellyRequest = Omit<FetchOptions<operations['postApiV1MeIntegrationsShelly']>, 'parseAs'>;
export declare function postApiV1MeIntegrationsShelly(client: HommikClient, options: PostApiV1MeIntegrationsShellyRequest): Promise<{
    action: {
        createdAt: string;
        entityId: string | null;
        error: string | null;
        finishedAt: string | null;
        id: string;
        integrationId: string | null;
        kind: "refresh" | "switch" | "temperature" | "discover";
        result: {
            automationReady: boolean;
            entities: {
                available: boolean;
                deviceClass: string | null;
                domain: "light" | "switch" | "climate" | "sensor";
                energyKwh: number | null;
                humidityPct: number | null;
                id: string;
                integrationId: string;
                maxC: number | null;
                minC: number | null;
                name: string;
                powerW: number | null;
                stale: boolean;
                state: string;
                targetC: number | null;
                temperatureC: number | null;
                unit: string | null;
                updatedAt: string;
            }[];
            kind: "refresh";
            truncated: boolean;
        } | {
            devices: {
                gen: number | null;
                mac: string | null;
                model: string | null;
                name: string;
                url: string;
            }[];
            kind: "discovery";
        } | {
            entity: {
                available: boolean;
                deviceClass: string | null;
                domain: "light" | "switch" | "climate" | "sensor";
                energyKwh: number | null;
                humidityPct: number | null;
                id: string;
                integrationId: string;
                maxC: number | null;
                minC: number | null;
                name: string;
                powerW: number | null;
                stale: boolean;
                state: string;
                targetC: number | null;
                temperatureC: number | null;
                unit: string | null;
                updatedAt: string;
            };
            kind: "service";
        } | null;
        status: "queued" | "running" | "succeeded" | "failed" | "expired";
    };
    integration: {
        automationReady: boolean;
        connected: boolean;
        createdAt: string;
        deviceId: string | null;
        id: string;
        indoorHumidityEntityId: string | null;
        indoorTemperatureEntityId: string | null;
        kind: "homeassistant" | "shelly";
        lastError: string | null;
        lastSuccessAt: string | null;
        name: string;
        transport: "public" | "agent";
        updatedAt: string;
        url: string;
    };
    stale: boolean;
    updatedAt: string;
}>;
export type PostApiV1MeIntegrationsShellyResponse = Awaited<ReturnType<typeof postApiV1MeIntegrationsShelly>>;
export type PostApiV1MeIntegrationsShellyByIdSwitchRequest = Omit<FetchOptions<operations['postApiV1MeIntegrationsShellyByIdSwitch']>, 'parseAs'>;
export declare function postApiV1MeIntegrationsShellyByIdSwitch(client: HommikClient, options: PostApiV1MeIntegrationsShellyByIdSwitchRequest): Promise<{
    action: {
        createdAt: string;
        entityId: string | null;
        error: string | null;
        finishedAt: string | null;
        id: string;
        integrationId: string | null;
        kind: "refresh" | "switch" | "temperature" | "discover";
        result: {
            automationReady: boolean;
            entities: {
                available: boolean;
                deviceClass: string | null;
                domain: "light" | "switch" | "climate" | "sensor";
                energyKwh: number | null;
                humidityPct: number | null;
                id: string;
                integrationId: string;
                maxC: number | null;
                minC: number | null;
                name: string;
                powerW: number | null;
                stale: boolean;
                state: string;
                targetC: number | null;
                temperatureC: number | null;
                unit: string | null;
                updatedAt: string;
            }[];
            kind: "refresh";
            truncated: boolean;
        } | {
            devices: {
                gen: number | null;
                mac: string | null;
                model: string | null;
                name: string;
                url: string;
            }[];
            kind: "discovery";
        } | {
            entity: {
                available: boolean;
                deviceClass: string | null;
                domain: "light" | "switch" | "climate" | "sensor";
                energyKwh: number | null;
                humidityPct: number | null;
                id: string;
                integrationId: string;
                maxC: number | null;
                minC: number | null;
                name: string;
                powerW: number | null;
                stale: boolean;
                state: string;
                targetC: number | null;
                temperatureC: number | null;
                unit: string | null;
                updatedAt: string;
            };
            kind: "service";
        } | null;
        status: "queued" | "running" | "succeeded" | "failed" | "expired";
    };
    stale: boolean;
    updatedAt: string;
}>;
export type PostApiV1MeIntegrationsShellyByIdSwitchResponse = Awaited<ReturnType<typeof postApiV1MeIntegrationsShellyByIdSwitch>>;
export type PostApiV1MeIntegrationsShellyDiscoverRequest = Omit<FetchOptions<operations['postApiV1MeIntegrationsShellyDiscover']>, 'parseAs'>;
export declare function postApiV1MeIntegrationsShellyDiscover(client: HommikClient, options: PostApiV1MeIntegrationsShellyDiscoverRequest): Promise<{
    action: {
        createdAt: string;
        entityId: string | null;
        error: string | null;
        finishedAt: string | null;
        id: string;
        integrationId: string | null;
        kind: "refresh" | "switch" | "temperature" | "discover";
        result: {
            automationReady: boolean;
            entities: {
                available: boolean;
                deviceClass: string | null;
                domain: "light" | "switch" | "climate" | "sensor";
                energyKwh: number | null;
                humidityPct: number | null;
                id: string;
                integrationId: string;
                maxC: number | null;
                minC: number | null;
                name: string;
                powerW: number | null;
                stale: boolean;
                state: string;
                targetC: number | null;
                temperatureC: number | null;
                unit: string | null;
                updatedAt: string;
            }[];
            kind: "refresh";
            truncated: boolean;
        } | {
            devices: {
                gen: number | null;
                mac: string | null;
                model: string | null;
                name: string;
                url: string;
            }[];
            kind: "discovery";
        } | {
            entity: {
                available: boolean;
                deviceClass: string | null;
                domain: "light" | "switch" | "climate" | "sensor";
                energyKwh: number | null;
                humidityPct: number | null;
                id: string;
                integrationId: string;
                maxC: number | null;
                minC: number | null;
                name: string;
                powerW: number | null;
                stale: boolean;
                state: string;
                targetC: number | null;
                temperatureC: number | null;
                unit: string | null;
                updatedAt: string;
            };
            kind: "service";
        } | null;
        status: "queued" | "running" | "succeeded" | "failed" | "expired";
    };
    stale: boolean;
    updatedAt: string;
}>;
export type PostApiV1MeIntegrationsShellyDiscoverResponse = Awaited<ReturnType<typeof postApiV1MeIntegrationsShellyDiscover>>;
export type PostApiV1MeNewsFiltersRequest = Omit<FetchOptions<operations['postApiV1MeNewsFilters']>, 'parseAs'>;
export declare function postApiV1MeNewsFilters(client: HommikClient, options: PostApiV1MeNewsFiltersRequest): Promise<{
    filter: {
        createdAt: string;
        id: string;
        kind: "source" | "category" | "keyword";
        value: string;
    };
}>;
export type PostApiV1MeNewsFiltersResponse = Awaited<ReturnType<typeof postApiV1MeNewsFilters>>;
export type PostApiV1MeNotificationsByIdReadRequest = Omit<FetchOptions<operations['postApiV1MeNotificationsByIdRead']>, 'parseAs'>;
export declare function postApiV1MeNotificationsByIdRead(client: HommikClient, options: PostApiV1MeNotificationsByIdReadRequest): Promise<{
    notification: {
        alertId: string | null;
        body: string;
        createdAt: string;
        data: {
            [x: string]: unknown;
        } | null;
        id: string;
        readAt: string | null;
        ruleId: string | null;
        severity: number | null;
        title: string;
        type: "aurora" | "electricity" | "layer" | "country" | "keyword" | "interconnector" | "price" | "digest" | "automation" | "reminder" | "forecast";
    };
}>;
export type PostApiV1MeNotificationsByIdReadResponse = Awaited<ReturnType<typeof postApiV1MeNotificationsByIdRead>>;
export type PostApiV1MeParcelsRequest = Omit<FetchOptions<operations['postApiV1MeParcels']>, 'parseAs'>;
export declare function postApiV1MeParcels(client: HommikClient, options: PostApiV1MeParcelsRequest): Promise<{
    parcel: {
        carrier: "omniva" | "dpd" | "smartposti";
        createdAt: string;
        householdId: string | null;
        id: string;
        label: string;
        mode: "manual";
        ownerId: string;
        trackingCode: string;
        trackingUrl: string;
    };
    stale: boolean;
    updatedAt: string;
}>;
export type PostApiV1MeParcelsResponse = Awaited<ReturnType<typeof postApiV1MeParcels>>;
export type PostApiV1MePortfolioRequest = Omit<FetchOptions<operations['postApiV1MePortfolio']>, 'parseAs'>;
export declare function postApiV1MePortfolio(client: HommikClient, options: PostApiV1MePortfolioRequest): Promise<{
    holding: {
        boughtAt: string;
        buyPrice: number;
        currency: "EUR" | "USD" | "GBP" | "SEK" | "NOK" | "PLN";
        id: string;
        quantity: number;
        symbol: string;
    };
}>;
export type PostApiV1MePortfolioResponse = Awaited<ReturnType<typeof postApiV1MePortfolio>>;
export type PostApiV1MePushSubscriptionsRequest = Omit<FetchOptions<operations['postApiV1MePushSubscriptions']>, 'parseAs'>;
export declare function postApiV1MePushSubscriptions(client: HommikClient, options: PostApiV1MePushSubscriptionsRequest): Promise<{
    id: string;
}>;
export type PostApiV1MePushSubscriptionsResponse = Awaited<ReturnType<typeof postApiV1MePushSubscriptions>>;
export type PostApiV1MeSavedRequest = Omit<FetchOptions<operations['postApiV1MeSaved']>, 'parseAs'>;
export declare function postApiV1MeSaved(client: HommikClient, options: PostApiV1MeSavedRequest): Promise<undefined>;
export type PostApiV1MeSavedResponse = Awaited<ReturnType<typeof postApiV1MeSaved>>;
export type PostApiV1MeStopsRequest = Omit<FetchOptions<operations['postApiV1MeStops']>, 'parseAs'>;
export declare function postApiV1MeStops(client: HommikClient, options: PostApiV1MeStopsRequest): Promise<undefined>;
export type PostApiV1MeStopsResponse = Awaited<ReturnType<typeof postApiV1MeStops>>;
export type PostApiV1NewsTranslationsRequest = Omit<FetchOptions<operations['postApiV1NewsTranslations']>, 'parseAs'>;
export declare function postApiV1NewsTranslations(client: HommikClient, options: PostApiV1NewsTranslationsRequest): Promise<{
    items: {
        articleId: string;
        available: boolean;
        original: {
            language: string | null;
            summary: string;
            title: string;
        };
        reason: ("FEATURE_DISABLED" | "FLAGS_UNAVAILABLE" | "NOT_CONFIGURED" | "UPSTREAM_UNAVAILABLE" | "MODEL_NOT_INSTALLED" | "UNSUPPORTED_LANGUAGE") | null;
        stale: boolean;
        targetLanguage: "et" | "ru";
        translation: {
            attribution: {
                name: string;
                url: string;
            };
            language: "et" | "ru";
            machineTranslated: true;
            provider: "tartunlp" | "argos";
            summary: string;
            title: string;
        } | null;
        updatedAt: string;
    }[];
    notFound: string[];
    notice: {
        en: string;
        et: string;
        ru: string;
    };
    stale: boolean;
    updatedAt: string;
}>;
export type PostApiV1NewsTranslationsResponse = Awaited<ReturnType<typeof postApiV1NewsTranslations>>;
export type PostApiV1OnboardingCompleteRequest = Omit<FetchOptions<operations['postApiV1OnboardingComplete']>, 'parseAs'>;
export declare function postApiV1OnboardingComplete(client: HommikClient, options?: PostApiV1OnboardingCompleteRequest): Promise<{
    onboarding: {
        completedSteps: ("news" | "markets" | "transport" | "energy" | "features" | "map" | "location" | "display" | "notifications")[];
        currentStep: ("location" | "features" | "news" | "energy" | "markets" | "map" | "transport" | "notifications" | "display") | null;
        guestSessionId: string | null;
        shouldPrompt: boolean;
        skippedSteps: ("news" | "markets" | "transport" | "energy" | "features" | "map" | "location" | "display" | "notifications")[];
        status: "pending" | "in_progress" | "completed" | "skipped";
    };
    preferences: {
        city: {
            id: string;
            lat: number;
            lon: number;
            name: string;
        };
        digestEmailEnabled: boolean;
        display: {
            density: "compact" | "comfortable";
            language: "et" | "en" | "ru";
            narrationVoice: string | null;
            reducedMotion: "system" | "on" | "off";
            theme: "light" | "dark" | "system";
        };
        energy: {
            contract: "spot" | "fixed";
            fixedPriceCentsKwh: number | null;
            fuseAmps: number;
            monthlyConsumptionKwh: number | null;
            operator: string;
            package: string;
            paysForElectricity: boolean;
            phaseCount: 1 | 3;
            sellerMarginCentsKwh: number;
            showVat: true;
        };
        features: {
            enabled: ("electricity" | "digest" | "news" | "weather" | "markets" | "baltic" | "transport" | "signals" | "currency" | "map")[];
            hidden: ("electricity" | "digest" | "news" | "weather" | "markets" | "baltic" | "transport" | "signals" | "currency" | "map")[];
        };
        language: "et" | "en" | "ru";
        layout: ("electricity" | "digest" | "news" | "weather" | "markets" | "baltic" | "transport" | "signals" | "currency" | "map")[];
        location: {
            cityId: string;
            lat: number;
            lon: number;
            timezone: string;
            useGeolocation: boolean;
        };
        map: {
            defaultView: {
                bbox: number[];
                zoom: number;
            };
            layers: ("conflict" | "earthquakes" | "natural" | "disasters" | "wildfires" | "news-events" | "weather-alerts" | "flights" | "ships" | "cables" | "energy")[];
            regionsOfInterest: string[];
        };
        markets: {
            baseCurrency: string;
            presets: string[];
            showCommodities: boolean;
            showCrypto: boolean;
            watchlist: string[];
        };
        news: {
            categories: string[];
            languages: ("et" | "en" | "ru")[];
            mutedCategories: string[];
            mutedKeywords: string[];
            mutedSources: string[];
            regionBalance: number;
            sources: string[];
        };
        notifications: {
            breakingMinImportance: number | null;
            digest: {
                channel: "email" | "push" | "in-app";
                enabled: boolean;
                time: string;
            };
            electricityAboveCents: number | null;
            electricityBelowCents: number | null;
            emailEnabled: boolean;
            quietHours: {
                from: string;
                to: string;
            };
        };
        readingHistoryEnabled: boolean;
        sources: string[];
        topics: ("science" | "health" | "culture" | "world" | "estonia" | "business" | "technology" | "sports")[];
        transport: {
            favouriteStops: string[];
        };
        version: 6;
        watchlist: string[];
    };
    redirectTo: "/";
}>;
export type PostApiV1OnboardingCompleteResponse = Awaited<ReturnType<typeof postApiV1OnboardingComplete>>;
export type PostApiV1OnboardingPreviewRequest = Omit<FetchOptions<operations['postApiV1OnboardingPreview']>, 'parseAs'>;
export declare function postApiV1OnboardingPreview(client: HommikClient, options: PostApiV1OnboardingPreviewRequest): Promise<{
    cacheOnly: true;
    currency: {
        base: "EUR";
        date: string;
        rates: {
            changePct: number;
            code: string;
            rate: number;
        }[];
    } | null;
    electricity: {
        breakdown: {
            balancing: number;
            energy: number;
            excise: number;
            network: number;
            renewable: number;
            sellerMargin: number;
            supplySecurity: number;
            vat: number;
        };
        finalCentsKwh: number;
        from: string;
        networkBand: "day" | "night" | "peak" | "weekend-peak";
        networkPeriod: "day" | "night";
        price: number;
        priceCentsKwh: number;
        priceCentsKwhWithVat: number;
        priceEurMwh: number;
        spotCentsKwh: number;
        to: string;
    } | null;
    enabled: ("electricity" | "digest" | "news" | "weather" | "markets" | "baltic" | "transport" | "signals" | "currency" | "map")[];
    markets: unknown | null;
    news: {
        available: boolean;
        items: {
            category: "economy" | "tech" | "science" | "health" | "crime" | "accident" | "climate" | "culture" | "sport" | "politics" | "elections" | "conflict" | "muu";
            countries: {
                confidence: number;
                iso2: string;
            }[];
            id: string;
            imageUrl: string | null;
            location: {
                lat: number;
                lon: number;
                name: string;
            } | null;
            mentionedCountries: {
                confidence: number;
                iso2: string;
            }[];
            official?: true | undefined;
            primaryCountry: string | null;
            publishedAt: string;
            publishedAtEstimated: boolean;
            region: "ee" | "world";
            saved: boolean;
            source: string;
            sourceName: string;
            storyId: string | null;
            summary: string;
            title: string;
            topic: string | null;
            url: string;
        }[];
    };
    sections: {
        currency: {
            data: string | number | boolean | unknown[] | {
                [x: string]: unknown;
            } | null;
            status: "ok" | "stale";
        } | {
            error: {
                code: string;
                message: string;
            };
            status: "error";
        };
        electricity: {
            data: string | number | boolean | unknown[] | {
                [x: string]: unknown;
            } | null;
            status: "ok" | "stale";
        } | {
            error: {
                code: string;
                message: string;
            };
            status: "error";
        };
        markets: {
            data: string | number | boolean | unknown[] | {
                [x: string]: unknown;
            } | null;
            status: "ok" | "stale";
        } | {
            error: {
                code: string;
                message: string;
            };
            status: "error";
        };
        news: {
            data: string | number | boolean | unknown[] | {
                [x: string]: unknown;
            } | null;
            status: "ok" | "stale";
        } | {
            error: {
                code: string;
                message: string;
            };
            status: "error";
        };
        weather: {
            data: string | number | boolean | unknown[] | {
                [x: string]: unknown;
            } | null;
            status: "ok" | "stale";
        } | {
            error: {
                code: string;
                message: string;
            };
            status: "error";
        };
    };
    stale: boolean;
    updatedAt: string;
    weather: unknown | null;
}>;
export type PostApiV1OnboardingPreviewResponse = Awaited<ReturnType<typeof postApiV1OnboardingPreview>>;
export type PostApiV1OnboardingSkipRequest = Omit<FetchOptions<operations['postApiV1OnboardingSkip']>, 'parseAs'>;
export declare function postApiV1OnboardingSkip(client: HommikClient, options?: PostApiV1OnboardingSkipRequest): Promise<{
    onboarding: {
        completedSteps: ("news" | "markets" | "transport" | "energy" | "features" | "map" | "location" | "display" | "notifications")[];
        currentStep: ("location" | "features" | "news" | "energy" | "markets" | "map" | "transport" | "notifications" | "display") | null;
        guestSessionId: string | null;
        shouldPrompt: boolean;
        skippedSteps: ("news" | "markets" | "transport" | "energy" | "features" | "map" | "location" | "display" | "notifications")[];
        status: "pending" | "in_progress" | "completed" | "skipped";
    };
    preferences: {
        city: {
            id: string;
            lat: number;
            lon: number;
            name: string;
        };
        digestEmailEnabled: boolean;
        display: {
            density: "compact" | "comfortable";
            language: "et" | "en" | "ru";
            narrationVoice: string | null;
            reducedMotion: "system" | "on" | "off";
            theme: "light" | "dark" | "system";
        };
        energy: {
            contract: "spot" | "fixed";
            fixedPriceCentsKwh: number | null;
            fuseAmps: number;
            monthlyConsumptionKwh: number | null;
            operator: string;
            package: string;
            paysForElectricity: boolean;
            phaseCount: 1 | 3;
            sellerMarginCentsKwh: number;
            showVat: true;
        };
        features: {
            enabled: ("electricity" | "digest" | "news" | "weather" | "markets" | "baltic" | "transport" | "signals" | "currency" | "map")[];
            hidden: ("electricity" | "digest" | "news" | "weather" | "markets" | "baltic" | "transport" | "signals" | "currency" | "map")[];
        };
        language: "et" | "en" | "ru";
        layout: ("electricity" | "digest" | "news" | "weather" | "markets" | "baltic" | "transport" | "signals" | "currency" | "map")[];
        location: {
            cityId: string;
            lat: number;
            lon: number;
            timezone: string;
            useGeolocation: boolean;
        };
        map: {
            defaultView: {
                bbox: number[];
                zoom: number;
            };
            layers: ("conflict" | "earthquakes" | "natural" | "disasters" | "wildfires" | "news-events" | "weather-alerts" | "flights" | "ships" | "cables" | "energy")[];
            regionsOfInterest: string[];
        };
        markets: {
            baseCurrency: string;
            presets: string[];
            showCommodities: boolean;
            showCrypto: boolean;
            watchlist: string[];
        };
        news: {
            categories: string[];
            languages: ("et" | "en" | "ru")[];
            mutedCategories: string[];
            mutedKeywords: string[];
            mutedSources: string[];
            regionBalance: number;
            sources: string[];
        };
        notifications: {
            breakingMinImportance: number | null;
            digest: {
                channel: "email" | "push" | "in-app";
                enabled: boolean;
                time: string;
            };
            electricityAboveCents: number | null;
            electricityBelowCents: number | null;
            emailEnabled: boolean;
            quietHours: {
                from: string;
                to: string;
            };
        };
        readingHistoryEnabled: boolean;
        sources: string[];
        topics: ("science" | "health" | "culture" | "world" | "estonia" | "business" | "technology" | "sports")[];
        transport: {
            favouriteStops: string[];
        };
        version: 6;
        watchlist: string[];
    };
    redirectTo: "/";
}>;
export type PostApiV1OnboardingSkipResponse = Awaited<ReturnType<typeof postApiV1OnboardingSkip>>;
export type PutApiV1AdminCuratedStoriesByStoryIdRequest = Omit<FetchOptions<operations['putApiV1AdminCuratedStoriesByStoryId']>, 'parseAs'>;
export declare function putApiV1AdminCuratedStoriesByStoryId(client: HommikClient, options: PutApiV1AdminCuratedStoriesByStoryIdRequest): Promise<{
    curation: {
        createdAt: string;
        expiresAt: string;
        mode: "pin" | "hide";
        priority: number;
        storyId: string;
        updatedAt: string;
    };
    stale: boolean;
    updatedAt: string;
}>;
export type PutApiV1AdminCuratedStoriesByStoryIdResponse = Awaited<ReturnType<typeof putApiV1AdminCuratedStoriesByStoryId>>;
export type PutApiV1AdminFeatureFlagsByIdRequest = Omit<FetchOptions<operations['putApiV1AdminFeatureFlagsById']>, 'parseAs'>;
export declare function putApiV1AdminFeatureFlagsById(client: HommikClient, options: PutApiV1AdminFeatureFlagsByIdRequest): Promise<{
    flag: {
        createdAt: string;
        enabled: boolean;
        environment: string;
        id: string;
        key: string;
        revision: number;
        rolloutPercent: number;
        scopeId: string | null;
        scopeType: "global" | "org" | "user" | "device";
        updatedAt: string;
    };
    stale: boolean;
    updatedAt: string;
}>;
export type PutApiV1AdminFeatureFlagsByIdResponse = Awaited<ReturnType<typeof putApiV1AdminFeatureFlagsById>>;
export type PutApiV1AdminFeedbackByIdLabelRequest = Omit<FetchOptions<operations['putApiV1AdminFeedbackByIdLabel']>, 'parseAs'>;
export declare function putApiV1AdminFeedbackByIdLabel(client: HommikClient, options: PutApiV1AdminFeedbackByIdLabelRequest): Promise<{
    example: {
        articleId: string;
        category: ("economy" | "tech" | "science" | "health" | "crime" | "accident" | "climate" | "culture" | "sport" | "politics" | "elections" | "conflict" | "muu") | null;
        contentHash: string;
        countryIso2: string | null;
        createdAt: string;
        current: boolean;
        feedbackId: string;
        id: string;
        kind: "category" | "location";
        language: string;
        location: {
            lat: number;
            lon: number;
            name: string;
        } | null;
        summary: string;
        title: string;
        updatedAt: string;
    } | null;
    stale: boolean;
    updatedAt: string;
}>;
export type PutApiV1AdminFeedbackByIdLabelResponse = Awaited<ReturnType<typeof putApiV1AdminFeedbackByIdLabel>>;
export type PutApiV1DevicesByIdDisplaySettingsRequest = Omit<FetchOptions<operations['putApiV1DevicesByIdDisplaySettings']>, 'parseAs'>;
export declare function putApiV1DevicesByIdDisplaySettings(client: HommikClient, options: PutApiV1DevicesByIdDisplaySettingsRequest): Promise<{
    burnInProtection: boolean;
    dayBrightness: number;
    fixedZones: {
        bottom: "ticker" | "none";
        top: "clock-weather-electricity";
    };
    idleReturnSec: number;
    nightMode: {
        behaviour: "dim" | "clock-only" | "off";
        brightness: number;
        enabled: boolean;
        from: string;
        to: string;
    };
    orientation: "portrait" | "landscape";
    performance: "auto" | "full" | "lite";
    revision: number;
    rotationDegrees: 0 | 90 | 180 | 270;
    sceneOrder: "smart" | "fixed";
    scenes: {
        durationSec: number;
        enabled: boolean;
        type: "news" | "weather" | "electricity" | "electricity-week" | "markets" | "world-event" | "baltic" | "transport" | "calendar" | "digest" | "signals";
    }[];
    screenSize: {
        diagonalInch: number | null;
        heightPx: number;
        widthPx: number;
    };
    updatedAt: string;
}>;
export type PutApiV1DevicesByIdDisplaySettingsResponse = Awaited<ReturnType<typeof putApiV1DevicesByIdDisplaySettings>>;
export type PutApiV1HouseholdsByIdDevicesByDeviceIdRequest = Omit<FetchOptions<operations['putApiV1HouseholdsByIdDevicesByDeviceId']>, 'parseAs'>;
export declare function putApiV1HouseholdsByIdDevicesByDeviceId(client: HommikClient, options: PutApiV1HouseholdsByIdDevicesByDeviceIdRequest): Promise<{
    household: {
        createdAt: string;
        id: string;
        name: string;
        ownerId: string;
        role: "owner" | "member";
        updatedAt: string;
    };
    stale: boolean;
    updatedAt: string;
}>;
export type PutApiV1HouseholdsByIdDevicesByDeviceIdResponse = Awaited<ReturnType<typeof putApiV1HouseholdsByIdDevicesByDeviceId>>;
export type PutApiV1MeAlertRulesRequest = Omit<FetchOptions<operations['putApiV1MeAlertRules']>, 'parseAs'>;
export declare function putApiV1MeAlertRules(client: HommikClient, options: PutApiV1MeAlertRulesRequest): Promise<{
    rule: {
        createdAt: string;
        enabled: boolean;
        id: string;
        lastEvaluatedAt: string | null;
        minSeverity: number;
        params: {
            [x: string]: unknown;
        };
        type: "aurora" | "layer" | "country" | "keyword" | "interconnector" | "electricity" | "price";
        updatedAt: string;
    };
}>;
export type PutApiV1MeAlertRulesResponse = Awaited<ReturnType<typeof putApiV1MeAlertRules>>;
export type PutApiV1MeAlertRulesByIdRequest = Omit<FetchOptions<operations['putApiV1MeAlertRulesById']>, 'parseAs'>;
export declare function putApiV1MeAlertRulesById(client: HommikClient, options: PutApiV1MeAlertRulesByIdRequest): Promise<{
    rule: {
        createdAt: string;
        enabled: boolean;
        id: string;
        lastEvaluatedAt: string | null;
        minSeverity: number;
        params: {
            [x: string]: unknown;
        };
        type: "aurora" | "layer" | "country" | "keyword" | "interconnector" | "electricity" | "price";
        updatedAt: string;
    };
}>;
export type PutApiV1MeAlertRulesByIdResponse = Awaited<ReturnType<typeof putApiV1MeAlertRulesById>>;
export type PutApiV1MeAnalyticsSettingsRequest = Omit<FetchOptions<operations['putApiV1MeAnalyticsSettings']>, 'parseAs'>;
export declare function putApiV1MeAnalyticsSettings(client: HommikClient, options: PutApiV1MeAnalyticsSettingsRequest): Promise<{
    available: boolean;
    enabled: boolean;
    notice: {
        en: string;
        et: string;
        ru: string;
    };
    reason: ("CONSENT_REQUIRED" | "FEATURE_DISABLED" | "FLAGS_UNAVAILABLE") | null;
    stale: boolean;
    updatedAt: string;
}>;
export type PutApiV1MeAnalyticsSettingsResponse = Awaited<ReturnType<typeof putApiV1MeAnalyticsSettings>>;
export type PutApiV1MeEmailSettingsRequest = Omit<FetchOptions<operations['putApiV1MeEmailSettings']>, 'parseAs'>;
export declare function putApiV1MeEmailSettings(client: HommikClient, options: PutApiV1MeEmailSettingsRequest): Promise<{
    available: boolean;
    categories: {
        alerts: boolean;
        digest: boolean;
        invites: boolean;
        weeklyRecap: boolean;
    };
    notice: {
        en: string;
        et: string;
        ru: string;
    };
    reason: ("NOT_CONFIGURED" | "FEATURE_DISABLED" | "FLAGS_UNAVAILABLE" | "HARD_BOUNCE" | "COMPLAINT") | null;
    stale: boolean;
    suppressed: boolean;
    updatedAt: string;
}>;
export type PutApiV1MeEmailSettingsResponse = Awaited<ReturnType<typeof putApiV1MeEmailSettings>>;
export type PutApiV1MeEnergySettingsRequest = Omit<FetchOptions<operations['putApiV1MeEnergySettings']>, 'parseAs'>;
export declare function putApiV1MeEnergySettings(client: HommikClient, options: PutApiV1MeEnergySettingsRequest): Promise<{
    contract: "spot" | "fixed";
    fixedPriceCentsKwh: number | null;
    fuseAmps: number;
    monthlyConsumptionKwh: number | null;
    operator: string;
    package: string;
    phaseCount: 1 | 3;
    sellerMarginCentsKwh: number;
    showVat: true;
}>;
export type PutApiV1MeEnergySettingsResponse = Awaited<ReturnType<typeof putApiV1MeEnergySettings>>;
export type PutApiV1MeForecastSettingsRequest = Omit<FetchOptions<operations['putApiV1MeForecastSettings']>, 'parseAs'>;
export declare function putApiV1MeForecastSettings(client: HommikClient, options: PutApiV1MeForecastSettingsRequest): Promise<{
    settings: {
        minChangeCentsKwh: number;
        minChangePercent: number;
        notifyChanges: boolean;
    };
    stale: boolean;
    updatedAt: string;
}>;
export type PutApiV1MeForecastSettingsResponse = Awaited<ReturnType<typeof putApiV1MeForecastSettings>>;
export type PutApiV1MeIntegrationsHomeassistantRequest = Omit<FetchOptions<operations['putApiV1MeIntegrationsHomeassistant']>, 'parseAs'>;
export declare function putApiV1MeIntegrationsHomeassistant(client: HommikClient, options: PutApiV1MeIntegrationsHomeassistantRequest): Promise<{
    action: {
        createdAt: string;
        entityId: string | null;
        error: string | null;
        finishedAt: string | null;
        id: string;
        integrationId: string | null;
        kind: "refresh" | "switch" | "temperature" | "discover";
        result: {
            automationReady: boolean;
            entities: {
                available: boolean;
                deviceClass: string | null;
                domain: "light" | "switch" | "climate" | "sensor";
                energyKwh: number | null;
                humidityPct: number | null;
                id: string;
                integrationId: string;
                maxC: number | null;
                minC: number | null;
                name: string;
                powerW: number | null;
                stale: boolean;
                state: string;
                targetC: number | null;
                temperatureC: number | null;
                unit: string | null;
                updatedAt: string;
            }[];
            kind: "refresh";
            truncated: boolean;
        } | {
            devices: {
                gen: number | null;
                mac: string | null;
                model: string | null;
                name: string;
                url: string;
            }[];
            kind: "discovery";
        } | {
            entity: {
                available: boolean;
                deviceClass: string | null;
                domain: "light" | "switch" | "climate" | "sensor";
                energyKwh: number | null;
                humidityPct: number | null;
                id: string;
                integrationId: string;
                maxC: number | null;
                minC: number | null;
                name: string;
                powerW: number | null;
                stale: boolean;
                state: string;
                targetC: number | null;
                temperatureC: number | null;
                unit: string | null;
                updatedAt: string;
            };
            kind: "service";
        } | null;
        status: "queued" | "running" | "succeeded" | "failed" | "expired";
    };
    integration: {
        automationReady: boolean;
        connected: boolean;
        createdAt: string;
        deviceId: string | null;
        id: string;
        indoorHumidityEntityId: string | null;
        indoorTemperatureEntityId: string | null;
        kind: "homeassistant" | "shelly";
        lastError: string | null;
        lastSuccessAt: string | null;
        name: string;
        transport: "public" | "agent";
        updatedAt: string;
        url: string;
    };
    stale: boolean;
    updatedAt: string;
}>;
export type PutApiV1MeIntegrationsHomeassistantResponse = Awaited<ReturnType<typeof putApiV1MeIntegrationsHomeassistant>>;
export type PutApiV1MePortfolioByIdRequest = Omit<FetchOptions<operations['putApiV1MePortfolioById']>, 'parseAs'>;
export declare function putApiV1MePortfolioById(client: HommikClient, options: PutApiV1MePortfolioByIdRequest): Promise<{
    holding: {
        boughtAt: string;
        buyPrice: number;
        currency: "EUR" | "USD" | "GBP" | "SEK" | "NOK" | "PLN";
        id: string;
        quantity: number;
        symbol: string;
    };
}>;
export type PutApiV1MePortfolioByIdResponse = Awaited<ReturnType<typeof putApiV1MePortfolioById>>;
export type PutApiV1MePreferencesRequest = Omit<FetchOptions<operations['putApiV1MePreferences']>, 'parseAs'>;
export declare function putApiV1MePreferences(client: HommikClient, options: PutApiV1MePreferencesRequest): Promise<{
    city: {
        id: string;
        lat: number;
        lon: number;
        name: string;
    };
    digestEmailEnabled: boolean;
    display: {
        density: "compact" | "comfortable";
        language: "et" | "en" | "ru";
        narrationVoice: string | null;
        reducedMotion: "system" | "on" | "off";
        theme: "light" | "dark" | "system";
    };
    energy: {
        contract: "spot" | "fixed";
        fixedPriceCentsKwh: number | null;
        fuseAmps: number;
        monthlyConsumptionKwh: number | null;
        operator: string;
        package: string;
        paysForElectricity: boolean;
        phaseCount: 1 | 3;
        sellerMarginCentsKwh: number;
        showVat: true;
    };
    features: {
        enabled: ("electricity" | "digest" | "news" | "weather" | "markets" | "baltic" | "transport" | "signals" | "currency" | "map")[];
        hidden: ("electricity" | "digest" | "news" | "weather" | "markets" | "baltic" | "transport" | "signals" | "currency" | "map")[];
    };
    language: "et" | "en" | "ru";
    layout: ("electricity" | "digest" | "news" | "weather" | "markets" | "baltic" | "transport" | "signals" | "currency" | "map")[];
    location: {
        cityId: string;
        lat: number;
        lon: number;
        timezone: string;
        useGeolocation: boolean;
    };
    map: {
        defaultView: {
            bbox: number[];
            zoom: number;
        };
        layers: ("conflict" | "earthquakes" | "natural" | "disasters" | "wildfires" | "news-events" | "weather-alerts" | "flights" | "ships" | "cables" | "energy")[];
        regionsOfInterest: string[];
    };
    markets: {
        baseCurrency: string;
        presets: string[];
        showCommodities: boolean;
        showCrypto: boolean;
        watchlist: string[];
    };
    news: {
        categories: string[];
        languages: ("et" | "en" | "ru")[];
        mutedCategories: string[];
        mutedKeywords: string[];
        mutedSources: string[];
        regionBalance: number;
        sources: string[];
    };
    notifications: {
        breakingMinImportance: number | null;
        digest: {
            channel: "email" | "push" | "in-app";
            enabled: boolean;
            time: string;
        };
        electricityAboveCents: number | null;
        electricityBelowCents: number | null;
        emailEnabled: boolean;
        quietHours: {
            from: string;
            to: string;
        };
    };
    readingHistoryEnabled: boolean;
    sources: string[];
    topics: ("science" | "health" | "culture" | "world" | "estonia" | "business" | "technology" | "sports")[];
    transport: {
        favouriteStops: string[];
    };
    version: 6;
    watchlist: string[];
}>;
export type PutApiV1MePreferencesResponse = Awaited<ReturnType<typeof putApiV1MePreferences>>;
export type PutApiV1MePushSettingsRequest = Omit<FetchOptions<operations['putApiV1MePushSettings']>, 'parseAs'>;
export declare function putApiV1MePushSettings(client: HommikClient, options: PutApiV1MePushSettingsRequest): Promise<{
    available: boolean;
    categories: {
        automation: boolean;
        calendar: boolean;
        digest: boolean;
        electricity: boolean;
        forecast: boolean;
        household: boolean;
        system: boolean;
        transport: boolean;
        world: boolean;
    };
    notice: {
        en: string;
        et: string;
        ru: string;
    };
    quietHours: {
        from: string;
        to: string;
    };
    reason: ("NOT_CONFIGURED" | "FEATURE_DISABLED" | "FLAGS_UNAVAILABLE") | null;
    stale: boolean;
    timezone: string;
    updatedAt: string;
    vapidPublicKey: string | null;
}>;
export type PutApiV1MePushSettingsResponse = Awaited<ReturnType<typeof putApiV1MePushSettings>>;
export type PutApiV1OnboardingStepsByStepIdRequest = Omit<FetchOptions<operations['putApiV1OnboardingStepsByStepId']>, 'parseAs'>;
export declare function putApiV1OnboardingStepsByStepId(client: HommikClient, options: PutApiV1OnboardingStepsByStepIdRequest): Promise<{
    nextStep: ("location" | "features" | "news" | "energy" | "markets" | "map" | "transport" | "notifications" | "display") | null;
    onboarding: {
        completedSteps: ("news" | "markets" | "transport" | "energy" | "features" | "map" | "location" | "display" | "notifications")[];
        currentStep: ("location" | "features" | "news" | "energy" | "markets" | "map" | "transport" | "notifications" | "display") | null;
        guestSessionId: string | null;
        shouldPrompt: boolean;
        skippedSteps: ("news" | "markets" | "transport" | "energy" | "features" | "map" | "location" | "display" | "notifications")[];
        status: "pending" | "in_progress" | "completed" | "skipped";
    };
    preferences: {
        city: {
            id: string;
            lat: number;
            lon: number;
            name: string;
        };
        digestEmailEnabled: boolean;
        display: {
            density: "compact" | "comfortable";
            language: "et" | "en" | "ru";
            narrationVoice: string | null;
            reducedMotion: "system" | "on" | "off";
            theme: "light" | "dark" | "system";
        };
        energy: {
            contract: "spot" | "fixed";
            fixedPriceCentsKwh: number | null;
            fuseAmps: number;
            monthlyConsumptionKwh: number | null;
            operator: string;
            package: string;
            paysForElectricity: boolean;
            phaseCount: 1 | 3;
            sellerMarginCentsKwh: number;
            showVat: true;
        };
        features: {
            enabled: ("electricity" | "digest" | "news" | "weather" | "markets" | "baltic" | "transport" | "signals" | "currency" | "map")[];
            hidden: ("electricity" | "digest" | "news" | "weather" | "markets" | "baltic" | "transport" | "signals" | "currency" | "map")[];
        };
        language: "et" | "en" | "ru";
        layout: ("electricity" | "digest" | "news" | "weather" | "markets" | "baltic" | "transport" | "signals" | "currency" | "map")[];
        location: {
            cityId: string;
            lat: number;
            lon: number;
            timezone: string;
            useGeolocation: boolean;
        };
        map: {
            defaultView: {
                bbox: number[];
                zoom: number;
            };
            layers: ("conflict" | "earthquakes" | "natural" | "disasters" | "wildfires" | "news-events" | "weather-alerts" | "flights" | "ships" | "cables" | "energy")[];
            regionsOfInterest: string[];
        };
        markets: {
            baseCurrency: string;
            presets: string[];
            showCommodities: boolean;
            showCrypto: boolean;
            watchlist: string[];
        };
        news: {
            categories: string[];
            languages: ("et" | "en" | "ru")[];
            mutedCategories: string[];
            mutedKeywords: string[];
            mutedSources: string[];
            regionBalance: number;
            sources: string[];
        };
        notifications: {
            breakingMinImportance: number | null;
            digest: {
                channel: "email" | "push" | "in-app";
                enabled: boolean;
                time: string;
            };
            electricityAboveCents: number | null;
            electricityBelowCents: number | null;
            emailEnabled: boolean;
            quietHours: {
                from: string;
                to: string;
            };
        };
        readingHistoryEnabled: boolean;
        sources: string[];
        topics: ("science" | "health" | "culture" | "world" | "estonia" | "business" | "technology" | "sports")[];
        transport: {
            favouriteStops: string[];
        };
        version: 6;
        watchlist: string[];
    };
}>;
export type PutApiV1OnboardingStepsByStepIdResponse = Awaited<ReturnType<typeof putApiV1OnboardingStepsByStepId>>;
