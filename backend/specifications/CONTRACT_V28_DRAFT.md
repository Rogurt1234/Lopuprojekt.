# Contract 28 preparation: explicit frontend test runtimes

Draft only; not an implemented API. Promote the reviewed shapes and exact JSON
fixtures into root `CONTRACT.md` before implementing a handler or changing a
runtime response. Contract 27 remains the current generated API.

## Demo launcher and persistence

`npm run seed:demo` creates or updates an isolated
`backend/var/demo/demo.db`. `npm run dev:mock -- --demo` serves it on port 3102
unless `PORT` is explicitly supplied. The existing plain `dev:mock` remains the
ordinary fixture runtime. All fixture HTTP serving still requires `dev:mock`.

Both launchers refuse a resolved production environment before database/client
commands. They pin `MOCK_MODE=true`, disable jobs/outbound delivery, and never
accept an arbitrary database URL. `DEMO_MODE` defaults false and requires mock
mode plus the owned demo path. A stable ignored secret file keeps local sessions
and encrypted integration fixtures usable across restarts. It is not a public
fixture. A demo-ready marker makes ordinary restarts preserve user edits; only
the explicit seed command updates named seed records. Do not remove unrelated
records or reuse a real database.

Five independent logins resolve the requested persona count:

| Email                | Persona                                        | Site role |
| -------------------- | ---------------------------------------------- | --------- |
| mari@hommik.example  | Family owner                                   | user      |
| juri@hommik.example  | Family member                                  | user      |
| liis@hommik.example  | Family member                                  | user      |
| kati@hommik.example  | Single person                                  | user      |
| admin@hommik.example | Organisation owner and demo site administrator | admin     |

The shared development password is `Hommik-demo-2026!`. Organisation membership
alone grants no site-admin access; the last account has both explicit roles.
Technical fixture users are disabled for login. Three personal devices mean two
paired devices and one unpaired device; five additional screens belong to the
organisation. Device credentials stay private to the simulator/seed process.

## Scenario protocol

The proposed development header is `X-Hommik-Scenario`, with the same enum in
`GET /stream?scenario=`:

```
empty | stale | error-upstream | error-not-configured | slow |
breaking-news | negative-prices | no-tomorrow-prices | offline-device |
subscription-lapsed | night-mode
```

Controls require explicit isolated mock/demo mode and a non-production
environment. They do not enable fixtures in real mode. Production ignores them
without changing authentication, data provenance, errors or availability.
Invalid controls in the opted-in development runtime return a schema-valid 400.
All affected responses use `Cache-Control: private, no-store`, vary on the
development header, and identify the applied scenario in a response header.

Every operation needs a declared applicability entry. Identity/authentication,
resource ownership, generation, input validation and permission denials remain
authoritative. Scenarios cannot replace a 401/403/404 with fixture success.
Mutation scenarios run before side effects; no committed write is presented as
a simulated failure. Protocol/configuration routes, no-content and binary
responses explicitly declare which scenarios apply. `empty` clears declared
collections and their cursors only; it cannot erase required object identities.
The `stale` scenario preserves observation timestamps. Electricity scenarios
recompute final prices, current slot, availability and cheapest windows together.

SSE scenarios use separately scoped replay history. The `Last-Event-ID`
checkpoint is bound to the scenario/filter/authentication scope. Scenario frames
must never be broadcast to ordinary subscribers or other users.

## Business clock protocol

`X-Hommik-Now` accepts an ISO 8601 instant with an explicit offset, for example
`2026-12-24T07:30:00+02:00`. It is enabled only in the same isolated development
runtime. Local day selection uses the existing resolved user/device timezone.

Only declared business-calendar decisions use the request-local clock:
publication cutoffs, digest day, holidays, planner day selection and display
day/night mode. Session/cookie expiry, authentication signatures, rate limits,
job leases, cache TTLs, signed cursor validity, audit security timestamps and
provider request timeouts always use real time. No process-global clock patch.
Concurrent requests with different clocks must remain isolated. Simulated feed
plans must not be stored in a real device's ordinary private plan cache.

## Explicit missing-domain previews

The current backend does not implement private photo, solar-setup, loan,
support-ticket, RMA, referral, subscription or organisation-management APIs.
Their existing `NOT_IMPLEMENTED` capabilities remain honest. An explicitly
marked, account-scoped demo catalogue will let the frontend build previews for
these modules. It cannot claim real CRUD, payments, production photo privacy or
support delivery. Do not enable a capability merely because a seed record exists.

