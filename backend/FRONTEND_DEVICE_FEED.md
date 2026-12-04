# Bounded device-feed follow-up

Contract and exact native/canonical degraded-feed fixtures preceded this change
in `44b4c68`. No endpoint, response shape, upstream timeout or HTTP deadline was
changed.

The earlier real audit stopped at a newly paired display: its feed exceeded the
eight-second request budget, then the audit parsed the error body as a feed and
threw. The complete failed evidence remains in
[the original table](verification/audit-frontend-demo-home-real.md).

The feed now prepares the selected thumbnails together, waiting at most 150 ms
for the batch. Existing media concurrency and download limits remain. Each
optional scene has a 2.5-second budget; a failed scene is omitted and the feed
is stale. Partial plans expire after 60 seconds. Late results can warm their
own real caches but cannot modify returned or stored scenes.

Cached plans now validate their schema, device, ownership generation, display
settings, preferences, content revision, curation and flags before returning.
In-flight builds are separated by owner and generation. New short links and
their plan are committed together after checking ownership, preventing a
failed old-owner build from leaving private links behind.

The audit retains a failed or empty feed as a failed row and continues to
heartbeat, administrative and account probes. Without a validated scene it
tests only empty engagement rejection and labels that limitation; it never
invents a successful scene or engagement event.

## Verification

- SQLite: 56 focused feed/media/freshness/feedback tests passed in five files;
  five audit checks passed in two additional files.
- PostgreSQL: all 61 overlapping tests passed in seven files.
- Backend typecheck and build passed.
- Deterministic regressions cover parallel thumbnail start, immutable late
  results, a weather promise that never resolves, cached owner/preference
  changes, concurrent ownership generations, atomic short links and audit
  continuation after both error and empty feed responses.

Actual cached-real-data function probes used a new private empty image cache
and owned temporary users/devices, which were removed afterwards. Before the
fix, two new plans took 4,393 and 2,903 ms. Afterwards they took 3,545 and
1,404 ms, each with 80 scenes and `stale: true`. In the first corrected probe,
the market scene hit its 2.5-second budget while the remaining scenes returned.
These observations have different live cache conditions: they are not a
controlled benchmark, an HTTP SLA, or proof of the exact cause of the original
timeout.

Evidence:
[SQLite](verification/frontend-device-feed-bounds-second.log),
[audit checks](verification/frontend-device-audit-continuation-fixed-tests.log),
[PostgreSQL](verification/frontend-device-feed-postgres-tests.log),
[before probe](verification/frontend-device-feed-probe-schemas.json),
[after probe](verification/frontend-device-feed-probe-bounded.json).

An initial late-result assertion compared an HTTP number with SQLite's stored
JSON floating-point representation. It now compares the stored plan before and
after late completion, and checks its image fields explicitly. Initial audit
test input also lacked tariff rows; that fixture was corrected. Both failed
runs remain preserved.

The frozen compiled real server passed **384/384 rows across all 324 contract
operations**, including a nonempty new-device feed. See the
[complete endpoint table](verification/audit-frontend-device-feed-frozen.md) and
[machine-readable results](verification/audit-frontend-device-feed-frozen.json).
Expected missing-configuration guards remain explicitly labelled; this does not
enable their unconfigured integrations. A preceding development-server attempt
was briefly unreachable and produced the preserved
`audit-frontend-device-feed-real` failure. Neither failed audit is counted as a
pass.
