# Frontend build plan — API38 finalisation

## Pi and phone handoff

- Read `/local/setup/state` and its authenticated event stream before mounting the wall dashboard. Show `first_boot`, `wifi_setup`, `connecting`, `online_unclaimed` and `claimed`, including the Wi-Fi QR and fallback address when present. Remove the wall's Wi-Fi keyboard and hidden settings entry. The Pi serves the captive portal. Simulate recovery and power cycling with `npm run device:simulate -- --setup-state=wifi_lost`.
- Show `claimLink` on an online unclaimed display. The phone page at `/seo/:token` opens `/setup/:token`. The manual entry at `/alusta` uses `/setup/by-code`. Use credentialed requests and the signed-in claim endpoint. Handle busy and expired links. For registration, create the linked draft with `/setup/draft` and render the optional `draftPreview` from the local setup state stream.
- Render the permanent corner QR with `/devices/:id/remote-qr`. Fetch `?next=1` during the last two minutes and display it at `validFrom`. Open the phone path with `/r/:token`, then use `/remote/:deviceId`, its profile patch and undo. Respect the session's rights and show only accessible fixes. Use the five now-showing links on the phone. Remove per-story QR codes when the new feed fields land.
- Use `/me/devices/:id` for full display settings, QR access mode, notifications and change history. Support restore and command status polling. Show a second confirmation for factory reset. For rotation, wait for `rotationTrial.applied` and give the user the remaining time from `expiresAt` to confirm.
- Use `/time` for the server clock, and `/me/clock-settings` for display preferences. Hide the wall clock until `/local/status.timeSynced` is true. Read ISO weeks, dates, sun times and the next event from `clock` in the screen header and feed.
- Default calendar setup to a secret ICS link. Manage enabled state and wall privacy through the signed-in calendar endpoints. Show Google Calendar only when available to the account, navigate to the returned authorization URL, and handle its settings redirect. Render the next event and the today-and-tomorrow `feed.agenda`, using the supplied privacy-filtered fields. Test registration calendar links through the draft calendar endpoint.
- Use `/map/estonia` for the self-hosted OSM extract and render its attribution. Debounce address queries by 500 ms after four characters. Request stops for the current viewport, zoom in on clusters, distinguish same-name stops by direction and preserve favourite order. Display walking estimates only when the authenticated stop response provides them. The remote QR view receives stop-name results only.
- Build the draft preview before account creation. Use `/onboarding/drafts` for website registration and save step results with the draft token header. Refresh the preview after each saved step. Send the draft token to registration or linked-device login and clear it after completion. Read `/me/setup/next` for verification and pairing guidance.
- Use `rotation` on `/screen` and the feed's `dwellMs`, `images`, `imageQuality`, `textLength` and `transitionGroup`. Apply `displayOptions` and scene changes at boundaries. Use a text-only scene when imagery is unavailable or low-quality. Use `/display/map/:id` through the local agent for event maps. Read phone links in the remote and remove per-story QR codes. Send renderer frame metrics through `/local/heartbeat` and respect the returned feed `performanceMode`.
- Loop the ordered scene list until `validUntil`. Apply breaking interruptions only at a scene boundary on a new feed version. Retain the last full feed in memory, apply deltas only when `fromVersion` matches it, and follow `sceneOrder`. Refresh on `feed.updated`, preserve the plan on `304`, and request a full plan when the base is unavailable. Use `cacheBudgetMb` for the display cache. The compressed response budgets are 80 KB for `/screen`, 60 KB for feed, 20 KB for agenda and 40 KB for remote. The storage view uses `/admin/stats/storage` and shows an unavailable weekly comparison while `baselineAt` is null.

### Owner needs to do

