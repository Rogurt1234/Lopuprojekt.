# V10 review corrections

## Part 3 implementation

Added the contract-first portable privacy export: 39 owner-scoped record groups cover newer calendars, household contributions, integrations, automations, delivery state, device activity, forecast preferences and older electricity thresholds. Projections exclude credentials, subscription capability URLs, private replay/playlist bodies and revoked historical shared-agenda text. Account deletion clears the per-user playlist revision inside the deletion transaction; invalidation locks the user row so an in-flight update cannot recreate an erased owner's cache key. Device bearer identity also clears the cookie's language context. Raw engagement and inactive learned interests now retain 90 days; device logs/health are bounded to 14 days, notification deliveries cascade after 90 days, and obsolete transit/radar/revision storage is cleaned without deleting an active transit generation or real public fallback data. PRIVACY.md describes concrete storage/deletion limits and operator obligations.

Focused checks: privacy plus Russian **45 SQLite tests** passed. After adding mixed-cookie/device language isolation, privacy/hardening/display **31 SQLite tests** and privacy/household/home/display **36 PostgreSQL tests** passed. The earlier PostgreSQL attempt caught the new language-isolation assertion before that middleware edit was loaded; the frozen final sources passed. No provider, email, push or relay call is made by export/deletion tests. Added whole-document OpenAPI reference validation after recursive portable-record schemas exposed an invalid nested reference; arbitrary JSON records now use the same open JSON schema convention as existing export records and are canonicalized through JSON before response validation.

Updated the OWASP review to the current 2025 categories and pinned the four new direct package ranges to their already locked versions. Dependency audit remains zero. Existing leases, circuit breakers, drain, structured logs, metrics, error hook, tested backups, Caddy Compose, staging and protected deploy workflows remain in place. The soak launcher now freezes committed source, excludes external credentials, supports separate ports, fingerprints all relevant source and reports peak RSS plus one-core CPU percentages. Its real 24-hour acceptance will be reported separately from the short runner check and from the older soak.

## Part 2 qualification

The real server on `http://127.0.0.1:3002` passed **283/283** audit checks across **230 contract operations**, with no omitted operations or fixture fallback. Full results (HTTP/count/time/staleness/schema) are in `verification/audit-v10-part2.md` and its JSON. The existing app process on 3001 was kept running; this report tests the separately launched current real build.

The complete SQLite coverage run passed **807 tests**, with two deliberate skips (live provider and PostgreSQL advisory lock). Coverage: lines **91.83%**, statements **89.78%**, functions **90.22%**, branches **80.43%**. The first complete PostgreSQL run passed 806 tests, skipped the opt-in live test and exposed two old SSE tests that assumed a TCP chunk was one message. After fixing message consumption and adding a delayed-snapshot disconnect guard, all **33** focused PostgreSQL stream/notification/hardening tests passed. SQLite's two older stream suites passed 26 tests; the seven notification tests passed separately after competing import/coverage I/O completed. Two earlier focused SQLite attempts exceeded the 30-second fixture hook under simultaneous full coverage and a million-row import; no endpoint performance threshold was relaxed. Browser E2E **4/4**, device tests **37/37** plus 55-file checks, forecast Python **19/19** and Ruff all passed.

The main real database now has the verified national feed: **18,299 stops and 1,222,873 dated departures**, atomically published by a successful monitored manual job. Its import took **779,376 ms** while qualification was also running; the isolated import measured 534,923 ms. See `national-transit-main-v10.json`. Russian publisher rows are assigned Estonia and language variants share parent-outlet identity. The real article audit found **2,304 real / zero fixture articles**, no duplicate IDs/clusters/headlines/paraphrases in the top 20, and all source/topic/consecutive caps passed. A current cron news JobRun had completed successfully. These checks do not assert that absent provider keys, commercial rights, physical relays or hosted HTTPS were supplied.

Backup/restore passed six checks on PostgreSQL 17.12 (`backup-v10.json`); npm audit returned zero findings (`dependencies-v10.json`). The 24-hour v10 soak remains a Part 3 qualification and is not inferred from the older running soak.

## Part 2.11 completed

Russian is accepted for account, onboarding and display preferences independently of news-language choices. Added the documented `/catalog/i18n` dictionary with an AST-checked inventory of 175 backend error codes and translated status/component labels. Error envelopes retain their codes/statuses and select explicit language, account language or Accept-Language. Catalog features, categories, presets, energy hints, signals, city/weather/day responses and owned notification/estimate text now have Russian labels. Existing place, event narration, country, digest and forecast templates retain their Russian support; quoted publisher/agency text stays original.

Added the three verified Russian Estonian feeds, corrected Delfi's dead legacy URL to its current official exporter, and mapped language variants to their parent outlets. Health probes returned 200 with ERR 50/Postimees 25/Delfi 50 items. Reuse restrictions remain explicit in DATA-SOURCES.md. Geotag version 3 uses seeded Russian country/city names, conservative case forms and demonyms, headline actors, capital metonyms and person exclusions. Thirty-six new Cyrillic cases cover these rules; an Israel soft-sign inflection failure was caught and fixed. Mock mode has explicit Russian catalog expectations and Russian sample headlines; no fixtures enter real mode.

Validation: the corrected Russian/device/existing-feature SQLite run passed 63 tests; Russian plus existing geography passed 87 tests on PostgreSQL 17. The earlier six-suite run passed 102/103 before the corrected inflection; all remaining old suites in that run passed. Full Part 2 qualification follows this item.

