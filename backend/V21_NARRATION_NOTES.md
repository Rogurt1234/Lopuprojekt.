# Phase2.2: Estonian narration and browser fallback

Contract21 and exact JSON/genuine WAV fixtures were committed before implementation asdea5be1. Four endpoints provide public extractive event narration, the authenticated public-news portion of the morning digest, a paired device proxy and checked binary audio. Existing Article/briefing/digest10/export19/57-group shapes remain unchanged. The cache and queue hold public source text/hashes without actor identifiers or listening analytics. Browser playback remains a frontend action; nothing plays hardware automatically.

Hosted Neurokõne OpenAPI/config and a harmless self-authored POST returned200 with genuine float32 mono22050Hz WAV. Its API software is MIT; hosted terms require prior written consent for commercial use and prohibit political/military purposes. The model card is CC-BY-NC-SA4.0. **TARTU_TTS_USE_APPROVED defaults false**, so live narration returns LICENSE_REQUIRED plus the independently flagged browser fallback. No news/private text was synthesized through the restricted provider. A configuration flag does not create rights. See [source evidence](verification/tts-sources-preliminary.json), [fixture provenance](verification/tts-fixture-source.json), DATA-SOURCES.md and PRIVACY.md. Browser voice availability/network behavior and actual Pi playback still need owner/frontend acceptance.

Metadata queues bounded work instead of blocking on model generation. The global monitored narration job runs on demand and each minute, processes at most4 scripts/50seconds and retains durable pending work across restarts. Fixed-URL provider calls have deadlines/retries/shared quotas/cooldowns. Compatible PCM/float WAV chunks are validated/joined; files are atomic, fresh7days, hard-expire14days and capped64MiB with a100MiB disk reserve. Partial writes clean their temporary bytes; generated crash leftovers expire after an hour and count toward capacity. Source hashes, matching origin, current event/article curation and provider policy are checked before serving audio. Missing/changed/hidden sources never turn into fixture audio.

The digest reader projects only stored article ids, rechecks current preferences/curation and obtains current public titles from Article rows. Private digest text/calendar/household/portfolio fields and obsolete cached headlines are discarded. Without a usable stored snapshot it uses cached current ranked headlines, with no private provider refresh. Event scripts omit sentences whose references do not match the active data origin. Original RSS quotation language is retained; no unmarked machine translation or generated fact is added. Scripts beyond the speech limits use explicit text/browser fallback.

| Check                         | Result                                                                              |
| ----------------------------- | ----------------------------------------------------------------------------------- |
| Broad focused SQLite          | 119 passed /10 files                                                                |
| Broad focused PostgreSQL      | 119 passed /10 overlapping files                                                    |
| Final changed-path SQLite     | 42 passed /4 files; overlaps the broad set                                          |
| Final changed-path PostgreSQL | 42 passed /4 overlapping files                                                      |
| Device                        | 62 passed;64 files checked; no hardware commands                                    |
| Storage failure/crash tests   | passed; partial bytes removed, expired leftovers purged, active temp files retained |
| TypeScript/build/format       | passed;232 localized errors;45 flags                                                |
| Generated curl/OpenAPI        | 314 operations; syntax + actual argv passed;0 network requests                      |
| Final real compiled audit     | 373/373 passed;314 operations;0 HTTP500/schema failures                             |
| Frontend                      | same162-file source as the accepted Phase1 E2E snapshot                             |

The two focused database sets overlap; their totals are not added. The full Phase2 suite/E2E gate follows all seven items. Earlier attempts, including the first373/373 audit before storage follow-up, remain preserved. A full-native speech/physical-playback or browser-voice acceptance is not claimed.

All four new real audit rows:

| Endpoint                                                                                     | HTTP | Items | Newest | Stale |  ms | Zod  |
| -------------------------------------------------------------------------------------------- | ---: | ----: | ------ | ----- | --: | ---- |
| GET /api/v1/events/cmx7xd3ls001hig4c7as5n8la/briefing/audio?lang=et                          |  200 |     — | —      | false | 104 | pass |
| GET /api/v1/me/digest/today/audio?lang=et                                                    |  200 |     — | —      | false |  22 | pass |
| POST /api/v1/devices/cmx8i0o970034igusnmdd3u89/narration                                     |  200 |     — | —      | false |  56 | pass |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 |  503 |     — | —      | —     |   4 | pass |

The binary row is an intentionally labelled503 permission guard. Successful WAV playback transport, stale fallback, hiding/content changes, missing-file regeneration, input validation, queue journaling and ownership transfers are validated with genuine self-authored test-synthesis bytes on both isolated databases. No fake production audio asset is created just to turn that guard green. Complete [373-row table](verification/audit-phase2-narration-final.md), [JSON](verification/audit-phase2-narration-final.json), [checks](verification/v21-checks.json) and [real state](verification/v21-real-state.json).

Review/test findings fixed: event hiding must remain effective after article reclustering; earlier fixture-only context must not enter real speech; test source ids must obey the existing50-character preference limit; existing persisted source choices must be respected in the digest fixture; a missing fresh-cache file must regenerate; partial ENOSPC writes/crash leftovers must not leak disk; invalid optional narration config must disable the provider while core startup remains usable. The first fault-injection harness used an immutable ESM namespace; its corrected version reproduced the actual disk failures before the fix. Final checks passed. Old failure logs are retained.

The main real watcher kept jobs enabled and the isolated compiled audit process disabled jobs and outbound mail/push. Current public scripts remain text-only while hosted permission is absent. No external account or payment, real email/push, speaker playback, relay command, OTA or fleet message was created. Temporary internal audit accounts/devices were removed. No migration or personal export group was needed.