- Set `PUBLIC_APP_URL` and `VITE_ORIGIN` to the phone-reachable LAN origin in development. Run Vite with `--host 0.0.0.0`.
- Test a Pi 5 with 2 GB and the slim build on a 1 GB board. Check iPhone and Android captive prompts, Wi-Fi security and bands, Ethernet, router replacement, power cycling, setup expiry, two-phone binding, corner QR readability and rotation. See [the device checklist](device/README.md).
- For Google Calendar OAuth, create the Google Cloud project, configure the consent screen and redirect origin, publish the privacy policy, verify the domain, add test users and submit the verification request before enabling public access.
- Provision the verified Estonia PMTiles archive at `ESTONIA_BASEMAP_PATH` on the deployment or rebuild it using the command in [PROGRESS.md](PROGRESS.md). Enable scheduled jobs for media preparation and daily storage samples.
- Commit or merge the frontend source for a clean CI checkout before enabling the product UI browser suite there. The backend CI already runs its browser-to-agent smoke test.

Backend contracts, exact real/mock shapes, OpenAPI and the generated client are
synced. Use the generated manifest for operation names. The ordered finalisation
handoff below supersedes older guest, language and retired-feature instructions
in the historical page inventory. Codex has made no frontend source changes.

1. **Login gate and intro.** Start data queries only after a session or paired
   device token exists. Handle401 `AUTH_REQUIRED` by clearing private query
   caches and opening login. The public `/public/intro?lang=et|en` contains the
   product name and three static feature lines. Remove guest cookies/merge
   inputs. Credentialed image/audio requests still need ownership and signatures.
2. **Questionnaire.** Use `GET /onboarding/questions` and
   `PUT /onboarding/answers/:questionId`; save every answer with its revision,
   reload on409 `ONBOARDING_CONFLICT`, preserve skip/default/visible branches,
   and refresh `POST /onboarding/preview {preferences:{}}`. Ask city/news/
   energy/three markets/optional loan/transport/screen/orientation conversationally.
   Completion runs once; later logins resume only incomplete onboarding.
3. **Optional address and stops.** `POST /onboarding/address` uses
   `storeAddress:false` by default. Keep the address out of URLs, analytics and
   error reports. Require explicit storage consent, retain the supplied geocoder
   attribution, and allow direct stop selection. Without consent only stop IDs
   persist; withdrawing consent clears a previously stored address.
4. **Admin controls and statistics.** Verified bootstrap email gains the role;
   no password is seeded. Use `/me/admin-access` for navigation and
   `GET/PUT /me/admin-mode` for the settings switch, which remains usable while
   off. Handle403 `ADMIN_MODE_OFF`. Build users/onboarding/usage/devices/system
   pages from `/admin/stats/*` and a filterable `/admin/audit-log` with before/
   after. Label HLL estimates and process-lifetime system metrics. Usage events
   accept enum module actions; send no article IDs, search terms or URLs.
5. **One-screen view.** Fetch `/screen?layout=desktop|portrait|landscape|mobile`
   once for ten typed sections. It includes news lead/headlines/events, weather,
   electricity chart/summary, three compact heatmaps, watchlist, signals,
   favourite departures, map events and unread count. Remove the duplicate news
   request. Render section errors/staleness independently. Cold responses may
   contain only the header initially; refetch on private `screen.updated`.
6. **Single live connection.** Mount one stream at the application root and
   distribute it to modules. Subscribe with
   `topics=screen,prices,news,electricity,notifications,departures,vehicles` and
   selected `lines`/`stopIds`/viewport. Apply transport reset batches, keep
   durable replay IDs, and refetch after resync. Clear owner/device-scoped data
   on logout or generation changes. Reuse normal browser conditional GET/cache
   handling; manually issuing If-None-Match requires retaining the prior body.
7. **Interactive transport.** Nearby stops expose metres, approximate walking
   minutes and lines/directions. Batch `/transport/departures?stopIds=...`;
   display scheduled/realtime times, delay/type/colour and nullable `leaveIn`.
   A negative leave time has passed. Use `/transport/vehicles?lines=...` and
   `/transport/lines/:id/shape`, including Elron national GTFS. Save line/
   direction filters via `PUT /me/stops/:stopId`. Unknown next stop/delay stays
   unknown. Airport statuses are supplied in et/en.
