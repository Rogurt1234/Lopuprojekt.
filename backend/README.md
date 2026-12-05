# Hommik backend v38

The [finalisation report](FINALISATION.md) records the verified account reset,
data changes, complete test/audit results and performance limits. All active
operations have [curl examples](API_EXAMPLES.md).

Finite GET responses negotiate Brotli/gzip, expose representation ETags and
support authenticated304 revalidation. Account data stays private; sensitive
routes keep no-store. Fifteen-second serialized snapshots retain owner/device,
preferences, feature/policy and locale context. Successful mutations invalidate
them; authentication and current authorization still run on cache hits.
Keep-alive is60seconds. Heatmap, news-ranking and electricity-summary jobs warm
shared calculations; screen snapshots refresh in the background.

`npm run load:screen` needs Node22.16+ for the SQLite online backup API (the
normal server still supports Node20.19+). It clones the configured **real**
SQLite database, validates that no fixture data exists, creates500 temporary
users/sessions only inside the clone, and warms populated screens. It measures
500 SSE connections, a500-request burst and60seconds of staggered30-second
screen polling. External sockets/fetches and delivery credentials are disabled
in the worker. Only screen-refresh/SSE jobs run. Isolated request limits are
raised because the generator shares one IP; the running API is unchanged.
The JSON report separates warmup, burst/steady latency, errors, cache hits,
heartbeats, CPU/memory and source conditions. Allow space for a full DB clone.
It never adds load identities or fabricated data to the real database.

`GET /screen?layout=desktop|portrait|landscape|mobile` returns the one-screen
snapshot for a session owner or paired display. All ten sections have explicit
statuses; cold real reads return the available header while snapshots build
asynchronously. A15-second job refreshes recently used snapshots. Subscribe
once to `/stream?topics=screen,prices,news,electricity,notifications,departures,vehicles`
and refetch on private `screen.updated` invalidations. Keep the stop/line filters
on that same connection. No duplicate initial news request is needed.

API38 finalisation adds `/electricity/now-summary`, `/electricity/month`,
`/electricity/plan` and `/signals/euribor`; exact shapes and curl examples are in
the root contract and `API_EXAMPLES.md`. Forecast reads return official prices
with `forecastAvailable:false` when the optional model is unavailable. Monthly
bills assume uniform consumption across actual local-month hours and report
incomplete price coverage. Publication notices require an explicit electricity
alert or forecast-change subscription. Euribor loan-reset amounts hold the
latest known fixing; they do not predict the next fixing.
`EURIBOR_REDISPLAY_APPROVED=false` is the default: commercial mode requires
external EMMI redistribution permission before enabling this setting.

Transport now exposes nearby stops, batched departures, favourite line/direction
filters, route shapes and opt-in live vehicle/departure SSE topics. The real
Tallinn GPS/GTFS sources are verified; unknown delay/next-stop data stays null.
Ferries, road conditions, prediction markets and market comparison return410
FEATURE_REMOVED after authentication. `LEGACY_TRAVEL_DATA_ENABLED=false` keeps
retained internal ferry/road parsers disabled. The new migrations persist route
metadata and index departure/favourite foreign keys for large real databases.

Account finalisation requires a cookie session or paired device for every data
route. Public intro/auth/health and device pairing bootstrap remain available.
Guest sessions have been removed. The interface supports Estonian (default) and
English, with829 complete catalogue keys per language. Verified ADMIN_EMAILS
accounts gain the audited admin role; admin-mode off retains the role and denies
admin operations with ADMIN_MODE_OFF. The current portable export is22/61 groups.
See Contract38 and FRONTEND-TODO for the questionnaire, address consent and stats.