Scope: backend and device software only. Part 1 must pass before Part 2 implementation begins. Contracts are updated before endpoint changes, fixtures stay explicit, and every numbered item has its own commit. Existing untracked frontend and preserved v8 daily-life preparation are not staged.

| Part 1 item         | Investigation / required result                                                                                                                                                                                                |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1. Final prices     | Existing API already exposes final slots; public routes ignore guest energy settings, feature samples expose spot-only data, and the UI chooses legacy spot fields. Unify settings context and verify cross-endpoint equality. |
| 2. Story duplicates | Current 36-hour, category-gated complete-link grouping prevents bridge merges. Replace with conservative multilingual/entity-aware 48-hour connected clustering and nightly maintenance.                                       |
| 3. Categories       | Current event keyword overrides concatenate several summaries and override feed semantics. Replace with scored evidence, negatives and a low-confidence other category; evaluate at least 60 labels.                           |
| 4. Geotags          | Verify actor/object precedence, capital metonyms and ambiguous names; store primary and mentioned countries; at least 40 regression headlines.                                                                                 |
| 5. Place names      | Localize gazetteer-backed event locations in et/en/ru.                                                                                                                                                                         |
| 6. Timestamps       | Preserve explicit upstream dates and source-local zones; estimate only when absent, preserving first seen.                                                                                                                     |
| 7. Breaking         | Importance ≥80, ≥3 newly reporting outlets/hour, age <3h, globally capped at two.                                                                                                                                              |
| 8. News latency     | Request path currently awaits upstream refresh and re-clusters before reading. Measure before/after; move expensive work to ingestion and keep indexed cached pagination.                                                      |
| 9. Mute suggestions | Replace broad word-frequency suggestions with multilingual stopwords and recurrent entities/topics.                                                                                                                            |
| 10. Preview samples | Verify actual cache key formats and populate all available catalog samples from real cached data.                                                                                                                              |
| 11. Company news    | Require ticker/company/key-person evidence in the title or first sentence, suppress weak economics matches.                                                                                                                    |
| 12. Sectors         | Localize displayed sector names while retaining stable keys.                                                                                                                                                                   |
| 13. Licensing       | Verify source terms, introduce a commercially licensed provider path, disable restricted providers under commercial mode, document every source.                                                                               |

Verification records, causes, regression counts, performance evidence and commits are appended as items complete. No pending item is reported as fixed.

## Part 1.1 completed

Cause: `/electricity` already used the shared dated final-price calculator for accounts, but ignored the onboarding guest cookie. Catalog electricity samples contained spot-only data. Read-only inspection also confirmed the frontend's spot-only label and price query keys without an energy-settings revision. The backend preserves explicitly spot-denominated compatibility fields rather than silently changing their meaning.

Fix: a bounded read of the opaque guest cookie resolves only unexpired/unconsumed database settings. Account settings take precedence. Price/window routes, forecast scenarios, monthly estimates and catalog samples share that context and the existing `priceFinal` calculation. Device scenes and alert checks already call the same owner-specific price function and are now covered by equality regressions.

Validation: five new pricing regressions and thirteen existing forecast API regressions passed (18 total). They cover a verified numeric fixture, identical slot/breakdown values across preview/catalog/prices, final-price window averages, fixed-contract forecast bounds, user-over-guest precedence, device scenes, alert text and invalid/expired/consumed sessions. UI work is explicitly assigned in FRONTEND-TODO.md.

## Part 1.2 completed

Cause: title-only, category-separated complete-link clustering fragmented multilingual reports and could not merge existing groups when a bridging report arrived. The active window was 36 hours.

Fix: bounded title/lead comparisons use conservative multilingual stems, shared people/organizations and compatible event concepts over 48 hours. Connected components allow bridge merges, with a 48-hour maximum span. Conflicting actions and generic country overlap are rejected. A leased transaction transfers membership and outlet history, preserves discarded IDs as briefing aliases, removes duplicate event/map records and invalidates rankings. A monitored nightly pass runs at 02:00 Tallinn; `node --import tsx scripts/recluster.ts` runs the same repair manually.

Validation: 19 focused tests passed, including captured reports for all three examples, EN/ET equivalence, unrelated actions, a Syrian-general negative case, the 48-hour boundary, persisted bridge merging, old-ID resolution and idempotence. Type checking passed. The real repair processed 1,485 articles and merged 41 existing cluster IDs. All four Hasan reports, all 19 currently stored Duterte reports and all four Israel/Lebanon reports now respectively share one ID; the Syrian arrest retains a separate ID. Evidence is retained locally under `.verification-tools/v10-clusters-after.json`.

## Part 1.3 completed

Cause: name/substring rules assigned politics broadly, then events rescanned several summaries for election/conflict words and overrode the article category. Feed categories were reduced to a coarse topic and lost.

Fix: one scored ET/EN/RU classifier gives editorial feed categories and meaningful URL sections highest weight, titles next, bounded summary evidence last, with negatives for non-military “wars”, clinical trials and the reported obituary/technology cases. Low confidence or ties resolve to `muu`. All thirteen categories have catalog labels; legacy English IDs remain stable and Estonian query aliases are accepted. Events retain the lead article's classification. A maintenance script reclassifies stored articles, updates events and invalidates rankings; normal feed parsing retains editorial evidence for new reports.

