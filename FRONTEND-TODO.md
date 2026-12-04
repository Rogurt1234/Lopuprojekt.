# Hommik v28 frontend work

Demo/test environment, P0: run the isolated seed and persistent `dev:mock -- --demo` runtime described in [DEMO.md](DEMO.md). Five logins cover a three-person family, a single person and an organisation administrator. Use generated `useGetApiV1DemoCatalog` for a development-only preview gallery. Every module is read-only and `actionable:false`; actual product navigation must keep using `/capabilities` and its localized unavailable reasons. The catalogue includes generated abstract photos and every defined parcel-status preview. Real parcel endpoints still return manual bookmarks. Test private snapshot ownership,401 without a demo session,404 outside demo mode and site-admin separation. Scenario headers, time travel and the N-device simulator remain pending backend increments; do not build controls against the preparation draft yet. No frontend code was changed by this backend increment.

Six-language data presentation, P0: send params.query.lang on V2 hooks/functions and use the returned Resource.locale. Read selected labels from localized.name/description/message/billHint on bound catalogue/map/tariff/holiday objects, weather.current/hourly/daily localized.description, country profile.localized currency/language code-name sets, and forecast days[].localized.text. The525-key canonical /catalog/i18n has identical coverage in et/en/ru/lv/lt/fi. Treat null custom translations as unavailable text; any original-language fallback must be explicit. Preserve original publisher/user text and attribution. Test Finnish capital weather, Latvian/ Lithuanian catalogue labels, null custom labels, mixed official/forecast uncertainty, a negative price and a mixed digest/weather device feed. Narration uses contentLanguage=et independently of UI lang. No UI source was edited.

Use HommikApiError.code/status/message/details/retryAfter/requestId for failures. Its generated info.recovery distinguishes input/auth/access/refresh/wait/configuration/report actions. httpErrors and ServerErrorCode expose the complete242-code OpenAPI catalogue; [ERRORS.md](backend/ERRORS.md) lists meanings/statuses. Display the server's localized message, keep mutation retries explicit, and include only the request id when asking for diagnostics. Currency symbols and operational log markers are not HTTP error codes.

Canonical V2 hooks now accept params.query.tz with a named IANA timezone. The server resolves saved user/device-owner/guest timezone when omitted and returns it in the envelope. Shared "today" reads use that calendar, including23/25-hour DST days; network tariff bands and persistent plans retain their own documented timezone. Default hooks preserve their existing query types. Test a Kiritimati midnight, Tallinn DST boundaries, an invalid offset and the inherited device-owner timezone. No browser clock spoofing is needed for timezone selection.

Canonical API support is implemented. Existing generated hooks retain their current response DTOs. V2-suffixed functions/hooks opt into the Resource envelope and explicit money/currency/VAT units; use slot.final.amount for canonical all-in electricity. V2 response helpers keep application/json input bodies. Additive Money-suffixed helpers use the declared canonical input media type and pin both headers. Scoped cursor pages, typed aggregate statuses, six-language presentation and capabilities are available. See the input/capability handoffs below. No owner UI files have been edited for this migration.

## API contract tooling — frontend readiness, P0

Live data, P0: useStream({query,enabled}) and useStreamEvent(stream,'price.tick'|'event.updated'|...,handler) from @hommik/api-client/react provide typed events and a connection-status snapshot. enabled:false makes no connection; handler updates keep the existing connection. The adapter refreshes active snapshots after fresh handshake/expired history. Show reconnecting/error states, stop on auth/unpairing and keep each checkpoint with its exact account/viewport. Core consumers use createHommikStream with onResync; unsubscribe/close on teardown. Checkpoints never belong in shared/global storage. All21 event payloads are generated; unknown names fail TypeScript. No owner UI source was edited.

Shared client, P0: install/build @hommik/api-client from packages/api-client, use its typed operation functions and @hommik/api-client/react hooks, and wrap the existing TanStack provider's children in HommikProvider. useNews/useElectricity/useWeather and full generated per-operation hooks infer DTOs and request parameters. Use skipToken while required ids are unavailable. Keep one stable client per authentication context and call changeAuthentication/rotateScope for external cookie/device-token changes. The provider clears scoped queries/mutations; do not persist private query data. See packages/api-client/README.md for installation, peer deduplication, polling and typed error handling. Use the typed SSE lifecycle described above. No frontend files were edited.

Use GET /api/openapi.json or backend/openapi.json as the machine-readable contract. All323 owned operations have stable operationIds and validated examples; x-hommik-sse lists all21 event types with component payload schemas, audience and replay behavior. Examples contain development values and fixed timestamps; obtain current ids/tokens and fresh event times for real writes. Handle typed cold-upstream errors while real caches populate. The generated shared client/hooks are available; scenario support remains in the next readiness phase. No UI source was edited for this tooling step.

News, digest and globe freshness, P0: GET /news/stories and GET /events now read stored projections; repeatedly fetching them does not launch clustering. Render updatedAt and stale, including an empty stale list while the initial producer has not completed. Background startup/ingestion jobs publish new snapshots. Device/feed/digest sections retain their independent states. No refresh button should trigger an administrative job. Mixed real/fixture projections are omitted in real mode, including their cached map/digest references. This is a backend availability/provenance fix; no owner UI source was edited.

## Classifier review and accuracy — Phase2.7, P1

- Admin/feedback: keep using the existing report-label endpoint with the stored article id. Review both mistaken reports and reports where the existing category/country was correct; the latter supply held-out controls. Private comments are not training text. No raw-data/model upload form is provided.
- Admin/classifiers: GET /admin/classifiers/status shows separate category/location availability, current version, sample counts, notices and weekly schedule. Insufficient data/controls means static rules continue. Respect stale snapshots and independent flag states; missing metrics stay unavailable.
- Accuracy history: GET /admin/classifiers/accuracy with kind/date/cursor filters shows denominators, baseline/candidate accuracy, changed/corrected/regressed counts and deployment decision. Label these as reviewed-feedback metrics, never general-news accuracy or outlet/party ratings. Location measures primary-country correctness, not a city/geolocation accuracy claim.
- Evaluate/train controls: POST /admin/classifiers/retrain defaults to {mode:"evaluate"}; poll existing admin job-request/history routes. Evaluate does not activate. Explicit train can activate only after the backend gates pass. Render localized reasonText/decisionText and keep optional failures separate from working news. No device UI/agent change is needed.

Admin/jobs, P1: existing JobRun.error may contain PRISMA_Pnnnn for a verified database-engine failure, alongside existing application codes/JOB_FAILED. Render it as escaped diagnostic text; retain a localized generic failure explanation and retry status. No SQL, raw database message or user value is returned. Endpoints and response fields are unchanged.

## Ranking evaluation — Phase2.6, P1