Proposed new operation: `GET /demo/catalog` (session required). Available only
with `DEMO_MODE=true`, mock mode and the owned isolated demo database; return the
normal `404 NOT_FOUND` elsewhere, including production. A normal mock runtime
without the demo opt-in also returns 404. Return only the signed-in seed
account's immutable preview snapshot, never arbitrary user data or a different
person's catalogue. Missing snapshots return 404. Device bearer credentials do
not replace the required user session. Set `Cache-Control: private, no-store`.

Exact proposed native types (all object keys strict; timestamps ISO 8601 with
offset; all monetary amounts finite):

```ts
type DemoMoney = {
  amount: number;
  currency: 'EUR';
  unit: 'EUR';
  incVat: boolean | null;
};
type DemoPreview<Id, Data> = {
  id: Id;
  preview: true;
  actionable: false;
  unavailableReason: 'NOT_IMPLEMENTED';
  data: Data;
};
type DemoModule =
  | DemoPreview<
      'solar.setup',
      {
        setup: {
          capacityKwp: number;
          tiltDegrees: number;
          azimuthDegrees: number;
          lat: number;
          lon: number;
        } | null;
        hourly: {
          from: string;
          to: string;
          productionKwh: number;
          suggestion: 'use' | 'store' | 'sell';
        }[];
      }
    >
  | DemoPreview<
      'loan',
      {
        loan: {
          balance: DemoMoney;
          marginPercent: number;
          referenceEuriborPercent: number;
          euriborTenorMonths: 3 | 6 | 12;
          remainingMonths: number;
          resetDate: string;
        } | null;
        monthlyPayment: DemoMoney | null;
      }
    >
  | DemoPreview<
      'photos',
      {
        items: {
          id: string;
          title: string;
          width: number;
          height: number;
          mimeType: 'image/webp';
          dataUrl: string;
        }[];
      }
    >
  | DemoPreview<
      'support.tickets',
      {
        items: {
          id: string;
          subject: string;
          status: 'open' | 'waiting_customer' | 'resolved';
          createdAt: string;
          updatedAt: string;
          messages: {
            id: string;
            author: 'customer' | 'support';
            text: string;
            createdAt: string;
          }[];
        }[];
      }
    >
  | DemoPreview<
      'support.rma',
      {
        items: {
          id: string;
          deviceId: string | null;
          serialSuffix: string;
          status: 'requested' | 'approved' | 'received' | 'replacement_sent' | 'closed';
          createdAt: string;
          updatedAt: string;
        }[];
      }
    >
  | DemoPreview<
      'referrals',
      {
        code: string | null;
        joinedCount: number;
        rewardMonths: number;
      }
    >
  | DemoPreview<
      'billing.subscription',
      {
        status: 'active' | 'lapsed' | 'not_configured';
        plan: 'demo' | null;
        nextBillingAt: string | null;
      }
    >
  | DemoPreview<
      'organization.management',
      {
        organization: {
          id: string;
          name: string;
          role: 'owner' | 'admin' | 'editor';
          screenIds: string[];
        } | null;
      }
    >;
type DemoCatalogue = {
  demo: true;
  profile: { userId: string; kind: 'family' | 'single' | 'organization-admin' };
  items: DemoModule[];
  nextCursor: null;
  updatedAt: string;
  stale: false;
  source: { id: 'hommik:demo-catalog'; type: 'mock'; observedAt: string };
};
```

The catalogue is a bounded eight-module selection, not an unbounded activity
history. Canonical representation uses the standard Contract 27 resource
envelope and explicit Money objects without converting their values again.
Generated abstract WebP `dataUrl` values contain no people, uploads, credentials
or remote URLs. They are demonstration assets, not an implementation of private
photo storage. The existing real capabilities continue to report each missing
domain as unavailable. All previews are read-only and have no corresponding
simulated write/side effect.

Exact draft native response: [v28-demo-catalog.json](fixtures/v28-demo-catalog.json).
Its 640×360 abstract WebP is generated locally and checked for format, size and
absence of EXIF. The demo loan payment uses a declared synthetic 4.9% annual
interest assumption (3.25% Euribor plus 1.65% margin), 288 months and €134,000
principal: €792.13/month. It is an illustrative fixture, not a quoted live rate.