Validation: 70 labelled headline cases scored 70/70 (100%) on this finite regression set, including ET/EN/RU and all three reported mistakes. This is regression accuracy, not a held-out production estimate. Three additional classifier/feed regressions and fourteen existing news regressions passed (87 tests total); type checking passed.

## Part 1.4 completed

Cause: geotags summed headline and summary mentions, so an object country plus a summary capital could outrank the acting country. Capitals also always won city coordinates, and Washington surnames were not disambiguated.

Fix: explicit headline actor evidence outranks object mentions; title evidence outranks summary repetition. Governmental capital metonyms use country centroids, while literal cities and city-hosted events retain coordinates. Washington surnames, ambiguous names/food and Congo variants have context guards. Articles persist and serialize `primaryCountry` and secondary `mentionedCountries`; event aggregation weights article primaries. Matcher version 2 permits a complete stored-data repair using `scripts/regeotag-news.ts`. Mock data carries the new fields.

Validation: 45 labelled tricky headlines plus actor/summary and capital/literal regressions; the prior gazetteer, event/briefing and cluster suites run alongside them. The regression run also exposed generic development-label words joining unrelated mock events; those words are now excluded from named-entity evidence. Type checking passed.

## Part 1.5 completed

Cause: event records stored canonical English place labels and returned them unchanged; only the Estonian narration had a partial name lookup.

Fix: query/account/default language resolution localizes event and nested article places through a cached gazetteer coordinate index. Briefing labels and narration templates support et/en/ru, preserving verbatim cited source text. The importer verified and streamed the GeoNames language-labelled archive and Unicode CLDR country names; evidence hashes and licenses are in `prisma/data/gazetteer-translations.json`. All 250 country entries and 662/665 city spellings have Russian translations, with 188 additional Estonian city names. The three cities without a distinct Russian name use the documented canonical fallback. Shared public SSE records remain canonical, so consumers refetch the desired locale.

Validation: 126 tests passed across localized event/briefing, existing API/traceability, gazetteer and actor suites. Liibanon/Filipiinid and Ливан/Филиппины, default Estonian, explicit English/Russian, unchanged coordinates and Russian citation traceability are checked. Type checking passed.

## Part 1.6 completed

Cause: parsing trusted the RSS parser's host-dependent synthesized ISO date, discarded undated reports, did not retain date certainty and had no persisted source timezone. Existing explicit-date updates already retained the earlier date; that safeguard is now a named, tested merge policy.

Fix: raw publication fields outrank update fields. Luxon handles RFC/ISO dates with explicit offsets and source-local missing zones. Each source stores its IANA timezone. Missing/invalid dates retain first seen with `publishedAtEstimated:true`; later fetches cannot advance a known publication date, and an explicit publication replaces an estimate. Estimated dates are excluded from upstream-newest health measurements. Mock articles declare certainty.

Validation: captured date-only reference snippets from all 19 live feeds (all responded successfully), three per feed, plus offset/DST, missing date, Dublin Core, Atom publication-vs-update and date-merge regressions. No article text is copied into these date fixtures. The repeated 17:01:44 UTC example is an actual The Hindu upstream publication timestamp in the captured reference, not a value the API fabricated.

## Part 1.7 completed

Cause: the default importance threshold was 70, eligibility omitted age, and each event independently became breaking without a global cap.

Fix: enforce minimum importance 80, three distinct newly reporting outlets/hour, age under three hours and a deterministic global top-two cap. Synchronization prepares all events before one transaction assigns flags, then emits frames. Reads suppress aged flags between job runs. Original starts survive rolling windows and cluster merges; configuration can only tighten thresholds.

Validation: 85 tests passed across breaking thresholds/global persistence/aging, event/briefing, original gazetteer/scoring and cluster regressions; type checking passed. The stored-event test supplies five qualifying clusters and verifies that only two remain breaking and that refreshing an older cluster does not make it new again.

## Part 1.8 completed

Cause: every first-page request awaited RSS refresh, re-clustered stored articles and rebuilt a complete ranking, even when data was unchanged. Ranked snapshots were only reused for cursor pages.

Fix: reads use local indexed data and reusable filter/account-bound snapshots. Ingestion precomputes default, region, category, source and recent personalized combinations; new articles or changed membership expire old snapshots/cursors. A new combination is materialized once. Candidate duplicate checks use entity/title indexes and a rare-trigram prefix index; the prefix covers every candidate capable of exceeding the existing 0.85 Jaccard threshold. Saved flags are read live. Feed cache timestamps determine freshness without upstream work. Mock startup materializes the same snapshots. Indexes support snapshot lookup and source/category/date pagination.

Validation: 58 focused tests passed, including no-fetch/no-cluster reads, reuse, stable disjoint pages, account/filter binding, new-article invalidation, stale real data and all original ranking/diversity regressions. Independent article-shape assertions were updated for the documented v10 fields; the saved-flag test now chooses an article inside its account's current filters. Build and type checking passed. Thirty sequential real-server requests before/after measured p50 2358.33/23.80 ms and p95 2856.30/133.99 ms. The post-change maximum was 336.63 ms during startup work; this is a local p95 result, not a production capacity claim. Full samples are in `verification/news-performance-v10-{before,after}.json`.

## Part 1.9 completed

Cause: suggestions counted every repeated word of at least five letters against a short, incomplete stopword set.

