# Real backend endpoint audit (phase1-feedback-accepted)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 31 | — | — | 312 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 31 | — | — | 189 | pass | pass |
| GET /health/ready | 200 | — | — | — | 39 | pass | pass |
| GET /api/v1/dashboard | 200 | 22 | — | true | 2623 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 23 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 10 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 15 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 8 | pass | pass |
| GET /api/v1/news/sources | 200 | 22 | — | — | 7 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 8 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-04T00:30:00.000Z | false | 160 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T00:57:11.000Z | false | 140 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-10 | false | 139 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-04T21:45:00.000Z | false | 138 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 4 | 2026-12-04T22:45:00.000Z | false | 13 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 136 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 515 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 9 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 22 | 2026-12-03T14:30:00.000Z | false | 11 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-03 | false | 4 | pass | pass |
| GET /api/v1/nameday | 200 | 6 | 2026-12-04 | — | 4 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-04T00:30:00.000Z | false | 1070 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 275 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-03T21:17:00.000Z | false | 451 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 5 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 146 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 52 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-03 | false | 9 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-03 | false | 6 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-03T13:00:00.000+02:00 | false | 128 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 25 | — | true | 268 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 0 | — | false | 607 | pass | pass |
| GET /api/v1/calendar/today | 200 | 6 | 2026-12-24 | false | 856 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 4 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 606 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 332 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 106 | pass | pass |
| GET /api/v1/me/preferences | 200 | 22 | — | — | 21 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 22 | — | — | 167 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 53 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T00:57:11.000Z | — | 9 | pass | pass |
| DELETE /api/v1/me/saved/cmx8a114c002aigd8hys5ynwm | 204 | — | — | — | 51 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-04T01:05:59.446Z | — | 65 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T01:05:59.446Z | — | 11 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T01:05:59.505Z | false | 36 | pass | pass |
| PATCH /api/v1/me/notifications/cmx8a8pu90001igmkqaterg7z | 200 | — | 2026-12-04T01:05:59.505Z | — | 528 | pass | pass |
| DELETE /api/v1/me/alerts/cmx8a8psm00a0igd8ler412ab | 204 | — | — | — | 42 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 31 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 33 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 43 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 13 | pass | pass |
| PUT /api/v1/me/portfolio/cmx8a8s4c00acigd8z4qwkgbd | 200 | — | — | — | 32 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx8a8s4c00acigd8z4qwkgbd | 204 | — | — | — | 29 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 51 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 5 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 65 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-11 | true | 1195 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 95 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T01:06:06.200Z | — | 10 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T00:41:55.000Z | false | 123 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 82 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-04T01:06:07.372Z | — | 62 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T01:06:07.372Z | — | 5 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx8a8vwr00ahigd8kvy9vq8h | 204 | — | — | — | 42 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-04T01:06:05.791Z | — | 16 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-04T01:06:05.791Z | false | 110 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 50 | — | false | 12 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 26 | pass | pass |
| GET /metrics | 200 | — | — | — | 80 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 22 | 2026-12-04T00:57:11.000Z | false | 78 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 95 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 23 | 2026-12-03T19:25:14.899Z | false | 142 | pass | pass |
| GET /api/v1/layers/natural | 200 | 10 | 2026-10-30T00:00:00.000Z | true | 134 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 2511 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 117 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 13 | 2026-12-03T22:45:20.000Z | false | 2552 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 64 | 2026-12-04T00:00:00.000Z | false | 79 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 166 | 2026-12-03T19:20:58.000Z | false | 1017 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 12 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 8 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 14 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 10 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-03T23:55:00.000Z | false | 7 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-03T23:45:00.000Z | false | 7 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 102 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-04T01:00:00.000Z | true | 113 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-04T01:00:00.000Z | true | 129 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 4 | 2026-12-04T00:13:24.000Z | false | 96 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-03 | false | 7 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 5 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-04 | true | 6 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-04 | false | 519 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-04 | false | 6 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T00:50:00.000Z | false | 10 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T01:00:00.000Z | false | 213 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-04T03:00:00.000Z | false | 11 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-07T00:00:00.000Z | false | 16 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 6 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T00:53:16.000Z | false | 9 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 12 | 2026-12-03T22:43:12.285Z | false | 6 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 11 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 10 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T01:00:00.000Z | true | 21 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | true | 19 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 68 | 2026-12-04T00:30:00.000Z | false | 1820 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T01:00:00.000Z | false | 5 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796346000/0/0/0.png | 200 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T01:06:18.177Z | — | 13 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T01:06:18.177Z | false | 5 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-04T01:06:18.177Z | — | 14 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx8a948x00auigd83m2hgexm | 200 | — | 2026-12-04T01:06:18.177Z | — | 9 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T01:06:19.433Z | false | 7 | pass | pass |
| POST /api/v1/me/notifications/cmx8a957t0003igmkhn2mq7rw/read | 200 | — | 2026-12-04T01:06:19.433Z | — | 18 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T01:06:19.433Z | false | 32 | pass | pass · Replay strictly after Last-Event-ID 5688 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T01:06:21.198Z | — | 16 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx8a96kt00axigd8it348bzo | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T01:06:22.406Z | — | 21 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 8 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T01:06:24.248Z | false | 44 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-04T01:06:24.846Z | false | 29 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/ea1f86d8-d8aa-4270-a907-c1d6cbccfb62 | 200 | 0 | 2026-12-04T01:06:24.838Z | false | 5 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/a3645e30-b68c-4980-91d1-ca110114b387 | 200 | — | 2026-12-04T01:06:24.248Z | false | 4 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 17 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/ea1f86d8-d8aa-4270-a907-c1d6cbccfb62/switch | 409 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 15 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx8a97ie00ayigd81azamkl5/home | 200 | — | 2026-12-04T01:06:24.838Z | false | 12 | pass | pass |
| POST /api/v1/devices/cmx8a97ie00ayigd81azamkl5/home/actions | 409 | — | — | — | 19 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx8a97ie00ayigd81azamkl5/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-04T01:06:30.285Z | false | 13 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx8a97ie00ayigd81azamkl5/home-commands/claim | 200 | — | — | false | 16 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx8a97ie00ayigd81azamkl5/home-commands/audit-missing/result | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/ea1f86d8-d8aa-4270-a907-c1d6cbccfb62 | 204 | — | — | — | 12 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-04T01:06:33.312Z | false | 18 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T01:06:33.312Z | false | 6 | pass | pass |
| GET /api/v1/households/cmx8a9fxc00b3igd8qnmnq02i | 200 | 0 | 2026-12-04T01:06:33.312Z | false | 7 | pass | pass |
| PATCH /api/v1/households/cmx8a9fxc00b3igd8qnmnq02i | 200 | — | 2026-12-04T01:06:33.312Z | false | 29 | pass | pass |
| GET /api/v1/households/cmx8a9fxc00b3igd8qnmnq02i/space | 200 | — | 2026-12-04T01:06:33.312Z | false | 8 | pass | pass |
| GET /api/v1/households/cmx8a9fxc00b3igd8qnmnq02i/invites | 200 | 0 | — | false | 4 | pass | pass |
| POST /api/v1/households/cmx8a9fxc00b3igd8qnmnq02i/invites | 503 | — | — | — | 5 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx8a9fxc00b3igd8qnmnq02i/invites/missing | 204 | — | — | — | 12 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 6 | pass | pass |
| POST /api/v1/households/cmx8a9fxc00b3igd8qnmnq02i/transfer | 400 | — | — | — | 11 | pass | pass |
| DELETE /api/v1/households/cmx8a9fxc00b3igd8qnmnq02i/members/missing | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/households/cmx8a9fxc00b3igd8qnmnq02i/lists | 201 | — | 2026-12-04T01:06:37.557Z | false | 45 | pass | pass |
| PATCH /api/v1/households/cmx8a9fxc00b3igd8qnmnq02i/lists/cmx8a9j7900b6igd8h2g4652h | 200 | — | 2026-12-04T01:06:37.557Z | false | 31 | pass | pass |
| POST /api/v1/households/cmx8a9fxc00b3igd8qnmnq02i/lists/cmx8a9j7900b6igd8h2g4652h/items | 201 | — | 2026-12-04T01:06:38.765Z | false | 26 | pass | pass |
| PATCH /api/v1/households/cmx8a9fxc00b3igd8qnmnq02i/lists/cmx8a9j7900b6igd8h2g4652h/items/cmx8a9k4s00b8igd8ssmnfhu1 | 200 | — | 2026-12-04T01:06:38.765Z | false | 29 | pass | pass |
| POST /api/v1/households/cmx8a9fxc00b3igd8qnmnq02i/notes | 201 | — | 2026-12-04T01:06:39.980Z | false | 38 | pass | pass |
| PATCH /api/v1/households/cmx8a9fxc00b3igd8qnmnq02i/notes/cmx8a9l2k00baigd8l7as6bkf | 200 | — | 2026-12-04T01:06:39.980Z | false | 83 | pass | pass |
| POST /api/v1/households/cmx8a9fxc00b3igd8qnmnq02i/reminders | 201 | — | 2026-12-04T01:06:41.185Z | false | 120 | pass | pass |
| PATCH /api/v1/households/cmx8a9fxc00b3igd8qnmnq02i/reminders/cmx8a9m0000bdigd8bovoudup | 200 | — | 2026-12-04T01:06:41.185Z | false | 76 | pass | pass |
| POST /api/v1/households/cmx8a9fxc00b3igd8qnmnq02i/notices/missing/read | 404 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T01:06:42.994Z | — | 21 | pass | pass |
| PUT /api/v1/households/cmx8a9fxc00b3igd8qnmnq02i/devices/cmx8a9ne900beigd8xzm6y0dn | 200 | — | 2026-12-04T01:06:33.312Z | false | 37 | pass | pass |
| GET /api/v1/devices/cmx8a9ne900beigd8xzm6y0dn/household | 200 | — | 2026-12-04T01:06:41.185Z | false | 13 | pass | pass |
| GET /api/v1/devices/cmx8a9ne900beigd8xzm6y0dn/agenda | 200 | 0 | — | false | 13 | pass | pass |
| POST /api/v1/devices/cmx8a9ne900beigd8xzm6y0dn/household/actions | 200 | — | — | false | 40 | pass | pass |
| DELETE /api/v1/households/cmx8a9fxc00b3igd8qnmnq02i/devices/cmx8a9ne900beigd8xzm6y0dn | 204 | — | — | — | 37 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 4 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 4 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-04T01:06:46.661Z | false | 40 | pass | pass |
| DELETE /api/v1/me/parcels/0ee0602f-2102-4ea5-84ff-b3bc060730fc | 204 | — | — | — | 26 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 7 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-04T01:06:47.895Z | false | 298 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 240 | pass | pass |
| PATCH /api/v1/me/calendars/connections/9b76de01-54f5-4506-9ee9-3dc6ec7acfbf | 200 | — | 2026-12-04T01:06:47.895Z | false | 24 | pass | pass |
| POST /api/v1/me/calendars/connections/9b76de01-54f5-4506-9ee9-3dc6ec7acfbf/events | 503 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 5 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 4 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 4 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/9b76de01-54f5-4506-9ee9-3dc6ec7acfbf | 204 | — | — | — | 28 | pass | pass |
| DELETE /api/v1/households/cmx8a9fxc00b3igd8qnmnq02i/lists/cmx8a9j7900b6igd8h2g4652h/items/cmx8a9k4s00b8igd8ssmnfhu1 | 204 | — | — | — | 25 | pass | pass |
| DELETE /api/v1/households/cmx8a9fxc00b3igd8qnmnq02i/lists/cmx8a9j7900b6igd8h2g4652h | 204 | — | — | — | 27 | pass | pass |
| DELETE /api/v1/households/cmx8a9fxc00b3igd8qnmnq02i/notes/cmx8a9l2k00baigd8l7as6bkf | 204 | — | — | — | 24 | pass | pass |
| DELETE /api/v1/households/cmx8a9fxc00b3igd8qnmnq02i/reminders/cmx8a9m0000bdigd8bovoudup | 204 | — | — | — | 28 | pass | pass |
| DELETE /api/v1/households/cmx8a9fxc00b3igd8qnmnq02i | 204 | — | — | — | 26 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-11T21:00:00.000Z | false | 40 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | — | 2026-12-11 | false | 47 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | — | 2026-12-11 | false | 43 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | — | 2026-12-11 | false | 42 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-11 | false | 80 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 8 | 2026-12-04T01:05:00.464Z | false | 1078 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 6 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 2 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 36 | — | false | 4 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-04T01:06:57.116Z | false | 16 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-04T01:06:57.116Z | false | 4 | pass | pass |
| PUT /api/v1/admin/feedback/cmx8a9yak00bpigd8p0h3kf17/label | 200 | — | — | false | 23 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 0 | — | false | 12 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx8a8nph009pigd8e87x594h | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-77bf866aeb973b9aa79f | 200 | 1 | 2026-12-04T01:06:56.522Z | false | 15 | pass | pass |
| PATCH /api/v1/admin/users/cmx8a9xu20004igmk8rj32h12 | 200 | — | 2026-12-04T01:06:56.522Z | false | 23 | pass | pass |
| PATCH /api/v1/admin/users/cmx8a9xu20004igmk8rj32h12 | 200 | — | 2026-12-04T01:06:56.522Z | false | 22 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 55 | — | false | 70 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 59 | 2026-12-04T01:06:16.208Z | false | 186 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 7 | 2026-12-04T01:02:04.168Z | false | 12 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 13 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 31 | 2026-12-04T01:06:55.024Z | false | 22 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-04T01:07:00.207Z | false | 95 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 8 | 2026-12-04T01:07:00.230Z | false | 34 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx8a8nph009pigd8e87x594h | 200 | 19 | 2026-12-04T01:07:00.260Z | false | 23 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 36 | — | false | 15 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 16 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T01:07:00.729Z | — | 22 | pass | pass |
| POST /api/v1/devices/cmx8aa12w00cxigd8msirqaas/feedback | 201 | — | 2026-12-04T01:07:02.540Z | false | 15 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx8aa12w00cxigd8msirqaas/feature-flags | 200 | 36 | — | false | 7 | pass | pass |
| POST /api/v1/devices/cmx8aa12w00cxigd8msirqaas/heartbeat | 200 | 0 | — | — | 18 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx8a8nph009pigd8e87x594h&paired=true&online=true | 200 | 1 | 2026-12-04T01:07:03.141Z | false | 13 | pass | pass |
| GET /api/v1/admin/devices/cmx8aa12w00cxigd8msirqaas | 200 | — | 2026-12-04T01:07:03.141Z | false | 14 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-04T01:07:03.756Z | false | 24 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx8aa3ez00d7igd8um25t7mg | 200 | — | 2026-12-04T01:07:03.756Z | false | 25 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx8aa12w00cxigd8msirqaas | 200 | 1 | 2026-12-04T01:07:03.756Z | false | 11 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmx8aa3ez00d7igd8um25t7mg | 204 | — | — | — | 124 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-04T01:07:05.611Z | false | 72 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 1 | 2026-12-04T01:07:05.611Z | false | 18 | pass | pass |
| GET /api/v1/devices/cmx8aa12w00cxigd8msirqaas/broadcasts | 200 | 1 | 2026-12-04T01:07:05.611Z | false | 31 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmx8aa4ui00diigd803jkmqsx | 204 | — | — | — | 19 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx8a9xu80005igmkfqwrvliq | 200 | — | 2026-12-04T01:07:06.774Z | false | 28 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 1 | 2026-12-04T01:07:06.774Z | false | 22 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmx8a9xu80005igmkfqwrvliq | 204 | — | — | — | 20 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 3 | 2026-12-04T01:07:02.540Z | false | 18 | pass | pass |
| PATCH /api/v1/admin/feedback/cmx8a9xud0007igmk5l472zop | 200 | — | 2026-12-04T01:06:56.534Z | false | 23 | pass | pass |
| GET /api/v1/me/devices/cmx8aa12w00cxigd8msirqaas/log-consents | 200 | 0 | — | false | 8 | pass | pass |
| POST /api/v1/me/devices/cmx8aa12w00cxigd8msirqaas/log-consents | 201 | — | 2026-12-04T01:07:08.578Z | false | 16 | pass | pass |
| POST /api/v1/admin/devices/cmx8aa12w00cxigd8msirqaas/log-requests | 202 | — | 2026-12-04T01:07:09.195Z | false | 28 | pass | pass |
| GET /api/v1/admin/devices/cmx8aa12w00cxigd8msirqaas/log-requests | 200 | 1 | 2026-12-04T01:07:09.195Z | false | 13 | pass | pass |
| GET /api/v1/devices/cmx8aa12w00cxigd8msirqaas/log-requests | 200 | 1 | 2026-12-04T01:07:09.195Z | false | 10 | pass | pass |
| POST /api/v1/devices/cmx8aa12w00cxigd8msirqaas/log-requests/cmx8aa7m200e2igd8wmvs2fgy/result | 200 | — | — | false | 15 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx8aa12w00cxigd8msirqaas/log-requests/cmx8aa7m200e2igd8wmvs2fgy | 200 | 1 | 2026-12-04T01:07:09.195Z | false | 14 | pass | pass |
| DELETE /api/v1/me/devices/cmx8aa12w00cxigd8msirqaas/log-consents/cmx8aa74y00dyigd86nde9k2y | 204 | — | — | — | 16 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-11 | true | 24 | pass | pass |
| GET /api/v1/catalog/news | 200 | 22 | — | false | 37 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 11 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 5 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 7 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 3 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 6 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 7 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 40 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 44 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 38 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 42 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 42 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 45 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 35 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 51 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 37 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-10T21:00:00.000Z | true | 61 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 34 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 33 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 4 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 13 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 351 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 9 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 17 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 14 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 16 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T01:07:20.055Z | — | 20 | pass | pass |
| GET /api/v1/devices/cmx8aafzr00eeigd8myr9xg56/status | 200 | — | 2026-12-04T01:07:20.055Z | — | 6 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T01:07:20.055Z | false | 4 | pass | pass |
| PATCH /api/v1/me/devices/cmx8aafzr00eeigd8myr9xg56 | 200 | — | 2026-12-04T01:07:20.055Z | — | 14 | pass | pass |
| GET /api/v1/devices/cmx8aafzr00eeigd8myr9xg56/display-settings | 200 | 11 | — | — | 5 | pass | pass |
| PUT /api/v1/devices/cmx8aafzr00eeigd8myr9xg56/display-settings | 200 | 11 | — | — | 32 | pass | pass |
| GET /api/v1/devices/cmx8aafzr00eeigd8myr9xg56/feed | 200 | 80 | 2026-12-04T01:07:22.539Z | false | 3244 | pass | pass |
| POST /api/v1/devices/cmx8aafzr00eeigd8myr9xg56/events | 202 | — | — | — | 48 | pass | pass |
| POST /api/v1/devices/cmx8aafzr00eeigd8myr9xg56/heartbeat | 200 | 0 | — | — | 14 | pass | pass |
| GET /api/v1/admin/devices | 200 | 3 | 2026-12-04T01:07:26.372Z | false | 10 | pass | pass |
| POST /api/v1/devices/cmx8aafzr00eeigd8myr9xg56/actions | 201 | — | 2026-12-04T01:07:26.972Z | — | 18 | pass | pass |
| GET /api/v1/devices/cmx8aafzr00eeigd8myr9xg56/actions | 200 | 1 | 2026-12-04T01:07:26.972Z | false | 5 | pass | pass |
| POST /api/v1/devices/cmx8aafzr00eeigd8myr9xg56/actions/cmx8aalbv00hiigd8elj6aotm/ack | 200 | — | — | — | 15 | pass | pass |
| GET /api/v1/devices/cmx8aafzr00eeigd8myr9xg56/update?version=7.0.0&channel=stable | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 10 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 12 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 16 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/4LKfMRKca6-_ | 302 | — | — | — | 20 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 3 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-04T01:07:28.783Z | true | 38 | pass | pass |
| DELETE /api/v1/me/devices/cmx8aafzr00eeigd8myr9xg56 | 204 | — | — | — | 26 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 15 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 5 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 16 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 298 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 279 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 291 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 3 | pass | pass |
| GET /api/openapi.json | 200 | — | — | — | 92 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 6 | pass | pass |
| GET /api/v1/events | 200 | 99 | 2026-12-04T00:30:00.000Z | false | 1745 | pass | pass |
| GET /api/v1/events/cmx89f1mt008pigkch9maamtr/briefing?language=et | 200 | 5 | — | false | 91 | pass | pass |
| GET /api/v1/events/cmx89f1mt008pigkch9maamtr/briefing?language=en | 200 | 5 | — | false | 86 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 79 | 2026-12-03T21:00:00.000Z | false | 11 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 120 | 2026-12-03T21:00:00.000Z | false | 230 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 22 | 2026-12-03T14:30:00.000Z | false | 4 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 128 | 2026-12-03T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 252 | 2026-12-03T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1255 | 2026-12-03T14:30:00.000Z | false | 17 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 7 | — | false | 1358 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 4 | — | false | 26 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 3 | — | false | 393 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 3 | — | false | 25 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 0 | — | false | 230 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-03T14:30:00.000Z | false | 10 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 14 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-03T19:05:29.000Z | false | 25 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-03T19:05:30.000Z | false | 48 | pass | pass · Replay strictly after Last-Event-ID 4659 |

Passed 337/337. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