8. **Electricity.** Use `/electricity/now-summary`, `/electricity/month` and
   the unified `/electricity/plan?hours=&kwh=&days=1..7`. Display final c/kWh,
   proper package names, fixed charges separately, missing coverage, current
   verdict/next cheaper time, published tomorrow comparison and publication
   countdown. `forecastAvailable:false` still permits official prices. Fixed
   contracts without a rate need configuration help. Publication notices reuse
   explicit electricity alert/forecast-change opt-in; add no automatic consent.
9. **Signals and loan.** Save optional loan data through `GET/PUT /me/loan`.
   `/signals/euribor` exposes delayed3/6/12-month fixings, dates, history and
   an estimate holding the latest rate at reset, not a predicted fixing. Render
   stable assumption IDs in et/en. Macro latest/history pairs EE/EU in the same
   period (24 monthly points; GDP quarterly). Prefer commodity priceEur/eurUnit,
   historical FX dates and whyItMatters; retain attribution and missing states.
10. **Three index heatmaps.** Request `index=sp500|eurostoxx50|omxt`. The full
    endpoint keeps every constituent; /screen is compact. When top100Complete
    is true, use100 S&P named tiles plus sector others. Null isTop100 means
    ranking is unknown. Real coverage verified503/503 S&P prices/caps and18/18
    Tallinn; EURO STOXX has50 prices but partial caps. Never invent tile sizes
    or drop unknown-cap members. Keep reference date/source and quote delay.
11. **Map.** Low-zoom cells are aggregate Points with counts. Do not draw the
    data.cell metadata as a rectangle. Keep genuine lines/polygons as supplied.
    Unconfigured layers remain listed with available:false and a short reason.
    Use UTF-8 labels “Läänemeri” and “Lähis-Ida” without secondary conversion.
12. **Remove retired UI.** Support et (default) and en only; remove Russian,
    Latvian, Lithuanian and Finnish interface/catalogue/narration/place choices,
    while preserving factual publisher text/languages. Remove ferry/ice-road/
    road-weather/road-warning, stock compare and prediction-market entry points.
    Their authenticated tombstones return410 FEATURE_REMOVED. Russian source
    rows are disabled, retained for possible administrative re-enabling.

Every panel needs loading/empty/stale/upstream/config/auth/locale acceptance.
Use the current829-key et/en catalogues and generated DTOs instead of rebuilding
shapes. Backend qualification reports distinguish real cache data, explicit
mock fixtures, missing credentials and redistribution/licence restrictions.

Implement this plan in order. Claude owns UI; Codex owns backend/device/SDK.
[FRONTEND-HANDOFF.md](FRONTEND-HANDOFF.md) covers setup, logins, contracts,
scenarios, time controls and verification.

**Existing** means source and API wiring were inspected, not that every control
passed browser acceptance. The owner working tree has31 route declarations and
25 page components. The unchanged180-file clean copy is fingerprinted in
[the rehearsal context](backend/verification/frontend-final-clean-context.json).
No frontend code was changed. Integrate the owner's committed frontend into this
branch before hosted CI can check it out.

## 1. P0: shared infrastructure