- News/display source preferences: canonical language editions share the publisher diversity cap; filtered views may have fewer items when no eligible alternative exists. Existing GET /news and show-less routes keep their shapes. Do not promise measured engagement improvement: the offline report separates fixture quality, observed aggregate counts and unavailable historical-slate replay. Expired policy cursors should restart pagination through the existing cursor-error flow. No evaluation upload or tracking UI is added.

## Official publishers — Phase2.5, P1

- News/source picker, article cards, read-later and display scenes: render the optional official:true marker as “Ametlik allikas” / “Official source” / “Официальный источник”. Missing stays unmarked; preserve prior Article/scene handling and hashes. The marker identifies the public authority publishing the item and is not a trust score or emergency alarm.
- Web sources/about/settings: GET /reference/official-sources shows verified government/Health feeds, verification-time newest-publication snapshots and separate live fetch dates, attribution and optional-source availability. PPA/Rescue stay unavailable until a working RSS source is verified; do not make up their headlines or substitute website scraping. The initial Health snapshot led with19November; later ingestion received a4December article. Use actual Article.publishedAt for news dates and keep the catalogue's verification snapshot distinct.
- An ingestion pause stops future fetches while existing public articles remain readable under normal news/curation rules. Show paused/unverified/unavailable states and stale/as-of metadata without blocking other panels. Do not display raw implementation errors. Keep publisher/original links; commercial rights review belongs in the owner/admin launch checklist.

## Multi-source RSS sentence selection — Phase2.4, P1

- Story detail, globe drawer and digest cards: GET /news/stories/:id/summary. Render2–3 exact source sentences with each original outlet name, source language, URL and article id. Keep the localized extraction/cross-language-limit notice; never label this verified truth, generated prose or a source reliability judgement. Source quotations can retain et/en/ru or another original language.
- Display detail: agent7.2.9 own-device POST /devices/:id/story-summary with captured generation and {storyId}. Drop late ownership responses; no offline success/replay is promised. No UI code is supplied by the backend.
- Handle insufficient-outlet/text states without inventing a summary. Conservative headline matching can deliberately return insufficient text for broad topic clusters or headlines in different languages; show the original coverage/headline links. Render stale/as-of and selectionTruncated transparently, plus feature503, missing/hidden404 and capacity503 states. These metadata states must not block other dashboard panels. Do not silently translate a quotation or change its attribution/UTF-16 source offsets.

## Story/event coverage comparison — Phase2.3, P1

- Story detail, globe-event drawer and digest story cards: GET /news/stories/:id/coverage. Show source columns with their original headlines/links and the earliest stored publication/observation times. Preserve the estimated-time marker and explicit dataset-time notice. Do not label an outlet fastest, independent, unbiased or more reliable from these counts.
- Display detail uses the own-device POST /devices/:id/coverage through agent7.2.8 with captured generation; clear in-flight state on transfer. No offline submission/cache replay is implied.
- Render disjoint geographic counts: Estonia, other Europe, Americas, Asia, Africa, Oceania, Antarctica, unknown. Geography describes recorded publisher location, not the event, audience or political position. Show unknown rather than guessing; keep edition names and headlinesTruncated. Different-language editions of one canonical outlet count once.
- Show original publisher attribution/link and the response's mledoze/countries ODbL credit/licence/data URL. GET /reference/coverage-regions is the public derived lookup. Handle stale/as-of data, feature503s, missing/hidden404s and large-cluster capacity errors without blocking the rest of the dashboard. No rating colours or political scores.

## Estonian narration — Phase2.2, P1

- Credit hosted audio to TartuNLP, University of Tartu, linked to https://tartunlp.ai/. The health source entry tartunlp-tts exposes its attribution/license URL. Browser speech has its own engine attribution; fallback.available is server permission, and the frontend must still detect an installed suitable voice.
- Event briefing and morning digest: GET /events/:id/briefing/audio?lang=et or authenticated GET /me/digest/today/audio?lang=et. Poll while AUDIO_PENDING; play only after an explicit user gesture. Never block rendering on audio. Ready audio is a first-party WAV URL; show source text/references, synthetic-speech notice and stale timestamp. Digest hosted audio includes public headlines only; private calendar/household/portfolio/weather/energy content stays out of that request. Quotes can retain their original language.
- Display player uses agent7.2.7 POST /devices/:id/narration with captured generation and the same-origin protected asset proxy. Clear old responses on transfer; no offline audio success is fabricated. This backend does not play a speaker or alter quiet hours.
- Honor the separate browser fallback flag and feature/provider states. LICENSE_REQUIRED is a deployment state; do not expose approval secrets or imply that a key grants rights. Browser speech requires a suitable et-EE voice and user/device sound consent; disclose whether the chosen engine is local/networked. Render a text-only state when no voice exists. Do not silently narrate personal data or autoplay alerts. Show genuine fixture examples only in dev:mock.

## Machine-translated headlines and RSS summaries — Phase2.1, P1

- Display scenes use POST `/devices/:id/translations` through agent7.2.6, with the captured generation header and the same batch body. Clear old results on ownership changes and keep original feed text while offline. Device credentials do not gain broader news/account access.

- World/news/event article cards: batch visible ids (max20) through POST `/news/translations` with selected et/ru language, or GET `/news/:id/translation?language=`. Article/feed shapes stay unchanged. Display translated text only when present and machineTranslated:true; keep a clear original-text toggle and provider attribution/link. Never imply that a machine translation was written by its publisher.
- Preserve original text during loading, unsupported language, unavailable or missing results; don't block a whole panel. Same-language available:true with translation:null means show the original. Render the localized notice and stale timestamp; missing/hidden ids reveal no text. Don't submit free text, URLs, feedback, calendars or household data. No full article body is translated.
- Integration availability/health: honor data.translations and provider flags; hosted TartuNLP stores public input excerpts for service improvement, documented in PRIVACY.md. Argos fallback needs operator-installed models/storage and reports unavailable while absent. No user-facing model installation, service token or private internal URL belongs in the UI.

Current compatibility: contract21, portable export19/57 groups, digest10 and agent7.2.7. Older sections below record earlier feature iterations. Backend Phase1 passed its full tests, E2E and real audit; the UI work listed here remains with the frontend owner.

## Release notes — Phase1.9, P1

- Public “Mis on uut” page: paginate GET `/releases?since=&channel=&version=`. Render authored et/en/ru title/bullets as plain text, publication time and stale state. This is separate from OTA download/install controls. Admin authoring uses POST `/admin/releases`; version/channel/content are immutable, with audited duplicate conflicts.
- Display after OTA: poll the protected agent GET `/local/release-notes` only when the screen can show it, render short localized notes and acknowledge **after visible display** using POST `/local/release-notes/:id/seen` with `{}` and the captured generation header. Handle unavailable/offline/pending-update states and clear old offers on owner/version changes. Fetching alone is not display. No analytics event is implied; a crash before ack can repeat the offer. Fixed zones/critical alerts take priority.
- Account export reader: schemaVersion19 has57 groups, adding current-owner/current-generation releaseAcknowledgements. Keep digest schemaVersion10 handling separate.

