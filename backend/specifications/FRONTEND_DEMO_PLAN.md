# Frontend-readiness demo plan

Status: preparation only. This file does not add an endpoint, change a capability,
or qualify Phase 2. Contract 28 and exact fixtures must precede implementation.

## Isolation and identity

- `seed:demo` owns a new `backend/var/demo/demo.db`; preserve the older `demo.db`.
- Refuse production before generating a client, opening a database, or migrating.
- Pin mock mode on, scheduled jobs off, and outbound delivery off. Never copy a
  normal development database or import real private records.
- Persist random local session/encryption secrets in an ignored file so a restart
  does not invalidate seeded integrations. Do not write to the operator's `.env`.
- Use five accounts: Mari, Jüri and Liis in one household, Kati living alone, and
  an organisation administrator. Five accounts resolve the request's incompatible
  “3 users” count while keeping all requested personas independently testable.
- Organisation membership alone must not grant site administrator permissions.
- Existing technical fixture users remain internal and cannot log in as people.

## Seed inventory and acceptance

| Area            | Records and invariant                                                                     |
| --------------- | ----------------------------------------------------------------------------------------- |
| People          | Five working logins, completed onboarding, distinct preferences                           |
| Household       | Three members, shared and personal lists, notes and reminders                             |
| Devices         | Kitchen portrait, office landscape, one unpaired; five organisation screens               |
| Ownership       | Exactly two paired personal devices; unpaired device has no owner                         |
| Integrations    | Fixture Home Assistant/Shelly connections; encrypted credentials scoped to current owner  |
| Automation      | Schedules, completed/planned/failed runs, measured versus estimated savings distinguished |
| Parcels         | All supported lifecycle states, including error/unavailable; no real tracking codes       |
| Calendar        | Private/shared connections and events; six supported presentation locales                 |
| History         | Thirty local calendar days of prices, forecast snapshots and aggregate engagement         |
| Notifications   | Read/unread examples that belong only to the intended account                             |
| Photos          | Generated abstract images, no people, no EXIF/GPS and no external fetch                   |
| Missing domains | Solar, loan, photos, support, RMA, referral and billing are currently `NOT_IMPLEMENTED`   |

The missing domains must remain unavailable in real capabilities. Their fixture
designs cannot be presented as working production features. A fixture catalogue,
if introduced for frontend previews, needs its own explicit non-production
contract and cannot replace the eventual private domain APIs.

Repeat seeding must update only named seed records. Restarting the server must
not reset user edits. Device ownership changes increment generation, invalidate
old private plans/actions, and re-seal integration/calendar/parcel credentials
whose encryption scope includes the owner id. Never print device bearer tokens
in documentation or a public fixture response.

## Scenario boundaries

Scenarios are explicit fixtures in an isolated non-production mock/demo runtime.
They never act as real upstream fallbacks. Production ignores development
controls and never admits fixture-origin records.

Authentication, authorisation, ownership generation and input validation remain
authoritative. Error scenarios run before mutations; successful writes cannot
later be changed into simulated failures. Empty/stale transformations apply only
to declared data fields, retaining valid pagination and resource identities.
Auth responses, 204 responses, binary data and protocol/configuration endpoints
need a documented applicability matrix rather than blind JSON rewriting.

The business clock uses request-local calendar context. Session expiry, rate
limits, job leases, cache TTLs, signed cursor validity and audit security times
continue to use the real clock. SSE fixtures need scoped replay identifiers;
ordinary subscribers must never receive another scenario's messages.

## Next acceptance gates

1. Finish the current Phase 1 full SQLite/PostgreSQL and strict real audits.
2. Publish Contract 28 and exact demo/scenario fixtures before implementation.
3. Qualify production refusal, isolated paths, repeat seeding, account and device
   isolation, credential re-sealing, real-mode fixture rejection and history.
4. Run all mock operations and declared scenarios against published schemas.
5. Rehearse setup, seed, simulator, audit and browser tests in a fresh checkout.