| Work                 | Existing                                                            | API / hook                                                     | Acceptance                                                                                                                                                                      |
| -------------------- | ------------------------------------------------------------------- | -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Scoped client        | `api/client.ts` uses generated fetch; custom query wrappers exist   | `@hommik/api-client`; `HommikProvider` and hooks from `/react` | Cookies, cancellation and private-cache clearing on account/401/device-generation changes; avoid duplicate unsynchronised auth caches                                           |
| Capabilities         | Review adoption per page                                            | `useGetApiV1Capabilities` or `useCapabilitiesV2`               | Follow cursor pages; use exact ids, localized unavailable reasons and limits; backend authorization stays authoritative; unknown hardware stays unknown                         |
| Two-language copy    | Existing local UI dictionaries require migration                    | `useGetApiV1I18nByLang`                                        | Adopt829 server keys in et/en; match path/query locale; preserve publisher/user originals. Follow current content preference options.                                           |
| Canonical data       | Existing wrappers retain native DTOs                                | V2-suffixed generated hooks                                    | Render Resource freshness, section statuses, explicit Money currency/unit/incVat and signed pagination; never reinterpret an error as empty data                                |
| SSE                  | `stream/StreamProvider.tsx` exists                                  | `useStream`, `useStreamEvent`;21 generated payload types       | Refresh snapshots on connect/resync; connection state, scoped replay, viewport subscription; discard private data on account/ownership change                                   |
| Search               | `SearchDialog.tsx` has local pages/commands and older remote groups | `useGetApiV1Search`                                            | Adopt discriminated `results.items` targets, independent `resultCursor`, settings and private household results. Commands suggest existing mutations and require confirmation   |
| Crash reports        | New consumer needed                                                 | `postApiV1ClientErrors`; `diagnostics.client-errors`           | Report unexpected boundary/unhandled failures once; omit raw message/stack; discard reporting errors; Pi uses current generation; never recursively report handled API failures |
| Development controls | New toolbar needed; motion playground is separate                   | Generated GET header params and SSE `query.scenario`/`now`     | Put controls in requests/cache identity, reset pagination; eleven states below; real validation/auth/capability failures remain authoritative                                   |

The [generated manifest](packages/api-client/src/manifest.generated.json) maps
**every method/path to its exact fetch function and hook**, including mutations.
Each page below names its primary hook; related paths use the manifest's matching
generated hooks. Request bodies/examples are in [OpenAPI](backend/openapi.json)
and [API_EXAMPLES.md](backend/API_EXAMPLES.md). Do not recreate business DTOs.
Build the SDK before reinstalling the frontend's copied `file:` dependency;
`npm run setup` now enforces this order.

All applicable pages need normal/loading, empty, stale, slow, upstream/config
errors,401/403, locale/timezone, cursor reset and lost-access acceptance. OpenAPI
`x-hommik-development` specifies which states apply to which operation. Mutations
and genuine errors remain real; unsupported combinations retain ordinary results.

## 2. P0: account and core pages

API paths below are relative to `/api/v1`.