## Experiments — Phase1.8, P1

- Admin experiments page: audited list/create/status/results endpoints under `/admin/experiments`. Definitions are immutable; create a new experiment to change variants. Use expectedRevision on PATCH and handle409 without silently retrying an operator's change. Explain UTC dates, paused/expired intervals and the one-overlapping-kind/unit rule. Labels must be authored in et/en/ru.
- Display/web scene player: after analytics consent, GET `/me/experiments` or the agent-proxied `/devices/:id/experiments`. Apply only available unexpired assignments to enabled optional scenes; preserve omitted scenes, fixed zones and critical alerts. Fetching is not exposure. POST one daily exposure only after rendering and conversion only on the experiment's declared real interaction; use the original UTC day. Handle duplicate receipts, ignored202s and EXPOSURE_REQUIRED. Never invent transactions/revenue or force hidden scenes on.
- Device submissions require the captured composed-view X-Hommik-Generation. Clear variants on owner/consent/policy changes and while offline; keep the owner's ordinary scene settings. Do not retain events for upload on a later day. No variant is applied by the backend agent itself.
- Results page: exposures/conversions are subject-days, not distinct people. Render null rates/intervals without a denominator; show both Wilson95% bounds, the descriptive notice and insufficient samples. Never label a winner or statistical significance from these intervals. No personal experiment history/export group exists; counters retain13months and HMAC dedupe metadata at most48h.

## Web Push — Phase1.7, P1

- Account logout/switch: revoke this browser's server subscription, unsubscribe through PushManager and clear the service worker's account/consent context. A late notification must not display after logout or under another account. Keep the current registration id locally for revocation; browser permission alone is insufficient authority to render private content.

- Account notifications: use `GET/PUT /me/push-settings` for nine explicit category opt-ins, canonical quiet hours/timezone, VAPID configuration/flag reasons and localized lock-screen notice. Every category defaults off, including old subscriptions pending explicit opt-in. Browser permission alone does not enable categories. Settings remain editable while unavailable.
- PWA service worker: ask browser permission only after a deliberate user action, use the public VAPID key, and submit PushSubscription.toJSON() to the existing POST `/me/push-subscriptions` including optional expirationTime. Render the documented encrypted PushPayload safely; open only its same-origin relative notification-centre URL and use the persisted id for deduplication. No arbitrary link/HTML execution. Provider acceptance does not prove display.
- Account devices/browser subscriptions: GET `/me/push-subscriptions` lists safe provider/expiry/status metadata; existing DELETE revokes by id. Do not expect raw endpoints or key material in the list/export. Expired endpoints are cleaned automatically. Quiet-hour delivery is deferred and can be cancelled by read/opt-out; there is no backend test-send button.
- Export reader: version17 has56 groups, adding pushPreferences/pushDeliveries and redacting pushSubscriptions to its safe DTO. Browser/service-worker and physical notification display acceptance remain frontend work.

## Email delivery — Phase1.6, P1

- Account notification settings: use `GET/PUT /me/email-settings` for digest, alerts, invitations and weekly recap categories, localized notice and configured/suppressed reasons. An SMTP relay accepting a message is not proof of inbox delivery. Weekly recap production remains Phase4.7.
- Public `/email/unsubscribe?token=` page: read the token-only API preview, render its localized notice and require confirmation before POST `{confirm:true}`. GET has no side effects; never put the token into analytics, logs or third-party requests. Mail clients may POST one-click form bodies directly to the API.
- Admin email page: paginate `/admin/email/deliveries` and `/admin/email/suppressions`, filter failures/bounces and explain that no recipient address/body is exposed. Audited DELETE releases a suppression without sending mail or opting in a category. Do not invent a delivery/resend button.
- Export reader: version16 has54 groups, adding requester-only emailPreferences/emailDeliveries/emailSuppressions. Agent remains7.2.3; no device email endpoint was added.

## Opt-in aggregate analytics — Phase1.5, P1

- Privacy/settings: use `GET/PUT /me/analytics-settings`; default off. Show localized notice and independent stored enabled/available/reason values. Anonymous collection requires a first-party explicit opt-in and `consented:true`; no tracking cookie or third-party script is needed. Stop collection and discard queued observations on opt-out.
- Web/display: only after consent, send small UUID batches to `POST /analytics/events` or the current screen's `POST /devices/:id/analytics/events`. Include only fixed event/feature/scene enums, count and original event time. Screen batches require the composed-view generation header; settings use `/devices/:id/analytics-settings` online. Never send titles, URLs, symbols, coordinates, keywords or item/person ids. Keep batch UUIDs for retries, drop ignored/expired data, and handle duplicate:true without recounting. No renderer events are wired by backend code.
- Admin trends: read `/admin/analytics?from=&to=&feature=&event=`; compare daily totals and feature/scene breakdowns in Europe/Tallinn. These are aggregate interactions, not unique visitors or billable impressions. Empty arrays/zero totals mean no accepted observations. Show stale timestamps. Counter retention is13 calendar months.
- Portable export is version15/51 groups, adding only requester consent metadata. Global unlinkable counters and short-lived batch ledger keys are not personal histories.

## Report a problem and review corrections — Phase1.4, P1

- Article/event/price/weather/source/market/transport cards: add “See on vale” / “This is wrong” / “Это неверно”. Submit the selected issue, bounded comment and typed context through `POST /me/feedback`; a wall display uses `POST /devices/:id/feedback` through the agent. Include `X-Hommik-Generation` from the screen state when the report was composed; discard an old form on OWNERSHIP_CHANGED. The agent/server reject stale views before storing comments. Generate one request UUID per intentional report and reuse it for retries. Explain20/hour limits and avoid asking for private calendar or credential content.
- Account feedback page: paginate `GET /me/feedback`; show open/reviewed/dismissed state and original report. Device reports belong to the owner at submission time, and another owner cannot read them after pairing changes.
- Admin feedback inbox: keep the v11 endpoints/DTOs. Review the real source article before accepting a category/location correction with `PUT /admin/feedback/:id/label`; clear with `{clear:true}`. Inspect examples via `/admin/classifier-examples?feedbackId=&kind=`. Show their source article and `current` flag; exclude changed/hidden examples from any claimed classifier quality. User comments/context are untrusted text. Approval creates reviewed examples, without automatically changing production classifiers.
- Portable export is now schemaVersion14 with50 kinds; the new requester-only classifierExamples group omits admin-only RSS snapshots. Digest content remains version10.

## Source data quality — Phase1.3, P1

