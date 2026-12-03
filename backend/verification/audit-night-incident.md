# Real backend endpoint audit (night-incident)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 30 | — | — | 69 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 30 | — | — | 35 | pass | pass |
| GET /health/ready | 200 | — | — | — | 24 | pass | pass |
| GET /api/v1/dashboard | 200 | 22 | — | false | 452 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 7 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 6 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 12 | pass | pass |
| GET /api/v1/news/sources | 200 | 22 | — | — | 6 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 5 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-03T22:39:23.000Z | false | 16 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-03T22:59:14.000Z | false | 21 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-10 | false | 15 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-04T21:45:00.000Z | false | 44 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 4 | 2026-12-04T22:45:00.000Z | false | 62 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 28 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 9 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 22 | 2026-12-03T14:30:00.000Z | false | 10 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-03 | false | 4 | pass | pass |
| GET /api/v1/nameday | 200 | 6 | 2026-12-04 | — | 4 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-03T22:39:23.000Z | false | 758 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 180 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-03T21:17:00.000Z | false | 285 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 4 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 32 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 33 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-03 | false | 4 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-03 | false | 6 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-03T13:00:00.000+02:00 | false | 371 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 25 | — | true | 208 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 0 | — | false | 95 | pass | pass |
| GET /api/v1/calendar/today | 200 | 6 | 2026-12-24 | false | 117 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 2 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 356 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 311 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/me/preferences | 200 | 22 | — | — | 20 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 22 | — | — | 28 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 15 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-03T22:59:14.000Z | — | 6 | pass | pass |
| DELETE /api/v1/me/saved/cmx85qt9g00iriglsdjdczrj0 | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-03T23:02:51.767Z | — | 13 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-03T23:02:51.767Z | — | 4 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-03T23:02:51.811Z | false | 7 | pass | pass |
| PATCH /api/v1/me/notifications/cmx85udgj0001igkcydh1jf00 | 200 | — | 2026-12-03T23:02:51.811Z | — | 25 | pass | pass |
| DELETE /api/v1/me/alerts/cmx85udfa00n6iglsuu291h2h | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 7 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 16 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 12 | pass | pass |
| PUT /api/v1/me/portfolio/cmx85ufrc00n8iglsa792pwoc | 200 | — | — | — | 17 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx85ufrc00n8iglsa792pwoc | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 15 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 5 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 10 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-11 | false | 870 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-03T23:02:58.095Z | — | 8 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-03T22:46:16.000Z | false | 22 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-03T23:02:59.298Z | — | 13 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-03T23:02:59.298Z | — | 6 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx85uj8h00ndigls27a0hzpw | 204 | — | — | — | 9 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-03T23:02:55.020Z | — | 7 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-03T23:02:55.020Z | false | 8 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 50 | — | false | 6 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 23 | pass | pass |
| GET /metrics | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 22 | 2026-12-03T22:59:14.000Z | false | 76 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 11 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 22 | 2026-12-03T19:25:14.899Z | false | 63 | pass | pass |
| GET /api/v1/layers/natural | 200 | 10 | 2026-10-30T00:00:00.000Z | true | 62 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 2551 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 14 | 2026-12-03T17:37:19.000Z | false | 858 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 57 | 2026-12-03T00:00:00.000Z | false | 1613 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 162 | 2026-12-03T19:20:58.000Z | false | 181 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 11 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 11 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 7 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 17 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 9 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-03T21:55:00.000Z | false | 88 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-03T21:45:00.000Z | false | 71 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 92 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-03T23:00:00.000Z | true | 289 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-03T23:00:00.000Z | true | 296 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 3 | 2026-12-03T22:53:37.000Z | false | 85 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-03 | false | 8 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 5 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-04 | true | 6 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-04 | false | 480 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-04 | false | 6 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-03T22:50:00.000Z | false | 169 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-03T23:00:00.000Z | false | 172 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-04T01:00:00.000Z | false | 181 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-06T00:00:00.000Z | false | 202 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 7 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-03T21:59:56.000Z | false | 241 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 12 | 2026-12-03T16:59:56.850Z | true | 2421 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 9 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-03T23:00:00.000Z | true | 22 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-03T00:00:00.000Z | true | 18 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 68 | 2026-12-03T22:39:23.000Z | false | 1642 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-03T23:00:00.000Z | false | 5 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796338800/0/0/0.png | 200 | — | — | — | 346 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-03T23:03:12.332Z | — | 17 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-03T23:03:12.332Z | false | 4 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-03T23:03:12.332Z | — | 16 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx85utak00nsigls37wt5upb | 200 | — | 2026-12-03T23:03:12.332Z | — | 12 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-03T23:03:13.585Z | false | 4 | pass | pass |
| POST /api/v1/me/notifications/cmx85uu9d0003igkcwcrh7exq/read | 200 | — | 2026-12-03T23:03:13.585Z | — | 19 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-03T23:03:13.585Z | false | 22 | pass | pass · Replay strictly after Last-Event-ID 5364 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 99 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-03T23:03:15.352Z | — | 14 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx85uvmg00nviglstv2ngryt | 204 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 17 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-03T23:03:16.573Z | — | 26 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 8 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-03T23:03:18.404Z | false | 45 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-03T23:03:18.998Z | false | 32 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/cc7a0f44-0153-4510-9d1f-8b1b73409e3e | 200 | 0 | 2026-12-03T23:03:18.990Z | false | 5 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/83836858-1832-47eb-8838-83687a3cb3e3 | 200 | — | 2026-12-03T23:03:18.404Z | false | 4 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 21 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/cc7a0f44-0153-4510-9d1f-8b1b73409e3e/switch | 409 | — | — | — | 19 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 19 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 17 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 3 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 3 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx85uwkc00nwiglsu2biccmt/home | 200 | — | 2026-12-03T23:03:18.990Z | false | 9 | pass | pass |
| POST /api/v1/devices/cmx85uwkc00nwiglsu2biccmt/home/actions | 409 | — | — | — | 23 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx85uwkc00nwiglsu2biccmt/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-03T23:03:24.421Z | false | 13 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx85uwkc00nwiglsu2biccmt/home-commands/claim | 200 | — | — | false | 24 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx85uwkc00nwiglsu2biccmt/home-commands/audit-missing/result | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/cc7a0f44-0153-4510-9d1f-8b1b73409e3e | 204 | — | — | — | 13 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 15 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-03T23:03:27.455Z | false | 17 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-03T23:03:27.455Z | false | 6 | pass | pass |
| GET /api/v1/households/cmx85v4yn00o0igls0tfzyxq0 | 200 | 0 | 2026-12-03T23:03:27.455Z | false | 6 | pass | pass |
| PATCH /api/v1/households/cmx85v4yn00o0igls0tfzyxq0 | 200 | — | 2026-12-03T23:03:27.455Z | false | 26 | pass | pass |
| GET /api/v1/households/cmx85v4yn00o0igls0tfzyxq0/space | 200 | — | 2026-12-03T23:03:27.455Z | false | 7 | pass | pass |
| GET /api/v1/households/cmx85v4yn00o0igls0tfzyxq0/invites | 200 | 0 | — | false | 5 | pass | pass |
| POST /api/v1/households/cmx85v4yn00o0igls0tfzyxq0/invites | 503 | — | — | — | 5 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx85v4yn00o0igls0tfzyxq0/invites/missing | 204 | — | — | — | 11 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 5 | pass | pass |
| POST /api/v1/households/cmx85v4yn00o0igls0tfzyxq0/transfer | 400 | — | — | — | 12 | pass | pass |
| DELETE /api/v1/households/cmx85v4yn00o0igls0tfzyxq0/members/missing | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/households/cmx85v4yn00o0igls0tfzyxq0/lists | 201 | — | 2026-12-03T23:03:31.705Z | false | 36 | pass | pass |
| PATCH /api/v1/households/cmx85v4yn00o0igls0tfzyxq0/lists/cmx85v88o00o4igls3y8l18hi | 200 | — | 2026-12-03T23:03:31.705Z | false | 28 | pass | pass |
| POST /api/v1/households/cmx85v4yn00o0igls0tfzyxq0/lists/cmx85v88o00o4igls3y8l18hi/items | 201 | — | 2026-12-03T23:03:32.912Z | false | 34 | pass | pass |
| PATCH /api/v1/households/cmx85v4yn00o0igls0tfzyxq0/lists/cmx85v88o00o4igls3y8l18hi/items/cmx85v96800o6iglsed209rfd | 200 | — | 2026-12-03T23:03:32.912Z | false | 35 | pass | pass |
| POST /api/v1/households/cmx85v4yn00o0igls0tfzyxq0/notes | 201 | — | 2026-12-03T23:03:34.114Z | false | 29 | pass | pass |
| PATCH /api/v1/households/cmx85v4yn00o0igls0tfzyxq0/notes/cmx85va3l00o8iglsafnn9n49 | 200 | — | 2026-12-03T23:03:34.114Z | false | 29 | pass | pass |
| POST /api/v1/households/cmx85v4yn00o0igls0tfzyxq0/reminders | 201 | — | 2026-12-03T23:03:35.321Z | false | 32 | pass | pass |
| PATCH /api/v1/households/cmx85v4yn00o0igls0tfzyxq0/reminders/cmx85vb1500obiglsgb13mmd7 | 200 | — | 2026-12-03T23:03:35.321Z | false | 28 | pass | pass |
| POST /api/v1/households/cmx85v4yn00o0igls0tfzyxq0/notices/missing/read | 404 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-03T23:03:37.126Z | — | 22 | pass | pass |
| PUT /api/v1/households/cmx85v4yn00o0igls0tfzyxq0/devices/cmx85vcfa00ociglsc124752w | 200 | — | 2026-12-03T23:03:27.455Z | false | 36 | pass | pass |
| GET /api/v1/devices/cmx85vcfa00ociglsc124752w/household | 200 | — | 2026-12-03T23:03:35.321Z | false | 11 | pass | pass |
| GET /api/v1/devices/cmx85vcfa00ociglsc124752w/agenda | 200 | 0 | — | false | 12 | pass | pass |
| POST /api/v1/devices/cmx85vcfa00ociglsc124752w/household/actions | 200 | — | — | false | 39 | pass | pass |
| DELETE /api/v1/households/cmx85v4yn00o0igls0tfzyxq0/devices/cmx85vcfa00ociglsc124752w | 204 | — | — | — | 31 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 4 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 4 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-03T23:03:40.753Z | false | 33 | pass | pass |
| DELETE /api/v1/me/parcels/866fb07e-9423-4e48-b4e5-a552390e333b | 204 | — | — | — | 29 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 7 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-03T23:03:43.030Z | false | 1413 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 313 | pass | pass |
| PATCH /api/v1/me/calendars/connections/69004b9c-3f53-4067-a2ce-05330a243fde | 200 | — | 2026-12-03T23:03:43.030Z | false | 25 | pass | pass |
| POST /api/v1/me/calendars/connections/69004b9c-3f53-4067-a2ce-05330a243fde/events | 503 | — | — | — | 6 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 5 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 4 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 4 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/69004b9c-3f53-4067-a2ce-05330a243fde | 204 | — | — | — | 30 | pass | pass |
| DELETE /api/v1/households/cmx85v4yn00o0igls0tfzyxq0/lists/cmx85v88o00o4igls3y8l18hi/items/cmx85v96800o6iglsed209rfd | 204 | — | — | — | 25 | pass | pass |
| DELETE /api/v1/households/cmx85v4yn00o0igls0tfzyxq0/lists/cmx85v88o00o4igls3y8l18hi | 204 | — | — | — | 26 | pass | pass |
| DELETE /api/v1/households/cmx85v4yn00o0igls0tfzyxq0/notes/cmx85va3l00o8iglsafnn9n49 | 204 | — | — | — | 37 | pass | pass |
| DELETE /api/v1/households/cmx85v4yn00o0igls0tfzyxq0/reminders/cmx85vb1500obiglsgb13mmd7 | 204 | — | — | — | 25 | pass | pass |
| DELETE /api/v1/households/cmx85v4yn00o0igls0tfzyxq0 | 204 | — | — | — | 28 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-11T21:00:00.000Z | false | 48 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | — | 2026-12-11 | false | 42 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | — | 2026-12-11 | false | 45 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | — | 2026-12-11 | false | 43 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-11 | false | 86 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 8 | 2026-12-03T22:05:01.226Z | false | 1056 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 4 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 2 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-11 | true | 24 | pass | pass |
| GET /api/v1/catalog/news | 200 | 22 | — | false | 39 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 9 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 4 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 6 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 3 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 8 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 8 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 45 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 38 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 39 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 47 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 38 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 38 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 49 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 37 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 42 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-10T21:00:00.000Z | false | 64 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 40 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 29 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 4 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 18 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 389 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 7 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 637 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 57 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 294 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-03T23:04:01.420Z | — | 18 | pass | pass |
| GET /api/v1/devices/cmx85vv6300ovigls33xk3q21/status | 200 | — | 2026-12-03T23:04:01.420Z | — | 6 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-03T23:04:01.420Z | false | 4 | pass | pass |
| PATCH /api/v1/me/devices/cmx85vv6300ovigls33xk3q21 | 200 | — | 2026-12-03T23:04:01.420Z | — | 12 | pass | pass |
| GET /api/v1/devices/cmx85vv6300ovigls33xk3q21/display-settings | 200 | 11 | — | — | 4 | pass | pass |
| PUT /api/v1/devices/cmx85vv6300ovigls33xk3q21/display-settings | 200 | 11 | — | — | 62 | pass | pass |
| GET /api/v1/devices/cmx85vv6300ovigls33xk3q21/feed | 200 | 80 | 2026-12-03T23:04:03.944Z | false | 3091 | pass | pass |
| POST /api/v1/devices/cmx85vv6300ovigls33xk3q21/events | 202 | — | — | — | 42 | pass | pass |
| POST /api/v1/devices/cmx85vv6300ovigls33xk3q21/heartbeat | 200 | 0 | — | — | 15 | pass | pass |
| GET /api/v1/admin/devices | 200 | 3 | 2026-12-03T23:04:07.608Z | false | 7 | pass | pass |
| POST /api/v1/devices/cmx85vv6300ovigls33xk3q21/actions | 201 | — | 2026-12-03T23:04:08.212Z | — | 20 | pass | pass |
| GET /api/v1/devices/cmx85vv6300ovigls33xk3q21/actions | 200 | 1 | 2026-12-03T23:04:08.212Z | false | 6 | pass | pass |
| POST /api/v1/devices/cmx85vv6300ovigls33xk3q21/actions/cmx85w0er00pmigls6bn01ft2/ack | 200 | — | — | — | 20 | pass | pass |
| GET /api/v1/devices/cmx85vv6300ovigls33xk3q21/update?version=7.0.0&channel=stable | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 5 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 4 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 10 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/uVluvrKGJYg7 | 302 | — | — | — | 17 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 3 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-04T00:15:00.000Z | false | 39 | pass | pass |
| DELETE /api/v1/me/devices/cmx85vv6300ovigls33xk3q21 | 204 | — | — | — | 21 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 15 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 5 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 20 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 303 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 280 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 285 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 3 | pass | pass |
| GET /api/openapi.json | 200 | — | — | — | 79 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/events | 200 | 93 | 2026-12-03T22:39:23.000Z | false | 1674 | pass | pass |
| GET /api/v1/events/cmx7xa1qa000kigskj5r4lq3t/briefing?language=et | 200 | 5 | — | false | 88 | pass | pass |
| GET /api/v1/events/cmx7xa1qa000kigskj5r4lq3t/briefing?language=en | 200 | 5 | — | false | 77 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 79 | 2026-12-03T21:00:00.000Z | false | 199 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 120 | 2026-12-03T21:00:00.000Z | false | 193 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 22 | 2026-12-03T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 128 | 2026-12-03T14:30:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 252 | 2026-12-03T14:30:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1255 | 2026-12-03T14:30:00.000Z | false | 17 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 7 | — | false | 1383 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 4 | — | false | 867 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 3 | — | false | 395 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 3 | — | false | 24 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 0 | — | false | 233 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 14 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-03T14:30:00.000Z | false | 15 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 17 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-03T19:05:29.000Z | false | 17 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-03T19:05:30.000Z | false | 17 | pass | pass · Replay strictly after Last-Event-ID 4659 |

Passed 289/289. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