Fix: shared ET/EN/RU stopwords and generic-title exclusions, seeded place/company/topic recognition, multi-word names and acronyms. A term needs support from at least three distinct articles; repetition inside one title counts once. The existing mock catalog invokes the same extractor.

Validation: three focused regressions passed for “first”/“esimene”/“первый”, recurring people, acronyms, single-title repetition, ordinary sentence-initial capitals, minimum support and Unicode word boundaries.

## Part 1.10 completed

Cause: feature samples searched only the newest 100 arbitrary cache records, so forecast/map/market traffic displaced valid weather and currency rows. Digest had no selector, and onboarding preview had no currency field.

Fix: independent namespace-specific reads select real cache samples without an upstream call, validate weather/currency payloads, respect the configured weather city and surface expired samples as stale. Digest samples are restricted to the requesting account's own stored digest. Preview adds the documented nullable currency response and respects feature enablement. Fixture-backed mock startup uses these same selectors; production selectors reject fixture-origin caches.

Validation: the three new sample regressions passed after correcting the test cache rows to include their required `fetchedAt`. They cover all nine public feature samples despite 125 newer unrelated caches, enabled/disabled preview weather/currency, no external calls and private digest isolation. Existing onboarding/device/pricing suites passed their 34 other tests in the preceding run. Type checking and regenerated OpenAPI passed.

## Part 1.11 completed

Cause: issuer matching scanned the full summary and accepted product-only aliases, so a passing late paragraph could qualify a generic economy story.

Fix: matching is confined to the title and first summary sentence. Company variants, explicit tickers and verified founder names qualify; generic finance words alone do not. Very short tickers need explicit notation, and fruit/forest/travel meanings have negatives. Product-only iPhone/Azure/AWS aliases no longer independently qualify. Founder references were checked against LHV's official about page and NVIDIA's founder biography. Unmatched results remain empty and existing suppressions still apply.

Validation: 97 tests passed, including twenty new issuer/lead-sentence/false-positive cases and existing company, market API and source regressions. LHV mentioned only in a later sentence is rejected; LHV in the lead and its founders qualify.

## Part 1.12 completed

Cause: raw provider sector strings were returned directly, leaving English labels in the Estonian interface.

Fix: profile and heatmap responses expose translated `sector`, stable `sectorId` and et/en/ru `sectorNames`, with explicit language/account/default resolution. Canonical provider data remains cached once. Known industry aliases map to the standard sector groups; unknown non-null sectors use a translated Other label, and null profile sectors stay null.

Validation: 37 tests passed across translations/IDs/aliases, profile and heatmap API language changes without extra network calls, existing market endpoints and provider mappings. Type checking passed; OpenAPI was regenerated.

## Part 1.13 completed

Cause: market paths called several legacy providers directly and reused unqualified caches/history. There was no commercial-use switch or approved-provider boundary.

Fix: a named market-provider interface routes quotes, candles and profiles through either the development adapter or Twelve Data. Commercial mode forces explicit approved-provider permissions and a symbol allowlist; it blocks free/personal providers before cache reads, raw history fallback and WebSocket subscription. Approved caches/candles carry entitlement-specific provenance and bounded retention. Rate-limit cooldowns honor Retry-After; other retries use bounded backoff/timeouts. Device plans change identity with policy, previews/catalogs read only compatible quote caches, and incompatible digest/notification/tick data is suppressed. Optional unavailable profile statistics remain null and unverified instrument mappings fail. The data-source inventory documents licenses, attribution, commercial status and gaps for every currently integrated source, including all nineteen RSS feeds and image rights. No paid license is purchased or asserted.

Validation: all four documented Twelve Data demo endpoints returned HTTP 200; `verification/twelvedata-v10.json` stores status/shape evidence only. Tests use explicitly synthetic numeric fixtures, with no production fixture import. The existing market/API suites passed 130 tests. Six initial policy tests plus sample/sector/reconnect suites passed sixteen tests; the subsequent expanded policy, archived-article, reconnect, alert and event suites passed 38 tests. They cover missing keys/approval/allowlists, credential separation, supported payloads, bounded stale fallback, disabled legacy caches/trades, notification/digest provenance and HTTP 429 cooldown. Paid credentials/entitlements and non-US exchange coverage remain unverified. Type checking and generated OpenAPI passed.

Compatibility checks also added safe metadata upgrades for archived SSE/digest articles, preserving original text and marking unknown publication certainty as estimated. Source-level editorial context is now passed into ingestion scoring as well as item categories and URL sections.

## Part 1 verification follow-ups

The first full SQLite run passed 715 tests, skipped two and exposed one time-dependent legacy automation assertion: after 20:00 Tallinn time, four hours plus a required runtime break cannot fit before midnight. The test now explicitly requests tomorrow's complete planning day; the production guard against planning in elapsed hours remains intact.

The real audit initially stopped because its synthetic stock threshold assumed that an upstream quote would always be fresh. Correct stale-data suppression produced no alert. Its notification check now uses the current official electricity slot, and an interrupted audit explicitly records an incomplete/failing row rather than printing a misleading all-passed partial table. Cron evidence now queries the latest successful news cron independently of the twenty most recent jobs, which are mostly frequent home-control jobs.

The complete audit also found preview latency of 446 ms. Preview was reading/ranking up to 2,000 articles for five samples. Its documented sample is now bounded to the newest 200 matching cached articles, preserving draft filters/mutes and performing no fetch or ranking write. Full news and device candidate limits are unchanged. Thirty warm real-server requests measured p50 75.63 ms, p95 92.81 ms and maximum 93.73 ms. A separate startup run while ingestion was busy measured p95 1789.52 ms and maximum 2202.95 ms; both runs are retained in `verification/preview-performance-v10*.json`. The warmed-server target is met, without claiming the startup measurements meet it.