- Admin sources: add `/admin/data-quality?hours=24&sourceId=` with observed item counts/hour, seven-day baseline, parse/invalid/duplicate denominators and latest item age. Show unknown metrics explicitly; distinguish new articles from repeated API observations. Paused sources reflect policy/configuration, not an upstream failure or a judgment about an outlet.
- Admin incident inbox: poll `/admin/data-quality/alerts?status=open` every60s, paginate using nextCursor, show localized `text`, and acknowledge via `POST /admin/data-quality/alerts/:id/ack` with `{}`. Acknowledgement does not fix a condition. Offer resolved/all filters and safe manual `data-quality` runs through the existing job API. There is no email/push delivery from this item.

## Effective feature availability — Phase 1.2, P1

- Account/settings and display bootstrap: load `/me/feature-flags` or the device's `/devices/:id/feature-flags` to discover effective availability. Treat these decisions as hints for navigation; every backend operation still enforces its gate. Show an unavailable state for configuration/licence/rule blocks and preserve unaffected panels. No environment secrets or organisation membership data are returned.
- Admin flags page: use `/admin/feature-flags/evaluate?key=&userId=&deviceId=&orgId=` to inspect a selected real subject. Show effective enabled/available, reason, matched scope and revision. A global disable wins over scoped enables; rollout is deterministic. Cross-replica updates can take30seconds. Organisation management remains Phase7; never infer authority from a user-entered org id. Handle FEATURE_DISABLED and FEATURE_FLAGS_UNAVAILABLE from gated operations.

## Admin operations — Phase 1.1

- Job history: show JOB_INTERRUPTED as an interrupted former worker, and JOB_LEASE_LOST as a displaced worker; localize those codes in et/en/ru. A failed/interrupted journal record does not claim that its external effects were rolled back. Reconciliation does not rerun work; keep safe manual reruns behind the server's catalog permissions.

- Admin pages, P1: use `GET /me/admin-access` for navigation and handle 401/403 on every operation. List/search users with `/admin/users`; show disable/enable controls with explicit confirmation of the selected account. The backend preserves an enabled administrator and prevents self-disable. Clear private cached content when account/device access is denied.
- Admin devices, P1: add owner/paired/online filters to `/admin/devices`, and load `/admin/devices/:id` for details and diagnostic availability. Operational health is separate from consented logs. An older agent reports AGENT_UPDATE_REQUIRED; an offline one reports DEVICE_OFFLINE.
- Display/account access, P1: on ACCOUNT_DISABLED clear private scenes and account queries while retaining the agent's physical credential. Agent 7.2.3 reports `health.agentVersion` separately from renderer `appVersion`; do not infer diagnostics capability from the browser version. Explicit FEATURE_DISABLED/FEATURE_FLAGS_UNAVAILABLE503s are online policy decisions; clear only the affected panel and never substitute cached private content. Export now has `additionalData.schemaVersion:17` with56 groups; digest content remains version10.
- Device settings on the owner's phone, P1: grant/revoke a short log session through `/me/devices/:id/log-consents`. Show its expiry and whether it was used. Only the actual owner can consent. Admins request and read bounded operational records through `/admin/devices/:id/log-requests`; never imply this includes screenshots, calendar contents or raw files.
- Admin sources/jobs/audit, P1: show `/admin/data-sources`, `/admin/job-catalog`, filtered `/admin/jobs`, `/admin/job-requests` and `/admin/audit-log`. Show metric sample counts/units and an unobserved state for null metrics. Manual runs return 202 queued; poll their request rather than claiming completion immediately. Source errors describe availability, not outlet credibility.
- Admin flags, P1: discover keys from `/admin/feature-flags/catalog`, manage rules via `/admin/feature-flags`, and show environment/scope/rollout explicitly. Configuration and licensing prerequisites still apply. Organisation-scoped rules require an existing organisation and verified membership/device assignment; organisation management is a later phase.
- Admin broadcasts and wall display, P1: create an explicit all-device or nonempty selected-device target, authored et/en/ru text and expiry via `/admin/broadcasts`. Display devices read `/devices/:id/broadcasts` and listen for private `device.broadcast`; deduplicate by id, expire on time and refresh within 30 seconds for cancellation. Pairing-generation changes clear these messages. No broadcast UI is implemented in this backend task.
- Admin stories/feedback, P1: pin/hide stories with expiry via `/admin/curated-stories`, and review the `/admin/feedback` inbox. Pins affect top ranking and retain diversity limits; latest stays chronological. Do not invent a public pinned badge: Article JSON is unchanged. Feedback submission and labels arrive in Phase 1.4.

## Availability recovery — all pages

- Start locally with root `npm run setup` once, then `npm run dev:all`. Vite now emits JSON **502 BACKEND_UNREACHABLE** with the Estonian recovery message when the API is offline. Show a connection/retry state and retain the last successful panel; do not redirect this error to login. Optional 503 NOT_CONFIGURED / UPSTREAM_UNAVAILABLE / SERVICE_STARTING / DATABASE_UNAVAILABLE errors affect the relevant data only. Keep the error code and X-Request-ID in diagnostic details.
- `/health` (also `/api/v1/health`) exposes DB, independent sources/jobs, forecast and missing optional variables; `/health/ready` returns 503 during initialization, migration or database problems. Health failures must not unmount the application. This information belongs in diagnostics/settings, not normal display scenes.

## Dashboard and onboarding — partial sections

- `GET /dashboard` retains layout/city/sources/watchlist and adds `sections` for news, weather, electricity, markets, currency and nameday. Render each `{status:"ok"|"stale",data}` or `{status:"error",error:{code,message}}` independently. Show timestamps on stale observations, with a retry control on errors. Avoid a single full-page loading/error boundary for all sections.
- `POST /onboarding/preview` adds the same per-section envelope alongside its legacy fields. Country profiles (`GET /countries/:iso2`) and the morning digest (`GET /me/digest/today`) also add section maps while retaining existing projections. Null samples/disabled features must not blank neighbouring panels. Digest portfolio section corresponds to `content.portfolioChangeEur`.
- `GET /catalog/features` also returns a sections map by panel id. Keep the catalog usable when one sample is missing or unavailable.

## Map — local basemap and unavailable layers

- Load `/api/v1/map/style.json` directly into MapLibre. Its vector tiles are same-origin `/api/v1/map/tiles/{z}/{x}/{y}.mvt`; no external tile server, font or sprite is required. `/map/basemap` supplies attribution, archive/style URLs and zoom bounds; `/map/world.pmtiles` supports ranges for a PMTiles client if desired. Keep **Made with Natural Earth** attribution visible.
- This bundled map is a coarse world/country-outline map at z0–5, overzoomed for closer views, with no street-level claim. `GET /layers` always returns eleven definitions; render `available:false`, `reason`, and translated `unavailableReasons` without hiding the underlying map. Do not fetch a disabled layer repeatedly.

