# Real backend endpoint audit (phase1-email-qualified)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 34 | — | — | 122 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 34 | — | — | 78 | pass | pass |
| GET /health/ready | 200 | — | — | — | 32 | pass | pass |
| GET /api/v1/dashboard | 200 | 22 | — | true | 2537 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 9 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 6 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 14 | pass | pass |
| GET /api/v1/news/sources | 200 | 22 | — | — | 11 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 6 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-04T01:18:00.000Z | false | 20 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T01:45:42.000Z | false | 25 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-10 | false | 20 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-04T21:45:00.000Z | false | 59 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 4 | 2026-12-04T22:45:00.000Z | false | 20 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 47 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 57 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 22 | 2026-12-03T14:30:00.000Z | false | 16 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-03 | false | 5 | pass | pass |
| GET /api/v1/nameday | 200 | 6 | 2026-12-04 | — | 4 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-04T01:22:39.000Z | false | 877 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 209 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-03T21:17:00.000Z | false | 419 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 81 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 175 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 143 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-03 | false | 6 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-03 | false | 14 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-03T13:00:00.000+02:00 | false | 446 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 25 | — | true | 289 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 0 | — | false | 100 | pass | pass |
| GET /api/v1/calendar/today | 200 | 6 | 2026-12-24 | false | 233 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 3 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 405 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 329 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/me/preferences | 200 | 22 | — | — | 23 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 22 | — | — | 35 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 12 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T01:45:42.000Z | — | 7 | pass | pass |
| DELETE /api/v1/me/saved/cmx8bs78e002aig7o6r0ndtmy | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-04T01:59:04.589Z | — | 14 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T01:59:04.589Z | — | 6 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T01:59:04.649Z | false | 10 | pass | pass |
| PATCH /api/v1/me/notifications/cmx8c4zih0001igi4sqmje9n9 | 200 | — | 2026-12-04T01:59:04.649Z | — | 26 | pass | pass |
| DELETE /api/v1/me/alerts/cmx8c4zgs001siggw432n40bt | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 9 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 15 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 20 | pass | pass |
| PUT /api/v1/me/portfolio/cmx8c51ss001uiggwk8of719w | 200 | — | — | — | 12 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx8c51ss001uiggwk8of719w | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 6 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 24 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-11 | false | 1259 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 19 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T01:59:11.341Z | — | 14 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T01:45:26.000Z | false | 28 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-04T01:59:12.542Z | — | 14 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T01:59:12.542Z | — | 6 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx8c55lq001yiggw1mqowc59 | 204 | — | — | — | 8 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-04T01:59:10.015Z | — | 17 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-04T01:59:10.015Z | false | 24 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 50 | — | false | 15 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 33 | pass | pass |
| GET /metrics | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 22 | 2026-12-04T01:45:42.000Z | false | 95 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 9 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 23 | 2026-12-03T19:25:14.899Z | false | 916 | pass | pass |
| GET /api/v1/layers/natural | 200 | 10 | 2026-10-30T00:00:00.000Z | true | 51 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 2519 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 55 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 13 | 2026-12-03T22:45:20.000Z | false | 1080 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 65 | 2026-12-04T00:00:00.000Z | false | 78 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 165 | 2026-12-03T19:20:58.000Z | false | 2562 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 10 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 11 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 14 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 10 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T00:55:00.000Z | false | 121 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T00:45:00.000Z | false | 412 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 131 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-04T01:45:00.000Z | true | 384 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-04T01:45:00.000Z | true | 360 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 4 | 2026-12-04T00:13:24.000Z | false | 108 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-03 | false | 9 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 7 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-04 | true | 13 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-04 | false | 598 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-04 | false | 8 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T01:50:00.000Z | false | 243 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T01:50:00.000Z | false | 245 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-04T03:45:00.000Z | false | 182 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-07T00:00:00.000Z | false | 689 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 6 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T01:49:21.000Z | false | 198 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 12 | 2026-12-03T22:43:12.285Z | false | 2252 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 18 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 9 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T01:00:00.000Z | true | 39 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | true | 26 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 68 | 2026-12-04T01:02:00.000Z | false | 2992 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T01:50:00.000Z | false | 6 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796349000/0/0/0.png | 200 | — | — | — | 192 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T01:59:29.946Z | — | 15 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T01:59:29.946Z | false | 5 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-04T01:59:29.946Z | — | 12 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx8c5j16002aiggwn6ozyebl | 200 | — | 2026-12-04T01:59:29.946Z | — | 10 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T01:59:31.203Z | false | 4 | pass | pass |
| POST /api/v1/me/notifications/cmx8c5k030003igi4tutq1uq1/read | 200 | — | 2026-12-04T01:59:31.203Z | — | 15 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T01:59:31.203Z | false | 19 | pass | pass · Replay strictly after Last-Event-ID 5781 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T01:59:32.973Z | — | 13 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx8c5ld8002ciggwyadut5xv | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T01:59:34.192Z | — | 27 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 9 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T01:59:36.030Z | false | 51 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-04T01:59:36.626Z | false | 34 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/d248807a-09e7-40ac-83da-68f23439c8d0 | 200 | 0 | 2026-12-04T01:59:36.615Z | false | 6 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/deaea0e8-a356-4e9c-bb4c-7db4f25be1ab | 200 | — | 2026-12-04T01:59:36.030Z | false | 5 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/d248807a-09e7-40ac-83da-68f23439c8d0/switch | 409 | — | — | — | 16 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 17 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 15 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx8c5mb4002diggwl97a0t7b/home | 200 | — | 2026-12-04T01:59:36.615Z | false | 19 | pass | pass |
| POST /api/v1/devices/cmx8c5mb4002diggwl97a0t7b/home/actions | 409 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx8c5mb4002diggwl97a0t7b/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-04T01:59:42.045Z | false | 12 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx8c5mb4002diggwl97a0t7b/home-commands/claim | 200 | — | — | false | 17 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx8c5mb4002diggwl97a0t7b/home-commands/audit-missing/result | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/d248807a-09e7-40ac-83da-68f23439c8d0 | 204 | — | — | — | 11 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 12 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-04T01:59:45.072Z | false | 17 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T01:59:45.072Z | false | 6 | pass | pass |
| GET /api/v1/households/cmx8c5upc002figgwrbxs32zi | 200 | 0 | 2026-12-04T01:59:45.072Z | false | 7 | pass | pass |
| PATCH /api/v1/households/cmx8c5upc002figgwrbxs32zi | 200 | — | 2026-12-04T01:59:45.072Z | false | 26 | pass | pass |
| GET /api/v1/households/cmx8c5upc002figgwrbxs32zi/space | 200 | — | 2026-12-04T01:59:45.072Z | false | 9 | pass | pass |
| GET /api/v1/households/cmx8c5upc002figgwrbxs32zi/invites | 200 | 0 | — | false | 5 | pass | pass |
| POST /api/v1/households/cmx8c5upc002figgwrbxs32zi/invites | 503 | — | — | — | 6 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx8c5upc002figgwrbxs32zi/invites/missing | 204 | — | — | — | 9 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 7 | pass | pass |
| POST /api/v1/households/cmx8c5upc002figgwrbxs32zi/transfer | 400 | — | — | — | 10 | pass | pass |
| DELETE /api/v1/households/cmx8c5upc002figgwrbxs32zi/members/missing | 404 | — | — | — | 8 | pass | pass |
| POST /api/v1/households/cmx8c5upc002figgwrbxs32zi/lists | 201 | — | 2026-12-04T01:59:49.295Z | false | 32 | pass | pass |
| PATCH /api/v1/households/cmx8c5upc002figgwrbxs32zi/lists/cmx8c5xym002higgwkh6vaiey | 200 | — | 2026-12-04T01:59:49.295Z | false | 29 | pass | pass |
| POST /api/v1/households/cmx8c5upc002figgwrbxs32zi/lists/cmx8c5xym002higgwkh6vaiey/items | 201 | — | 2026-12-04T01:59:50.499Z | false | 31 | pass | pass |
| PATCH /api/v1/households/cmx8c5upc002figgwrbxs32zi/lists/cmx8c5xym002higgwkh6vaiey/items/cmx8c5yw3002jiggwd6aol3cj | 200 | — | 2026-12-04T01:59:50.499Z | false | 29 | pass | pass |
| POST /api/v1/households/cmx8c5upc002figgwrbxs32zi/notes | 201 | — | 2026-12-04T01:59:51.708Z | false | 30 | pass | pass |
| PATCH /api/v1/households/cmx8c5upc002figgwrbxs32zi/notes/cmx8c5ztn002liggw2aezf584 | 200 | — | 2026-12-04T01:59:51.708Z | false | 28 | pass | pass |
| POST /api/v1/households/cmx8c5upc002figgwrbxs32zi/reminders | 201 | — | 2026-12-04T01:59:52.922Z | false | 33 | pass | pass |
| PATCH /api/v1/households/cmx8c5upc002figgwrbxs32zi/reminders/cmx8c60re002niggwra1x592s | 200 | — | 2026-12-04T01:59:52.922Z | false | 27 | pass | pass |
| POST /api/v1/households/cmx8c5upc002figgwrbxs32zi/notices/missing/read | 404 | — | — | — | 8 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T01:59:54.734Z | — | 17 | pass | pass |
| PUT /api/v1/households/cmx8c5upc002figgwrbxs32zi/devices/cmx8c625q002oiggw6nj2kjnh | 200 | — | 2026-12-04T01:59:45.072Z | false | 33 | pass | pass |
| GET /api/v1/devices/cmx8c625q002oiggw6nj2kjnh/household | 200 | — | 2026-12-04T01:59:52.922Z | false | 12 | pass | pass |
| GET /api/v1/devices/cmx8c625q002oiggw6nj2kjnh/agenda | 200 | 0 | — | false | 17 | pass | pass |
| POST /api/v1/devices/cmx8c625q002oiggw6nj2kjnh/household/actions | 200 | — | — | false | 39 | pass | pass |
| DELETE /api/v1/households/cmx8c5upc002figgwrbxs32zi/devices/cmx8c625q002oiggw6nj2kjnh | 204 | — | — | — | 51 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 6 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 6 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-04T01:59:58.370Z | false | 31 | pass | pass |
| DELETE /api/v1/me/parcels/ddd0b10b-d144-4cfe-9a99-d965806ac06f | 204 | — | — | — | 23 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 10 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-04T01:59:59.723Z | false | 345 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 283 | pass | pass |
| PATCH /api/v1/me/calendars/connections/17622ac3-5829-4724-8823-d6c4f086949d | 200 | — | 2026-12-04T01:59:59.723Z | false | 43 | pass | pass |
| POST /api/v1/me/calendars/connections/17622ac3-5829-4724-8823-d6c4f086949d/events | 503 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 7 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 4 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 4 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/17622ac3-5829-4724-8823-d6c4f086949d | 204 | — | — | — | 24 | pass | pass |
| DELETE /api/v1/households/cmx8c5upc002figgwrbxs32zi/lists/cmx8c5xym002higgwkh6vaiey/items/cmx8c5yw3002jiggwd6aol3cj | 204 | — | — | — | 27 | pass | pass |
| DELETE /api/v1/households/cmx8c5upc002figgwrbxs32zi/lists/cmx8c5xym002higgwkh6vaiey | 204 | — | — | — | 24 | pass | pass |
| DELETE /api/v1/households/cmx8c5upc002figgwrbxs32zi/notes/cmx8c5ztn002liggw2aezf584 | 204 | — | — | — | 31 | pass | pass |
| DELETE /api/v1/households/cmx8c5upc002figgwrbxs32zi/reminders/cmx8c60re002niggwra1x592s | 204 | — | — | — | 35 | pass | pass |
| DELETE /api/v1/households/cmx8c5upc002figgwrbxs32zi | 204 | — | — | — | 60 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-11T21:00:00.000Z | false | 97 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 19 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-11 | false | 96 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-11 | false | 83 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-11 | false | 72 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-11 | false | 141 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 8 | 2026-12-04T01:05:00.464Z | false | 1479 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 9 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 37 | — | false | 6 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 7 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 13 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 16 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 0 | — | false | 22 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 12 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 39 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 5 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 35 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 3 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 1 | 2026-12-04T02:00:11.374Z | false | 19 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/849b8bfc-2dd0-494a-86a0-e1ab0695d325 | 204 | — | — | — | 15 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-04T02:00:13.188Z | false | 16 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-04T02:00:13.188Z | false | 5 | pass | pass |
| PUT /api/v1/admin/feedback/cmx8c6geb0034iggw2iy8ag38/label | 200 | — | — | false | 21 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx8c4xej001qiggwr14ilczd | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-762c59029dc995638af6 | 200 | 1 | 2026-12-04T02:00:08.956Z | false | 17 | pass | pass |
| PATCH /api/v1/admin/users/cmx8c6d4r0004igi4ku46yr16 | 200 | — | 2026-12-04T02:00:08.956Z | false | 19 | pass | pass |
| PATCH /api/v1/admin/users/cmx8c6d4r0004igi4ku46yr16 | 200 | — | 2026-12-04T02:00:08.956Z | false | 20 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 55 | — | false | 157 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 59 | 2026-12-04T01:59:26.619Z | false | 394 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 8 | 2026-12-04T01:50:56.474Z | false | 19 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 16 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 33 | 2026-12-04T02:00:15.043Z | false | 29 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-04T02:00:16.215Z | false | 20 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 10 | 2026-12-04T02:00:16.230Z | false | 25 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx8c4xej001qiggwr14ilczd | 200 | 23 | 2026-12-04T02:00:16.264Z | false | 33 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 37 | — | false | 16 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T02:00:16.816Z | — | 18 | pass | pass |
| GET /api/v1/devices/cmx8c6j740042iggw548w97d9/analytics-settings | 200 | — | — | false | 8 | pass | pass |
| POST /api/v1/devices/cmx8c6j740042iggw548w97d9/analytics/events | 202 | — | — | false | 14 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx8c6j740042iggw548w97d9/feedback | 201 | — | 2026-12-04T02:00:19.251Z | false | 26 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx8c6j740042iggw548w97d9/feature-flags | 200 | 37 | — | false | 14 | pass | pass |
| POST /api/v1/devices/cmx8c6j740042iggw548w97d9/heartbeat | 200 | 0 | — | — | 17 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx8c4xej001qiggwr14ilczd&paired=true&online=true | 200 | 1 | 2026-12-04T02:00:19.845Z | false | 14 | pass | pass |
| GET /api/v1/admin/devices/cmx8c6j740042iggw548w97d9 | 200 | — | 2026-12-04T02:00:19.845Z | false | 18 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-04T02:00:20.456Z | false | 22 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx8c6m08004ciggwwtak8b1f | 200 | — | 2026-12-04T02:00:20.456Z | false | 18 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx8c6j740042iggw548w97d9 | 200 | 1 | 2026-12-04T02:00:20.456Z | false | 18 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmx8c6m08004ciggwwtak8b1f | 204 | — | — | — | 17 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-04T02:00:22.274Z | false | 22 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 1 | 2026-12-04T02:00:22.274Z | false | 15 | pass | pass |
| GET /api/v1/devices/cmx8c6j740042iggw548w97d9/broadcasts | 200 | 1 | 2026-12-04T02:00:22.274Z | false | 19 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmx8c6nep004miggwqvk8iii9 | 204 | — | — | — | 14 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx8c6d4x0005igi4rpz0tfxk | 200 | — | 2026-12-04T02:00:23.492Z | false | 29 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 1 | 2026-12-04T02:00:23.492Z | false | 18 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmx8c6d4x0005igi4rpz0tfxk | 204 | — | — | — | 17 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 3 | 2026-12-04T02:00:19.251Z | false | 18 | pass | pass |
| PATCH /api/v1/admin/feedback/cmx8c6d520007igi4m8t7diff | 200 | — | 2026-12-04T02:00:08.966Z | false | 17 | pass | pass |
| GET /api/v1/me/devices/cmx8c6j740042iggw548w97d9/log-consents | 200 | 0 | — | false | 8 | pass | pass |
| POST /api/v1/me/devices/cmx8c6j740042iggw548w97d9/log-consents | 201 | — | 2026-12-04T02:00:25.302Z | false | 14 | pass | pass |
| POST /api/v1/admin/devices/cmx8c6j740042iggw548w97d9/log-requests | 202 | — | 2026-12-04T02:00:25.909Z | false | 23 | pass | pass |
| GET /api/v1/admin/devices/cmx8c6j740042iggw548w97d9/log-requests | 200 | 1 | 2026-12-04T02:00:25.909Z | false | 14 | pass | pass |
| GET /api/v1/devices/cmx8c6j740042iggw548w97d9/log-requests | 200 | 1 | 2026-12-04T02:00:25.909Z | false | 11 | pass | pass |
| POST /api/v1/devices/cmx8c6j740042iggw548w97d9/log-requests/cmx8c6q7o0056iggw6y8mlhf0/result | 200 | — | — | false | 22 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx8c6j740042iggw548w97d9/log-requests/cmx8c6q7o0056iggw6y8mlhf0 | 200 | 1 | 2026-12-04T02:00:25.909Z | false | 19 | pass | pass |
| DELETE /api/v1/me/devices/cmx8c6j740042iggw548w97d9/log-consents/cmx8c6pqu0052iggwz2toh08e | 204 | — | — | — | 14 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-11 | true | 48 | pass | pass |
| GET /api/v1/catalog/news | 200 | 22 | — | false | 78 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 20 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 8 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 16 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 7 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 15 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 18 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 70 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 63 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 51 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 61 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 45 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 35 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 38 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 38 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 69 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-10T21:00:00.000Z | false | 73 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 42 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 33 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 5 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 16 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 442 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 8 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 13 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 10 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T02:00:36.806Z | — | 17 | pass | pass |
| GET /api/v1/devices/cmx8c6ymd005figgwh85tw6gn/status | 200 | — | 2026-12-04T02:00:36.806Z | — | 6 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T02:00:36.806Z | false | 4 | pass | pass |
| PATCH /api/v1/me/devices/cmx8c6ymd005figgwh85tw6gn | 200 | — | 2026-12-04T02:00:36.806Z | — | 10 | pass | pass |
| GET /api/v1/devices/cmx8c6ymd005figgwh85tw6gn/display-settings | 200 | 11 | — | — | 5 | pass | pass |
| PUT /api/v1/devices/cmx8c6ymd005figgwh85tw6gn/display-settings | 200 | 11 | — | — | 27 | pass | pass |
| GET /api/v1/devices/cmx8c6ymd005figgwh85tw6gn/feed | 200 | 80 | 2026-12-04T02:00:39.265Z | false | 3284 | pass | pass |
| POST /api/v1/devices/cmx8c6ymd005figgwh85tw6gn/events | 202 | — | — | — | 50 | pass | pass |
| POST /api/v1/devices/cmx8c6ymd005figgwh85tw6gn/heartbeat | 200 | 0 | — | — | 13 | pass | pass |
| GET /api/v1/admin/devices | 200 | 3 | 2026-12-04T02:00:43.146Z | false | 11 | pass | pass |
| POST /api/v1/devices/cmx8c6ymd005figgwh85tw6gn/actions | 201 | — | 2026-12-04T02:00:43.756Z | — | 18 | pass | pass |
| GET /api/v1/devices/cmx8c6ymd005figgwh85tw6gn/actions | 200 | 1 | 2026-12-04T02:00:43.756Z | false | 6 | pass | pass |
| POST /api/v1/devices/cmx8c6ymd005figgwh85tw6gn/actions/cmx8c73zg006diggwp45p71iz/ack | 200 | — | — | — | 11 | pass | pass |
| GET /api/v1/devices/cmx8c6ymd005figgwh85tw6gn/update?version=7.0.0&channel=stable | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 8 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 13 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 10 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/h07F9QvbC2Pk | 302 | — | — | — | 25 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 3 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-04T02:00:45.568Z | false | 49 | pass | pass |
| DELETE /api/v1/me/devices/cmx8c6ymd005figgwh85tw6gn | 204 | — | — | — | 26 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 12 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 4 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 310 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 322 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 326 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 3 | pass | pass |
| GET /api/openapi.json | 200 | — | — | — | 104 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/events | 200 | 100 | 2026-12-04T01:22:39.000Z | false | 1898 | pass | pass |
| GET /api/v1/events/cmx89f1mt008pigkch9maamtr/briefing?language=et | 200 | 5 | — | false | 95 | pass | pass |
| GET /api/v1/events/cmx89f1mt008pigkch9maamtr/briefing?language=en | 200 | 5 | — | false | 87 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 79 | 2026-12-03T21:00:00.000Z | false | 204 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 120 | 2026-12-03T21:00:00.000Z | false | 212 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 22 | 2026-12-03T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 128 | 2026-12-03T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 252 | 2026-12-03T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1255 | 2026-12-03T14:30:00.000Z | false | 15 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 7 | — | false | 1481 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 4 | — | false | 973 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 3 | — | false | 425 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 3 | — | false | 28 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 0 | — | false | 241 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-03T14:30:00.000Z | false | 11 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 28 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-03T19:05:29.000Z | false | 30 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-03T19:05:30.000Z | false | 36 | pass | pass · Replay strictly after Last-Event-ID 4659 |

Passed 351/351. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