SQLite starts in WAL mode with four pooled connections, so reads can use the
last committed snapshot while ingestion writes. The shared writer queue still
serializes mutations; an explicit `connection_limit` in DATABASE_URL is respected.
Use SQLite's backup API or `VACUUM INTO` when backing up a running database so
committed WAL transactions are included. PostgreSQL keeps its existing pool.
See [SQLite concurrency](https://www.sqlite.org/wal.html) for the storage model.

Frontend reporting API36 accepts rate-limited `POST /client-errors` and exposes
sanitized reports to site administrators at `GET /admin/client-errors`. Only route
templates, build version, known error names, bounded asset hashes/positions and
verified current user/device attribution are retained. Raw messages/stacks, full
URLs, request secrets and IP/user-agent values are discarded. Reports stay local;
this endpoint does not forward to Sentry or trigger notifications. Set
CLIENT_ERRORS_ENABLED=false to stop intake. Retention defaults14d/10,000 rows per
origin, with bounded CLIENT_ERROR_RETENTION_DAYS/CLIENT_ERROR_MAX_RECORDS settings.
Portable export is21/59 groups. Pi7.2.12 forwards current-generation reports without
offline caching. See Contract36 and the generated examples for the exact inputs.

Image API35: `/img` serves resized WebP/AVIF; `/img/info` returns output dimensions,
bytes, attribution URL and blurhash. Public fetches use pinned public DNS on every
redirect, bounded retries and a six-hour real/mock-separated cache (seven-day stale
limit). Supported SVG geometry is rebuilt before rasterization; local references
are expanded within node/depth/byte bounds. External references/active content are
rejected. Private `/me/images` uploads use JSON base64 and normalize to encrypted
WebP in ImageAsset. Preserve the integration keyring with DB backups. Image uploads
are authenticated and rate-limited before their exceptional bounded body parser;
all other JSON requests retain64KiB. Configure the five IMAGE\_\* variables in
`.env.example`. `IMAGE_UPLOADS_ENABLED=false` blocks new uploads while preserving
authorized reads, deletion and export. Default quota is100MiB/500 normalized assets.

Private URLs expire in at most five real minutes and recheck the owner session or
shared display's current generation before and after rendering. Unsharing, updates,
deletion, logout and ownership changes invalidate links. The Pi7.2.12 proxy keeps
these images online only. `images.storage`/`images.display` and capacity limits are
published by `/capabilities`; the complete photo scene remains unimplemented.
See [image contract](../CONTRACT.md), [generated curls](API_EXAMPLES.md) and
[frontend work](../FRONTEND-TODO.md). Portable export schema21 contains59 record
groups including the owner's normalized image bytes and metadata.

GET /api/v1/i18n/:lang serves the complete server interface catalogue in
et/en/lv/lt/fi, including settings/activity/search copy. Path language is
authoritative. The existing catalogue endpoint keeps its native three-language
query and gains the same key set. `npm run typecheck` writes the current
verification/i18n-coverage.json missing/invalid-key report; CI uploads it.
That live report is ignored; uniquely named qualification evidence is committed.

Run `npm run test:e2e` for the five existing product/agent browser flows and `npm run test:e2e:demo` for eleven scenario rehearsals through the current frontend and Vite proxy. Each harness owns a new hash-bound test database and temporary media directories; neither uses the persistent demo or real database. The scenario run seeds the full demo, checks native/canonical schemas and selected states in the browser, and resets the selector afterward. It verifies transport and representative responses, not every page's finished UI. Reports are `verification/e2e-v8.json` and `verification/e2e-demo-scenarios.json`. CI requires the frontend owner's committed source and lockfile.

OpenAPI3.1 is generated from the runtime Zod registry. After editing a contract, update its exact examples in src/api/examples.json, run `npm run docs:generate` and `npm run contract:check`, and commit openapi.json/API_EXAMPLES.md. The check compares mounted Express routes with the spec, rejects duplicate operationIds and validates request/response/SSE examples. CI also runs response-enforcement and OpenAPI tests and rejects generated drift. Documentation examples never supply production data. The typed SSE catalog is the x-hommik-sse extension; its payloads have named component schemas.

Phase2 serving fixes replace bulk ranking expiry with a transactional shared revision and handle concurrent speech-cache rename/delete races. npm test and test:e2e use media/narration directories inside their temporary workspace. Direct Vitest execution is refused: use `npm test -- tests/example.test.ts`. For a dedicated PostgreSQL database whose name ends in `_test`, migrate it first and run `npm run test:configured -- tests/example.test.ts`; its asset directories are temporary. The supported harness creates a database-bound internal test marker automatically. Do not copy a marker into your environment or point tests at dev.db. `npm run test:isolation` verifies the guard without opening a database. See [the test-isolation incident report](TEST_ISOLATION_INCIDENT.md) and PHASE2_RACE_NOTES.md.

V25 adds the reviewed-feedback classifier loop: GET /admin/classifiers/status, GET /admin/classifiers/accuracy and POST /admin/classifiers/retrain (default evaluate; train permits gated activation). Apply migration41 with normal db:migrate/db:generate commands; no article reset or new environment variable is needed. The weekly Monday04:00 Europe/Tallinn job learns conservative context rules from approved public RSS snapshots, holds out whole story groups and preserves static rules unless every quality/lineage gate passes. data.classifier-learning is the global ingestion/training switch. Missing labels produce unavailable status and null accuracy, never invented training data. See CLASSIFIERS.md and CONTRACT.md v25; exact commands for every endpoint remain in API_EXAMPLES.md.

Phase2.6 adds npm run ranking:evaluate for strict offline fixture evaluation and read-only current-real diagnostics. See ../RANKING.md for commands, actual tables and the missing historical-slate/engagement limitation. Default publisher diversity caps now combine language editions, with versioned ranking fingerprints. No new HTTP endpoint, provider, flag or agent version is added.

V24 adds GET /reference/official-sources and optional official:true markers on Article/source DTOs. Government and Health Board RSS feeds are verified and seeded; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. Run the normal db:migrate, db:generate and db:seed commands to apply migration40 and configure these sources. The additive SQLite migration preserves source rows; PostgreSQL has equivalent DDL. Existing ten-minute RSS ingestion stores/deduplicates actual publisher entries, while integration.official-feeds can pause official ingestion globally. The public catalogue reports operational metadata without a provider request, caches60seconds and may return matching real status up to24hours old with stale:true. Its verification.newestItemAt is the verification-time publication snapshot; live fetch dates are separate. Unmarked DTOs retain their exact prior fields/hashes, and agent7.2.9 needs no change. dev:mock explicitly seeds fictional example.invalid articles and isolated fixture status only; no fake FeedFetch success is stored. Content reuse permission remains unclear; retain attribution and complete owner licence review. See CONTRACT.md v24 and DATA-SOURCES.md.

Algorithm rss-mmr-2 accepts quotations only from the latest eligible article or direct headline matches to it; background summary words cannot link unrelated developments. Broad topic clusters or headlines without a lexical cross-language match can return insufficient source text. Cache snapshots include the latest headline anchor even if its own snippet was not selected.

V23 adds GET /news/stories/:id/summary and paired generation-fenced POST /devices/:id/story-summary. Clusters need at least3 distinct canonical outlets; the API selects2–3 unchanged complete RSS sentences from distinct outlets using deterministic TF-IDF/MMR. Every sentence carries original source id/name/language/URL and exact UTF-16 offsets. Insufficient outlets/text returns an explicit unavailable200 state, never invented prose. data.news/data.summaries gate replies; cache freshness60seconds, safe real-only stale fallback at most7days. Source hashes, exact quotes/metadata, story curation and all contributing article ids are checked before serving. Cross-language semantic repetition and unusual abbreviations remain known lexical-method limits. No model, source key, migration or UI code is needed. dev:mock seeds fixture-summary-story after ordinary ranking initialization; repeated explicit fixture loads restore their owned article/cluster assignments. See CONTRACT.md v23 and FRONTEND-TODO.md.

V22 adds GET /news/stories/:id/coverage, paired generation-fenced POST /devices/:id/coverage and GET /reference/coverage-regions. Comparisons group language editions under canonical outlets, keep RSS publication times separate from first observations, and classify only recorded publisher geography. Counts carry no political/reliability rating. data.coverage and data.news gate fresh/stale coverage; the250-row ODbL reference remains public. Cache freshness60seconds, real-only stale fallback at most7days, current story/article visibility checked on every response. Maximum5000 articles/100 outlets; at most10 displayed headlines per outlet with full counts. No new environment variable or migration is needed. dev:mock seeds fixture-coverage-story; fixtures never enter real paths. See CONTRACT.md v22 and FRONTEND-TODO.md.

V21 adds narration metadata at GET /events/:id/briefing/audio?lang=et and authenticated GET /me/digest/today/audio?lang=et, plus paired POST /devices/:id/narration and a public-content WAV asset endpoint. Metadata returns immediately with AUDIO_PENDING while a durable monitored job builds audio. No private morning data is synthesized. TARTU_TTS_ENABLED defaults true; **TARTU_TTS_USE_APPROVED defaults false** and must remain false until the operator verifies permission for the intended use. The API's hosted commercial use requires prior written consent. TARTU_TTS_API_KEY is optional; NARRATION_DIR defaults ./var/narration and must be a dedicated private-writable cache directory, preferably a shared mount if multiple API replicas serve assets. Narration runs on demand and every minute; cleanup runs every15minutes. Freshness7days/hard expiry14days,64MiB cache,100MiB free reserve. Browser speech fallback has its own feature flag. Never autoplay or send private content to a browser network voice without the UI's disclosure/consent. Explicit mock mode seeds fixture-narration-event and its genuine self-authored sample WAV; real mode never imports it. No model weights or accounts are required. See CONTRACT.md v21, DATA-SOURCES.md and FRONTEND-TODO.md.

V20 adds separate cached news translation into et/ru without changing Article/feed/export shapes. See [translation worker setup](../translation/README.md), [contract](../CONTRACT.md), [source/licence inventory](../DATA-SOURCES.md) and [frontend handoffs](../FRONTEND-TODO.md). TARTUNLP_ENABLED defaults true; set false to disable hosted processing. TARTUNLP_API_KEY is optional. Configure TRANSLATION_LOCAL_URL and TRANSLATION_SERVICE_TOKEN only for a private installed-model worker; TRANSLATION_TIMEOUT_MS defaults7000. Invalid optional settings disable that provider without failing core startup. Three feature flags control translation and each provider. GET /news/:id/translation?language=et and POST /news/translations expose original + marked translated snippets; device POST /devices/:id/translations additionally requires its captured generation. The explicit mock mode seeds fixture-translation-en for et/ru; real failures return stale real translations or an honest unavailable state. Health/admin quality include both providers, with no scheduled-silence incident for on-demand use.

Release notes are specified in CONTRACT.md v19 and remain separate from OTA artifacts/rollout. Migration39 adds immutable localized Release rows and generation-scoped acknowledgements. Public GET `/releases` supports publication-time/version/channel filters and cursor pagination; verified admins publish through POST `/admin/releases`. A paired device reads only its exact runtime's unseen notes and acknowledges them idempotently after display. Notes do not install a bundle, send a fleet message or create analytics. No production note is seeded. Export19/57 groups adds current-owner/current-generation releaseAcknowledgements, cleared on unpair/erasure and retained at most13months. Agent7.2.5 offers notes only after an observed version change and independent guard confirmation; fresh installs establish a baseline. [Release-note verification](V19_RELEASE_NOTES.md) and FRONTEND-TODO.md describe the remaining renderer work.

Experiments are specified in CONTRACT.md v18; migration38 works with either database provider. Admins create immutable scene-order/duration definitions and use revision-fenced status changes. Authenticated users and current devices fetch deterministic assignments and explicitly report daily exposure/conversion only with analytics consent and both feature gates. No production experiment is seeded or launched. Results use aggregate subject-days with descriptive Wilson95% intervals; they do not declare winners or prove causal effects. The existing analytics-retention job expires dedupe metadata48h after UTC day start and totals after13months. Private assignments never use offline/stale policy fallback. Agent7.2.4 proxies these calls; renderer integration remains in FRONTEND-TODO.md. See [experiment acceptance](V18_EXPERIMENTS_NOTES.md) and generated curl examples for every endpoint below.

Run `npm run push:verify` for a completely offline encryption/VAPID signature check with fresh ephemeral keys. Its process blocks network transports and prints only verification metadata. No provider account, configured secret or recipient is used. The optional `-- --out=verification/push.json` saves that metadata.

Web Push is specified in CONTRACT.md v17. Migrations36/37 add category consent, subscription expiry/revisions and a durable delivery queue. All nine categories default off; browser permission is separate from server opt-in. `GET/PUT /me/push-settings` shares canonical quiet hours/timezone with preferences, and GET `/me/push-subscriptions` exposes safe provider metadata. Existing enrollment accepts browser expirationTime and real P-256/auth keys, caps ten per owner and fences refreshes. Authenticated `/push/key` keeps its existing shape and now checks a consistent VAPID pair plus effective policy. The backend never delivers a fixture subscription in real mode.

Generate your own VAPID pair only when wanted using `npm run push:keys`, keep its private value in env and set VAPID_SUBJECT to an operator contact. No account or payment is required to generate local keys. Missing/invalid keys or disabled integration are explicit unavailable states; no test-send endpoint exists. Producers enqueue persisted notifications; push-delivery runs every minute and rechecks owner, read state, category, flag, revision, expiry and DST-aware quiet hours before sending. Quota Retry-After is shared per host, and quiet-hour changes cannot accelerate that cooldown. Explicit/provider expiry is cleaned, terminal queue metadata retains30days and inbox records survive delivery failure. Export is version17/56 groups, with no endpoint/key/lease/payload in the new push metadata groups. The optional browser permission, service worker and notification display work is in FRONTEND-TODO.md; real browser delivery was not attempted.

Email is specified in CONTRACT.md v16. Migration35 adds opt-in category settings, metadata-only SMTP delivery records, HMAC recipient suppression and short-lived authenticated bounce receipts. All six et/en templates share `services/email/`; account verification/reset, household invitations and notification/digest producers call the shared SMTP interface. Weekly recap production remains Phase4.7. Missing SMTP is an explicit unavailable state; no fixture email or fake SMTP acceptance is used in real mode.

For a development catcher, run `docker compose -f compose.mailpit.yml up -d`, then set `SMTP_HOST=127.0.0.1`, `SMTP_PORT=1025`, `SMTP_FROM=Hommik <hommik@example.test>`, `SMTP_SECURE=false`, `SMTP_REQUIRE_TLS=false`, with blank SMTP_USER/SMTP_PASS. Browse `http://127.0.0.1:8025`. No relay is configured; captured messages stay local. The container is optional and was not launched during qualification. Tests use an in-process SMTP catcher/stub provider without contacting actual recipients. Production always requires TLS/STARTTLS; configure your own relay and verified sender domain.

`GET/PUT /me/email-settings` manages categories and synchronizes digest/alert consent with existing preferences. `/email/unsubscribe` requires an account/device session in addition to its signed token: GET previews, JSON or one-click form POST opts out; the signed token identifies the subscription. Manual footer links need the frontend confirmation page. `SMTP_DKIM_SIGNED=true` enables the one-click header only after the production relay signs both list headers. `SMTP_BOUNCE_SECRET` enables the private normalized `/email/bounces` adapter protocol documented in CONTRACT.md; a provider-specific adapter must first authenticate its vendor event. Never expose the HMAC secret to browsers or accept unsigned DSNs. Admin delivery/suppression lists omit addresses/bodies; audited suppression deletion sends nothing. Metadata/receipts expire after90/7days, suppression after13calendar months via email-retention every15min. Export is now version16 with54 groups. See API_EXAMPLES.md for all eight curl examples.

Aggregate analytics is specified in CONTRACT.md v15. Migration34 adds account consent, daily enum counters and a short-lived hashed retry ledger. `GET/PUT /api/v1/me/analytics-settings` defaults collection off; a screen reads its current owner's setting through `/devices/:id/analytics-settings` online, with no-store responses. Opted-in clients submit fixed event/feature/scene batches to `POST /api/v1/analytics/events` or their screen's `/devices/:id/analytics/events`, carrying the composed-view generation header for device requests. Agent7.2.3 supports those routes without an anonymous device bypass. It has not been installed on physical screens.

Authenticated opt-out or `data.analytics` blocks return202 ignored with no counter/ledger write. Anonymous submissions are rejected with AUTH_REQUIRED. Accepted data immediately reduces to daily counts in Europe/Tallinn. Counters/ledgers contain no user/device ids, URLs, titles, symbols, coordinates, keywords or raw event times. Batch HMACs expire after48h; a15min retention job removes expired keys and daily counters older than13 calendar months. Existing personalization/engagement records are not repurposed as this feed. These are aggregate interactions, not unique visitors or billable impressions.

Verified admins read `/api/v1/admin/analytics?from=&to=&feature=&event=`. Its three grouped queries use one consistent transaction and real-cache stale fallback. Portable export is version15/51 groups, adding only requester consent metadata. Backend code does not wire UI counters or enable collection for existing users. The real audit exercises consent-off probes, preserving actual production totals.

Feedback submission and reviewed classifier examples are specified in CONTRACT.md v14. Apply migration33 before running updated code. Users submit through `POST /api/v1/me/feedback` and read their own reports with `GET /api/v1/me/feedback`; paired screens use `POST /api/v1/devices/:id/feedback`. Send a request UUID and the typed context; screen callers also send `X-Hommik-Generation` from the state shown when composing the report. The agent/server reject stale views before storing content, and late responses cannot clear newer pairing state. Identical retries return the same report; changed bodies cannot reuse the UUID. Reports are limited to20/hour per authenticated user/device generation, with no offline success queue. Agent7.2.2 adds this bounded proxy route and has not been installed on physical screens.

Verified admins review the existing inbox and use `PUT /api/v1/admin/feedback/:id/label` to approve a real article category/location correction or clear its example. `GET /api/v1/admin/classifier-examples` filters/paginates reviewed snapshots. Training text comes only from actual RSS titles/summaries. Changed/hidden article snapshots have `current:false`. This step creates labelled examples and does not change or retrain production classifiers. Example data observes the news feature gate; no external provider is called.

Portable export is version14 with50 groups. The new requester-only classifierExamples collection omits RSS snapshots, report request keys and admin-only usability fields. Thirteen-calendar-month retention and account/article deletion cascade to examples. Existing feedback response shapes and digest content version10 remain compatible.

Source-quality monitoring is specified in CONTRACT.md v13. Migration32 adds source-level samples and a durable admin incident inbox. `GET /api/v1/admin/data-quality?hours=24` exposes observation counts, the prior seven-day hourly baseline, parse/invalid/duplicate rates and item age; `GET /api/v1/admin/data-quality/alerts` lists incidents. `POST /api/v1/admin/data-quality/alerts/:id/ack` with `{}` acknowledges without resolving a live condition. The `data-quality` job runs every15min and can be requested through `/admin/jobs/data-quality/runs`. It reconstructs historical RSS counts idempotently, checks conditions and retains samples14days/resolved incidents90days. Admin polling provides alerts; this step sends no mail/push.

Counts describe genuinely new RSS articles or parsed API observations, including successive snapshots. Cache hits do not add observations; unknown old parse/duplicate outcomes remain null. Silence checks require a scheduled refresh expectation and are suspended when jobs are intentionally disabled; static/on-demand data and business-day currency do not produce absence incidents. Conservative weather/spot-price checks run before cache/history replacement. Rejected values preserve stale real data or return the existing upstream503. These bounds are operational guards, not claims about market caps or source credibility. Public provider health remains separate from these measured quality statistics.

CONTRACT.md v12 adds server-side feature decisions. Apply migration31 with `npm run db:migrate`; it preserves existing data and adds internal verified organisation membership and generation-scoped device assignments. Administrative flag CRUD is unchanged. Read effective decisions with `GET /api/v1/me/feature-flags` or a device's bearer-authenticated `GET /api/v1/devices/:id/feature-flags`; administrators can inspect a verified subject with `GET /api/v1/admin/feature-flags/evaluate?key=device.broadcasts&deviceId=DEVICE_ID`. Full examples are in API_EXAMPLES.md.

An applicable global OFF is a kill switch. Otherwise device, user, verified organisation and global rules apply in that order, with deterministic SHA-256 rollout. Rules cache for20s and live provider connections check every5s. Failed refreshes never extend a cached enable. Provider credentials and licence approval are still required; an ON rule cannot supply them. Optional network calls, cached reads, jobs and per-viewer streams enforce the rules. Disabled smart-home integrations still permit bounded safety OFF commands. Device agent7.2.1 treats an explicit feature503 as an online policy decision and does not substitute cached private content. This version has not been installed on physical screens.

Administrator operations are specified in CONTRACT.md v11, with a curl example for every operation in API_EXAMPLES.md. Migration 30 adds account disable state, audit attempts/results, scoped flag records, queued job requests, broadcasts, story curation, feedback and consented diagnostics. Run `npm run db:migrate` before starting updated code; the PostgreSQL migration preserves the same application contract. Existing administrator provisioning remains explicit through `npm run admin:grant`; no production administrator is created automatically.

Every `/admin/*` request requires an enabled verified administrator and records a durable attempt before input validation. User disable and session revocation share a database lock with session creation; at least one enabled verified administrator remains. Source metrics use recorded observations and null for unmeasured rates. Safe manual jobs return 202, then a persistent worker links the request to its leased `JobRun`; inspect `/admin/job-requests` for completion. Provider failures remain failed runs. Manual delivery, payments and physical controls are excluded. Queue/broadcast workers run even when automatic ingestion schedules are disabled, because their work was explicitly requested by an administrator.

Broadcasts target paired devices at their current ownership generation. Plain et/en text expires within 24h; cancelled/expired/previous-owner messages are filtered on polling and SSE replay. Curation pins preserve ranking diversity; hides affect saved projections, search, events, country timelines, map news, short links and display content without deleting source articles. Materialized rankings/playlists invalidate atomically. Feedback review is available; submission and labelled classifier data are the later Phase 1.4 item. Flag CRUD is available here; full optional-integration evaluation is the separate Phase 1.2 item. `HOMMIK_ENVIRONMENT` optionally names the deployment and defaults to NODE_ENV.

Agent 7.2.0 diagnostics require the actual owner's 5–20 minute consent, one request per consent and a current generation. The agent reports `health.agentVersion` independently of the renderer's `appVersion`. Its in-memory ring contains at most 200 structured operational events, never raw files, screenshots, free-text errors or private content. Requests collect for at most 5min; completed logs remain readable only while consent is valid. Revocation erases records immediately; the worker clears expired contents every 5s while running. Older/offline agents expose explicit capability reasons. Account disable clears private device caches while retaining the physical credential for re-enablement. These checks do not qualify physical hardware.

For the API availability repair, use the repository-root `npm run setup` and `npm run dev:all`; see [the root README](../README.md). `npm run doctor` checks required/optional configuration, database/migration checksums, model columns/indexes, dependency versions, Python, the listener/proxy and source reachability. Invalid optional settings disable their feature and print variable names without secret values. Required configuration errors list the affected variables.

`npm run test:offline` starts an isolated **real** server with no provider credentials and fails every public provider connection in a test-only preload. It checks every API operation for validated success or a specific JSON 4xx/503, never an empty/unhandled 500 or hang. Private writes in this smoke exercise validation/authentication; full integration tests cover authenticated operations. No production fixture fallback exists.

`npm run test:chaos` requires Node 24 and a complete PostgreSQL server installation: set `CHAOS_PG_BIN` to its bin directory (and optionally `CHAOS_PSQL` to psql). It initializes its own database under backend/.test-resilience-, stops it for ten seconds, checks JSON health/readiness and SSE heartbeats, and verifies recovery with the same API PID. Windows auto-detects the previously installed verification binaries; CI locates its installed PostgreSQL. Successful run logs are copied to verification and the owned temporary database is removed. Failed-run logs remain for diagnosis. The main database, user devices, SMTP and relays are untouched.

The built-in offline country basemap is served at `/api/v1/map/style.json`, with local XYZ tiles and a range-enabled PMTiles archive. It needs no database/provider, fonts or sprites, covers world zooms 0–5, and is attributed to Natural Earth. Rebuild the committed archive with `node scripts/build-basemap.mjs`. It is not a street map. New aggregate section/status and frontend wiring requirements are in [CONTRACT.md](../CONTRACT.md) and [FRONTEND-TODO.md](../FRONTEND-TODO.md).

V10 audit corrections and measured validation are tracked in [V10_NOTES.md](V10_NOTES.md). See the app-wide [data-source licences](../DATA-SOURCES.md) before commercial deployment.

The market adapter interface supports the existing development providers and Twelve Data. Set `MARKET_DATA_PROVIDER=twelvedata` and `TWELVE_DATA_KEY` to select it. `MARKET_DATA_COMMERCIAL=true` forces the approved-provider path, disables legacy provider/cache/WebSocket/commodity fallbacks, and additionally requires `TWELVE_DATA_EXTERNAL_DISPLAY_APPROVED=true` plus an explicit `TWELVE_DATA_LICENSED_SYMBOLS` list. Set that approval only for the operator's written external-display/redistribution and exchange entitlements; a paid personal key alone does not grant them. `TWELVE_DATA_RETENTION_DAYS` defaults to one day and must fit the agreement; `TWELVE_DATA_MIN_INTERVAL_MS` defaults to 1000 ms. Keys use authorization headers, are never returned, and the public `demo` key is rejected in real mode. Missing rights or unsupported symbols return unavailable data rather than another provider. No paid entitlement is installed by this change. Compose reads these settings from `ops/runtime.env`.

Nightly `news-recluster` runs at 02:00 Tallinn. Maintenance commands `node --import tsx scripts/recluster.ts`, `scripts/reclassify-news.ts` and `scripts/regeotag-news.ts` respectively merge story identities, repair categories and backfill the current geotag version. `node scripts/import-place-translations.mjs` deliberately refreshes reviewed CLDR/GeoNames translations; review the data/license diff before seeding. News reads use materialized rankings and never refresh upstream feeds synchronously. Event and market sector APIs accept `language=et|en|ru`.

## Grouped search

Migration29 adds the SQLite FTS5 title-trigram index/triggers and PostgreSQL pg_trgm GIN index alongside the existing full-text indexes. PostgreSQL's trusted extension requires database CREATE privilege. Locale-independent Estonian/Russian folding fixes uppercase Cyrillic text search under a C locale; the trigram candidate index additionally normalizes to ASCII before the common Unicode scorer checks original words. User-visible text is never transliterated. Index function bodies use built-in operations so PostgreSQL's restricted index-build search path cannot hide a nested user function.

`/search` keeps its article aliases and adds four typed groups. Exact title/summary search covers all stored history; typo search scores at most300 indexed candidates and marks lower-bound totals. Source/date filters apply before candidate ranking, with Tallinn calendar days converted explicitly to UTC. Catalog metadata caches30 seconds and is invalidated after national imports. No external API or paid quote is called by search.

## National transport and daily-life sources

Migration 28 adds staged national GTFS generations and indexed departures. The core startup/six-hour job imports the verified ZIP64 national feed, service calendars/exceptions and three days of schedules; trips after midnight retain their service day. Previous complete generations survive failed imports and are retained briefly for in-flight readers. Stops, static departures, island ferries and favourites use the existing transport APIs plus `/transport/status` and `/transport/ferries`. Numeric Tallinn IDs retain the existing SIRI path; `gtfs:` IDs are static national timetables.

The first full GTFS import downloads about 52 MB and expands roughly 193 MB of stop times, so allow at least 1 GB of backend memory and expect import work to take minutes. API reads continue using the previous published generation. `npm run jobs` also refreshes this feed. Do not copy fixture schedules into a real database. `node --import tsx scripts/verify-daily-sources.ts` records source status/parser evidence without storing source page bodies in Git.

Airport, road conditions/ice roads, radar, model precipitation, air/pollen/Kp and public-holiday endpoints are documented in CONTRACT v10 and API_EXAMPLES.md. Source keys are not required for these additions. RainViewer only supplies past radar after its 2026 transition; max zoom7 and the shared 80-request/minute upstream budget apply. The two-hour precipitation response is explicitly a model forecast. See DATA-SOURCES.md for attributions and commercial-use gaps.

Migration 27 adds durable opt-in alert email. Set SMTP variables from `.env.example`, verify the account and enable `notifications.emailEnabled`; the minute delivery job rechecks opt-in/read state and delays mail through quiet hours. In-app counts use `notification.unread` on the account SSE connection. Mock mode never sends mail or push.

## Calendars and household setup

Migration 18 adds private calendar connections, encrypted OAuth/ICS credentials, household membership and invitations, lists, notes, recurring reminders, parcel bookmarks and display bindings. Both database providers use the same services. Run `npm run db:migrate` after generating the client.

Set `INTEGRATIONS_KEY` to a private 32-byte base64 key before connecting calendars or saving tracking codes. The real setup command generates it when absent. Set `GOOGLE_CALENDAR_CLIENT_ID` / `GOOGLE_CALENDAR_CLIENT_SECRET` and `OUTLOOK_CLIENT_ID` / `OUTLOOK_CLIENT_SECRET`; `OUTLOOK_TENANT` defaults to `common`. Register exactly `PUBLIC_APP_URL + '/connect/calendar/callback'` in both OAuth apps. The frontend completes the exchange using its cookie session. State is single-use, session-bound and expires after ten minutes; tokens and subscription URLs never enter API responses. No OAuth credentials are needed for a user's public HTTPS ICS subscription. ICS parsing runs in a bounded worker and expands recurring events only for the requested window.

Calendars start private. `householdId` explicitly shares events with current household members and attached devices. `displayOnDevices:true` independently permits the owner's displays to see that calendar. The agenda merges duplicate UID/time/title occurrences and retains every originating calendar ID. Failed refreshes return last-good real events with `stale:true` and unavailable connection IDs; no cached events means an explicit unavailable agenda. Write scope and `CALENDAR_WRITES_ENABLED=true` are both required for event creation; the default is read-only. Google/Microsoft authenticated interoperability remains unverified until real app credentials and user consent are supplied.

Household owners invite verified email addresses through configured SMTP. Invitations are delivered from a durable outbox, retried up to five times and never return their plaintext acceptance token. Members may edit shared lists, notes and reminders; owner management stays separate. Version conflicts return 409 and require a reload. Recurring reminders follow their declared IANA timezone, skip nonexistent month days and fire once through an autumn clock fold. The minute job catches up at most 24 hours; older missed occurrences are marked explicitly. Screen acknowledgement and individual inbox read states are independent. Shared notices are retained for 30 days. Removing a member or display invalidates its household/agenda cache without unpairing the physical device.

Parcel support saves encrypted codes and links to official Omniva, DPD and SmartPosti tracking pages. The carrier catalog explicitly reports `automaticTracking:false`: no reusable free tracking API was verified, so this release provides no invented delivery state, automatic polling or arrival notification.

Jobs `calendars` (five minutes), `household-reminders` and `household-invites` (one minute), and `household-retention` (03:35) use the existing distributed leases, JobRun records and graceful drain. Provider health appears under `/health`. Calendar snapshots cache for five minutes and expire from storage after seven days; pending OAuth states expire after ten minutes. Read [CONTRACT.md](../CONTRACT.md) and [all curl examples](API_EXAMPLES.md) for all 42 new operations and four private stream types. `dev:mock` seeds an example family and calendars without contacting providers; the fixture member `juri@hommik.example` uses the documented demo password. Public fixture credentials never seed a real database.

The Outlook date adapter uses Unicode CLDR's Windows-to-IANA timezone data. Its source URL, download hash and timestamp are in `src/data/windows-zones.source.json`; [the Unicode license](licenses/CLDR.txt) accompanies the derived mapping. Refresh deliberately with `node scripts/refresh-windows-zones.mjs` and review the data diff.

V8 phase 1 hardens public HTTP requests, cookie writes, job execution, stream replication and the device agent. Read [REVIEW.md](REVIEW.md), [SECURITY.md](SECURITY.md) and [the operations guide](../ops/README.md) for the findings, controls, backups and staged deployment. New operational endpoints are `/live`, `/ready`, authenticated `/metrics`, `/api/v1/admin/status` and `/api/v1/admin/dead-letters`. Contract definitions and fixtures were added before their handlers.

V7 adds paired wall displays, independent display settings, ranked scene plans, engagement learning, private device streams, fleet health and staged update manifests. V6 adds one-time onboarding and account recovery; v5 adds dated final electricity prices and global traffic views. Read [CONTRACT.md](../CONTRACT.md) for exact shapes, [API_EXAMPLES.md](API_EXAMPLES.md) for every curl command, [V7_NOTES.md](V7_NOTES.md) for verification and [the device README](../device/README.md) for the Pi agent/image setup. Dashboard frontend code is maintained separately.

## Current setup and operation

Use the setup commands below. Migrations 13–16 add dated energy/network tariffs, chokepoints, versioned preferences, guest/account tokens, device credentials, pairing, engagement, release manifests and device-scoped stream replay. Both SQLite and PostgreSQL migration sets are included. Existing users migrate to completed onboarding; existing preferences retain their values and are projected into the versioned document when read.

The public application origin is `PUBLIC_APP_URL` (Vite defaults to `http://localhost:5173`). Set it to the real HTTPS phone/frontend origin in production. Device QR links use that origin. The local Pi agent uses its separate device bearer credential; account cookies never grant that bearer access to account/export/admin APIs. Pairing codes last ten minutes. Unpairing invalidates the device generation, clears personal plans/media links/history and closes its stream. Owner settings publish immediately to that device's stream. Database-backed polling fans durable events out across replicas; renewable leases elect scheduled jobs and live provider connections.

`GET /electricity` now prices each slot with dated database fees, the user's seller contract and network package. The default is Elektrilevi Võrk 2, 25 A, three phases, spot and zero seller margin. Monthly network charges remain separate. Choose a monthly consumption value with `PUT /me/energy-settings` before requesting `/electricity/monthly-estimate`. The estimate assumes uniform consumption and uses observed historical spot prices, with its assumptions in the response. [Tariff provenance](prisma/data/tariff-sources.json) records official sources and validity. Add verified future tariff rows through admin endpoints; missing future rows cause an explicit error and log warning. Do not copy today's rates into a future period without verification.

Onboarding autosaves its own section. Only a fresh registration session or a first guest visit can request the initial prompt; login and `/auth/me` always return `/`. Guest sessions are anonymous, hashed, expiring and consumed once on merge. Passwords require the server's zxcvbn strength check. Verification and reset links require configured SMTP and are never logged. Email digests require a verified address. `GET /me/export` excludes credential hashes; password-confirmed `DELETE /me` also unpairs owned displays.

Global ship data needs `AISSTREAM_KEY`; latest positions expire after 60 minutes and snapshot every five minutes. Global OpenSky data needs `OPENSKY_LICENSED=true` only after obtaining the required permission; optional `OPENSKY_CLIENT_ID` / `OPENSKY_CLIENT_SECRET` enable OAuth. A credential alone does not establish a redistribution license. OpenSky snapshots cache for 60 seconds, with a persistent daily budget and conservative request spacing. Missing permission/key means `available:false`, never synthetic traffic. `/layers/:id?zoom=2` returns aggregate grid cells, while zoom ≥5 returns at most 5,000 features. `/stream?bbox=...&zoom=...` batches positions at most once per second. `/presets` includes six global views; `/chokepoints` reports actual observed history and does not invent a seven-day baseline.

All environment variables and defaults are listed in [.env.example](.env.example). Additional v7 settings are `MEDIA_DIR` for resized WebP storage, `DEVICE_RELEASE_HOSTS` for approved HTTPS bundle hosts and `STREAM_MAX_CLIENTS` (default 2,000). Keep private media storage writable, protect database backups and configure the public URL before pairing. No release is offered until an administrator registers a real, checksum-verified bundle; staged rollout starts at the explicitly supplied percentage.

```sh
npm run typecheck
npm test
npm run test:devices
npm run audit:api -- --label=v7-after
npm run load:devices
npm run docs:generate
npm run build
```

The load test creates an isolated database and software devices. It never writes a synthetic fleet or position set into the real database. For frontend development run `npm run dev:mock` on a separate port/database. It includes a paired fixture device with the token documented in `src/mocks/data/v7.json`; fixture credentials are public development data and are rejected by real startup safeguards. No real integration falls back to fixtures.

V4 adds eleven map layers, Baltic grid/traffic/incident data, country pages, economic signals and personal map/price alerts. [CONTRACT.md v4](../CONTRACT.md) specifies every JSON/GeoJSON shape and source license. [API_EXAMPLES.md](API_EXAMPLES.md) contains a curl command for every operation. The API remains `/api/v1`; this change contains backend code only.

## V4 setup

```sh
npm ci
# Copy .env.example to .env and set a private SESSION_SECRET.
npm run db:generate
npm run db:migrate
npm run db:seed
npm run dev
```

Migrations 11–12 add geographic history, source health, AIS presence, alert rules, private stream recipients and the Baltic incident history table on both SQLite and PostgreSQL. The existing connection-string switch selects the matching migration set and generated client. Reference country boundaries, ISO/FIPS mappings and infrastructure facts seed offline. `npm run db:maps:import` refreshes the downloadable reference assets; review the data diff before seeding. Infrastructure geometry is explicitly schematic: some plant/substation markers identify the town region, and cable lines connect terminal regions. They are unsuitable for navigation or locating physical assets.

`npm run dev:mock` uses its own `mock.db`, disables external calls and supplies every v4 endpoint. Set a different PORT when a real server is already running. The mock-only account `maps@hommik.example` / `Hommik-demo-2026!` has an alert rule, notification and private `alert.triggered` replay frame. Existing Mari/Jüri demo accounts remain available. Fixtures are never an upstream fallback in real mode; real startup refuses fixture-marked geographic, AIS, cache, article, candle or stream records.

| Variable              | Default and purpose                                                                 |
| --------------------- | ----------------------------------------------------------------------------------- |
| FIRMS_MAP_KEY         | Empty; obtain a free NASA FIRMS MAP_KEY to enable fire ingestion                    |
| AISSTREAM_KEY         | Empty; obtain a free AISStream key to enable global AIS subscription                |
| OPENSKY_LICENSED      | false; enable only with the required OpenSky permission                             |
| OPENSKY_CLIENT_ID     | Empty; optional OpenSky OAuth client ID                                             |
| OPENSKY_CLIENT_SECRET | Empty; optional OpenSky OAuth client secret                                         |
| MAP_JOBS_ENABLED      | true; effective together with JOBS_ENABLED and real mode                            |
| MAP_HTTP_TIMEOUT_MS   | 8000; each map/signal HTTP attempt, one retry with backoff                          |
| MAP_HISTORY_DAYS      | 366; dynamic geographic/GDELT history retention                                     |
| PREDICTIONS_PROVIDER  | manifold; optional polymarket tries Gamma first, then the verified free replacement |

Free access does not establish unrestricted redistribution rights. The contract records ODbL/CC BY requirements and provider-specific personal/noncommercial terms, including commodity quotes, prediction data and Open-Meteo's free endpoint. Missing FIRMS/AIS keys return `available:false` with null/empty data; authenticated ingestion was not live-verified without those keys. NASA EONET returned HTTP 500 during final verification, so the natural layer uses a credited GDACS fallback when it has no cached real NASA observations. Sea-ice events depend on EONET recovering. Historical records describe observations actually retained since ingestion began, rather than a complete upstream archive.

## Maps, Baltic data and country pages

Use `/layers` to discover names, attribution, source IDs, refresh intervals and availability. `/layers/:id` returns GeoJSON with WGS84 `[longitude,latitude]` positions and common metadata inside feature `properties`. Query `bbox=west,south,east,north` and UTC `from`/`to` for history; ranges are half-open and at most 366 days. Indexed coordinate bounds and time columns keep the implementation portable between SQLite and PostgreSQL. GDELT conflict coverage is aggregated into country/day polygons; counts are sampled machine-coded reports, not independently confirmed incidents.

Flights and ships support the whole world. Latest ship positions expire after 60 minutes; coordinate-free hourly presence records separately support distinct vessel/type counts for the Gulf of Finland over 24 hours. Coverage gaps and startup produce `complete24h:false`. Ship and flight position history has shorter retention than other layers.

`/baltic/interconnectors` preserves Elering's separate cable flows and aggregate border capacities. Unknown per-cable capacity/status stays null; zero flow alone is not classified as an outage. `/baltic/grid` returns measured production, consumption and available renewable/solar categories, with arithmetic residuals labeled as derived. `/baltic/incidents` combines cited historical database rows with recent asset-name/incident-language news matches. News matches are labeled reported.

`/countries/:iso2` composes offline country facts, five annual World Bank observations per indicator, Statistics Estonia trade, MFA destination-page presence, capital weather, ECB FX, stored map features and news clusters. Stable upstream country data caches for 24 hours; weather remains on a 15-minute cache. Each section reports availability and staleness independently. A destination page's existence is not a risk rating. Unsupported currencies, indicators, trade partners and capitals keep null values. `/countries/:iso2/timeline` and `/events` accept `from`/`to`; `/timeline/summary` counts feature starts per layer per hour/day, including empty buckets. Static assets use a 1970 reference sentinel, never a claimed construction date.

## Signals, rules and live updates

`/signals/central-banks` reads official ECB/Fed/BoE rates and meeting calendars. `/signals/commodities` returns Brent, TTF gas, gold and wheat futures with explicit quote units. `/signals/predictions` exposes informational probabilities and seven-day probability changes without trading links. `/signals/macro?region=ee|eu` uses current Eurostat classifications and retains missing observations as null. Source checks validate content as well as HTTP status: HTML error pages returned with 200 cannot become valid economic data.

Authenticated users manage layer/country/keyword/interconnector/price rules through `/me/alert-rules`. Market thresholds use the instrument's quoted currency; electricity thresholds use VAT-inclusive EUR cents/kWh. Rules run every five minutes, persist deduplication, rearm after an observed nonmatch and can notify again after a severity-band increase. Notifications stay in `/me/notifications`; `POST /me/notifications/:id/read` is idempotent and scoped to its owner. Configured Web Push reuses the existing subscription and VAPID setup.

`alert.triggered` is the fifth SSE type. It is delivered only to an authenticated owner, including durable replay; public clients and other users cannot read it. Logout closes that user's open streams. Heartbeats still run every 25 seconds and `Last-Event-ID` resumes retained history. Use one scheduler/streaming process: live fanout, evaluation serialization and anonymous-flight rate coordination are designed for this deployment. Add shared pub/sub and distributed leases before using multiple publishing replicas.

Map ingestion checks provider caches every minute, alert evaluation runs every five minutes, and retention/purge runs every minute. `JobRun` records completion/errors. `/health` exposes a `dataSources` entry for each v4 source, including configuration, availability, last attempt/success/error and attribution/license URL. `npm run jobs` performs one ingestion/evaluation/cleanup cycle; a required source failure is recorded as a failed job. `MAP_JOBS_ENABLED=false` disables automatic map work independently of existing jobs.

Verify with `npm run verify:maps`, `npm run audit:api -- --label=v4-final`, `npm run test:coverage`, `npm run lint` and `npm run build`. The [v4 release report](V4_NOTES.md) records actual results, source limitations and the complete audit table. The sections below retain the v3/MVP setup and implementation details.

V3 adds geolocated world events, extractive briefings with sentence-level article citations, durable Server-Sent Events and richer market data. The API base remains `/api/v1`. **Read [CONTRACT.md v3](../CONTRACT.md) before integrating.** All Article responses now include `countries` and nullable `location`; old saved daily digests are upgraded when read. No frontend code is part of this backend change.

## Globe, briefings and live data

- `/events` returns located story clusters with independent-outlet counts, observed growth, source-country diversity and a 0–100 importance score. `/events/:id/briefing?language=et|en` supplies map focus and ordered where/what/sources/context/timeline steps. Every sentence and step includes source article IDs. Connective narration is bilingual; RSS quotations retain their original wording and language. Prefer an available outlet in the requested language. No LLM is called, even if an unrelated LLM key exists in the environment.
- The offline seeded gazetteer contains 250 countries/territories, 665 cities (the 500 largest GeoNames populated places plus capitals/Estonian towns), English/Estonian country names and English demonyms, with EKI inhabitant/adjectival forms for 237 entries plus curated aliases and inflections. Some uninhabited territories have no separate Estonian inhabitant name. Matching weighs titles above summaries and handles person/place/state/food ambiguities. Country markers are centroids, not event-site coordinates. See [reference sources and licenses](prisma/data/README.md).
- `/stream?symbols=AAPL,MSFT` sends `event.breaking`, `event.updated`, `price.tick` and `electricity.published`, with a 25-second heartbeat. Use `curl -N` or credentialed EventSource. Resume using `Last-Event-ID`; `lastEventId=0` explicitly replays retained history. IDs and frames live in the database, survive restart and are retained for at least 24 hours. A 409 means snapshots must be refreshed before starting a new stream. Public stream articles always have `saved:false`; personalized REST reads carry the user's own saved flags.
- Finnhub US trade WebSocket subscriptions require `FINNHUB_KEY` and the corresponding provider entitlement. Without a key, or while the socket is unavailable/idle, actual quotes are polled and marked `live:false`. Ticks are throttled to one per second per symbol and repeated/out-of-order observations are suppressed. A closed market does not create made-up ticks. Reconnect uses exponential backoff, ping/pong liveness and a handshake timeout; missing keys do not trigger connection attempts.
- One process must own streaming publication. Persistent replay is shared through the database; live fan-out uses an in-process broker. Add shared pub/sub before scaling streaming API replicas. SQLite ingestion transactions share one writer queue; PostgreSQL keeps concurrent transactions. Startup jobs finish before background market polling begins.

| Setting                    | Default / meaning                              |
| -------------------------- | ---------------------------------------------- |
| EVENT_BREAKING_THRESHOLD   | `70`; importance threshold                     |
| EVENT_BREAKING_MIN_OUTLETS | `3`; newly observed outlets within 60 minutes  |
| STREAM_POLL_SECONDS        | `60`; poll interval (10–600 seconds)           |
| STREAM_RETENTION_HOURS     | `24`; retained replay history (24–168 hours)   |
| STREAM_MAX_CLIENTS         | `2000`; concurrent SSE connections per process |
| FINNHUB_WS_ENABLED         | `true`; effective only with a key              |
| FINNHUB_WS_MAX_SYMBOLS     | `20`; provider subscription cap (maximum 50)   |

## Rich market data

Use `/markets/:symbol/candles`, `/markets/heatmap`, `/markets/movers`, `/markets/:symbol/news`, `/markets/:symbol/profile`, `/markets/compare` and `/markets/whatif`. [Curl examples](API_EXAMPLES.md) cover every operation. Candle ranges are 1D, 5D, 1M, 6M, 1Y and 5Y. Provider bars are stored separately from legacy quote-observation buckets; missing bars and volumes stay missing. Weekly/monthly bars aggregate real observations using UTC calendar buckets. Other bars retain provider session starts. Cash dividends/adjusted-close values are not silently inserted into OHLC.

Heatmap/mover universes are the current active stock catalog: 23 Baltic listings, 10 US listings and 4 EU listings. They are curated lists, not whole exchanges. Nasdaq's free stock screener and issuer-summary APIs supply available fundamentals; its Baltic capitalization and share tables supply EUR caps, sectors and daily quotes. Yahoo's free chart/saved-screen endpoints supply history/quote metadata and some ratios. Yahoo quoteSummary returned 401 in live verification and is not used. Available keyed Finnhub issuer/metrics data supplements these sources. Unknown fundamentals remain null. Secondary-listing market caps are converted with ECB FX; listing-specific 52-week ranges come from the requested listing. Baltic daily fallback timestamps identify the exchange session date at UTC midnight.

What-if uses the first trading close within seven days of the requested date, fractional split-adjusted share units, latest observed close, ECB FX on purchase/valuation dates and dividend-event-date FX for available cash dividends. It does not reinvest dividends or include fees/tax. Yahoo OHLC and dividend amounts were checked around AAPL's 2020 split and are already split adjusted; split ratios are never applied a second time. Missing dividend events are explicitly `dividendsIncluded:false`, not fabricated zero returns. Pre-1999 non-EUR FX is unavailable. Comparison series normalize their own first observed closes and keep each listing's currency/calendar.

## V3 setup and verification

Run the normal `db:generate`, `db:migrate`, `db:seed` sequence after pulling v3. Migrations 9–10 support both SQLite and PostgreSQL and restore SQLite full-text triggers after adding Article columns. Migration 10 repairs an unquoted SQLite JSON default and any affected existing rows while preserving saved links. Reference data is already committed; startup performs a silent geo/event backfill. To refresh reference facts deliberately, run `npm run db:gazetteer:import`, review the data diff/attributions, seed and restart. Runtime does not download country/city reference dumps.

`npm run dev:mock` supplies every v3 route, all market ranges, all universes, dated FX/dividend examples and durable stream frames without external HTTP/WebSocket calls. Its output says `mode:mock` in health. `npm run dev` keeps real data provenance and rejects fixture-backed databases/candles/stream frames. To audit the running real server, use `npm run audit:api -- --label=v3`; reports are `verification/audit-v3.md` and `.json`, including bounded SSE reconnect checks. Tests include over 30 tricky geotag cases, importance/growth, bilingual briefing traceability, issuer ambiguities, OHLC/calendar aggregation, historical FX/dividends, stream replay/expiry/heartbeat/throttling, a local WebSocket protocol server and real-provider wire-response adapters.

The v2 contract keeps the `/api/v1` base URL and adds explicit electricity units/VAT, hourly averages, deduplicated regional news, 47 market instruments, stories, full-text search, trends, electricity tools, portfolio/FX history, weather extras, transport, holidays, digests and reading history.

**Start the real API:** `npm run setup:real`, then `npm run dev`. Setup creates a private `.env` only if absent, migrates the selected database and seeds reference tables. Check `/health`: `mode` must be `real`, with `jobsEnabled:true`. Real mode serves real provider data, cached real data marked stale, or a JSON error. It never falls back to fixtures.

Use `npm run dev:mock` explicitly when fixtures are wanted. It migrates isolated `mock.db` and creates `mari@hommik.example` (admin) and `juri@hommik.example` (user), both with demo password **`Hommik-demo-2026!`**. Mock serving requires that launcher; setting `MOCK_MODE=true` on another command is rejected. Fixture markers and stored provenance prevent accidentally starting a real server on fixture data.

- [Exact contract](../CONTRACT.md)
- [V3 implementation, verification and provider limits](V3_NOTES.md)
- [Curl examples for all 71 HTTP operations](API_EXAMPLES.md)
- [Backend audit findings and full real-server results](AUDIT_REPORT.md)
- [Generated OpenAPI 3.1 snapshot](openapi.json); live JSON `/api/openapi.json`, Swagger UI `/api/docs/`
- [Fixes, historical electricity verification and phase notes](PR_NOTES.md)

`npm run seed:demo` (also `db:seed:demo`) creates persistent isolated `var/demo/demo.db`; the older `demo.db` is preserved. Serve it with `npm run dev:mock -- --demo`, normally on port3102. Production is refused before database/client commands. The launcher owns `DEMO_MODE`, pins mock mode, preserves local session secrets, disables live ingestion/outbound delivery and keeps edits across restarts. Existing fixture-only home/household workers continue to process simulated interactions. Five personas, household/screens,30-day histories and private read-only previews are documented in [DEMO.md](../DEMO.md). Run `npm run verify:demo` for the seed/login/ownership/restart checks. Fixture HTTP serving remains restricted to `dev:mock`; missing product APIs remain explicitly unavailable.

## Development business clock

Explicit mock/demo GET requests accept `X-Hommik-Now` with an ISO instant and
offset, such as `2026-12-24T07:30:00+02:00`. It changes request-local business
dates while authentication, deadlines, TTLs and jobs retain real time. Clocked
electricity replays seeded prices in memory using dated tariffs and DST-aware
days. Private plans keep the owner's timezone. Dates without verified tariffs
or stored forecasts remain unavailable. Real mode, production and mutations
ignore the header. See [DEMO.md](../DEMO.md) and Contract 29 for the fixture
publication rule and generated-client usage.

## Development scenarios

Explicit mock/demo GET requests accept `X-Hommik-Scenario` with the eleven
Contract 30 states. SSE also accepts `?scenario=`. Generated OpenAPI contains
an exact per-operation `x-hommik-development` policy; unsupported combinations
retain ordinary behavior. Both JSON representations are validated before the
simulated view. Actual errors, ownership checks and signed cursors remain
authoritative. Production, real mode and mutations ignore selectors. Scoped
fixture SSE replay is isolated from normal clients and rejected at real-server
startup. See [DEMO.md](../DEMO.md) for all states, examples and SDK usage.

## Device fleet simulation

`npm run device:simulate -- --base=http://127.0.0.1:3102 --count=3
--pair=mari@hommik.example --once` registers/pairs three persistent mock displays,
sends real API heartbeats, reads feeds and records returned scenes. Omit `--once`
for a cancellable loop, with `--interval=30` seconds. Auto-pair requires a verified
loopback demo profile; real/production targets are refused. Credentials remain
in ignored private `var/device-simulators/` files. The old single-device file is
preserved. Manual pairing works without `--pair`. Hardware measurements are null,
server actions are never executed, and ownership/rate limits remain authoritative.
See [DEMO.md](../DEMO.md) for limits, cleanup and repeated-run behavior.

## Audit and news health

With the real server running against the same `.env`/database, run `npm run audit:api -- --label=after`. The script exercises every contract operation, including authenticated writes with its own temporary account, and validates responses against runtime Zod schemas. Reports go to `verification/audit-after.md` and `.json`. Outbound SMTP and Web Push must be disabled for the audit; their disabled behavior is explicitly reported. The script checks registry coverage and refuses mock mode. It deletes only its audit-owned account and related data.

`npm run audit:scenarios` runs the separate isolated mock HTTP contract matrix.
It owns a fresh hash-bound test database and loopback app, reseeds the actual
demo producers for each of the eleven states, and checks native/canonical reads,
selected-state mutations and typed/empty SSE. Ordinary setup reads supply real
ids without counting as scenario coverage. Every published operation must have
a passing probe carrying that selector. A failed state stops the run and leaves
the complete matrix unqualified. Reports have unique timestamped names under
`verification/`; only the new owned temporary database is removed. Use
`-- --scenario=baseline` for ordinary mock parity, or `-- --scenario=empty` for
one state. This test harness does not run live ingestion, physical devices or
outbound mail/push. The default real audit keeps refusing fixtures; direct
`--mode=mock` is accepted only inside the hash-bound test environment.

Backend CI runs the eleven scenarios as independent jobs, including the deliberate
slow case. Each job requires all published operations to have passing selected
HTTP probes and uploads only its newly generated report/manifest, including
failure evidence. This job does not require the frontend checkout. Local matrix
results and hosted CI execution are separate acceptance evidence.

`npm run audit:evidence` records feed health, provenance counts and actual cron-triggered JobRun rows. Admins can inspect `GET /api/v1/admin/feeds` and `/api/v1/admin/jobs`; verify their email, list it in `ADMIN_EMAILS`, then grant the role with `npm run admin:grant -- ADDRESS`. Each RSS attempt records its last success, last historical error, upstream newest date and number of first insertions in 24 hours. An old publication date alone does not mean ingestion is broken: compare upstream freshness and `lagging`. Cron news refresh forces a real fetch every ten minutes even when the on-demand cache is warm.

`GET /api/v1/news` defaults to `sort=top`: independent outlet coverage squared, six-hour recency half-life, duplicate collapse, promotional/old re-emission penalties, at most two per category/topic in the top ten, three per source in the top twenty and two consecutive items per source. ERR language feeds and BBC feeds each count as one outlet for importance. Ranking considers the newest 2,000 candidates; similarity clustering examines 36 hours. Explicit category/topic filters waive their broad topic cap. Ranked pagination uses persisted 30-minute snapshots bound to filters and user; an expired/changed cursor returns 400 `CURSOR_EXPIRED`. Refresh from page one then. `sort=latest` retains strict publication/id pagination and chronological outlet coverage. Both modes apply stored source/category/keyword exclusions through `/me/news-filters` (GET/POST/DELETE). An existing article's publication date never advances when a feed re-emits it.

Quality commands are `npm run lint`, `npm run typecheck`, `npm run test:coverage`, `npm run test:live`, `npm run build`, and `npm audit`. Deterministic tests use an isolated database and mocked upstream responses; `test:live` separately checks the historical Elering day. Coverage thresholds require at least 80% of service lines, statements, functions and branches. `npm run docs:generate` refreshes the checked OpenAPI and curl documents from the same Zod schemas used for request/response validation.

## New environment variables

Existing variables are listed in the table further below; `.env.example` includes all old and new variables.

| Variable                                             | Default / purpose                                                   |
| ---------------------------------------------------- | ------------------------------------------------------------------- |
| ELECTRICITY_VAT_RATE                                 | `0.24`; multiplier is `1 + rate`, applied after EUR/MWh ÷ 10        |
| ADMIN_EMAILS                                         | Empty; operator CLI eligibility allowlist; no automatic role grants |
| API_RATE_LIMIT                                       | `300` requests per IP per 15 minutes, before JSON processing        |
| USER_RATE_LIMIT                                      | `600` requests per authenticated user per 15 minutes                |
| SMTP_HOST / SMTP_PORT                                | Empty / `587`; empty host disables email                            |
| SMTP_USER / SMTP_PASS                                | Optional SMTP credentials                                           |
| SMTP_FROM / SMTP_SECURE                              | Empty / `false`; sender required for delivery                       |
| VAPID_PUBLIC_KEY / VAPID_PRIVATE_KEY / VAPID_SUBJECT | Empty; all three required to enable opt-in Web Push                 |
| LIVE_UPSTREAM_TESTS                                  | `false`; enabled by `npm run test:live`                             |
| POSTGRES_PASSWORD                                    | Docker Compose database password; not an application API key        |

Push and email are off by default and never send in mock mode. Enable digest email per user with `digestEmailEnabled`; a successful delivery sets `Digest.emailedAt`. Inbox notifications remain stored if push fails. Browser push endpoints are restricted to supported public push vendors; internal/loopback targets are rejected. Reading opt-out deletes the user's recorded history immediately.

`GET /health` reports the database, each observed upstream host and the last successful job. It returns 503 only when the database fails; provider degradation remains a 200 response with `status: degraded`. `GET /api/v1/admin/jobs` requires a real admin role, regardless of the frontend. Login/register also have their own 20-attempt IP limit. Limiters/coalescing are process-local; use one scheduler process for this deployment size.

## Docker and CI

From the repository root, configure private `SESSION_SECRET` and `POSTGRES_PASSWORD`, then run:

```sh
docker compose --env-file backend/.env up --build
```

The API image runs as the `node` user, waits for the PostgreSQL healthcheck, generates the selected Prisma client, deploys PostgreSQL migrations, seeds reference data and starts the server. Health probes call `/health`. HTTPS is required for production browser sessions. The Compose database password should be URL-safe (for example a random hexadecimal string).

Compose also passes the application settings from `backend/.env`, including optional SMTP/VAPID configuration; the database URL and production/mock flags are set explicitly by Compose. For a compiled one-shot worker, use `node dist/src/jobs/run.js` with the same environment and set `JOBS_ENABLED=false` on API replicas when another process owns scheduling.

GitHub Actions runs formatting/lint, typecheck, service coverage tests, documentation drift checks and build. Docker was not executable in this workspace because no Docker CLI/daemon was installed; Compose/CI YAML are parsed in tests, and the application/migrations are independently exercised against PostgreSQL.

## v2 behavior notes

- New clients should use `priceCentsKwh` or `priceCentsKwhWithVat` directly. Legacy `price`/`avgPrice` remain EUR/MWh. Full hourly averages are separate from raw quarter-hour slots and preserve repeated DST hours.
- Source filters accept `region=ee|world` and the v2 category vocabulary. Old topic filters remain supported. Story clustering preserves different outlets; default ranked news collapses event copies while latest mode retains outlet versions.
- History contains real provider candles or aggregates of backend-observed quotes. Incomplete history is returned as the available series, with a stale flag after failed refresh. No history is synthesized in live mode.
- Public Yahoo charts are a verified independent fallback for global markets and futures. CoinGecko batches BTC/ETH/SOL. Provider rate limits and unavailable symbols yield cached/partial results.
- Air-quality pollen and warning times may be null. Warning titles identify the affected area; the official XML does not supply severity, which remains `unspecified`. Stop IDs come from GTFS `thoreb_id`, not guessed platform codes.

## Basic setup

Node.js 20.19+ (or 22.12+), TypeScript, Express 5, Prisma 6, Zod, node-cron. This directory contains no frontend code. The shared API is documented in [CONTRACT.md](../CONTRACT.md).

## Start with fixtures

```sh
cd backend
npm ci
npm run dev:mock
```

Open `http://localhost:3001/api/v1/dashboard`. Mock mode automatically generates the SQLite client, applies migrations to **mock.db**, seeds reference tables and loads realistic fixtures. It needs no API keys or `.env`. Register through the normal endpoint to test sessions, preferences and saved articles. Fixtures refresh every five minutes; user data persists across restarts. Demo articles are explicitly marked as development examples and link to example.com. Mock mode disables outgoing HTTP and refuses to run in production.

On Windows PowerShell, use `npm.cmd` if the system execution policy blocks `npm.ps1`, and use `curl.exe` for the commands below.

## Start with live data

```sh
cd backend
npm ci
cp .env.example .env
# Set SESSION_SECRET to a private random value before using real accounts.
npm run db:generate
npm run db:migrate
npm run db:seed
npm run dev
```

PowerShell: replace `cp .env.example .env` with `Copy-Item .env.example .env`. Generate a secret with:

```sh
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

SQLite file paths are resolved from the backend working directory, so `file:./dev.db` creates `backend/dev.db`. The seed is idempotent and contains 15 Estonian cities, 13 active news feeds, and 366 name-day rows including February 29. Name-day facts were imported from [Statistics Estonia](https://www.stat.ee/nimed/NIMEPAEVAD) on 2026-11-29; that calendar credits Piret Mäeniit, _Eesti Nimed_ (2011). No articles, prices, weather or quotes are seeded into the live database.

News and electricity refresh on demand and in background jobs. Open-Meteo, Frankfurter, Elering, RSS and Nasdaq Baltic work without keys. Set **FINNHUB_KEY** or **ALPHAVANTAGE_KEY** for global USD stock quotes. Finnhub takes precedence when both are set. Never put keys in frontend variables.

## Environment

All supported environment variables are listed in [.env.example](.env.example).

| Variable               | Default / meaning                                                                                |
| ---------------------- | ------------------------------------------------------------------------------------------------ |
| DATABASE_URL           | `file:./dev.db`; alternatively `postgresql://user:password@host:5432/hommik?schema=public`       |
| SESSION_SECRET         | Required, at least 32 characters; production rejects the example value                           |
| FINNHUB_KEY            | Optional Finnhub token; sent as a header                                                         |
| ALPHAVANTAGE_KEY       | Optional Alpha Vantage token; used when Finnhub is unset                                         |
| PORT                   | `3001`                                                                                           |
| HOST                   | `127.0.0.1`; use `0.0.0.0` in a container                                                        |
| VITE_ORIGIN            | `http://localhost:5173`; one allowed credentialed browser origin                                 |
| NODE_ENV               | `development`, `test`, or `production`; production enables Secure cookies                        |
| MOCK_MODE              | `false`; use the dedicated `dev:mock` command to isolate fixtures                                |
| JOBS_ENABLED           | `true`; turn off when running a separate job process                                             |
| LOG_LEVEL              | `info`; Pino structured logs, `silent` supported for tests                                       |
| HTTP_TIMEOUT_MS        | `10000`; per-attempt upstream timeout                                                            |
| HTTP_RETRIES           | `2`; exponential backoff, network/429/5xx errors only                                            |
| MARKET_MIN_INTERVAL_MS | `12000`; conservative global-provider request spacing; deferred symbols use cache or are omitted |
| SESSION_DAYS           | `30`; session and cookie lifetime                                                                |
| TRUST_PROXY_HOPS       | `0`; set to the actual trusted reverse-proxy hop count                                           |

The frontend should call `/api/v1` through its dev proxy or use `http://localhost:3001/api/v1` with `credentials: 'include'`. Use the same hostname (`localhost`) for both halves. An Origin header on a mutation must match VITE_ORIGIN. Serve the production API and frontend on the same site with HTTPS. Login and registration are each limited to 20 attempts per IP per 15 minutes; the built-in limiter is process-local.

## Database and PostgreSQL

Prisma requires a static datasource provider, and SQL migration files differ between SQLite and PostgreSQL. The database scripts select both from DATABASE_URL automatically. Preferences and name lists use JSON arrays, which both databases support. All runtime queries and the seed are shared.

To use PostgreSQL, create an empty UTF-8 database, change only DATABASE_URL in `.env`, and run:

```sh
npm run db:generate
npm run db:migrate
npm run db:seed
npm run build
npm start
```

There are no source edits or manual provider substitutions. Rebuild after changing database providers, because Prisma generates a client for one provider at a time. Existing SQLite rows are not transferred automatically. Run the wrapper scripts instead of raw Prisma migration commands: they write an ignored active schema into `prisma/.generated` and select the committed migrations in `prisma/migrations/sqlite` or `prisma/migrations/postgresql`.

To add schema changes, update `prisma/schema.prisma`, generate/review a migration for **both** providers against disposable databases, then commit both SQL migrations. The current schema uses no provider-specific columns or raw application SQL.

## Caches and jobs

| Dataset     | Refresh                                                                      | Failure behavior                                                        |
| ----------- | ---------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| RSS         | Every 10 minutes and on demand                                               | Independent feed failures; stored articles remain available             |
| Electricity | Hourly at minute 5; tomorrow also every 10 minutes 14:00–16:59 Europe/Berlin | Stored quarter-hour/hour slots and the original successful refresh time |
| Weather     | 15 minutes per city, on demand                                               | Cached forecast, `stale:true`                                           |
| Currency    | Six hours and on demand                                                      | Cached reference and previous-business-day comparison                   |
| Markets     | Five minutes per symbol; active watchlists warmed by jobs                    | Persistent cache and observed sparkline history; omit uncached failures |

The scheduler runs inside `dev`/`start` unless disabled. Run all jobs once with `npm run jobs`; use `JOBS_ENABLED=false` on API replicas when another process owns scheduling. Each process coalesces concurrent refreshes and prevents overlapping runs of the same scheduled task. Failed refreshes have a short cooldown. Multiple independent replicas need a shared scheduler/limiter before scaling beyond this MVP.

Electricity uses real elapsed hours and Tallinn calendar boundaries across daylight-saving changes. A sliding window considers only consecutive complete slots, includes negative prices, and chooses the earliest equal-price window. The default is three hours. VAT and distribution charges are excluded. Convert EUR/MWh to euro cents/kWh by dividing by ten.

Market sparklines contain up to 24 actual cached observations; they are not synthetic intraday candles. A first quote can have one point. Nasdaq Baltic is a delayed public HTML table: a format change causes a cached fallback, never invented prices. Global-provider limits can produce partial quote lists; later jobs warm the remaining symbols. Alpha Vantage returns a symbol as its display name and `Unknown` exchange when it supplies no metadata. Finnhub profiles enrich these fields when available. Missing provider keys yield a 503 only when no requested quote can be supplied. Currency rates are ECB reference rates rather than executable quotes.

## Verification

```sh
npm test
npm run typecheck
npm run build
npm audit
npm run verify:upstreams
```

`npm test` creates an isolated SQLite database, deploys committed migrations, runs Vitest/Supertest, disconnects and removes that database, then restores the client selected by the current `.env`. Tests cover all routes, session expiry, CSRF/CORS, per-user data, validation, auth limits, pagination, stale/partial/empty responses, RSS deduplication, provider mapping, and electricity windows including missing slots and DST. Deterministic tests never call external services. Schema/provider-specific generated engine directories avoid replacing a DLL held by a running Windows backend.

The upstream probe writes [verification/upstreams.json](verification/upstreams.json). It checks the actual public endpoints with timeouts and retries. Finnhub's unauthenticated 401 establishes reachability, not entitlement to market data; Alpha Vantage's IBM demo establishes the quote shape. Authenticated global tickers must be verified with your own key. The old Delfi feed returned 404 and was replaced with the working publisher-hosted feed recorded in CONTRACT.md.

The package overrides patch vulnerable Prisma CLI transitive dependencies while retaining Prisma 6's compatible SQLite/PostgreSQL API. Keep `package-lock.json` and use `npm ci` for reproducible installation.

To repeat the PostgreSQL suite, point `DATABASE_URL` at a separate disposable UTF-8 test database, export `NODE_ENV=test`, `JOBS_ENABLED=false`, `HTTP_TIMEOUT_MS=200`, `HTTP_RETRIES=0` and `MARKET_MIN_INTERVAL_MS=0`, run `db:generate` and `db:migrate`, then `npx vitest run`. The suite seeds fixtures; use a separate database from the running app. `npm test` always chooses its own isolated SQLite database. Restore the normal environment and run `db:generate` before restarting the app with its usual provider.

The v2 verification record is in [verification/checks.json](verification/checks.json). Public data routes are checked against live providers separately from deterministic integration tests; the PostgreSQL checks use a temporary UTF-8 PostgreSQL 17 instance. Local development defaults to SQLite. Current v7 results are in [V7_NOTES.md](V7_NOTES.md).

## Every endpoint with curl

The following commands are for Bash; on PowerShell use `curl.exe` and put JSON bodies in a file passed via `--data-binary @body.json` if native argument quoting interferes. Auth examples reuse `cookies.txt`. A frontend can copy a real article ID from `/news` before testing saved articles.

```sh
# Dashboard and data (all paths are under /api/v1)
curl 'http://localhost:3001/api/v1/dashboard'
curl 'http://localhost:3001/api/v1/news?source=err-et&topic=business&limit=20'
curl 'http://localhost:3001/api/v1/news/sources'
curl 'http://localhost:3001/api/v1/weather?city=tallinn'
curl 'http://localhost:3001/api/v1/cities'
curl 'http://localhost:3001/api/v1/electricity?day=today'
curl 'http://localhost:3001/api/v1/electricity?day=tomorrow'
curl 'http://localhost:3001/api/v1/electricity/window?hours=3&day=today'
curl 'http://localhost:3001/api/v1/markets?symbols=TAL1T,LHV1T,AAPL'
curl 'http://localhost:3001/api/v1/currency'
curl 'http://localhost:3001/api/v1/nameday?date=2026-11-29'

# Register (also signs in), log in, inspect session
curl -i -c cookies.txt -H 'Content-Type: application/json' \
  -d '{"email":"mari@example.com","password":"a-private-password-123","displayName":"Mari"}' \
  'http://localhost:3001/api/v1/auth/register'
curl -i -b cookies.txt -c cookies.txt -H 'Content-Type: application/json' \
  -d '{"email":"mari@example.com","password":"a-private-password-123"}' \
  'http://localhost:3001/api/v1/auth/login'
curl -b cookies.txt 'http://localhost:3001/api/v1/auth/me'

# Preferences; partial updates are allowed
curl -b cookies.txt 'http://localhost:3001/api/v1/me/preferences'
curl -X PUT -b cookies.txt -H 'Content-Type: application/json' \
  -d '{"language":"en","sources":["err-en","bbc"],"topics":["world"],"watchlist":["TAL1T","AAPL"],"layout":["electricity","weather","news"]}' \
  'http://localhost:3001/api/v1/me/preferences'

# Replace ARTICLE_ID with an id from GET /news
curl -b cookies.txt 'http://localhost:3001/api/v1/me/saved'
curl -i -b cookies.txt -H 'Content-Type: application/json' \
  -d '{"articleId":"ARTICLE_ID"}' 'http://localhost:3001/api/v1/me/saved'
curl -i -X DELETE -b cookies.txt 'http://localhost:3001/api/v1/me/saved/ARTICLE_ID'

# Log out last
curl -i -X POST -b cookies.txt -c cookies.txt 'http://localhost:3001/api/v1/auth/logout'
```

News pagination: take `nextCursor` from the first response, then request `/news?limit=20&cursor=VALUE` with the same filters. Weather descriptions follow the signed-in user's language; guests get Estonian. Complete city objects for preference updates come from `/cities`.

## V8 operational configuration

`WRITE_RATE_LIMIT` defaults to 120 writes/minute per authenticated identity or IP per replica. PostgreSQL uses `DB_POOL_SIZE=10` and `DB_POOL_TIMEOUT_SECONDS=10` unless connection-string options override them. SQLite serializes ingestion writes. `CIRCUIT_FAILURE_THRESHOLD=5` and `CIRCUIT_RESET_MS=30000` bound failed-provider retries. `SSE_BROKER_MS=250` controls cross-replica delivery polling. `METRICS_TOKEN` is a private bearer secret of at least 32 characters; empty means only an explicit admin cookie can authorize metrics. `SENTRY_DSN` is empty by default. See `ops/README.md` for `BACKUP_DIR`, `RESTORE_DATABASE_URL`, `PG_BIN`, deployment origins and secrets.

## Smart home and automation

Set `INTEGRATIONS_KEY` to a private 32-byte base64 key before connecting HA or Shelly. Generate one with `node -e "process.stdout.write(require('node:crypto').randomBytes(32).toString('base64'))"` and store it in the server's environment. Keep it with encrypted backups; losing the key makes stored integration credentials unusable. During rotation, place up to three prior keys in comma-separated `INTEGRATIONS_PREVIOUS_KEYS`, then save each connection with its existing URL to re-encrypt its credentials using the new key. Retain prior keys until old queued actions have finished or expired. No key is required merely to use news, weather or the default electricity dashboard.

HA uses its free REST API. Choose trusted public HTTPS, or pair a Pi and select `transport:agent` for a private LAN address. Shelly Gen2+ uses the paired Pi's LAN RPC interface and optional local password; no cloud subscription is used. Ports are limited to 80/443, plus 8123 for HA. The agent pins private DNS answers, rejects loopback/metadata/public destinations and redirects, and never caches command secrets. Installing `avahi-utils` enables bounded Shelly discovery through `avahi-browse`.

See [the HA package](../device/homeassistant/README.md) for automatic-switch helpers and their runtime/restart behavior. Automation requires a switch whose latest refresh confirms local failsafe support. A rule supports cheapest quarter-hours, charging from target kWh and declared power, or a final-price cutoff with an explicit daily minimum. Targets are immutable; delete the rule before selecting another relay. Five rules are permitted per account. A maximum continuous runtime and explicit OFF override take precedence. Today's remaining schedule is recalculated from observed ON minutes; absent readings and missed feed slots do not count as completed heating.

Jobs `home-refresh` (30 seconds), `home-actions` (5 seconds), `automation-plans` (each minute, including after day-ahead publication) and `home-retention` (03:25 Tallinn) use the existing distributed leases and `JobRun` log. Refresh snapshots become stale after 90 seconds. Private `home.updated`/`automation.updated` streams carry no tokens. The device command lease is 60 seconds; execution has a 45-second bound, and retries retain the original absolute ON expiry. Long meter gaps retain known kWh but leave monetary savings unavailable. Short power samples integrate measured watts; declared load power is used only for projections.

Migration `20261201010000_smart_home` is supplied for SQLite and PostgreSQL. All 28 new routes are in [CONTRACT.md](../CONTRACT.md), [OpenAPI](openapi.json) and [curl examples](API_EXAMPLES.md). `dev:mock` seeds `v8-home.json` and executes fixture commands only in that isolated launcher. Real mode never substitutes simulated states. `/health` includes aggregate HA/Shelly availability without disclosing owners or instance URLs.

## Electricity forecast (v9)

Run migrations, then start the private [Python service](../forecast/README.md). `setup:real` generates a private `FORECAST_SERVICE_TOKEN` if missing; set the same value in the service environment. `FORECAST_SERVICE_URL` defaults to `http://127.0.0.1:8010`; `FORECAST_DATA_DIR=../forecast/var` is the shared dataset/model directory. The service must not be exposed through the public proxy. The Docker Compose service shares a persistent volume with the API, uses the same UID and has no published host port. Include that volume in backups. Docker deployment has not been exercised on this Windows host.

`FORECAST_ENABLED=true` enables jobs; `FORECAST_BACKFILL_START=2023-12-01` sets the resumable collection start. External calls use `FORECAST_HTTP_TIMEOUT_MS=60000` and a minimum `FORECAST_WEATHER_INTERVAL_MS=2500`; archived single runs always wait at least 15 seconds. Optional free `ENTSOE_TOKEN` and `FINGRID_API_KEY` unlock otherwise absent datasets. Free hosted Open-Meteo access is noncommercial; arrange separately permitted access for a commercial installation. See [FORECAST.md](../FORECAST.md) for verified endpoints, attribution, measured accuracy and data gaps.

```sh
node --import tsx scripts/forecast-collect.ts --from 2023-12-01 --to 2026-12-01 --kinds prices,system,capacity,weather,calendar,entsoe,fingrid
node --import tsx scripts/forecast-collect.ts --from 2026-04-03 --to 2026-12-01 --kinds weather-runs
node --import tsx scripts/forecast-run.ts --action train
node --import tsx scripts/forecast-run.ts --action refresh
```

The compiled production equivalents are `node dist/scripts/forecast-collect.js ...` and `node dist/scripts/forecast-run.js ...`. Collection keeps per-chunk checkpoints. A partial failure retains real records, marks source health unavailable and is visible at authenticated `GET /admin/forecast`. Missing credentials or historical forecasts do not produce synthetic training data. The training job records dataset IDs, selected versions and rejection decisions in `ForecastRun`, with the distributed scheduler entry in `JobRun`.

Jobs use UTC: collection daily 09:00, snapshot refresh hourly at :05, retraining Sunday 03:00, change notices every five minutes and retention daily 03:45. Refresh/retrain first fetch the latest published prices and latest conservatively available original weather run. Snapshots expire after two hours and are omitted after 24 hours; versioned source data and model artifacts are retained. The API remains usable with official prices when the private service fails. Forecast-only automatic switching is forbidden.

Deadline rules use `planning:"deadline"`, an ISO `deadline` within seven days and explicit `allowForecast:true` to plan beyond publication. A single remaining task is optimized across all days; daily views slice it without duplicating energy. Observed ON runtime counts toward completion. Official publication and forecast changes invalidate device plans and re-plan rules. An unavailable optimizer can preserve an official daily minimum but reports a partial plan. Forecast estimates never become measured savings. Change notifications require opt-in at `/me/forecast-settings`; no live push provider is required for in-app notifications.

The seven new public operations and every curl example are in [API_EXAMPLES.md](API_EXAMPLES.md). Run `npm run audit:api` against the real server, `npm run test:coverage`, and `python -m pytest -q` in `/forecast`. Forecast fixtures, including deadline plans and the new `electricity-week` device scene, are restricted to `npm run dev:mock`.