## Wall display — device-token bootstrap

- News cards and display scenes, P1: use backend-provided `/media/:key.webp` thumbnail URLs. A missing image is JSON 404; temporary file-service failures are JSON 503. Keep the title/text usable and apply fallback per image. Browser range responses are 206/416; error responses must not be cached as images.

- `/devices/register` needs no account login. Store its device token privately, then call `/devices/pairing-code`, `/devices/:id/status` and `/stream` with `Authorization: Bearer <deviceToken>`. An unpaired display shows the short code and QR URL, polls status or waits for private `device.paired`, and never opens the account login page. Only the owner's `/devices/pair` claim requires the owner's session.
- `npm --prefix backend run device:simulate` prints a browser pairing URL and keeps the private token under ignored backend/var. Do not put that token in a browser URL or public logs. The agent/feed refreshes to the new digest section shape automatically.

## Transport — bounded failures and normal empty states

- Stops/departures, national status, ferries, airport and roads answer within a 2.7-second request budget. Retain stale observations with their timestamps; show a section error for a JSON 503. Successful empty ferry/flight lists carry NO_DEPARTURES / NO_FLIGHTS. `roads.iceRoadsReason` distinguishes NO_ACTIVE_ICE_ROADS from UPSTREAM_UNAVAILABLE; seasonal absence is a normal empty state.

## V10 — account privacy and data controls

- Account settings: download the complete JSON from `GET /me/export`, including its v10 `additionalData` groups; there is no need to render internal record fields. Link the operator's published privacy notice, using PRIVACY.md as the technical inventory.
- Delete account with `DELETE /me` and `{password}` plus the allowed Origin. On `HOUSEHOLD_TRANSFER_REQUIRED`, offer the existing household transfer/delete flow before retrying. Clear account-scoped queries and browser-private caches after deletion/logout. Explain the offline display owner lease where remote erasure timing matters.
- Do not display authentication secrets or request a fresh OAuth/API credential merely to export data. An unpaired display and its bearer token cannot use account export/delete endpoints.

## V10 — Russian across pages and onboarding

- Add Russian to the UI/display language controls (`PUT /me/preferences`, onboarding step data). UI language and `news.languages` are separate choices; selecting Russian does not silently change editorial filters. Consume `GET /catalog/i18n?language=ru` for system/error/status/price-component labels and use returned error codes for behavior. Send `Accept-Language` for anonymous/auth errors.
- Catalog/onboarding/settings: consume `name_ru`/`description_ru` in `/catalog/features`, category `name_ru` in `/catalog/news`, preset `name_ru` in `/catalog/markets/presets`, `/catalog/map` and `/presets`, and `billHint_ru` in `/catalog/energy`. Select the verified `err-ru`, `postimees-ru`, `delfi-ru` sources using the existing source controls.
- Weather/cities/calendar: pass optional `language=ru` to `/weather`, `/weather/compare`, `/cities`, `/cities/nearest`, `/calendar/today` and `/calendar/holidays`. Account defaults also apply. City names and WMO conditions are localized; source warning quotations can remain in the agency's actual language.
- Signals: use commodity/macro `name_ru` fields and `/signals/central-banks?language=ru`. Event/country/search/briefing/forecast/digest language behavior remains documented in their page groups. Keep original source quotations and mandatory attribution visible; never machine-translate a quotation without labeling it.
- Device scenes now use owner-language weather, day, bank and forecast text. Automation/electricity/aurora/interconnector notification labels follow that language; the existing renderer should consume the API text.

## V10 — unified search

- Use `/search?q=&from=&to=&source=&limit=&language=et|en|ru` for grouped articles, issuer metadata, countries and transport stops. Legacy `items`/`total` alias the article group. Use `groups.<kind>.items`, `match` and `totalExact`; capped fuzzy totals are lower bounds. The limit applies separately to each group. Date/source filters apply only to articles.
- Preserve original Estonian/Cyrillic text and opaque stop IDs. Country labels follow query/account language. Stock results contain metadata, not prices; request licensed quote endpoints only after selecting an instrument. Route a selected country to its country page and a stop to departures/favourites. Explain typo suggestions separately from exact results and debounce input; search never starts a GTFS download or a quote fetch.

## V10 — morning digest and display digest scene

- Render `/me/digest/today` content version10: up to five source-filtered story clusters, weather, the shared final-price window, seven-day `forecast`, permitted `agenda`, portfolio change and `unavailable` sections. `outletCount` includes all reporting outlets; each returned headline/article obeys the user's filters. Source text stays verbatim. `content.text` is template narration/plaintext, with et/en/ru labels and actual numbers.
- Manage the local digest time/channel through `/me/preferences`. Email requires verification and SMTP, has a separate digest opt-in and obeys quiet hours through the delivery queue; general alert email is independent. A same-day two-hour catch-up window handles brief downtime. Do not equate a stored digest/queued message with confirmed delivery.
- Device `digest` scenes use a device-permitted calendar projection. On `device.agenda.updated` or a household reset, clear the currently rendered/cached private scenes immediately and reload the feed. `device.feed.updated` now includes reasons `calendar`/`household`. Agent7.1.1 also clears its private offline feed and rejects old-context responses; deploy that bundle with the frontend's reset handling. Routine public feed updates still retain the last usable offline view.

## V10 — transport and daily-life page

- Search all Estonia with `/transport/stops?q=`; preserve opaque `gtfs:` stop IDs. Save favourites through `GET/POST /me/stops` and `DELETE /me/stops/:stopId`. Use `/transport/departures?stopId=` for both national static schedules and existing Tallinn realtime IDs. Show `realtime:false` as timetable data; zero delay on a static record is not a live on-time claim. `/transport/status` exposes imported coverage, counts and failed/old imports.
- Show island schedules from `/transport/ferries?date=&q=` and TLL boards from `/transport/airport?direction=departures|arrivals&date=`. Ferry capacity is unavailable; dates outside imported/advertised coverage are explicit. Preserve original airport statuses and distinguish scheduled/estimated times.
- Show `/transport/roads` road temperatures/surfaces, notices and ice-road states with their actual measurement times. Closed, unknown and unavailable are different states; a historical text description is not proof of present-day safety. Respect partial-source `reason` and stale flags.

## V10 — weather, calendar and nature

- Animate observed frames from `/weather/radar` using its same-origin PNG `tileUrl` templates. Respect max zoom7, bounded tile grids and attribution; reuse/cache tiles and avoid preloading every frame. There is no future RainViewer radar. Use `/weather/nowcast?lat=&lon=` for the separate, explicitly labelled two-hour precipitation-model forecast; nullable precipitation is unavailable, not zero.
- Add `/weather/nature?city=` for air quality, pollen and planetary Kp. Display source/stale timestamps and explain that Kp alone does not guarantee visible aurora. Offer an opt-in `aurora` alert rule with `thresholdKp` through `/me/alert-rules`.
- Show `/calendar/holidays?year=&language=et|en|ru`, while `/calendar/today` retains today's name days and days until the next holiday. Source/attribution and availability labels are part of these panels. Free hosted weather/radar access has commercial restrictions documented in DATA-SOURCES.md.

