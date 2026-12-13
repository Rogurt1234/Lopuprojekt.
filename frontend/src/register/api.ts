import {
  getApiV1OnboardingDraftsByIdGeoReverse,
  getApiV1OnboardingDraftsByIdGeoSearch,
  getApiV1OnboardingDraftsByIdPreview,
  postApiV1OnboardingDrafts,
  postApiV1OnboardingDraftsByIdCalendarsTest,
  putApiV1MeClockSettings,
  putApiV1MePreferences,
  putApiV1OnboardingDraftsByIdStepsByStep,
} from '@hommik/api-client';
import type { ClockSettings } from '../clock/Clock';
import { hommik as c } from '../api/client';
import type { StopSource } from '../stops/api';

/**
 * Registration drafts (contract v45): the wall is built before the account exists. Every call carries the draft's own
 * token (`X-Hommik-Draft-Token`), which authorises only this draft's preview operations.
 */
export type Draft = { draftId: string; draftToken: string };
export type DraftStep = 'location' | 'news' | 'energy' | 'transport' | 'display' | 'calendar';
export type StepBody = NonNullable<Parameters<typeof putApiV1OnboardingDraftsByIdStepsByStep>[1]>['body'];
export type StepData = Extract<StepBody, { action: 'completed' }>['data'];
export type CalendarTestBody = NonNullable<Parameters<typeof postApiV1OnboardingDraftsByIdCalendarsTest>[1]>['body'];

const auth = (draft: Draft) => ({ header: { 'X-Hommik-Draft-Token': draft.draftToken } });

export const draftApi = {
  create: () => postApiV1OnboardingDrafts(c, { body: {} }),
  step: (draft: Draft, step: DraftStep, body: StepBody) =>
    putApiV1OnboardingDraftsByIdStepsByStep(c, { params: { path: { id: draft.draftId, step }, ...auth(draft) }, body }),
  preview: (draft: Draft, layout: 'portrait' | 'landscape', signal?: AbortSignal) =>
    getApiV1OnboardingDraftsByIdPreview(c, { params: { path: { id: draft.draftId }, query: { layout }, ...auth(draft) }, signal }),
  reverse: (draft: Draft, lat: number, lon: number) =>
    getApiV1OnboardingDraftsByIdGeoReverse(c, { params: { path: { id: draft.draftId }, query: { lat, lon }, ...auth(draft) } }),
  testCalendar: (draft: Draft, body: CalendarTestBody) =>
    postApiV1OnboardingDraftsByIdCalendarsTest(c, { params: { path: { id: draft.draftId }, ...auth(draft) }, body }),
};

/**
 * Answers the draft cannot hold yet, saved once the account exists: the clock style (backend request D6) and the news
 * topics with the Estonia/world balance (the draft's news step needs the source list, which needs an account: D15).
 */
export const afterAccount = {
  clockStyle: (style: ClockSettings['style']) => putApiV1MeClockSettings(c, { body: { style } }),
  news: (categories: string[], regionBalance: number) => putApiV1MePreferences(c, { body: { news: { categories, regionBalance } } }),
};

/** The stop picker during registration: draft search only (backend request D14 asks for the map's stops too). */
export const draftStopSource = (draft: Draft): StopSource => ({
  id: `draft:${draft.draftId}`,
  search: (q, signal) => getApiV1OnboardingDraftsByIdGeoSearch(c, { params: { path: { id: draft.draftId }, query: { q }, ...auth(draft) }, signal }),
  viewport: null,
  detail: null,
  nearby: null,
});