The final real-server audit passed 271/271 checks across all 220 contract operations, including preview at 64 ms. Full rows are in `verification/audit-v10-part1.md` and machine-readable JSON. The independent live-news evidence found twenty distinct items with zero repeated IDs/clusters/headlines/paraphrases and passing source/topic/category caps. All 19 feeds had recent successful fetches, no lagging feed, and only real-origin articles were present. The latest successful news cron is recorded separately in `verification/audit-evidence.json`.

Final Part 1 checks: SQLite 717 passed/two skipped; PostgreSQL 718 passed/one skipped; the opt-in live Elering comparison passed separately. The other SQLite skip is the PostgreSQL advisory-lock case, which passed on PostgreSQL. Service coverage passed all 80% thresholds: lines 92.68%, statements 90.68%, functions 92.58%, branches 80.60%. Browser E2E passed 4/4 using the current local frontend; device tests passed 32/32 and checked 54 files without physical hardware commands; Python forecast tests passed 19/19, with Ruff checks/format passing across 18 files. Lint/type checking and build passed. `verification/part1-v10.json` records these results and the exact skips. The earlier running soak uses frozen pre-v10 code and does not qualify this revision.

## Part 2.1 completed

The existing wall-display implementation already provides registration/pairing/QR, multiple owned devices, portrait/rotation/night/brightness/idle/performance/burn-in settings, 30-minute scene feeds, real summaries/short links/WebP media, time-of-day selection, heartbeat/fleet/OTA and the Raspberry Pi setup/agent/offline/runtime tooling. Its source and earlier tests were retained. Physical Pi acceptance and release publication remain separate from this local verification.

Closed gaps: explicit show-more and QR-shown events; private durable `device.feed.updated` frames; global and owner-specific playlist revisions after news, official prices, forecasts, preferences and learning; paged notifications for active displays; a calendar scene independent of the news panel. Old in-flight cache keys cannot become reusable current plans. Six-hour history is transferred during story merges and resolved again on reads for late old-alias/article-ID engagement. Pairing retains physical screen dimensions while resetting owner display preferences.

Agent 7.1.0 coalesces refreshes, rejects overtaken feed responses, preserves usable offline data and serializes feed-cache writes by revision. Queued writes retain the original ownership/household epoch, so they cannot inherit a later owner's generation. New fixtures are explicit mock-only data, the existing `/devices/:id/events` path remains stable, and the real audit now exercises both added event values. Frontend rendering/event handling is recorded under the wall-display page group in `FRONTEND-TODO.md`.

Validation: 46 focused SQLite checks passed across the new display, clustering, existing v5–v7 and final-price suites; the new display/clustering suites passed 12 checks on PostgreSQL 17. Agent tests passed 36/36 and device checks covered 55 files with no hardware commands. Type checking, lint and build passed; OpenAPI was regenerated for the same 220 operations. Full Part 2 qualification follows all numbered Part 2 items, as requested.

## Part 2.10 completed

Extended `/search` with article/issuer/country/stop groups, preserving legacy article aliases. Existing full-text title/summary indexes remain; new SQLite FTS5/PostgreSQL pg_trgm indexes supply at most300 title candidates when exact search is empty, with explicit lower-bound totals on caps. A common Unicode word/trigram scorer ranks suggestions; metadata preserves Estonian/Russian display text. Cached local issuer/country/stop catalogs never request prices or trigger a national download. National imports invalidate metadata caches.

Fixed raw date predicates to use the same explicit UTC conversion proven by country timelines. Tests also exposed PostgreSQL C-locale uppercase Cyrillic folding and pg_trgm word recognition. Locale-independent case folding fixes tsvector matching; an ASCII-normalized candidate index plus the original Unicode scorer fixes Russian typo matching. Native-only SQL function bodies avoid PostgreSQL's restricted maintenance search path during index builds. An initial route edit placed the optional language validator on the neighbouring story route; the language regression caught it before commit and the validator now belongs only to search. Intermediate isolated migration drafts failed before the final clean migration was verified; no applied production migration was edited.

Validation:30 tests passed on SQLite and30 on PostgreSQL17 across grouped search, existing features and localized country boundaries. New regressions cover all four groups, company/country/stop and article typos, Cyrillic uppercase/typos, accented Estonian text, language precedence, both boundaries of the25-hour Tallinn DST day, source filtering before matching, index edit/delete consistency, punctuation/injection and input bounds. Lint/type checking/build passed; OpenAPI matches the contract. Full Part2 qualification follows the language item.

## Part 2.9 completed

Fixed digest personalization: story selection previously ignored account source/language/category/region and show-less settings. Cluster ordering still uses all active distinct outlets, while returned articles/lead/title use permitted sources. Stored digests reapply current restrictions before narration. Version10 content adds the seven-day outlook, current permitted agenda and et/en/ru template plaintext, alongside weather, shared final-price window and portfolio change. Legacy current-day records upgrade once, retaining one user/date record. Weather/outlook labels follow the current language without inventing translated quotations.