| Page                      | Existing frontend                                      | Endpoints / primary hook                                                                                                                                           | Capabilities                                                                                                                  | Work and specific acceptance                                                                                                                                                                                                                                                                        |
| ------------------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                       | Panel grid/preferences/data panels                     | `/dashboard`, `/news`, `/weather`, `/electricity`, `/markets`, `/currency`, `/nameday`; `useGetApiV1Dashboard`                                                     | `account.preferences`, corresponding `data.*`                                                                                 | Reorder/hide persistence and independent section failures; preserve healthy panels; negative-prices/no-tomorrow-prices                                                                                                                                                                              |
| `/login`, `/registreeru`  | Auth forms/provider                                    | POST `/auth/login`, `/auth/register`, `/auth/logout`; GET `/auth/me`; `useGetApiV1AuthMe`                                                                          | Public auth and server account decisions                                                                                      | Account-scope invalidation,429, registration onboarding once; later login must not reopen it; specific browser flow covers this                                                                                                                                                                     |
| `/alusta`                 | Guest draft, shared editors, preview/resume controller | `/onboarding` and its step/complete mutations, `/me/preferences`, catalogues; `useGetApiV1Onboarding`                                                              | `account.preferences`, selected features                                                                                      | Guest-to-user handover, partial sections, skip/resume/completion; completed users are not repeatedly prompted                                                                                                                                                                                       |
| `/seaded`                 | Shared onboarding editors and AccountData              | `/settings/schema`, `/me/preferences`, `/me/energy-settings`, `/me/news-filters`, `/me/forecast-settings`; `useGetApiV1SettingsSchema`                             | `account.preferences`, field dependencies                                                                                     | Adopt16 sections/87 writable fields; saved values from declared bindings, defaults are not personal data. Follow option catalogues/constraints, preserve sibling array fields, deliberate consent; expired cursor/slow/missing dependency                                                           |
| `/uudised`                | Feed, filters, source/story hooks and translations     | `/news?sort=top                                                                                                                                                    | latest`, `/news/sources`, `/news/stories`, story coverage/summary, article translation, `/me/news-filters`; `useGetApiV1News` | `data.news`, `data.coverage`, `data.summaries`, `data.translations`                                                                                                                                                                                                                                 | Cursor load-more without repeated stories, ranking versus latest, source/topic/keyword suppression; coverage is factual counts. Source ids/URLs on extracts and translated originals; breaking-news, duplicate/topic floods, summary with fewer than3 outlets |
| `/salvestatud`            | Saved page                                             | `/me/saved` GET/POST/DELETE; `useGetApiV1MeSaved`                                                                                                                  | `account.saved`                                                                                                               | Account-bound state, empty/auth expiry/removed article; clear previous account content                                                                                                                                                                                                              |
| `/elekter`                | Chart/planner/extras                                   | `/electricity`, `/window`, `/cost`, `/stats`, `/monthly-estimate`, `/tariffs`, `/appliances`, `/forecast` and accuracy/summary/best-days; `useGetApiV1Electricity` | `data.electricity`, `integration.forecast`                                                                                    | Final c/kWh includes dated fees/network/VAT; fixed monthly costs separate. Official versus forecast and uncertainty/accuracy per horizon; unavailable model is not zero. Replan on official prices; negative spot, missing tomorrow, fixed contract, DST, weekend/night and missing future tariff   |
| `/seaded/seadmed`, `/seo` | Device list/editor and pairing                         | `/me/devices`, POST `/devices/pair`, device display-settings/status and owner mutations; `useGetApiV1MeDevices`                                                    | `devices.pair`, `device.diagnostics`, `hardware.touch`, `hardware.backlight`                                                  | Select owned display, orientation/night/timezone; unknown hardware stays unknown. Expiring log consent via `/me/devices/{id}/log-consents`; offline-device/night-mode/transferred display, revoked access, bad pairing code                                                                         |
| `/ekraan`                 | Agent bootstrap, scenes/rotation/offline rendering     | Own-device `/devices/{id}/feed`, home/agenda/status/display-settings/broadcasts/releases/images; `useGetApiV1DevicesByIdFeed`                                      | Selected `data.*`, `images.display`, `device.broadcasts`, `device.release-notes`                                              | Pi local proxy/captured generation; native feed supports offline caching, canonical/private images remain online-only. Clear on unpair/disable. Broadcast dedupe/expiry/cancellation, actual shown-note acknowledgement, offline/night/negative states. Physical hardware still requires acceptance |

## 3. P1: public data and daily use

