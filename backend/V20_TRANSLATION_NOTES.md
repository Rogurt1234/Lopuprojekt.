# Phase2.1: cached headline translation

Contract20 and exact API/worker fixtures were committed first (96ad23c/8040e11). Three separate endpoints preserve Article/feed/export shapes and originals. The cache keys include source-content hash, target, origin and permitted-provider policy. Global hiding is checked again before returning; provider/root disable cannot resurrect cache entries. Real upstream failure uses only matching real stale translations or an honest unavailable result. No arbitrary text, URL, body, feedback or private calendar/household data is accepted.

Hosted TartuNLP uses its verified general domain with bounded batched requests, backoff, shared one/second budgets and Retry-After. Configured local fallback gets a reserved part of the fill deadline. Actual calls alone update health/quality; queue/cooldown rejection is not a fabricated provider observation. On-demand providers do not generate scheduled-silence warnings. The shared public fetcher now honors explicit redirect:error; normal checked redirects retain their existing policy.

The private Python worker reads installed Argos metadata/tokenizers and calls CTranslate2 directly, with local segmentation and an optional English pivot. Source review found SDK1.11's advertised NONE mode is unsupported in its translation implementation. This adapter avoids sentence-model downloads and remote provider settings. It bounds bodies, input/output, cached snippets and CPU threads. A timed-out inference retains its one worker slot until actual completion. No weight download, native inference or Docker acceptance is claimed: available space cannot hold the four approximately634MiB compressed packages plus runtime/unpacking. See [worker setup](../translation/README.md), [source/licence inventory](../DATA-SOURCES.md) and [privacy](../PRIVACY.md).

Agent7.2.6 adds only an own-device POST proxy, with the generation captured by the composed view and no offline replay. Both successful and failed model outcomes pass a fresh transactional owner/generation fence. An old response cannot expose or purge a newer pairing. The UI handoff is in FRONTEND-TODO.md; no frontend file changed.

| Check                           | Result                                                                     |
| ------------------------------- | -------------------------------------------------------------------------- |
| Focused SQLite                  | 99 passed /7 files                                                         |
| Focused PostgreSQL              | 99 passed /7 overlapping files                                             |
| Private worker protocol/adapter | 20 passed; Ruff lint/format passed                                         |
| Device                          | 60 passed;63 files checked; no hardware commands                           |
| TypeScript/build/format         | passed;229 localized error codes;42 flags                                  |
| Generated curl/OpenAPI          | 310 operations; syntax + actual argv passed;0 network calls                |
| Real compiled endpoint audit    | 369/369 passed across310 operations;0 HTTP500/schema failures              |
| Actual hosted API integration   | HTTP200, et, machineTranslated:true, originals unchanged, fresh real cache |
| Frontend                        | same162-file source as the accepted Phase1 E2E snapshot                    |

The whole Phase2 test/E2E gate is scheduled after all seven Phase2 items. These focused results are not a new whole-product or native-model acceptance claim. Worker tests have the same Starlette/httpx deprecation warning as the existing forecast environment; no test failed.

All three new audit rows:

| Endpoint                                                           | HTTP | Items | Newest | Stale |  ms | Zod  |
| ------------------------------------------------------------------ | ---: | ----: | ------ | ----- | --: | ---- |
| GET /api/v1/news/cmx8gopun002jigwckzhv783j/translation?language=et |  200 |     — | —      | false |   8 | pass |
| POST /api/v1/news/translations                                     |  200 |     1 | —      | false |   8 | pass |
| POST /api/v1/devices/cmx8gsr9x002xigykmz7w5apc/translations        |  200 |     1 | —      | false |  23 | pass |

The audit uses a real stored Estonian article for same-language success, avoiding synthetic production rows or repeated external synthesis. Separately, [live integration evidence](verification/v20-real-state.json) records one actual English RSS snippet translated through the compiled Node API with TartuNLP, originals unchanged. The earlier scalar/batch en→et/en→ru self-authored source probes are in translation-sources-preliminary.json. Full369-row [table](verification/audit-phase2-translation.md) and [JSON](verification/audit-phase2-translation.json) include intentionally labelled configuration/error guards.

The first SQLite run failed three assertions: unavailable-provider reason, schema-before-auth order and the fetcher's internal manual redirect setting. The reason and redirect behavior were corrected; auth-order/transport assertions were aligned with the actual security/contract order, and explicit same-origin redirect rejection was added. Later focused checks passed on both databases. The first adapter-test attempt caught a monkeypatch installation-order issue; corrected, then20 worker tests passed. Earlier logs remain preserved.

Both real APIs were ready, the normal watcher kept jobs enabled and the isolated compiled audit process disabled jobs and outbound mail/push. No production experiment/release/subscription, actual mail/push, physical audio/relay/OTA or fleet message was created. Original/public translated text is retained in the real cache as requested. No migration or personal export group was needed.