Device projections fetch only currently allowed display calendars and regenerate text, so the owner's private account agenda cannot enter the scene. Calendar/household changes invalidate playlist revisions, and feed construction rejects a revision changed mid-flight. Agent7.1.1 treats feed caches as private context and clears them after calendar/household permission resets; an old in-flight response cannot restore them. Pairing/owner leases remain intact. Frontend reset handling is documented separately.

Chosen-time scheduling now supports a same-day two-hour catch-up window and queues digest email independently of general alert email. Quiet-hour deferral, verified opt-in, bounded retries, stable valid Message-ID and current-permission plaintext generation use the durable queue. Deferred subjects use the actual projected digest date; sent state follows transport success. No real email, push or hardware command was sent in tests.

Validation: the final focused SQLite run passed all eleven digest/notification checks; the prior five related integration suites passed 53 checks (six notification checks overlap). PostgreSQL17 passed all thirteen digest/notification/private-replay checks. Tests prove one stored record, final-window consistency, outlet ordering, source/keyword projection, source-title preservation, private/shared/revoked calendar text, language changes, separate digest email consent and readable mail. An initial new-test setup imported the display-default helper from the wrong module; correcting the test import exposed and fixed test-global count assertions that failed when another account already had a delivery record. Counts are now account-scoped and the test cleans up its own account. Agent tests passed37/37 and checked55 files without hardware commands. Lint/type checking/build passed and generated OpenAPI matches the contract.

## Part 2.8 completed

Verified the existing household/calendar implementation rather than duplicating it: Google/Outlook session-bound PKCE, read-only-by-default event access, encrypted ICS/OAuth secrets, private and opt-in display/family agendas, email-bound single-use invites, separate owner/member rights, versioned lists/notes, private account/device SSE, timezone-aware recurring reminders and encrypted manual parcel bookmarks. Existing v8 fixtures cover all 42 operations and four stream payloads. The frontend household/calendar group already documents all screens and endpoint bindings.

Validation: 46 tests passed across household API/unit/reconnect, provider and bounded ICS parsing suites. They cover unrelated-user/device isolation, consent replay/scope changes, arbitrary next-link rejection, shared access removal, stale real agenda data, deduplication, recurrence/DST/short months, missed reminder windows, encrypted delivery tokens/codes and ownership transfer/deletion. No real OAuth exchange, invitation email or carrier lookup was sent. Live Google/Microsoft acceptance remains credential/consent-dependent. No verified free carrier tracking API exists in this installation, so manual status capability is explicit rather than fabricated.

## Part 2.7 completed

Added nine documented daily-life operations, explicit mock observations and dual-database national-transit storage. The national ZIP64 importer streams bounded CSV entries, validates service calendars/exceptions/agency timezones, materializes three days including previous-day overnight services, and publishes only a completed generation. Previous generations remain briefly for in-flight readers. Stops/favourites now accept national opaque IDs; numeric Tallinn realtime IDs remain supported. Ferry schedules come from actual national ferry routes, with capacity explicitly unavailable.

Added the official TLL flight board with source-date parsing, independent Tark Tee station/emergency/ice-road observations with EPSG:3301 conversion, observed radar metadata/validated cached PNG tiles with a shared 80-request/minute upstream budget, eight-slot model precipitation, CAMS air/pollen, NOAA observed/predicted Kp and optional threshold alerts, and translated statutory holiday dates. Source failures preserve real cached observations or explicit unavailability. No production service imports fixture data.

Source verification passed all thirteen current probes: national ZIP range HTTP206 with a ZIP signature, all twelve other endpoints/docs HTTP200. The production parsers read 125 board flights, 118 road stations, six ice-road records, a successfully empty emergency list, radar frames and twelve precipitation slots. RainViewer's discontinued future radar is not advertised; the separate two-hour forecast is labelled model data. DATA-SOURCES.md records rights/attribution and commercial gaps. The complete current ZIP64 import passed in an isolated real-data database: 18,299 stops and 1,222,873 dated departures, with 55 next-day island sailings. Future-departure checks found Tartu bussijaam, Pärnu Teater and Kuivastu sadam; their IDs/counts are in `national-transit-v10.json`. Import took 534,923 ms and RSS at completion was 584,192,000 bytes (not a measured peak). The long import now starts independently of the core startup-completion barrier so it cannot delay market/AIS connection startup. This is asynchronous bulk-import timing, not read-endpoint latency or a physical-device measurement.

Validation: 33 SQLite tests and 27 PostgreSQL 17 tests passed across new daily-life, existing feature and notification suites. They cover every new JSON/binary operation, static versus realtime semantics, countrywide favourites, invalid inputs, date/coverage boundaries, GTFS calendars/exceptions/overnight/DST, failed-import generation preservation, real-mode fixture rejection, source-date parsing, projected coordinates, closed/unknown ice roads, radar SSRF/rate budget, UTC Kp/alert dedupe and null precipitation. Generated docs now cover 229 operations. Full Part 2 qualification follows all numbered items.

## Part 2.6 completed

Fixed alert scheduling coupled to MAP_JOBS_ENABLED: rule evaluation is now an independent five-minute core job, including electricity/keyword rules when map ingestion is off. Added the explicit `electricity` alias with validated final-price thresholds while preserving legacy price/electricity rules. Both use the shared personalized final-price service and existing idempotent matches.