| Page                    | Existing frontend                                      | Endpoints / primary hook                                                                                                                                     | Capabilities                                                                                                               | Work and specific acceptance                                                                                                                                        |
| ----------------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/maailm`               | Globe/event list/briefing/narrator                     | `/events`, `/{id}/briefing`, `/{id}/briefing/audio`, story coverage/summary; `useGetApiV1Events`                                                             | `data.news`, `data.coverage`, `data.summaries`, `data.narration`, `narration.browser-fallback`, `integration.tartunlp-tts` | Source-linked sentences/focus, licensed hosted audio versus browser fallback, extraction notice; breaking-news, absent location/audio, stale/time range             |
| `/turud`                | Watchlist/heatmap/movers/search                        | `/markets`, `/markets/search`, `/heatmap`, `/movers`, `/compare`, `/me/portfolio`; `useGetApiV1Markets`                                                      | `data.markets`, `markets.global`, declared provider dependencies                                                           | Live versus polled, currency on amounts, sparse history/rate limits; source licensing/configuration gaps explicit                                                   |
| `/turud/:symbol`        | Instrument details                                     | `/markets/{symbol}`, candles/profile/news, `/markets/whatif`, `/compare`; `useGetApiV1MarketsBySymbolCandles`                                                | `data.markets`, `markets.global`                                                                                           | Ranges/intervals, null valuation/dividends, normalized comparisons and what-if assumptions; unknown symbol, stale429/503, symbol-change cancellation                |
| `/kaart`                | MapLibre layers/presets/timeline                       | `/layers`, `/layers/{id}?bbox=&zoom=&from=&to=`, `/presets`, `/timeline/summary`, `/chokepoints`, `/map/basemap`, `/map/style.json`; `useGetApiV1LayersById` | Exact `layer.*`, relevant `integration.ais`, `integration.opensky`, `integration.firms`                                    | Attribution, grid counts below zoom5 and capped points above, native geometry; local basemap fallback, viewport SSE, empty history and individual layer unavailable |
| `/laanemeri`            | Baltic view                                            | `/baltic/grid`, `/interconnectors`, `/incidents`, `/ships`, matching layers; `useGetApiV1BalticInterconnectors`                                              | `data.electricity`, relevant layers                                                                                        | Stale flow/capacity separate from outage status; Baltic is a preset, not a global bbox restriction; missing AIS/empty/history                                       |
| `/riik/:iso2`           | Country page                                           | `/countries/{iso2}`, `/{iso2}/timeline`, `/events`; `useGetApiV1CountriesByIso2`                                                                             | `data.countries`, `data.weather`, `data.news`, layers                                                                      | Section statuses, capital weather, original indicator year/unit, absent trade/advisory, selected-language place names; invalid country/partial providers            |
| `/signaalid`            | Signal panels                                          | `/signals/central-banks`, `/commodities`, `/predictions`, `/macro`; `useGetApiV1SignalsMacro`                                                                | `data.signals`                                                                                                             | Observed dates/units/gaps/unknown meeting dates, informational probabilities without betting links; per-panel unavailable/stale                                     |
| `/liikumine`            | Transport page                                         | `/transport/stops`, `/departures`, `/status`, `/airport`, `/ferries`, `/roads`, `/me/stops`; `useGetApiV1TransportDepartures`                                | `data.transport`                                                                                                           | Empty/no service versus failure, nearest stop can be null, import/warmup bounded errors; no-location/stale/before-first/after-last departure                        |
| `/hommik`               | Digest page                                            | `/me/digest/today`, `/today/audio`; `useGetApiV1MeDigestToday`                                                                                               | Selected `data.*`, `data.narration`                                                                                        | Independent sections/source links/local date, audio unavailable/fallback, morning/evening clock; no invented cold-cache summary                                     |
| Weather/calendar extras | Dashboard panel components; no dedicated weather route | `/weather`, compare/nature/nowcast/radar, `/calendar/today`, `/calendar/holidays`; `useGetApiV1Weather`                                                      | `data.weather`, `calendar.personal`, `integration.smart-home` for indoor sensors                                           | Radar attribution/gaps, unknown pollen/sea data, holidays/day length and indoor sensor unavailable; city changes/timezones/stale feeds                              |

## 4. P1: household and account surfaces

| Page                                                     | Existing frontend                                                | Endpoints / primary hook                                                                                                                                                            | Capabilities                                                                                                       | Work and specific acceptance                                                                                                                                                                                                                                                       |
| -------------------------------------------------------- | ---------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/kodu`                                                  | Agenda/lists/notes/reminders/parcels/members/calendar components | `/me/households`, `/households/{id}/space` and household mutations, `/me/agenda`, `/me/calendars/connections`, `/me/parcels`, `/parcels/carriers`; `useGetApiV1HouseholdsByIdSpace` | `household`, `calendar.personal`, `integration.ics`, `integration.google-calendar`, `integration.outlook-calendar` | Roles, invite expiry, consent/read-only providers; refresh on household SSE/lost membership; parcels are manual bookmarks, not carrier delivery tracking                                                                                                                           |
| `/households/invite`, `/connect/calendar/callback`       | Invite/callback exports of HomePage                              | Invite accept, calendar OAuth start/callback/refresh/disconnect operations from manifest                                                                                            | `household`, selected calendar integration                                                                         | Expired/used invite, logged-out return, denied OAuth/changed membership; keep tokens out of caches/logs                                                                                                                                                                            |
| `/automaatika`                                           | Page and editors                                                 | `/me/integrations`, HA/Shelly connect/entities/actions, `/me/automations`, `/{id}`, schedule/actions and `/savings`; `useGetApiV1MeAutomationsByIdSchedule`                         | `home.automations`, `integration.smart-home`, `integration.forecast`                                               | Plan versus execution, safety/runtime, measured versus estimated savings, forecast versus official basis. Confirm physical actions; never invent acknowledgement; negative/no-tomorrow/offline/no-integration/replan/failure history                                               |
| `/teavitused`                                            | Notifications page                                               | `/me/notifications`, read mutations, `/me/alert-rules`, `/me/alerts`, push settings/subscriptions, `/push/key`, email settings; `useGetApiV1MeNotifications`                        | `integration.web-push`, `integration.email`, target feature                                                        | Browser permission separate from deliberate category opt-in, quiet hours/unsubscribe; missing SMTP/push must not break in-app inbox; empty/stale/429                                                                                                                               |
| `/tegevused` (new route)                                 | No activity page inspected                                       | `/me/activity`; `useGetApiV1MeActivity`                                                                                                                                             | Login/resource dependencies                                                                                        | Typed event/title/target, signed filter-bound cursor, tied timestamps, removed membership/transferred display. Command record is not execution proof; parcel.saved is a bookmark. Payments/automatic parcel movements/verified installation history remain uncovered               |
| Image library (new settings/device surface)              | No dedicated library inspected                                   | `/img/info`, `/img`, `/me/images` GET/POST, PATCH/DELETE `/{id}`, POST `/{id}/url`, device shared list/signing; `useGetApiV1MeImages`                                               | `images.storage`, `images.display`, storage/upload limits                                                          | Upload/rename/delete, deliberate display sharing, blurhash then WebP/AVIF. Signed URLs bind expiry/session/generation/revision. Refresh403, clear logout/unshare, no persistent private-photo cache; quota/revoked/EXIF tests. Full photo scene remains unavailable under `photos` |
| Privacy in `/seaded`                                     | AccountData controls                                             | `/me/export`, account delete, analytics settings/history/feedback; `useGetApiV1MeExport`                                                                                            | `data.analytics`, current account authorization                                                                    | Explicit analytics consent, export/delete confirmation/reauthentication; additionalData schema21/59 groups. Feedback links real resources; no secret payloads in diagnostics                                                                                                       |
| `/unustasin-parooli`, `/taasta-parool`, `/kinnita-email` | Three recovery components                                        | Auth forgot/reset/verify/resend operations in manifest                                                                                                                              | Email availability; neutral account-discovery responses                                                            | Expired/used links, strength/throttling, disabled email, reset revokes sessions; queued mail is not delivered mail                                                                                                                                                                 |
| `/mis-on-uut`                                            | Releases page                                                    | `/releases`, own-device release offers/acknowledgement; `useGetApiV1Releases`                                                                                                       | `device.release-notes` for displays                                                                                | Authored et/en notes, versions/empty; shown/acknowledged note is not proof of installed OTA                                                                                                                                                                                        |
| `/dev/motion`, `/*`                                      | Motion playground and not-found                                  | No new backend endpoint                                                                                                                                                             | Nonproduction route policy                                                                                         | Preserve development guard/404; scenario controls are separate                                                                                                                                                                                                                     |

