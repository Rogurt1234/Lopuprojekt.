# Real backend endpoint audit (v10-part2)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | — | — | — | 58 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/dashboard | 200 | 22 | — | — | 47 | pass | pass |
| GET /api/v1/news/sources | 200 | 22 | — | — | 10 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 7 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-01T19:56:32.000Z | false | 1632 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-01T20:07:26.000Z | false | 23 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-07 | false | 507 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-01T21:45:00.000Z | false | 89 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-02T21:45:00.000Z | false | 149 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 38 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 231 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 21 | 2026-12-01T14:30:00.000Z | false | 16 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-01 | false | 8 | pass | pass |
| GET /api/v1/nameday | 200 | 3 | 2026-12-01 | — | 5 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-01T19:56:32.000Z | false | 1366 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 206 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-01T16:40:00.000Z | false | 98 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 8 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 56 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 49 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-01 | false | 7 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 22 | 2026-12-01 | false | 9 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-02T16:00:00.000+02:00 | false | 372 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 6 | — | false | 31 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 27 | — | false | 154 | pass | pass |
| GET /api/v1/calendar/today | 200 | 3 | 2026-12-24 | false | 209 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 3 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 460 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 368 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/me/preferences | 200 | 22 | — | — | 22 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 22 | — | — | 32 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 80 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-01T20:07:26.000Z | — | 10 | pass | pass |
| DELETE /api/v1/me/saved/cmx54ys67004dig346r95f5qp | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-01T20:16:25.317Z | — | 13 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-01T20:16:25.317Z | — | 7 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-01T20:16:25.438Z | false | 8 | pass | pass |
| PATCH /api/v1/me/notifications/cmx550mla0001ig64qd64ofj7 | 200 | — | 2026-12-01T20:16:25.438Z | — | 19 | pass | pass |
| DELETE /api/v1/me/alerts/cmx550mhw003gigs8tsokrg8c | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 7 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 14 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 14 | pass | pass |
| PUT /api/v1/me/portfolio/cmx550otw003iigs8wfrzbx6k | 200 | — | — | — | 11 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx550otw003iigs8wfrzbx6k | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 14 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 6 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 10 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-08 | false | 1968 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 16 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-01T20:16:32.757Z | — | 11 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-01T20:00:14.000Z | false | 29 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-01T20:16:33.966Z | — | 15 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-01T20:16:33.966Z | — | 7 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx550t65003migs8iu0khu1h | 204 | — | — | — | 9 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-01T20:16:30.029Z | — | 7 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-01T20:16:30.029Z | false | 11 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 50 | — | false | 9 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 2 | pass | pass |
| GET /metrics | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 22 | 2026-12-01T20:07:26.000Z | false | 71 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | false | 9 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 19 | 2026-12-01T18:45:47.366Z | false | 55 | pass | pass |
| GET /api/v1/layers/natural | 200 | 10 | 2026-10-30T00:00:00.000Z | false | 48 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-11-30T20:24:20.000Z | false | 88 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 14 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 27 | 2026-12-01T19:00:00.000Z | false | 836 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 116 | 2026-12-01T00:00:00.000Z | false | 92 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 211 | 2026-12-01T19:51:11.000Z | false | 213 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 10 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 18 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 9 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-01T19:55:00.000Z | false | 102 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-01T19:45:00.000Z | false | 65 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 113 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/countries/FI | 200 | 2 | 2026-12-01T20:15:00.000Z | false | 308 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-01T20:15:00.000Z | false | 331 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-01T20:07:26.000Z | false | 128 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-01 | false | 12 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 10 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-01 | true | 9 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-01 | false | 509 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-01 | false | 9 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-01T20:00:00.000Z | false | 177 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-01T20:10:00.000Z | false | 184 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-01T22:15:00.000Z | false | 182 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-04T00:00:00.000Z | false | 222 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 6 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-01T20:06:31.000Z | false | 229 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 12 | 2026-12-01T19:46:23.195Z | false | 4883 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 12 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-01T20:00:00.000Z | false | 24 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-01T00:00:00.000Z | false | 18 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 60 | 2026-12-01T19:30:34.000Z | false | 2350 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-01T20:10:00.000Z | false | 6 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796155800/0/0/0.png | 200 | — | — | — | 209 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-01T20:16:46.240Z | — | 21 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-01T20:16:46.240Z | false | 6 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-01T20:16:46.240Z | — | 12 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx5512n4003oigs8ecd3w993 | 200 | — | 2026-12-01T20:16:46.240Z | — | 9 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-01T20:16:47.502Z | false | 6 | pass | pass |
| POST /api/v1/me/notifications/cmx5513m60003ig649d9k0ai2/read | 200 | — | 2026-12-01T20:16:47.502Z | — | 18 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-01T20:16:47.502Z | false | 17 | pass | pass · Replay strictly after Last-Event-ID 3626 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-01T20:16:49.269Z | — | 17 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx5514z8003qigs8abz767mh | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 17 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 120 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-01T20:16:50.487Z | — | 37 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 30 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-01T20:16:52.319Z | false | 162 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-01T20:16:52.956Z | false | 72 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/ea7d1c2b-e00a-4ada-a6ef-e93a50c121cf | 200 | 0 | 2026-12-01T20:16:52.946Z | false | 21 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/02dd24b1-4cbc-4cd2-b633-e0637cb6e9fe | 200 | — | 2026-12-01T20:16:52.319Z | false | 5 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 17 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/ea7d1c2b-e00a-4ada-a6ef-e93a50c121cf/switch | 409 | — | — | — | 17 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 17 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 15 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx5515x3003rigs8ksgjfh8z/home | 200 | — | 2026-12-01T20:16:52.946Z | false | 10 | pass | pass |
| POST /api/v1/devices/cmx5515x3003rigs8ksgjfh8z/home/actions | 409 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx5515x3003rigs8ksgjfh8z/automations/audit-missing/override | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-01T20:16:58.382Z | false | 14 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx5515x3003rigs8ksgjfh8z/home-commands/claim | 200 | — | — | false | 16 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx5515x3003rigs8ksgjfh8z/home-commands/audit-missing/result | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/ea7d1c2b-e00a-4ada-a6ef-e93a50c121cf | 204 | — | — | — | 436 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 118 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-01T20:17:01.526Z | false | 110 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-01T20:17:01.526Z | false | 18 | pass | pass |
| GET /api/v1/households/cmx551efq003tigs8sy2qs9sz | 200 | 0 | 2026-12-01T20:17:01.526Z | false | 7 | pass | pass |
| PATCH /api/v1/households/cmx551efq003tigs8sy2qs9sz | 200 | — | 2026-12-01T20:17:01.526Z | false | 27 | pass | pass |
| GET /api/v1/households/cmx551efq003tigs8sy2qs9sz/space | 200 | — | 2026-12-01T20:17:01.526Z | false | 10 | pass | pass |
| GET /api/v1/households/cmx551efq003tigs8sy2qs9sz/invites | 200 | 0 | — | false | 6 | pass | pass |
| POST /api/v1/households/cmx551efq003tigs8sy2qs9sz/invites | 503 | — | — | — | 5 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx551efq003tigs8sy2qs9sz/invites/missing | 204 | — | — | — | 10 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 7 | pass | pass |
| POST /api/v1/households/cmx551efq003tigs8sy2qs9sz/transfer | 400 | — | — | — | 8 | pass | pass |
| DELETE /api/v1/households/cmx551efq003tigs8sy2qs9sz/members/missing | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/households/cmx551efq003tigs8sy2qs9sz/lists | 201 | — | 2026-12-01T20:17:05.666Z | false | 30 | pass | pass |
| PATCH /api/v1/households/cmx551efq003tigs8sy2qs9sz/lists/cmx551hmp003vigs8klh1k1t1 | 200 | — | 2026-12-01T20:17:05.666Z | false | 34 | pass | pass |
| POST /api/v1/households/cmx551efq003tigs8sy2qs9sz/lists/cmx551hmp003vigs8klh1k1t1/items | 201 | — | 2026-12-01T20:17:06.876Z | false | 27 | pass | pass |
| PATCH /api/v1/households/cmx551efq003tigs8sy2qs9sz/lists/cmx551hmp003vigs8klh1k1t1/items/cmx551ikc003xigs8x975mj1c | 200 | — | 2026-12-01T20:17:06.876Z | false | 40 | pass | pass |
| POST /api/v1/households/cmx551efq003tigs8sy2qs9sz/notes | 201 | — | 2026-12-01T20:17:08.086Z | false | 29 | pass | pass |
| PATCH /api/v1/households/cmx551efq003tigs8sy2qs9sz/notes/cmx551jhx003zigs81w0jle7t | 200 | — | 2026-12-01T20:17:08.086Z | false | 35 | pass | pass |
| POST /api/v1/households/cmx551efq003tigs8sy2qs9sz/reminders | 201 | — | 2026-12-01T20:17:09.290Z | false | 35 | pass | pass |
| PATCH /api/v1/households/cmx551efq003tigs8sy2qs9sz/reminders/cmx551kfd0041igs8w8iv1fsh | 200 | — | 2026-12-01T20:17:09.290Z | false | 26 | pass | pass |
| POST /api/v1/households/cmx551efq003tigs8sy2qs9sz/notices/missing/read | 404 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-01T20:17:11.112Z | — | 20 | pass | pass |
| PUT /api/v1/households/cmx551efq003tigs8sy2qs9sz/devices/cmx551lu00042igs8ngsdak9n | 200 | — | 2026-12-01T20:17:01.526Z | false | 38 | pass | pass |
| GET /api/v1/devices/cmx551lu00042igs8ngsdak9n/household | 200 | — | 2026-12-01T20:17:09.290Z | false | 11 | pass | pass |
| GET /api/v1/devices/cmx551lu00042igs8ngsdak9n/agenda | 200 | 0 | — | false | 14 | pass | pass |
| POST /api/v1/devices/cmx551lu00042igs8ngsdak9n/household/actions | 200 | — | — | false | 36 | pass | pass |
| DELETE /api/v1/households/cmx551efq003tigs8sy2qs9sz/devices/cmx551lu00042igs8ngsdak9n | 204 | — | — | — | 29 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 6 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 6 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-01T20:17:14.771Z | false | 51 | pass | pass |
| DELETE /api/v1/me/parcels/899522c9-b903-4499-8513-ab90783e3948 | 204 | — | — | — | 29 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 12 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-01T20:17:15.985Z | false | 236 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 207 | pass | pass |
| PATCH /api/v1/me/calendars/connections/4787f139-4342-4304-9916-e921897cf0a9 | 200 | — | 2026-12-01T20:17:15.985Z | false | 24 | pass | pass |
| POST /api/v1/me/calendars/connections/4787f139-4342-4304-9916-e921897cf0a9/events | 503 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 4 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 6 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 4 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/4787f139-4342-4304-9916-e921897cf0a9 | 204 | — | — | — | 28 | pass | pass |
| DELETE /api/v1/households/cmx551efq003tigs8sy2qs9sz/lists/cmx551hmp003vigs8klh1k1t1/items/cmx551ikc003xigs8x975mj1c | 204 | — | — | — | 25 | pass | pass |
| DELETE /api/v1/households/cmx551efq003tigs8sy2qs9sz/lists/cmx551hmp003vigs8klh1k1t1 | 204 | — | — | — | 24 | pass | pass |
| DELETE /api/v1/households/cmx551efq003tigs8sy2qs9sz/notes/cmx551jhx003zigs81w0jle7t | 204 | — | — | — | 25 | pass | pass |
| DELETE /api/v1/households/cmx551efq003tigs8sy2qs9sz/reminders/cmx551kfd0041igs8w8iv1fsh | 204 | — | — | — | 28 | pass | pass |
| DELETE /api/v1/households/cmx551efq003tigs8sy2qs9sz | 204 | — | — | — | 24 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-08T21:00:00.000Z | false | 115 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | — | 2026-12-08 | false | 114 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | — | 2026-12-08 | false | 152 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | — | 2026-12-08 | false | 100 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-08 | false | 163 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 8 | 2026-12-01T20:05:00.844Z | false | 4288 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 25 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 5 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-08 | true | 38 | pass | pass |
| GET /api/v1/catalog/news | 200 | 22 | — | false | 55 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 14 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 6 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 8 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 5 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 13 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 13 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 52 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 38 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 55 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 51 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 49 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 51 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 51 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 39 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 38 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-07T21:00:00.000Z | false | 67 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 41 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 31 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 5 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 14 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 442 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 8 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 6 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 7 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-01T20:17:37.943Z | — | 18 | pass | pass |
| GET /api/v1/devices/cmx5526jb0047igs851xxuusw/status | 200 | — | 2026-12-01T20:17:37.943Z | — | 6 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-01T20:17:37.943Z | false | 5 | pass | pass |
| PATCH /api/v1/me/devices/cmx5526jb0047igs851xxuusw | 200 | — | 2026-12-01T20:17:37.943Z | — | 21 | pass | pass |
| GET /api/v1/devices/cmx5526jb0047igs851xxuusw/display-settings | 200 | 11 | — | — | 8 | pass | pass |
| PUT /api/v1/devices/cmx5526jb0047igs851xxuusw/display-settings | 200 | 11 | — | — | 33 | pass | pass |
| GET /api/v1/devices/cmx5526jb0047igs851xxuusw/feed | 200 | 80 | 2026-12-01T20:17:40.421Z | false | 3618 | pass | pass |
| POST /api/v1/devices/cmx5526jb0047igs851xxuusw/events | 202 | — | — | — | 80 | pass | pass |
| POST /api/v1/devices/cmx5526jb0047igs851xxuusw/heartbeat | 200 | 0 | — | — | 16 | pass | pass |
| GET /api/v1/admin/devices | 200 | 1 | 2026-12-01T20:17:44.641Z | false | 7 | pass | pass |
| POST /api/v1/devices/cmx5526jb0047igs851xxuusw/actions | 201 | — | 2026-12-01T20:17:45.241Z | — | 20 | pass | pass |
| GET /api/v1/devices/cmx5526jb0047igs851xxuusw/actions | 200 | 1 | 2026-12-01T20:17:45.241Z | false | 7 | pass | pass |
| POST /api/v1/devices/cmx5526jb0047igs851xxuusw/actions/cmx552c610051igs8ug0c7rq5/ack | 200 | — | — | — | 11 | pass | pass |
| GET /api/v1/devices/cmx5526jb0047igs851xxuusw/update?version=7.0.0&channel=stable | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 4 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 4 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 4 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/FbkkZmSiTJnJ | 302 | — | — | — | 18 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 3 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-01T20:17:37.943Z | — | 14 | pass | pass |
| DELETE /api/v1/me/devices/cmx5526jb0047igs851xxuusw | 204 | — | — | — | 24 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 12 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 6 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 15 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 314 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 305 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 339 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 3 | pass | pass |
| GET /api/openapi.json | 200 | — | — | — | 86 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/events | 200 | 89 | 2026-12-01T19:56:32.000Z | false | 1901 | pass | pass |
| GET /api/v1/events/cmx3jm2d2001cigisamn1hssa/briefing?language=et | 200 | 5 | — | false | 106 | pass | pass |
| GET /api/v1/events/cmx3jm2d2001cigisamn1hssa/briefing?language=en | 200 | 5 | — | false | 108 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 71 | 2026-12-01T20:17:53.000Z | false | 238 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 118 | 2026-12-01T20:17:52.000Z | false | 291 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 21 | 2026-12-01T14:30:00.000Z | false | 9 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 128 | 2026-12-01T14:30:00.000Z | false | 12 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 252 | 2026-12-01T14:30:00.000Z | false | 18 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1255 | 2026-12-01T14:30:00.000Z | false | 42 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 7 | — | false | 1505 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 4 | — | false | 1017 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 3 | — | false | 487 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 7 | — | false | 32 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-11-30T17:21:28.000Z | false | 304 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-01T14:30:00.000Z | false | 14 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 20 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-11-30T20:19:47.000Z | false | 27 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-11-30T20:19:47.000Z | false | 44 | pass | pass · Replay strictly after Last-Event-ID 1433 |

Passed 283/283. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