Added opt-in alert email and a durable, leased notification-delivery table with SQLite/PostgreSQL migrations. Verified email, SMTP, current preference and read state are checked; quiet hours delay email, retries stop after five attempts, and account/notification deletion cascades. Stable Message-ID limits but cannot eliminate SMTP ambiguity. Queued market messages pass the current licensing sanitizer before delivery. Push retains quiet-hour suppression; in-app messages remain immediate. No actual SMTP/Web Push messages were sent during verification.

Inbox responses now count all unread records beyond the 100-message display cap. Creation and both read/unread routes publish private durable unread updates; reconnect ends with a fresh current count. Devices/anonymous streams do not receive account counts. Existing digest/reminder in-app creation now updates counts too. Explicit fixtures and generated OpenAPI match v10.

Validation: SQLite 61 passed/one PostgreSQL-only advisory-lock test skipped across notification, delivery, v4 API and SSE/order suites; PostgreSQL 17 passed all nine notification/order tests, including the advisory lock. Regressions cover explicit rules/idempotence, invalid thresholds, ownership, 105 unread records, read/unread, verified opt-in, quiet boundaries across both Tallinn DST transitions, bounded retries/cancellation/cascade and reconnect snapshots. Lint/type checking/build passed. Full Part 2 qualification follows the remaining items.

## Part 2.5 completed

The requested seven-day forecast and HA/Shelly automation backend is already implemented in v9/v8. Verified the running real API: health, forecast and accuracy returned HTTP 200; the active version remained `lgbm-20261201T151505Z-4c21589f61`, with 243 future/official slots at capture and no stale flag. Existing explicit fixtures cover the same endpoints. The rejected weather candidate was not promoted, and no training or real relay command was requested for this verification.

Validation: 67 PostgreSQL 17 tests passed across eight forecast API/merging/dataset/deadline-planning and smart-home API/unit/provider/energy suites. They verify encrypted/account-bound credentials and rotation, runtime limits, deadline progress, minimum-time fallback, manual overrides, final-price conversion including negative prices/DST, official replacement, forecast-only ON denial, stale/corrected-price guards, notification thresholds and separation of measured savings from projections. Existing FORECAST.md retains the full backtest table, sources and weaknesses. Frontend forecast, integration and automation groups already list the required screens/endpoints. Physical Pi/HA/Shelly acceptance remains unperformed without configured hardware.

## Part 2.4 completed

Verified the existing official ECB/Fed/BoE rates and calendars, four explicitly labelled commodity futures, single-series Eurostat EE/EU observations and read-only prediction adapters. The December source probe covers these APIs; Polymarket timed out, so the separately credited configured Manifold alternative remains necessary. Commercial mode correctly disables the unlicensed commodity adapter. No paid entitlement or Polymarket availability is asserted.

Fixed per-row prediction validation: malformed JSON or fields previously discarded the whole Polymarket response. Both adapters now skip malformed individual rows, closed/inactive or non-binary markets, invalid probabilities, impossible timestamps and seven-day changes outside [-1,1]. Existing exact response shapes and explicit mocks remain compatible. The new synthetic fixture tests malformed neighbours around a valid row; no fixture is imported into production services.

Validation: 59 tests passed across the new parser/calendar regressions, original provider/unit suites and commercial market policy. They cover official calendar parsing, unknown dates, futures units, Eurostat single-series selection/null observations, cached fallbacks and provider restrictions. Full Part 2 audit/tests follow the remaining items.

## Part 2.3 completed

Country profiles, indicators, capital weather, EUR rates, country events/layers, Statistics Estonia and MFA source handling already existed. Responses now select Estonian, English or Russian labels for the country, capital, currencies, languages, indicators and WMO conditions. Explicit query language takes precedence over the account preference and Estonian default. Source text is preserved; embedded event/article locations follow the selected language. Seed reference data retains ISO language codes for reproducible CLDR labels; its source hash and attribution are recorded in `country-locales-v10.json`.

Fixed country selection before global caps: a less prominent country's events could previously disappear behind the world's top 200, and timelines filtered country mentions after an unrelated global article cap. Bound SQLite JSON/PostgreSQL JSONB predicates now filter the country and time before sorting/limiting; secondary mentions qualify. PostgreSQL tests exposed session-timezone shifts when raw timestamp predicates bound Date values. Explicit UTC conversion now gives identical inclusive-start/exclusive-end boundaries on both databases, including the DST fixture.

Validation: 74 SQLite tests and 51 PostgreSQL 17 tests passed, including three language fixtures, preference precedence, no extra upstream calls, a country event behind 201 unrelated events, secondary mentions, SQL-injection strings, timeline truncation and DST boundaries. All 28 known WMO codes have Russian descriptions. Explicit mocks and OpenAPI match the contract; lint/type checking and build passed. Full Part 2 qualification remains pending the remaining numbered items.

## Part 2.2 completed

The eleven-layer global API, source ingestion/history, zoom aggregation/caps, presets/chokepoints/histogram and Baltic flows/grid/incidents already existed and were checked. Missing credentials/permission had no explanation in layer responses. Layers and embedded country/position collections now return explicit translated unavailability reasons, and layer metadata includes Russian names. An unavailable contributing provider remains visible even when another source supplies a working fallback. Map freshness considers map sources rather than unrelated market/statistics failures.

Fixed a storage/rendering bug: spreading the grid result over a truncated database result erased its truncation and pre-render count. Partial storage results retain `truncated:true` and a documented lower-bound total; complete in-memory traffic snapshots retain exact counts. Country-layer envelopes were updated for the same required metadata. Explicit mock fixtures and generated OpenAPI match the new contract.

