# Persistent development display fleet

Contract-first aae07aa specifies the CLI and exact accepted/rejected argument
fixtures. `npm run device:simulate` now runs 1–100 fake displays through the
existing HTTP API, with manual pairing or verified loopback demo auto-pairing,
real heartbeats/feed reads/scene events, restart persistence and cancellation.
Newly paired displays alternate portrait/landscape; subsequent fleet edits are
preserved. Four devices may run concurrently. Actual API limits, permissions,
profile ownership, feed expiry and ownership generations remain authoritative.

The simulator stores private credentials atomically under ignored
`var/device-simulators/`, scoped by API origin/persona. Reducing count preserves
extras. The older single-device credential file is preserved and can be adopted
for manual pairing. Run one simulator process per server/persona. Invalid state
is retained and reported. Unknown hardware measurements are null. No physical
action, OTA/relay command or server action acknowledgement occurs. Engagement
uses only a returned unexpired scene, with no claimed viewing duration.

Production execution is refused. Auto-pair checks mock health before login and a
matching private demo profile before registration. A transferred display cannot
be claimed by its previous persona. Retry-After waits and requests are cancellable;
registration is not retried after an unknown transport outcome. The CLI logs out
only its owned session, including after errors/cancellation. Logs contain IDs
and counts, without passwords, device tokens or session cookies.

## Qualification

- SQLite: 75 passed, six files.
- PostgreSQL: 75 passed, the same six files.
- Backend typecheck and compiled build: passed.
- Actual persistent demo CLI: three paired displays, three heartbeats, three
  feeds and three accepted scene events; zero errors/skips.
- Actual documented npm command after restart: the same three registrations,
  another complete three-display cycle; zero errors/skips.

Checks include exact argument fixtures, state preservation/isolation, cancellable
rate limits, no unsafe registration retry, genuine real/non-demo/production
refusal, restart/reduced-count behavior, heartbeat fields, empty feed behavior,
generation mismatch, transferred-device rejection and owned-session cleanup.
The first 26-test run passed. The first broader PostgreSQL run failed a fixture
selection assertion: it could transfer the manual simulator instead of Mari's
fleet. The test now selects the persisted persona namespace explicitly; both
75-test gates pass. Initial failed evidence is retained.

This changes CLI tooling only; the serving API/DTOs and dependencies/migrations
are unchanged. The immediately preceding compiled real API audit is 389/389
across324 operations, recorded in [the scenario report](FRONTEND_SCENARIOS.md).
Mock parity and the full HTTP per-operation/per-scenario matrix remain pending.

Usage and cleanup: [DEMO.md](../DEMO.md).

Full-suite follow-up: the HTTP test now uses ordinary fixture data plus its own
demo persona/catalogue instead of running the entire persistent demo seeder in
the shared test database. It reuses existing personas, removes only owned
records and proves ordinary fixture-account/rule ownership remains intact.
Together with forecast-origin/automation/sector regressions,34 checks pass on
each database. This changes test setup only; the actual CLI/persistent-demo
acceptance above is unchanged. Initial full-suite and setup-collision failures
remain retained and unqualified.