## V10 — notifications and alert settings

- Offer `electricity` rules with `{direction,threshold}` in final VAT-inclusive c/kWh; the legacy price/electricity form remains valid. Existing layer/country/keyword/interconnector/market-price editors use `/me/alert-rules` and its item paths.
- Add opt-in `notifications.emailEnabled` to `/me/preferences`. Explain verified-email/SMTP requirements and quiet hours in the user's timezone. In-app messages remain immediate; push is suppressed and queued email waits until quiet hours end. Digest email has its own existing schedule.
- Read `unreadCount` from `/me/notifications`, independently of its latest-100 array. Apply owner-private `notification.unread` snapshots from `/stream`, including the fresh snapshot after reconnect. Mark messages through `POST /me/notifications/:id/read` or the existing PATCH read/unread path. Never expose the account inbox on a paired screen through a device token.

## V10 — signals

- Use `/signals/central-banks`, `/signals/commodities`, `/signals/macro?region=ee|eu` and `/signals/predictions`. Show rate ranges and official next-meeting dates; null means unpublished/unavailable. Preserve commodity currency/unit (wheat is US cents/bushel), observation dates and stale flags. Commercial mode can disable these development commodity sources.
- Display predictions as informational only, with the returned provider attribution. Manifold observations are not Polymarket odds. Probability is a fraction; `change7d` is an absolute difference (multiply by 100 for percentage points). Do not add trading links. Present EE/EU macro series with the returned monthly/quarterly periods and null gaps.

## V10 — country pages

- Request `GET /countries/:iso2?language=et|en|ru` and `/countries/:iso2/timeline?from=&to=&limit=&language=` with the active language in query keys. Use the returned `name`, localized capital/currency/language/indicator labels and weather `description`. Source article text remains unchanged; event/article locations are localized. Explicit language overrides the account preference; guests default to Estonian.
- Display unavailable indicators, exchange rates, weather and trade as unavailable, preserving their source dates and stale flags. A travel-information page existing does not mean an active travel warning. Respect timeline `truncated` and half-open UTC ranges; country selection includes secondary country mentions.

## V10 — /uudised, /maailm and news settings

- Use all thirteen categories from `GET /news/catalog`; the fallback is `muu`. Existing English IDs remain stable, with the added health/crime/accident/climate/elections/conflict categories. Use the catalog's translated labels rather than deriving them from IDs. `/news?category=` accepts Estonian aliases; `world` is a deprecated alias for `muu`, while `region=world` filters international news. Refresh news/event caches after this upgrade.
- Store canonical event IDs returned by `/events`; old briefing IDs resolve through aliases after cluster merges. A stale news cursor can require refreshing the first page after an ingestion/re-clustering pass. Collapse refreshed globe markers by event ID.
- Article responses now include `primaryCountry` (ISO2 or null) and `mentionedCountries` (secondary confidence tags). Use the primary for the principal country badge; retain the others as context. Do not choose an event's country by alphabetically sorting its countries.
- Request `/events?language=et|en|ru` and `/events/:id/briefing?language=et|en|ru` using the active UI language and include it in query keys. Event and nested article place labels are localized by the backend; do not translate source headlines or summaries. Shared SSE frames use canonical place names, so invalidate/refetch localized event data on updates.
- Display `publishedAt` in the user's locale/timezone. When `publishedAtEstimated:true`, label the time as first seen/estimated; do not present it as a verified publication time. Do not substitute response `updatedAt` for individual article publication times.

## V10 — dashboard, /elekter and /seaded

- Plot and display `current.finalCentsKwh`, `prices[].finalCentsKwh`, `hourlyAverage[].finalCentsKwh` and `cheapestWindow.avgFinalCentsKwh` from `/electricity`; use `avgFinalCentsKwh` from `/electricity/window`. Show `breakdown`/`avgBreakdown` in details. Existing `price`, `priceCentsKwh` and `priceCentsKwhWithVat` retain their explicitly spot-only meanings. Replace the “Börsihind ilma käibemaksu ja võrgutasuta” primary label with final-price wording in all languages; an optional spot comparison must be labelled separately.
- After `/me/energy-settings`, preference/onboarding energy edits, login/logout or guest merge, invalidate electricity, window, forecast, best-days, monthly estimate, preview and catalog queries. Include user/guest identity and an energy-settings revision in relevant TanStack keys; the current day-only keys retain obsolete package results. Keep credentials on requests so the backend can apply saved guest settings. Show the returned `energySettings`, not an assumed package.
- `/onboarding/preview` electricity and `/catalog/features` electricity samples now use the same final slot shape. Device electricity scene data uses that same owner pricing; its renderer must choose final fields too. No frontend or touchscreen rendering code was changed by the backend fix.

## V10 — /alusta preview and catalog

- Render the new nullable `currency` field from `POST /onboarding/preview`; it contains EUR reference rates and their reference date. Weather/currency samples in `GET /catalog/features` now survive unrelated cache traffic. A null sample means the relevant real cache is unavailable or the feature is disabled, so keep a clear unavailable state. Respect `stale` and avoid substituting invented sample values.

## V10 — /turud and instrument pages

- Request `/markets/heatmap?universe=&language=et|en|ru` and `/markets/:symbol/profile?language=et|en|ru`. Render `sector` or `sectorNames[language]`, and use stable `sectorId` values for grouping/colours/query identity. Unknown sectors have an explicit translated Other label; null remains unavailable.
- Related news from `/markets/:symbol/news` can correctly be empty. It now requires the issuer/ticker/key person in the headline or lead sentence, so do not substitute a generic economy article when nothing matches.
- Display source attribution from the selected profile/candle provider. Approved Twelve Data output needs “Data provided by Twelve Data” linked to `https://twelvedata.com/` plus agreement-specific exchange credits. Commercial mode can deliberately return unavailable quotes or an empty market sample for missing permissions, unsupported symbols or rate limits; do not replace them with Yahoo/other browser-side requests. Use `/health` source status for configuration feedback. The app-wide source/licence inventory is `DATA-SOURCES.md`; weather/news/image rights are separate from market-provider approval.

## V10 — /kaart and Baltic view