## 5. P1: administration — new routes

No admin page appears in the inspected App. Use `admin.console` for navigation;
every API checks the current site administrator. Organization membership alone
grants no site-admin permission. Primary hook: `useGetApiV1AdminDevices`; exact
hooks/paths for every related operation are in the manifest.

| Surface                     | Existing backend resources                                                                          | Work / acceptance                                                                                                                                               |
| --------------------------- | --------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Fleet/users                 | `/admin/devices`, device details/log requests, `/admin/users`, disable/enable                       | Owner/online/version filters; diagnostics separate from expiring owner log consent; confirmations, final-enabled-admin protection, offline/transferred displays |
| Jobs/sources/audit          | `/admin/job-catalog`, `/jobs`, `/job-requests`, `/data-sources`, `/feeds`, `/audit-log` under admin | Queued202 is not completion; interrupted/lost-lease runs, null metrics and permitted manual jobs                                                                |
| Source quality              | `/admin/data-quality`, `/admin/data-quality/alerts`, acknowledgement                                | Denominators/last success/seven-day baseline; acknowledgement is not resolution or outlet credibility                                                           |
| Feature policy              | `/admin/feature-flags/catalog`, rules/evaluation                                                    | Scope/rollout/revision/global-disable precedence and actual subject authority; configuration/licensing still required                                           |
| Editorial/classifiers       | Curated stories, feedback/labels, classifier examples/evaluation resources                          | Expiring pin/hide, source review before labels, current versus obsolete examples, factual coverage; review does not deploy classifiers                          |
| Broadcasts/releases         | Broadcast and release management operations                                                         | Explicit fleet/selected target, authored locales, expiry/cancellation/actual acknowledgements; notes do not install software                                    |
| Aggregate analytics/ranking | Admin analytics and ranking-evaluation resources                                                    | Consent-aware counts/units/windows and sample limits; replay uses observed data with explicit weaknesses                                                        |
| Experiments                 | Admin experiment/results resources                                                                  | Draft versus activated immutable revision, consent/flag/generation fences, descriptive confidence intervals; exposure only after actual visibility              |
| Email/push operations       | Email outbox/suppression resources and user settings                                                | Queued/sent/failed, unsubscribe/quiet-hour deferral, authorized private data only                                                                               |
| Crash inbox                 | `/admin/client-errors`; `useGetApiV1AdminClientErrors`                                              | Kind/version/device/time filters, safe route templates/bundle hashes/positions, retention/empty/503/429 and signed cursors; raw messages/stacks are discarded   |