Source verification: all thirteen map/Baltic API/documentation probes returned HTTP 200. The wider verifier now checks global OpenSky instead of the obsolete regional ADS-B source, omits restricted commodity probes in commercial mode and records current results in `upstreams-v10.json`. Its 49 checks disclose absent FIRMS/AIS keys, an automated terms-page 403 and a Polymarket timeout; the official OpenSky terms were read separately. No permission/credentialed live-data claim follows from an HTTP 200. Existing attributions and reuse limitations remain in `DATA-SOURCES.md` and CONTRACT v10.

Validation: 111 SQLite checks passed across availability/GeoJSON/storage caps, v4 API/providers/traffic and original global/display tests; the new layer plus v4 API suites passed 48 checks on PostgreSQL 17. Four availability/load tests then passed with the extended benchmark. With 50,000 synthetic positions per layer over Express HTTP, ten warm samples per layer/zoom measured p95 ships 31.00 ms at zoom 0 and 95.31 ms at zoom 4; flights 24.89/77.89 ms. The 300 ms target passed at both levels, with exact aggregate counts. `verification/map-load-v10.json` clearly labels this isolated fixture benchmark; it is not a claim of licensed live coverage. Set `RECORD_MAP_LOAD=true` for a test process and run `node scripts/test.mjs tests/v10-layers.test.ts` to reproduce the measurements without coverage instrumentation. Type checking/lint passed; full Part 2 tests/audit run after all remaining numbered items.

## Part 3 code verified; 24-hour soak pending

Completed the privacy coverage review: account export now includes 39 owned data families, while omitting credentials, other members' private calendars and replay/cache bodies that could retain revoked content. Account deletion removes owned records, notifications, rankings and stream/feed revisions; an account lock prevents concurrent invalidation from recreating deleted state. Device bearer authentication also clears ambient cookie language context. Retention covers engagement and inactive interests at 90 days, device logs/health at 14 days, notification delivery at 90 days, expired ephemeral caches and obsolete transit generations. SECURITY.md, PRIVACY.md and ops/README.md describe the controls, backup reconciliation procedure and deployment limits.

Verified job leases/idempotence, circuit breakers, shutdown/draining, structured errors, metrics and the error hook. PostgreSQL 17 dump/restore passed six checks, including Unicode/binary round-trip, rejection of a nonempty target and corrupt archive, and 14-day backup cleanup. Dependency audit found zero vulnerabilities. Compose/Caddy/staging/workflow YAML and deployment shell syntax passed local validation; this workstation has no Docker binary, so no container build or hosted HTTPS deployment is claimed. No physical Pi, relay, email or Web Push action was performed.

Final full suites ran from immutable tracked-source commit `231f48ab8e3e369adca45a3be4ab5476c0783dde`: SQLite 816 passed/two deliberate skips; PostgreSQL 817 passed/one opt-in live skip. The live historic Elering comparison passed separately. Coverage passed all thresholds: lines 92.60%, statements 90.56%, functions 92.52%, branches 80.68%. Browser E2E passed four checks using the current local frontend; device tests passed 37 checks and verified 55 files; Python passed 19 tests plus Ruff/format. Lint, typecheck, build and OpenAPI reference validation passed. The frontend owner still needs to commit its untracked source/lockfile for remote E2E CI.

Two final news regressions were fixed before this frozen qualification: anonymous editorial defaults use Estonian/English while allowing an explicit Russian source query, and ranked snapshot keys include the actual selected source IDs so a disabled source cannot remain visible through an older cache. The final real-server audit passed 283/283 checks across all 230 contract operations on 2 December. Independent evidence found 2,359 real-origin articles, zero fixtures, no repeated IDs/clusters/headlines/paraphrases in the top 20 and passing source/topic caps. Thirty warm real HTTP requests measured p50 8.73 ms and p95 13.39 ms, compared with the initial p95 of 2856.30 ms; cold-cache timings remain visible in the audit.

The first v10 soak was interrupted by host suspension, followed by a Windows process-enumeration race when Chromium changed renderer PIDs. Its two samples do not establish stability. The preserved failed result is `verification/soak-v10-attempt-20261201.json`. Harness commit `3c9036c` tolerates exited process IDs, retains observed CPU across renderer churn, rejects sampling gaps over 180 seconds or clock regression, and bounds local control requests. Five sampler regression tests passed; the 72-second smoke recovered all three forced outages. Backend runtime, Prisma and device source are unchanged from the fully qualified commit.

A fresh frozen 24-hour run started at 08:07 Europe/Tallinn on 2 December 2026; its earliest uninterrupted completion is 08:07 on 3 December. The bounded idle-sleep request clears on exit, does not alter the saved power plan and respects explicit suspend. The live `verification/soak-v10.json` remains pending; neither the smoke nor the old v8 soak counts as a 24-hour pass. See [V10_FINAL_REPORT.md](V10_FINAL_REPORT.md) for the complete audit table/test results, [API_EXAMPLES.md](API_EXAMPLES.md) for every endpoint curl, and `verification/part3-v10.json` / `verification/soak-v10-launch.json` for immutable qualification/start records.

The original app on port 3001 requires a manual restart. Automatic approval review rejected restarting that existing process with the stated reason “blocked by policy”; no more detailed reason was given. The current verified real build is on port 3002 with scheduled jobs disabled for qualification. Existing cron observations come from the scheduled instance sharing the real database.