- Create the frontend `/kaart` route; the existing backend routes are `/layers`, `/layers/:id?bbox=&zoom=&from=&to=`, `/presets`, `/chokepoints` and `/timeline/summary`. Use server grid cells below zoom 5 and individual capped features above it. Use stable feature IDs and show a partial-data indication when `truncated:true`; storage-truncated totals are lower bounds and grid counts are partial. Split a dateline-crossing viewport into two valid west<east bounding boxes.
- Display `name_et|name_en|name_ru` and the selected-language messages in `unavailableReasons`. A missing key or operational permission is an unavailable capability; an available fallback can still have an unavailable contributing source. Preserve cached/history features with their timestamps and stale state, and render the returned attribution. Forward the current bbox to `/stream` for position updates; replace state on reset frames.
- Baltic is a preset, with `/baltic/interconnectors`, `/baltic/grid`, `/baltic/incidents` and `/baltic/ships`. Respect null/unknown capacities and status, derived production fields and explicitly reported incidents; do not infer an outage solely from zero flow. Country-page layer collections expose the same availability reasons.

## V10 — wall display and /seadmed

- Refresh and replace the playlist on device-scoped `device.feed.updated` from `/stream`; honor its `generation`, and keep the last usable offline feed while a fresh request is pending. The Pi agent coalesces its cache refreshes. Retry local 409 `FEED_CHANGED` without unpairing or erasing the owner lease. Settings/ownership events retain their existing handling.
- Send `show-more` and `qr.shown` through `POST /devices/:id/events`, using a stable unique event ID for each interaction and reusing that ID on retries. QR display is distinct from a scan; opening the backend short URL records actual scans. Existing tap/swipe/show-less/scene-shown events remain supported. Report scene-shown only when displayed, and retain six-hour history across playlist replacements; `majorUpdate` remains the explicit repeat exception.
- The calendar/day scene can be enabled independently of the news panel. Device settings, pairing, multiple displays, scenes/durations, orientation/rotation, brightness/night behavior, performance and burn-in controls use the existing `/me/devices`, `/devices/pair` and `/devices/:id/display-settings` APIs. The backend and agent provide data/control only; touchscreen rendering remains frontend work.

## Electricity forecast (v9)

- Add a seven-day view from `GET /electricity/forecast?days=7`. Distinguish official prices from estimates; plot forecast P50 and its P10–P90 band. Use the personalized `finalCentsKwhP50` for cost decisions. Preserve negative prices, Tallinn DST boundaries, missing dates and stale/low-confidence warnings.
- Put `GET /electricity/forecast/accuracy` beside the chart. Show MAE/RMSE in EUR/MWh, measured band coverage, exact three-hour-window hit rate and baseline fallback per horizon. Empty metrics are unavailable, never zero error. The current model under-covers its nominal 80% interval; display `P10_P90_UNDERCOVERAGE` clearly.
- Read the template outlook with `GET /electricity/forecast/summary?language=et|en|ru&days=7` and task suggestions with `GET /electricity/forecast/best-days?hours=3&kwh=6`. Let people change task duration/consumption. Explain that cost ranges are scenarios, not a simultaneous 80% guarantee or promised savings. Monthly fixed fees remain separate.
- Add authenticated `GET/PUT /me/forecast-settings` controls for opt-in change notices and absolute/percentage thresholds. They start disabled. Invalidate forecast queries on `/stream` events `electricity.forecast.updated` and `electricity.published`, and show private `forecast` notifications through the existing inbox/`alert.triggered` flow.
- Extend the automation editor with `planning:'deadline'`, `deadline` and explicit `allowForecast:true`, alongside existing duration/kWh, daily time window, minimum ON time and runtime cap. Read `/me/automations/:id/schedule` fields `basis`, `tentative`, `deadline` and `modelVersion`. Handle `status:partial` as a daily safety minimum only, with the full task still unplanned. Future reservations are tentative; only fresh official current prices may authorize automatic ON. Keep projected costs separate from measured savings.
- Add a device renderer/selector for `electricity-week` (“Nädala elekter”). Its data is exactly the forecast summary response and uses the electricity feature permission. The backend skips it when no complete day exists; it supplies no touchscreen UI code.
- Administrators can inspect real source gaps, coverage, model versions and runs through `GET /admin/forecast`. Never request or display provider/service secrets.

Use the public accuracy endpoint's active model version. The measured weather candidate was rejected; its lower annual errors must not be shown as deployed accuracy. An official-only selection can have `engine:unavailable` because no forecast slot contributes; use `available` and the slot sources when deciding whether prices exist.

These paths use `/api/v1`; curl examples are in `backend/API_EXAMPLES.md`. The current frontend remains local and untracked; its owner must commit it before CI can check it out.

## Calendars, family and reminders

- Manage connections with `GET /me/calendars/connections`, `POST /me/calendars/ics`, `PATCH/DELETE /me/calendars/connections/:id`. Display provider availability, connection errors and last success. Keep ICS URLs out of subsequent state/logging. Collect a name and colour; sharing and display access start disabled.
- Start Google/Outlook consent with `POST /me/calendars/oauth/:provider/start` and navigate to `authorizationUrl`. Implement `/connect/calendar/callback` and POST `{code,state}` to `/me/calendars/oauth/:provider/complete` with the original cookie session. Never store OAuth tokens. Explain an expired/replayed state and let the user restart. Missing provider configuration is an unavailable capability.
- Show today's or seven-day combined agenda using `GET /me/agenda?date=&days=1|7`. Render in the returned timezone, respect all-day dates and use `calendarIds` to show the originating colours/person. Show stale timestamps and unavailable connections. Enable creation through `POST /me/calendars/connections/:id/events` only when `canCreate:true`; persist a UUID per submitted event so retries remain idempotent. Creation is off by default.
- Household management uses `GET/POST /me/households`, `GET/PATCH/DELETE /households/:id`, `POST /households/:id/transfer` and `DELETE /households/:id/members/:userId`. Owners manage the group; members edit shared content. Show the ownership transfer requirement before account deletion if other members remain.
- Owners use `GET/POST /households/:id/invites` and `DELETE /households/:id/invites/:inviteId`. Display queued/sent/failed email delivery. Implement `/households/invite?token=`: sign in with the invited, verified email and submit to `POST /me/household-invites/accept`. The token is single-use and arrives only by email. Never put it in analytics or logs.
- Read shared content using `GET /households/:id/space`. Create lists with `POST /households/:id/lists`, rename/delete with `PATCH/DELETE /households/:id/lists/:listId`; add items with `POST .../:listId/items` and edit/delete with `PATCH/DELETE .../:listId/items/:itemId`. Render text as text. Send `version` on patches; handle 409 by reloading and asking the user to apply their edit again.
- Notes use `POST /households/:id/notes` and `PATCH/DELETE /households/:id/notes/:noteId`. Reminders use `POST /households/:id/reminders` and `PATCH/DELETE /households/:id/reminders/:reminderId`. Expose the timezone, start date, local time and once/daily/ISO-weekday/monthly recurrence. Explain skipped short months and missed offline occurrences.
- Screen notices are acknowledged with `POST /households/:id/notices/:noticeId/read`; this does not mark everyone's personal inbox as read. Reminder inbox items use existing `/me/notifications` and optional push registration.
- `GET /parcels/carriers` reports manual tracking only. Use `GET/POST /me/parcels`, `DELETE /me/parcels/:id` and the returned official carrier link. Provide copy-code/open-tracking actions. Do not show a fabricated status or promise automatic delivery alerts.
- Refresh queries on account-private `calendar.updated` and `household.updated` from `/stream`. A household reset must discard removed shared content before refetching; do not retain it in client storage.