## 6. P2 / blocked product work

Solar, loans, subscriptions/billing, full photo scenes, organization management,
support, RMA and referrals have read-only demo previews, not complete production
APIs. Capabilities remain `NOT_IMPLEMENTED` where declared. `/demo/catalog` may
power a labelled development gallery; `preview:true`, `actionable:false` must not
be presented as production CRUD. No payments, carrier tracking, real hardware,
provider account creation or support delivery were verified by this task.

Explain provider prerequisites using capabilities. Hosted TTS is approval-gated;
restricted market/OpenSky redisplay terms remain operator prerequisites. See
DATA-SOURCES.md, FORECAST.md and PROGRESS.md for source/model gaps. Synthetic
forecast history is not production backtest evidence.

## 7. Acceptance order

1. Finish shared infrastructure and core P0 flows, preserving owner components.
2. Run product/device browser flows and all eleven demo-state tests. They verify
   specific flows/proxy states, not every page or physical hardware.
3. Adopt all six Phase3 support APIs, finish P1 daily-use/home pages, then admin.
   Add page-specific browser coverage as part of frontend work.
4. Test supported empty, stale, error-upstream, error-not-configured, slow,
   breaking-news, negative-prices, no-tomorrow-prices, offline-device,
   subscription-lapsed and night-mode. Writes and authorization remain real.
5. Run clean setup/build, doctor, contract/drift checks, full backend tests and
   scenario audit. Hosted CI must use the committed owner frontend.
