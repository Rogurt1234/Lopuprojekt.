# Real backend endpoint audit (frontend-ready-proxy-real)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 41 | — | — | 241 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 41 | — | — | 213 | pass | pass |
| GET /health/ready | 200 | — | — | — | 53 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 2276 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 8 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 8 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 13 | pass | pass |
| GET /api/v1/capabilities?pageSize=200 | 200 | 67 | 2026-12-04T19:01:25.135Z | false | 32 | pass | pass |
| GET /api/v1/news/sources | 200 | 24 | — | — | 8 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 5 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-04T18:51:40.000Z | false | 20 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T18:51:40.000Z | false | 29 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-10 | false | 18 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-04T21:45:00.000Z | false | 45 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 39 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 44 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 15 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 22 | 2026-12-04T14:30:00.000Z | false | 227 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-04 | false | 5 | pass | pass |
| GET /api/v1/nameday | 200 | 6 | 2026-12-04 | — | 5 | pass | pass |
| GET /api/v1/news/stories | 503 | — | — | — | 7917 | pass | FAIL · Unexpected server error: UPSTREAM_UNAVAILABLE. |
| GET /api/v1/news/trending | 200 | 20 | — | false | 280 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-04T13:30:00.000Z | false | 398 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 24 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 55 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 47 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-04 | false | 6 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 22 | 2026-12-04 | false | 963 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-04T21:00:00.000+02:00 | false | 413 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 25 | — | true | 245 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 29 | — | false | 418 | pass | pass |
| GET /api/v1/calendar/today | 200 | 6 | 2026-12-24 | false | 414 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 4 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 664 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 356 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 18 | pass | pass |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 93 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 42 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 23 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T18:51:40.000Z | — | 7 | pass | pass |
| DELETE /api/v1/me/saved/cmx9ckr5f002qig8w953n8o2c | 204 | — | — | — | 18 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-04T19:01:46.105Z | — | 34 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T19:01:46.105Z | — | 5 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T19:01:46.236Z | false | 7 | pass | pass |
| PATCH /api/v1/me/notifications/cmx9co6f00001igj0q76hqktv | 200 | — | 2026-12-04T19:01:46.236Z | — | 35 | pass | pass |
| DELETE /api/v1/me/alerts/cmx9co6bd004qig8wr8uirrby | 204 | — | — | — | 15 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 11 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 21 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 17 | pass | pass |
| PUT /api/v1/me/portfolio/cmx9co8ni004sig8w8vpphpz1 | 200 | — | — | — | 23 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx9co8ni004sig8w8vpphpz1 | 204 | — | — | — | 18 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 18 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 5 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 117 | pass | pass |
| GET /api/v1/me/digest/today | 503 | — | — | — | 7903 | pass | FAIL · Unexpected server error: UPSTREAM_UNAVAILABLE. |
| POST /api/v1/me/history | 201 | — | — | — | 34 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T19:01:59.603Z | — | 13 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T18:57:00.000Z | false | 30 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 61 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-04T19:02:00.845Z | — | 90 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T19:02:00.845Z | — | 28 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx9cohph0058ig8w6elzrlod | 204 | — | — | — | 74 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-04T19:02:00.750Z | — | 199 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-04T19:02:00.750Z | false | 474 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 50 | — | false | 1408 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 1374 | pass | pass |
| GET /metrics | 200 | — | — | — | 306 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 24 | 2026-12-04T18:57:00.000Z | false | 720 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 25 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 20 | 2026-12-04T18:30:30.971Z | false | 199 | pass | pass |
| GET /api/v1/layers/natural | 200 | 12 | 2026-12-03T12:00:00.000Z | true | 47 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 3438 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 68 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 21 | 2026-12-04T17:14:47.000Z | false | 7829 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 114 | 2026-12-04T00:00:00.000Z | false | 127 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 308 | 2026-12-04T17:12:34.000Z | false | 347 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 11 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 14 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 15 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 22 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 18 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T17:55:00.000Z | false | 216 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T17:45:00.000Z | false | 112 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 136 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 9 | pass | pass |
| GET /api/v1/countries/FI | 200 | 4 | 2026-12-04T19:00:00.000Z | true | 458 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-04T19:00:00.000Z | true | 465 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 5 | 2026-12-04T18:49:14.000Z | false | 144 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-04 | false | 15 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 9 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-04 | true | 11 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-04 | false | 554 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-04 | false | 22 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T18:50:00.000Z | false | 313 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T19:00:00.000Z | false | 232 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-04T21:00:00.000Z | false | 222 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-07T00:00:00.000Z | false | 253 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 7 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T18:52:18.000Z | false | 380 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 12 | 2026-12-04T18:54:34.447Z | false | 1947 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 19 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 11 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T19:00:00.000Z | true | 41 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | true | 34 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 68 | 2026-12-04T18:49:14.000Z | false | 3994 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T19:00:00.000Z | false | 8 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796410800/0/0/0.png | 200 | — | — | — | 195 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T19:02:27.973Z | — | 29 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T19:02:27.973Z | false | 6 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-04T19:02:27.973Z | — | 28 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx9cp2mc005vig8wgxvd9plo | 200 | — | 2026-12-04T19:02:27.973Z | — | 23 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T19:02:29.253Z | false | 7 | pass | pass |
| POST /api/v1/me/notifications/cmx9cp3lx0003igj011m8c57r/read | 200 | — | 2026-12-04T19:02:29.253Z | — | 41 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T19:02:29.253Z | false | 47 | pass | pass · Replay strictly after Last-Event-ID 8349 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 99 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T19:02:31.065Z | — | 90 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx9cp508005zig8wjdj3y44x | 204 | — | — | — | 17 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 26 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 23 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T19:02:32.223Z | — | 56 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 8 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 15 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T19:02:34.096Z | false | 84 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-04T19:02:34.691Z | false | 78 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/cfdaca13-d0af-487e-858d-8a544a8b9780 | 200 | 0 | 2026-12-04T19:02:34.672Z | false | 10 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/fec9fdad-8c09-4964-8297-e5605bba8577 | 200 | — | 2026-12-04T19:02:34.096Z | false | 9 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 43 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/cfdaca13-d0af-487e-858d-8a544a8b9780/switch | 409 | — | — | — | 38 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 40 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 40 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 10 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 8 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx9cp5we0060ig8w8ox0kwf6/home | 200 | — | 2026-12-04T19:02:34.672Z | false | 17 | pass | pass |
| POST /api/v1/devices/cmx9cp5we0060ig8w8ox0kwf6/home/actions | 409 | — | — | — | 41 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx9cp5we0060ig8w8ox0kwf6/automations/audit-missing/override | 404 | — | — | — | 11 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-04T19:02:40.127Z | false | 25 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx9cp5we0060ig8w8ox0kwf6/home-commands/claim | 200 | — | — | false | 32 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx9cp5we0060ig8w8ox0kwf6/home-commands/audit-missing/result | 404 | — | — | — | 11 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/cfdaca13-d0af-487e-858d-8a544a8b9780 | 204 | — | — | — | 29 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 21 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-04T19:02:43.147Z | false | 28 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T19:02:43.147Z | false | 9 | pass | pass |
| GET /api/v1/households/cmx9cpebv0064ig8w88j1xnw0 | 200 | 0 | 2026-12-04T19:02:43.147Z | false | 13 | pass | pass |
| PATCH /api/v1/households/cmx9cpebv0064ig8w88j1xnw0 | 200 | — | 2026-12-04T19:02:43.147Z | false | 57 | pass | pass |
| GET /api/v1/households/cmx9cpebv0064ig8w88j1xnw0/space | 200 | — | 2026-12-04T19:02:43.147Z | false | 13 | pass | pass |
| GET /api/v1/households/cmx9cpebv0064ig8w88j1xnw0/invites | 200 | 0 | — | false | 8 | pass | pass |
| POST /api/v1/households/cmx9cpebv0064ig8w88j1xnw0/invites | 503 | — | — | — | 9 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx9cpebv0064ig8w88j1xnw0/invites/missing | 204 | — | — | — | 18 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 7 | pass | pass |
| POST /api/v1/households/cmx9cpebv0064ig8w88j1xnw0/transfer | 400 | — | — | — | 13 | pass | pass |
| DELETE /api/v1/households/cmx9cpebv0064ig8w88j1xnw0/members/missing | 404 | — | — | — | 10 | pass | pass |
| POST /api/v1/households/cmx9cpebv0064ig8w88j1xnw0/lists | 201 | — | 2026-12-04T19:02:47.417Z | false | 52 | pass | pass |
| PATCH /api/v1/households/cmx9cpebv0064ig8w88j1xnw0/lists/cmx9cphmh0067ig8w20wpm7t1 | 200 | — | 2026-12-04T19:02:47.417Z | false | 55 | pass | pass |
| POST /api/v1/households/cmx9cpebv0064ig8w88j1xnw0/lists/cmx9cphmh0067ig8w20wpm7t1/items | 201 | — | 2026-12-04T19:02:48.634Z | false | 52 | pass | pass |
| PATCH /api/v1/households/cmx9cpebv0064ig8w88j1xnw0/lists/cmx9cphmh0067ig8w20wpm7t1/items/cmx9cpika0069ig8wffocg12j | 200 | — | 2026-12-04T19:02:48.634Z | false | 61 | pass | pass |
| POST /api/v1/households/cmx9cpebv0064ig8w88j1xnw0/notes | 201 | — | 2026-12-04T19:02:49.840Z | false | 58 | pass | pass |
| PATCH /api/v1/households/cmx9cpebv0064ig8w88j1xnw0/notes/cmx9cpjhr006big8w9qtcipr6 | 200 | — | 2026-12-04T19:02:49.840Z | false | 50 | pass | pass |
| POST /api/v1/households/cmx9cpebv0064ig8w88j1xnw0/reminders | 201 | — | 2026-12-04T19:02:51.050Z | false | 56 | pass | pass |
| PATCH /api/v1/households/cmx9cpebv0064ig8w88j1xnw0/reminders/cmx9cpkfe006eig8wa1up79m8 | 200 | — | 2026-12-04T19:02:51.050Z | false | 57 | pass | pass |
| POST /api/v1/households/cmx9cpebv0064ig8w88j1xnw0/notices/missing/read | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 19 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 28 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T19:02:52.853Z | — | 35 | pass | pass |
| PUT /api/v1/households/cmx9cpebv0064ig8w88j1xnw0/devices/cmx9cplth006fig8wgk5mbdty | 200 | — | 2026-12-04T19:02:43.147Z | false | 70 | pass | pass |
| GET /api/v1/devices/cmx9cplth006fig8wgk5mbdty/household | 200 | — | 2026-12-04T19:02:51.050Z | false | 21 | pass | pass |
| GET /api/v1/devices/cmx9cplth006fig8wgk5mbdty/agenda | 200 | 0 | — | false | 23 | pass | pass |
| POST /api/v1/devices/cmx9cplth006fig8wgk5mbdty/household/actions | 200 | — | — | false | 74 | pass | pass |
| DELETE /api/v1/households/cmx9cpebv0064ig8w88j1xnw0/devices/cmx9cplth006fig8wgk5mbdty | 204 | — | — | — | 64 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 6 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 6 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-04T19:02:56.501Z | false | 61 | pass | pass |
| DELETE /api/v1/me/parcels/7cc1a2b4-af06-448a-9953-79562b0a1852 | 204 | — | — | — | 57 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 11 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-04T19:02:57.794Z | false | 479 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 363 | pass | pass |
| PATCH /api/v1/me/calendars/connections/6c0fe656-002d-434b-9d67-9636db9535b3 | 200 | — | 2026-12-04T19:02:57.794Z | false | 49 | pass | pass |
| POST /api/v1/me/calendars/connections/6c0fe656-002d-434b-9d67-9636db9535b3/events | 503 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 6 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 30 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 1545 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 23 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/6c0fe656-002d-434b-9d67-9636db9535b3 | 204 | — | — | — | 55 | pass | pass |
| DELETE /api/v1/households/cmx9cpebv0064ig8w88j1xnw0/lists/cmx9cphmh0067ig8w20wpm7t1/items/cmx9cpika0069ig8wffocg12j | 204 | — | — | — | 260 | pass | pass |
| DELETE /api/v1/households/cmx9cpebv0064ig8w88j1xnw0/lists/cmx9cphmh0067ig8w20wpm7t1 | 204 | — | — | — | 45 | pass | pass |
| DELETE /api/v1/households/cmx9cpebv0064ig8w88j1xnw0/notes/cmx9cpjhr006big8w9qtcipr6 | 204 | — | — | — | 42 | pass | pass |
| DELETE /api/v1/households/cmx9cpebv0064ig8w88j1xnw0/reminders/cmx9cpkfe006eig8wa1up79m8 | 204 | — | — | — | 98 | pass | pass |
| DELETE /api/v1/households/cmx9cpebv0064ig8w88j1xnw0 | 204 | — | — | — | 44 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-11T21:00:00.000Z | false | 221 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-11 | false | 96 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-11 | false | 106 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-11 | false | 85 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-11 | false | 152 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 8 | 2026-12-04T18:05:00.317Z | false | 1218 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 12 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 15 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 4 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 5 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 6 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 23 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 23 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 0 | — | false | 44 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 19 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 10 | pass | pass |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 48 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 56 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 63 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 5 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 55 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 4 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 0 | — | false | 30 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 1 | 2026-12-04T19:03:11.173Z | false | 46 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/89eb76fc-3c50-4391-82b6-743293252b18 | 204 | — | — | — | 30 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-04T19:03:12.988Z | false | 33 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-04T19:03:12.988Z | false | 6 | pass | pass |
| PUT /api/v1/admin/feedback/cmx9cq1cs009yig8wo09i011l/label | 200 | — | — | false | 33 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 0 | — | false | 37 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9co47e004nig8whrilrje1 | 200 | — | — | false | 35 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-811941934c253dd3bb10 | 200 | 1 | 2026-12-04T19:03:08.161Z | false | 35 | pass | pass |
| PATCH /api/v1/admin/users/cmx9cpxmp0004igj03ipets07 | 200 | — | 2026-12-04T19:03:08.161Z | false | 45 | pass | pass |
| PATCH /api/v1/admin/users/cmx9cpxmp0004igj03ipets07 | 200 | — | 2026-12-04T19:03:08.161Z | false | 38 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 60 | — | false | 120 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 64 | 2026-12-04T19:03:06.282Z | false | 563 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 5 | 2026-12-04T18:58:55.430Z | false | 36 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 28 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-04T19:03:15.478Z | false | 42 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-04T19:03:16.189Z | false | 35 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 36 | 2026-12-04T19:03:16.218Z | false | 57 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx9co47e004nig8whrilrje1 | 200 | 23 | 2026-12-04T19:03:16.302Z | false | 57 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 60 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 17 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 19 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T19:03:16.778Z | — | 39 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 0 | — | false | 25 | pass | pass |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-04T19:03:18.614Z | false | 43 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx9cq5p200b2ig8wcm9vfrmi | 200 | — | 2026-12-04T19:03:18.614Z | false | 38 | pass | pass |
| GET /api/v1/admin/experiments/cmx9cq5p200b2ig8wcm9vfrmi/results | 200 | 0 | 2026-12-04T19:03:18.614Z | false | 53 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 28 | pass | pass |
| POST /api/v1/me/experiments/cmx9cq5p200b2ig8wcm9vfrmi/events | 202 | — | — | false | 21 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx9cq4a200axig8wturpktyt/experiments | 200 | 0 | — | false | 27 | pass | pass |
| POST /api/v1/devices/cmx9cq4a200axig8wturpktyt/experiments/cmx9cq5p200b2ig8wcm9vfrmi/events | 202 | — | — | false | 32 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 0 | — | false | 20 | pass | pass |
| POST /api/v1/admin/releases | 201 | — | 2026-12-05T19:03:20.488Z | false | 44 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx9cq4a200axig8wturpktyt/releases?version=0.0.0-audit.probe690ffa5d60b27d42 | 200 | 0 | — | false | 39 | pass | pass |
| POST /api/v1/devices/cmx9cq4a200axig8wturpktyt/releases/cmx9cq7kg00baig8widdxt5s5/seen | 404 | — | — | — | 12 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/cmx9ckq5h002kig8w8h3jrgpu/translation?language=et | 200 | — | — | false | 11 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/news/translations | 200 | 1 | — | false | 9 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx9cq4a200axig8wturpktyt/translations | 200 | 1 | — | false | 40 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/cmx7xd3lx001jig4c2wfpv325/briefing/audio?lang=et | 200 | — | — | false | 141 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 33 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| POST /api/v1/devices/cmx9cq4a200axig8wturpktyt/narration | 200 | — | — | false | 84 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 503 | — | — | — | 4 | pass | pass · Explicit permission/configuration guard, not a fake audio success. Binary success is separately validated with genuine self-authored test-synthesis WAVs. |
| GET /api/v1/news/stories/cmx9cchky005aigskghzfs8r4/coverage | 200 | 3 | 2026-12-04T18:51:40.000Z | false | 103 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| POST /api/v1/devices/cmx9cq4a200axig8wturpktyt/coverage | 200 | 3 | 2026-12-04T18:51:40.000Z | false | 58 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 5 | pass | pass |
| GET /api/v1/news/stories/cmx9cchky005aigskghzfs8r4/summary | 200 | 2 | 2026-12-04T18:51:40.000Z | false | 70 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| POST /api/v1/devices/cmx9cq4a200axig8wturpktyt/story-summary | 200 | 2 | 2026-12-04T18:51:40.000Z | false | 72 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | 2026-12-04T18:58:58.226Z | false | 35 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-04T18:11:54.865Z | false | 73 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 10 | 2026-12-04T18:11:54.923Z | false | 59 | pass | pass |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-04T19:03:27.800Z | false | 42 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmx9cq4a200axig8wturpktyt/analytics-settings | 200 | — | — | false | 75 | pass | pass |
| POST /api/v1/devices/cmx9cq4a200axig8wturpktyt/analytics/events | 202 | — | — | false | 27 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx9cq4a200axig8wturpktyt/feedback | 201 | — | 2026-12-04T19:03:28.999Z | false | 22 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx9cq4a200axig8wturpktyt/feature-flags | 200 | 49 | — | false | 8 | pass | pass |
| POST /api/v1/devices/cmx9cq4a200axig8wturpktyt/heartbeat | 200 | 0 | — | — | 24 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9co47e004nig8whrilrje1&paired=true&online=true | 200 | 1 | 2026-12-04T19:03:29.604Z | false | 24 | pass | pass |
| GET /api/v1/admin/devices/cmx9cq4a200axig8wturpktyt | 200 | — | 2026-12-04T19:03:29.604Z | false | 35 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-04T19:03:30.217Z | false | 37 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx9cqend00c0ig8wf042o1vu | 200 | — | 2026-12-04T19:03:30.217Z | false | 32 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9cq4a200axig8wturpktyt | 200 | 1 | 2026-12-04T19:03:30.217Z | false | 26 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmx9cqend00c0ig8wf042o1vu | 204 | — | — | — | 28 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-04T19:03:32.032Z | false | 34 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 1 | 2026-12-04T19:03:32.032Z | false | 29 | pass | pass |
| GET /api/v1/devices/cmx9cq4a200axig8wturpktyt/broadcasts | 200 | 1 | 2026-12-04T19:03:32.032Z | false | 37 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmx9cqg1s00caig8wuka36uuh | 204 | — | — | — | 28 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx9cpxn10005igj0kzwds6x9 | 200 | — | 2026-12-04T19:03:33.250Z | false | 47 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 1 | 2026-12-04T19:03:33.250Z | false | 66 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmx9cpxn10005igj0kzwds6x9 | 204 | — | — | — | 29 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 3 | 2026-12-04T19:03:28.999Z | false | 37 | pass | pass |
| PATCH /api/v1/admin/feedback/cmx9cpxnf0007igj0der5fuip | 200 | — | 2026-12-04T19:03:08.188Z | false | 34 | pass | pass |
| GET /api/v1/me/devices/cmx9cq4a200axig8wturpktyt/log-consents | 200 | 0 | — | false | 17 | pass | pass |
| POST /api/v1/me/devices/cmx9cq4a200axig8wturpktyt/log-consents | 201 | — | 2026-12-04T19:03:35.052Z | false | 40 | pass | pass |
| POST /api/v1/admin/devices/cmx9cq4a200axig8wturpktyt/log-requests | 202 | — | 2026-12-04T19:03:35.663Z | false | 42 | pass | pass |
| GET /api/v1/admin/devices/cmx9cq4a200axig8wturpktyt/log-requests | 200 | 1 | 2026-12-04T19:03:35.663Z | false | 32 | pass | pass |
| GET /api/v1/devices/cmx9cq4a200axig8wturpktyt/log-requests | 200 | 1 | 2026-12-04T19:03:35.663Z | false | 23 | pass | pass |
| POST /api/v1/devices/cmx9cq4a200axig8wturpktyt/log-requests/cmx9cqium00cvig8wgfpm6kpx/result | 200 | — | — | false | 26 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx9cq4a200axig8wturpktyt/log-requests/cmx9cqium00cvig8wgfpm6kpx | 200 | 1 | 2026-12-04T19:03:35.663Z | false | 27 | pass | pass |
| DELETE /api/v1/me/devices/cmx9cq4a200axig8wturpktyt/log-consents/cmx9cqido00crig8w628ohruv | 204 | — | — | — | 23 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-11 | true | 43 | pass | pass |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 71 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 12 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 8 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 15 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 10 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 19 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 12 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 73 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 78 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 84 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 69 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 65 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 68 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 69 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 57 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 57 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-10T21:00:00.000Z | false | 85 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 55 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 53 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 5 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 30 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 466 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 62 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 29 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 20 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 22 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 22 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T19:03:46.530Z | — | 38 | pass | pass |
| GET /api/v1/devices/cmx9cqr8i00d6ig8w0fne2ltq/status | 200 | — | 2026-12-04T19:03:46.530Z | — | 10 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T19:03:46.530Z | false | 9 | pass | pass |
| PATCH /api/v1/me/devices/cmx9cqr8i00d6ig8w0fne2ltq | 200 | — | 2026-12-04T19:03:46.530Z | — | 17 | pass | pass |
| GET /api/v1/devices/cmx9cqr8i00d6ig8w0fne2ltq/display-settings | 200 | 11 | — | — | 7 | pass | pass |
| PUT /api/v1/devices/cmx9cqr8i00d6ig8w0fne2ltq/display-settings | 200 | 11 | — | — | 72 | pass | pass |
| GET /api/v1/devices/cmx9cqr8i00d6ig8w0fne2ltq/feed | 200 | 80 | 2026-12-04T19:03:49.035Z | false | 3665 | pass | pass |
| POST /api/v1/devices/cmx9cqr8i00d6ig8w0fne2ltq/events | 202 | — | — | — | 106 | pass | pass |
| POST /api/v1/devices/cmx9cqr8i00d6ig8w0fne2ltq/heartbeat | 200 | 0 | — | — | 35 | pass | pass |
| GET /api/v1/admin/devices | 200 | 4 | 2026-12-04T19:03:53.310Z | false | 36 | pass | pass |
| POST /api/v1/devices/cmx9cqr8i00d6ig8w0fne2ltq/actions | 201 | — | 2026-12-04T19:03:53.909Z | — | 60 | pass | pass |
| GET /api/v1/devices/cmx9cqr8i00d6ig8w0fne2ltq/actions | 200 | 1 | 2026-12-04T19:03:53.909Z | false | 8 | pass | pass |
| POST /api/v1/devices/cmx9cqr8i00d6ig8w0fne2ltq/actions/cmx9cqwxh00dvig8wodsau9nn/ack | 200 | — | — | — | 26 | pass | pass |
| GET /api/v1/devices/cmx9cqr8i00d6ig8w0fne2ltq/update?version=7.0.0&channel=stable | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 26 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 66 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 36 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/GaK6NIvOJABr | 302 | — | — | — | 66 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 4 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-04T19:03:55.720Z | false | 56 | pass | pass |
| DELETE /api/v1/me/devices/cmx9cqr8i00d6ig8w0fne2ltq | 204 | — | — | — | 74 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 25 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 6 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 20 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 329 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 315 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 774 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 5 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-04T05:30:00.000Z | false | 509 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/events | 503 | — | — | — | 7912 | pass | FAIL · Unexpected server error: UPSTREAM_UNAVAILABLE. |
| AUDIT completion | 0 | — | — | — | 0 | FAIL | FAIL · Audit stopped before every contract operation was exercised. |

Passed 362/366. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