Attach an owned display using `PUT /households/:id/devices/:deviceId`; detach with DELETE at that path. The display uses the local agent's `GET /devices/:id/household`, `GET /devices/:id/agenda` and `POST /devices/:id/household/actions`. Supported screen actions cover list items, notes and shared notice acknowledgement only. On `device.household.updated` or `device.agenda.updated`, refresh the relevant data; on reset, clear the view immediately. The agent rejects in-flight responses from a previous shared context with 409 `PRIVATE_CONTEXT_CHANGED` while retaining device pairing.

Backend and Pi changes are delivered separately from the UI. Use the existing frontend locally for E2E; its owner must commit its source and lockfile before CI can check it out. No frontend UI files were changed by the backend work. This list will be extended as later backend phases are implemented.

## Smart-home connections and indoor weather

- List connections with `GET /me/integrations`; show recent verification, stale state and provider errors separately from saved configuration.
- Connect/edit/disconnect HA through `GET/PUT/DELETE /me/integrations/homeassistant`. Offer public HTTPS or an owned device bridge for a LAN instance. Obtain owned devices from `GET /me/devices`. Ask for a long-lived token on first connection and URL changes; never store the token in browser storage.
- Read `GET /me/integrations/homeassistant/entities`. Show lights, switches, climate and sensors; use actual available/stale flags. Send a fresh UUID with each intentional control to `POST /me/integrations/homeassistant/services`, then poll `GET /me/integrations/actions/:id` for confirmed success or a reported failure. Retries of the same intent reuse its UUID. A queued response is not a confirmed relay state.
- Let the user select indoor temperature/humidity entity IDs when saving HA settings. Show `GET /me/integrations/indoor` as the weather-panel extra; unknown measurements remain unavailable.
- List/connect Shelly via `GET/POST /me/integrations/shelly`; inspect/remove via `GET/DELETE /me/integrations/shelly/:id`; control through `POST /me/integrations/shelly/:id/switch`. Discovery uses `POST /me/integrations/shelly/discover` and action polling. A Pi bridge is required; show the discovered private URL and let the owner confirm its connection settings.
- Subscribe to owner-private `home.updated` on `/stream` and refresh the relevant query. Tokens never appear in these messages. Link HA automation setup to the supplied package instructions; `automationReady:false` means automatic ON is unavailable.

## Electricity automation

- Manage rules using `GET/POST /me/automations` and `GET/PATCH/DELETE /me/automations/:id`. Explain the five-load account limit and immutable target relay.
- Support cheapest hours, charging target kWh with declared kW, and a FINAL c/kWh cutoff. Expose allowed local time window, daily minimum ON minutes, maximum continuous runtime, and optional energy/power sensor IDs. A cutoff rule can enforce minimum heating even above its price threshold.
- Draw `GET /me/automations/:id/schedule?date=` using actual timestamps and the returned timezone. Today's intervals show remaining planned consumption after confirmed runtime; tomorrow can be unavailable before prices arrive. Display expected cost, uniform-time baseline and projected savings as projections. Unknown load power leaves those values null.
- Provide AUTO/ON/OFF overrides through `POST /me/automations/:id/override`. ON/OFF requires an expiry; ON cannot exceed maximum runtime. Explicit OFF takes precedence. Controls should show pending/confirmed/failure states.
- Show paginated action history from `GET /me/automations/:id/actions?cursor=&limit=`. React to private `automation.updated` messages and automation notifications in `GET /me/notifications`.
- Show monthly measured results from `GET /me/automations/savings?month=YYYY-MM`. Keep measured kWh/savings separate from projected savings. Missing measurements or unpriced gaps are null, never zero savings. Explain that monetary savings use the documented uniform-consumption comparison.

## Wall display integration

Use the local agent proxy with the paired device paths `GET /devices/:id/home`, `POST /devices/:id/home/actions` and `POST /devices/:id/automations/:ruleId/override`. These provide the current owner's states and bounded screen overrides. The display never receives HA/Shelly credentials. Internal `/devices/:id/home-commands/*` paths are for the agent and deliberately unavailable through its browser proxy. Preserve the existing offline timestamp and owner-expiry behavior when showing cached home snapshots.

Refresh that snapshot on `device.home.updated` from the device's `/stream`. Follow the existing generation and reconnect protocol. OFF commands have priority over routine refresh/discovery work; keep showing the last observed relay state until confirmation arrives.

The operator-only phase-1 pages can use `GET /admin/status` and `GET /admin/dead-letters`; `/metrics` remains a private monitoring endpoint. All DTOs, error shapes and complete curl examples are in `CONTRACT.md` and `backend/API_EXAMPLES.md`.

# Canonical write integration

On the Pi, use agent7.2.10+ for canonical helpers and Money bodies through the protected proxy. Use native device-feed helpers for offline wall rendering; canonical requests are online only. The capability proxy validates ownership generation and works before pairing. Treat local `LOCAL_REQUEST_FAILED` as a transport failure and409 `OWNERSHIP_CHANGED` as a request to discard old screen state and refresh status. This source update has not been rolled out to hardware.

Use `useCapabilitiesV2` from `@hommik/api-client/react` before rendering feature controls. Request `/capabilities?region=EE&pageSize=200` (plus owned `deviceId` / verified `orgId` when applicable), inspect `data.items`, and display `localized.reason` when unavailable. Smaller pages require following `nextCursor`. `admin.console` requires the verified site administrator role; organization administration does not grant it. The inventory includes all flags, login/connection requirements, actual API limits and explicit unavailable product/hardware states in six languages. Use capability ids returned by the API in settings/navigation; no new UI source has been written here. The default native JSON and canonical V2 helpers are both generated.

The generated client now has additive `Money` helpers/hooks for fourteen documented writes. Existing JSON and `V2` helper bodies remain compatible. Use `usePutApiV1MeEnergySettingsMoney`, `usePutApiV1MePreferencesMoney`, and the corresponding automation, price alert, portfolio, feedback and onboarding helpers when adopting canonical amounts. Their request types specify the exact units and VAT basis, and select the correct onboarding section for its path. Omitted preference fields retain saved values. A portfolio price edit must send the matching quote currency. See [client usage](packages/api-client/README.md) and the request examples in [OpenAPI](backend/openapi.json). This is backend/SDK support; the owner's current UI has not been changed.
