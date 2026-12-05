# Frontend build plan — API38 finalisation in progress

The new `/screen?layout=desktop|portrait|landscape|mobile` handler and fixtures
are implemented after the contract commit. Use its ten typed sections for the initial view, including
news lead/headlines/events; remove the duplicate news request. Render section
errors individually. On a cold snapshot, show the supplied header and loading
states, then refetch on private `screen.updated`. Keep one stream with
`topics=screen,prices,news,electricity,notifications,departures,vehicles` and
the selected line/stop filters. Mount the stream once at the application root
and distribute that connection; child modules subscribe to it. Heatmap snapshots
are compact; open the index endpoint for all constituents. Focused screen,
transport, replay and feed checks pass63 tests with one provider-specific skip;
the complete Part2 qualification is pending.

Heatmap/map handlers are implemented (live activation pending): select `index=sp500`,
`eurostoxx50` and `omxt`. Render missing prices/caps as unavailable; S&P
`isTop100:null` means the backend cannot yet determine a complete ranking.
Once complete, show100 named tiles plus each sector's `others`; the full
constituent list remains available. Keep reference and quote attribution.
Low-zoom map aggregates are count **points**; `data.cell` is metadata and must
not be drawn as a rectangle. Keep unavailable layers visible with their reason.

The corrected real S&P snapshot now has503 prices/caps and complete top100
tiles; Tallinn has18 prices/caps. EURO STOXX has50 prices but partial cap
coverage. Show unknown-cap securities explicitly; do not invent their sizes or
silently omit them. Retain the source publication date and holdings cross-check
attribution for the S&P reference.

Electricity/signal contract increment: `/electricity/now-summary`, `/electricity/month`,
`/electricity/plan` and `/signals/euribor`, plus aligned macro history and EUR
commodity history, now have handlers with136 passing focused checks. Live
activation and the full Part2 audit are pending. Forecast reads
gain `forecastAvailable`; false still permits official day-ahead prices.

- Electricity: use the planner for both today and the week; display coverage,
  missing dates, final prices and separate monthly fixed charges. Package labels
  are supplied by the backend. Publication notices reuse explicit electricity
  alert or forecast-change subscriptions.
- Euribor is a delayed fixing, with its fixing date. Loan reset amounts apply
  that latest known rate as an estimate; they are not a prediction of the future
  fixing. Translate the stable assumption IDs in et/en.
- Macro cards use `latest` for the shared EE/EU period and `history` for paired
  sparklines. Prefer commodity `priceEur`/`eurUnit`; retain `fxDate` and source
  attribution and show missing FX/history honestly.

Part2 transport handlers and fixtures are implemented, and the real server runs
API38. The focused real-source probe passes13/13, including GPS, route geometry,
favourite filters and a vehicle stream. The remaining Part2 electricity,
signals, heatmaps and one-screen work is still in progress.

- Replace ferry/road/prediction-market/stock-comparison entry points; their
  authenticated tombstones return410 `FEATURE_REMOVED`.
- Nearby stops: `/transport/stops/nearby` returns distance, an explicitly
  approximate walk and lines/directions. Batch requests use
  `/transport/departures?stopIds=...`; render nullable walking/`leaveIn` values
  honestly and show a negative leave time as already passed. The old singular
  `stopId` query remains a compatibility branch, without cursor pagination.
- Use `/transport/vehicles?lines=...` and `/transport/lines/:id/shape` for the
  stops map. Do not invent a next-stop or delay label when those fields are null.
  Save per-stop line/direction filters with `PUT /me/stops/:stopId`.
- Reuse one `/stream` connection. Opt into `topics=vehicles,departures` with
  `lines`/`stopIds`; apply reset batches when reconnecting.

The finalisation brief supersedes the older guest-first flow below. Backend
Part1 account and language changes passed both complete database suites and the
real/mock audits. No frontend source has been edited.

1. Add the login gate before data queries: 401 `AUTH_REQUIRED` leads to login or
   the static intro. `GET /public/intro?lang=et` needs no session and returns only
   three feature lines. Remove guest cookies/session merge inputs everywhere.
   Image/audio URLs also require the session cookie or a paired-device bearer
   token, in addition to any URL signature. Use credentialed requests (or a
   credentialed fetch followed by a blob URL) for binary assets.
2. Replace first-registration forms with `GET /onboarding/questions` and
   `PUT /onboarding/answers/:questionId`. Render the returned bilingual title,
   help, options/default and `visible` branch. Send the latest revision; on409
   `ONBOARDING_CONFLICT`, reload before retrying. Save each answer immediately.
   Keep “Ei tea / jäta vahele”; use the existing complete/skip endpoints.
3. Refresh `POST /onboarding/preview {preferences:{}}` after saves. It uses saved
   answers and cached real sections. Fixed contracts with no entered rate keep
   final pricing unavailable; show the configuration help rather than a price.
4. Offer optional `POST /onboarding/address` after city selection. Do not place
   the address in a URL, analytics or error reports. Default `storeAddress:false`;
   label the explicit consent checkbox. Display returned nearest stops/walking
   estimates and `Maa- ja Ruumiamet, In-AKS` attribution. Saving without consent
   retains only stop IDs. Turning consent off in preferences clears the address.
   Allow direct stop selection if geocoding is unavailable or ambiguous.
5. Add the admin-mode toggle via GET/PUT `/me/admin-mode`, accessible to a verified
   stored admin even while mode is off. Ordinary accounts receive403 here. Hide
   admin navigation when `/me/admin-access` is false; `ADMIN_MODE_OFF` prompts the
   admin to use settings. No admin password is seeded. Local development without
   SMTP prints the email verification URL in the API console.
6. Add five admin stats pages using `/admin/stats/users|onboarding|usage|devices|system`
   and the filtered `/admin/audit-log` before/after view. Activity estimates label
   their HLL method/error; system percentiles cover process lifetime. Send only
   enum module actions to `/me/usage`; never article IDs, search terms or URLs.
7. Expose optional loan settings through GET/PUT `/me/loan`. The later Euribor
   card will use these saved values. Regenerate/use the current API client; owner
   export now includes questionnaire and loan records (schema22/61 groups).

8. Use **et/en only**, with Estonian as default. Remove Russian, Latvian,
   Lithuanian and Finnish interface selectors, dictionaries, narration voices and
   place labels. `/i18n/:lang` supplies829 complete keys in each supported
   language. Preserve article quotations and publisher language metadata. Russian
   source rows remain disabled and can be re-enabled administratively.

Remaining Part2/3 UI items will be added with their contract/implementation:
one `/screen` layout, stops/vehicles, electricity summary/month/planner, Euribor
and signal histories, three index heatmaps, point aggregation and feature removal.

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
