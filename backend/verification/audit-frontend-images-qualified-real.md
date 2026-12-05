# Real backend endpoint audit (frontend-images-qualified-real)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 41 | — | — | 281 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 41 | — | — | 245 | pass | pass |
| GET /health/ready | 200 | — | — | — | 40 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 553 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 9 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 9 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 19 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 11 | pass | pass · Real mode must ignore the valid development clock. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 5 | pass | pass · Real mode must ignore the invalid development clock. |
| GET /api/v1/demo/catalog | 404 | — | — | — | 5 | pass | pass · Demo previews require their explicit isolated runtime; real and ordinary mock servers do not expose them. |
| GET /api/v1/cities | 200 | 15 | — | — | 6 | pass | pass · Real mode must ignore development scenario empty. |
| GET /api/v1/cities | 200 | 15 | — | — | 4 | pass | pass · Real mode must ignore development scenario error-upstream. |
| GET /api/v1/cities | 200 | 15 | — | — | 4 | pass | pass · Real mode must ignore development scenario invalid. |
| GET /api/v1/capabilities?pageSize=200 | 200 | 69 | 2026-12-05T02:41:19.022Z | false | 28 | pass | pass |
| GET /api/v1/settings/schema | 200 | 16 | 2026-12-05T02:41:20.078Z | false | 224 | pass | pass |
| GET /api/v1/i18n/et | 200 | 819 | 2026-12-05T02:41:20.281Z | false | 55 | FAIL | FAIL |
| GET /api/v1/news/sources | 200 | 24 | — | — | 6 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 3 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | 819 | — | false | 7 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-05T02:17:36.000Z | false | 19 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T02:33:24.000Z | false | 32 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 18 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 45 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 4 | 2026-12-05T22:45:00.000Z | false | 8 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 36 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 13 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 20 | 2026-12-03T14:30:00.000Z | false | 12 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-04 | false | 5 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 3 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-05T02:17:36.000Z | false | 95 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 303 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T02:41:21.145Z | false | 394 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 8 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 41 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 40 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-04 | false | 5 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 8 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-05T02:00:00.000+02:00 | false | 371 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 25 | — | true | 248 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 0 | — | false | 100 | pass | pass |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 124 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 4 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 431 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 321 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 7 | pass | pass |
| GET /api/v1/me/activity?limit=20 | 200 | 0 | 2026-12-05T02:41:23.216Z | false | 23 | pass | pass |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 53 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 31 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 11 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T02:33:24.000Z | — | 7 | pass | pass |
| DELETE /api/v1/me/saved/cmx9t15y2002nigf4xxcr8aro | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-05T02:41:25.299Z | — | 12 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T02:41:25.299Z | — | 5 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T02:41:25.347Z | false | 7 | pass | pass |
| PATCH /api/v1/me/notifications/cmx9t3alf0001igasn7v8nedg | 200 | — | 2026-12-05T02:41:25.347Z | — | 38 | pass | pass |
| DELETE /api/v1/me/alerts/cmx9t3ak3000jig04fz3ej6mo | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 8 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 6 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 18 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 19 | pass | pass |
| PUT /api/v1/me/portfolio/cmx9t3cw2000lig04v4mn0tbm | 200 | — | — | — | 12 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx9t3cw2000lig04v4mn0tbm | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 12 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 6 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 8 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 312 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 15 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T02:41:31.360Z | — | 10 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T02:32:10.000Z | false | 26 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-05T02:41:32.571Z | — | 13 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T02:41:32.571Z | — | 5 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx9t3g63000pig04s7z2dvm8 | 204 | — | — | — | 11 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-05T02:41:30.061Z | — | 17 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-05T02:41:30.061Z | false | 18 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 50 | — | false | 15 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 39 | pass | pass |
| GET /metrics | 200 | — | — | — | 6 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 24 | 2026-12-05T02:33:24.000Z | false | 101 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 9 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 17 | 2026-12-04T18:54:13.277Z | false | 62 | pass | pass |
| GET /api/v1/layers/natural | 200 | 12 | 2026-12-03T12:00:00.000Z | true | 54 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 1000 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 23 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 19 | 2026-12-04T17:14:47.000Z | false | 92 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 44 | 2026-12-05T00:00:00.000Z | false | 71 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 311 | 2026-12-05T01:24:01.000Z | false | 354 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 26 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 16 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 13 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 19 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T01:55:00.000Z | false | 135 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T01:45:00.000Z | false | 70 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 235 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/countries/FI | 200 | 5 | 2026-12-05T02:30:00.000Z | true | 406 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-05T02:30:00.000Z | true | 451 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 3 | 2026-12-05T00:43:18.000Z | false | 176 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 10 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 21 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-05 | true | 8 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 496 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 7 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-05T02:30:00.000Z | false | 175 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T02:40:00.000Z | false | 251 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T04:30:00.000Z | false | 190 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-08T00:00:00.000Z | false | 221 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 9 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T21:59:58.000Z | false | 320 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 12 | 2026-12-05T00:18:35.774Z | true | 2421 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 12 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 6 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T02:00:00.000Z | true | 31 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | true | 24 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 68 | 2026-12-04T22:36:44.000Z | false | 93 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T02:40:00.000Z | false | 5 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796438400/0/0/0.png | 200 | — | — | — | 199 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T02:41:41.151Z | — | 17 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T02:41:41.151Z | false | 8 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-05T02:41:41.151Z | — | 15 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx9t3mse000zig043zrw55v7 | 200 | — | 2026-12-05T02:41:41.151Z | — | 15 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T02:41:42.466Z | false | 8 | pass | pass |
| POST /api/v1/me/notifications/cmx9t3nsy0003igashw3dnpd1/read | 200 | — | 2026-12-05T02:41:42.466Z | — | 23 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T02:41:42.466Z | false | 32 | pass | pass · Replay strictly after Last-Event-ID 9508 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T02:41:44.177Z | — | 13 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx9t3p4g0011ig045klfu3e2 | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T02:41:45.382Z | — | 25 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 22 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-05T02:41:47.222Z | false | 46 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-05T02:41:47.822Z | false | 34 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/525ee5ac-8610-418b-bfc8-bb72bd43beb6 | 200 | 0 | 2026-12-05T02:41:47.812Z | false | 6 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/e74ff0ac-28a1-49b7-847b-52d4b12538e4 | 200 | — | 2026-12-05T02:41:47.222Z | false | 5 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 25 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/525ee5ac-8610-418b-bfc8-bb72bd43beb6/switch | 409 | — | — | — | 20 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 20 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 17 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx9t3q1x0012ig04e83o8uez/home | 200 | — | 2026-12-05T02:41:47.812Z | false | 17 | pass | pass |
| POST /api/v1/devices/cmx9t3q1x0012ig04e83o8uez/home/actions | 409 | — | — | — | 21 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx9t3q1x0012ig04e83o8uez/automations/audit-missing/override | 404 | — | — | — | 9 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-05T02:41:53.245Z | false | 14 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx9t3q1x0012ig04e83o8uez/home-commands/claim | 200 | — | — | false | 70 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx9t3q1x0012ig04e83o8uez/home-commands/audit-missing/result | 404 | — | — | — | 10 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/525ee5ac-8610-418b-bfc8-bb72bd43beb6 | 204 | — | — | — | 14 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-05T02:41:56.303Z | false | 21 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T02:41:56.303Z | false | 6 | pass | pass |
| GET /api/v1/households/cmx9t3yhb0014ig04bf0vfmgm | 200 | 0 | 2026-12-05T02:41:56.303Z | false | 8 | pass | pass |
| PATCH /api/v1/households/cmx9t3yhb0014ig04bf0vfmgm | 200 | — | 2026-12-05T02:41:56.303Z | false | 30 | pass | pass |
| GET /api/v1/households/cmx9t3yhb0014ig04bf0vfmgm/space | 200 | — | 2026-12-05T02:41:56.303Z | false | 10 | pass | pass |
| GET /api/v1/households/cmx9t3yhb0014ig04bf0vfmgm/invites | 200 | 0 | — | false | 6 | pass | pass |
| POST /api/v1/households/cmx9t3yhb0014ig04bf0vfmgm/invites | 503 | — | — | — | 6 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx9t3yhb0014ig04bf0vfmgm/invites/missing | 204 | — | — | — | 14 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 7 | pass | pass |
| POST /api/v1/households/cmx9t3yhb0014ig04bf0vfmgm/transfer | 400 | — | — | — | 10 | pass | pass |
| DELETE /api/v1/households/cmx9t3yhb0014ig04bf0vfmgm/members/missing | 404 | — | — | — | 10 | pass | pass |
| POST /api/v1/households/cmx9t3yhb0014ig04bf0vfmgm/lists | 201 | — | 2026-12-05T02:42:00.548Z | false | 46 | pass | pass |
| PATCH /api/v1/households/cmx9t3yhb0014ig04bf0vfmgm/lists/cmx9t41r80016ig04x3lzhv0p | 200 | — | 2026-12-05T02:42:00.548Z | false | 35 | pass | pass |
| POST /api/v1/households/cmx9t3yhb0014ig04bf0vfmgm/lists/cmx9t41r80016ig04x3lzhv0p/items | 201 | — | 2026-12-05T02:42:01.753Z | false | 31 | pass | pass |
| PATCH /api/v1/households/cmx9t3yhb0014ig04bf0vfmgm/lists/cmx9t41r80016ig04x3lzhv0p/items/cmx9t42oo0018ig04p1yu9e71 | 200 | — | 2026-12-05T02:42:01.753Z | false | 35 | pass | pass |
| POST /api/v1/households/cmx9t3yhb0014ig04bf0vfmgm/notes | 201 | — | 2026-12-05T02:42:02.970Z | false | 28 | pass | pass |
| PATCH /api/v1/households/cmx9t3yhb0014ig04bf0vfmgm/notes/cmx9t43mi001aig04hy4o7tdp | 200 | — | 2026-12-05T02:42:02.970Z | false | 29 | pass | pass |
| POST /api/v1/households/cmx9t3yhb0014ig04bf0vfmgm/reminders | 201 | — | 2026-12-05T02:42:04.190Z | false | 34 | pass | pass |
| PATCH /api/v1/households/cmx9t3yhb0014ig04bf0vfmgm/reminders/cmx9t44ke001cig04562e15n7 | 200 | — | 2026-12-05T02:42:04.190Z | false | 34 | pass | pass |
| POST /api/v1/households/cmx9t3yhb0014ig04bf0vfmgm/notices/missing/read | 404 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T02:42:06.009Z | — | 22 | pass | pass |
| PUT /api/v1/households/cmx9t3yhb0014ig04bf0vfmgm/devices/cmx9t45yx001dig04vkn7u422 | 200 | — | 2026-12-05T02:41:56.303Z | false | 52 | pass | pass |
| GET /api/v1/devices/cmx9t45yx001dig04vkn7u422/household | 200 | — | 2026-12-05T02:42:04.190Z | false | 16 | pass | pass |
| GET /api/v1/devices/cmx9t45yx001dig04vkn7u422/agenda | 200 | 0 | — | false | 15 | pass | pass |
| POST /api/v1/devices/cmx9t45yx001dig04vkn7u422/household/actions | 200 | — | — | false | 41 | pass | pass |
| DELETE /api/v1/households/cmx9t3yhb0014ig04bf0vfmgm/devices/cmx9t45yx001dig04vkn7u422 | 204 | — | — | — | 61 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 8 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-05T02:42:09.670Z | false | 36 | pass | pass |
| DELETE /api/v1/me/parcels/84689185-7c26-4b6c-95f6-c3a664d7b799 | 204 | — | — | — | 30 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 10 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-05T02:42:10.974Z | false | 309 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 183 | pass | pass |
| PATCH /api/v1/me/calendars/connections/00924ba3-7f3a-44e0-9523-bb900c8606bd | 200 | — | 2026-12-05T02:42:10.974Z | false | 28 | pass | pass |
| POST /api/v1/me/calendars/connections/00924ba3-7f3a-44e0-9523-bb900c8606bd/events | 503 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 7 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 6 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 5 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/00924ba3-7f3a-44e0-9523-bb900c8606bd | 204 | — | — | — | 28 | pass | pass |
| DELETE /api/v1/households/cmx9t3yhb0014ig04bf0vfmgm/lists/cmx9t41r80016ig04x3lzhv0p/items/cmx9t42oo0018ig04p1yu9e71 | 204 | — | — | — | 29 | pass | pass |
| DELETE /api/v1/households/cmx9t3yhb0014ig04bf0vfmgm/lists/cmx9t41r80016ig04x3lzhv0p | 204 | — | — | — | 25 | pass | pass |
| DELETE /api/v1/households/cmx9t3yhb0014ig04bf0vfmgm/notes/cmx9t43mi001aig04hy4o7tdp | 204 | — | — | — | 32 | pass | pass |
| DELETE /api/v1/households/cmx9t3yhb0014ig04bf0vfmgm/reminders/cmx9t44ke001cig04562e15n7 | 204 | — | — | — | 28 | pass | pass |
| DELETE /api/v1/households/cmx9t3yhb0014ig04bf0vfmgm | 204 | — | — | — | 30 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 85 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 60 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 55 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 62 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12T19:00:00.000Z | false | 98 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 8 | 2026-12-05T02:05:01.018Z | false | 1203 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 6 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 4 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 4 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 6 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 7 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 14 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 16 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 0 | — | false | 20 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 9 | pass | pass |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 36 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 5 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 47 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 3 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 34 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 4 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 0 | — | false | 22 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 1 | 2026-12-05T02:42:22.829Z | false | 21 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/a19d9150-7681-4a20-9f5b-8436d8a5feb3 | 204 | — | — | — | 20 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-05T02:42:24.650Z | false | 20 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T02:42:24.650Z | false | 5 | pass | pass |
| PUT /api/v1/admin/feedback/cmx9t4kcq001tig04af463zhh/label | 200 | — | — | false | 22 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9t38il000hig04ddrj90xe | 200 | — | — | false | 16 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-627206427b2445087b40 | 200 | 1 | 2026-12-05T02:42:19.805Z | false | 21 | pass | pass |
| PATCH /api/v1/admin/users/cmx9t4gm50004igas0mv1hv0q | 200 | — | 2026-12-05T02:42:19.805Z | false | 24 | pass | pass |
| PATCH /api/v1/admin/users/cmx9t4gm50004igas0mv1hv0q | 200 | — | 2026-12-05T02:42:19.805Z | false | 20 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 60 | — | false | 94 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 64 | 2026-12-05T02:41:41.184Z | false | 684 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 12 | 2026-12-05T02:39:36.886Z | false | 15 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 11 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-05T02:42:25.041Z | false | 31 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-05T02:42:27.896Z | false | 23 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 50 | 2026-12-05T02:42:27.910Z | false | 32 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx9t38il000hig04ddrj90xe | 200 | 23 | 2026-12-05T02:42:27.951Z | false | 23 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 25 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 17 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T02:42:28.489Z | — | 18 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 0 | — | false | 10 | pass | pass |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-05T02:42:30.326Z | false | 32 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx9t4oqe002wig048be95z94 | 200 | — | 2026-12-05T02:42:30.326Z | false | 28 | pass | pass |
| GET /api/v1/admin/experiments/cmx9t4oqe002wig048be95z94/results | 200 | 0 | 2026-12-05T02:42:30.326Z | false | 23 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 13 | pass | pass |
| POST /api/v1/me/experiments/cmx9t4oqe002wig048be95z94/events | 202 | — | — | false | 14 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx9t4nbc002rig04pqtinhhj/experiments | 200 | 0 | — | false | 19 | pass | pass |
| POST /api/v1/devices/cmx9t4nbc002rig04pqtinhhj/experiments/cmx9t4oqe002wig048be95z94/events | 202 | — | — | false | 17 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 0 | — | false | 11 | pass | pass |
| POST /api/v1/admin/releases | 201 | — | 2026-12-06T02:42:32.155Z | false | 25 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx9t4nbc002rig04pqtinhhj/releases?version=0.0.0-audit.probedd08867fa9439506 | 200 | 0 | — | false | 16 | pass | pass |
| POST /api/v1/devices/cmx9t4nbc002rig04pqtinhhj/releases/cmx9t4qla0033ig0455p58mi4/seen | 404 | — | — | — | 11 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/cmx9pghnf002pigssuaj0jrpx/translation?language=et | 200 | — | — | false | 9 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/news/translations | 200 | 1 | — | false | 8 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx9t4nbc002rig04pqtinhhj/translations | 200 | 1 | — | false | 25 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/cmx9ouabm005nigw0jfe3obgb/briefing/audio?lang=et | 200 | — | — | false | 139 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 78 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| POST /api/v1/devices/cmx9t4nbc002rig04pqtinhhj/narration | 200 | — | — | false | 88 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 503 | — | — | — | 3 | pass | pass · Explicit permission/configuration guard, not a fake audio success. Binary success is separately validated with genuine self-authored test-synthesis WAVs. |
| GET /api/v1/news/stories/cmx9qurnn003digr47mnszja1/coverage | 200 | 3 | 2026-12-05T02:04:44.000Z | false | 25 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| POST /api/v1/devices/cmx9t4nbc002rig04pqtinhhj/coverage | 200 | 3 | 2026-12-05T02:04:44.000Z | false | 34 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 5 | pass | pass |
| GET /api/v1/news/stories/cmx9qurnn003digr47mnszja1/summary | 200 | 2 | 2026-12-05T02:04:44.000Z | false | 29 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| POST /api/v1/devices/cmx9t4nbc002rig04pqtinhhj/story-summary | 200 | 2 | 2026-12-05T02:04:44.000Z | false | 38 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | 2026-12-05T02:40:01.767Z | false | 18 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-05T01:06:58.076Z | false | 26 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 20 | 2026-12-05T01:06:58.108Z | false | 25 | pass | pass |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-05T02:42:36.972Z | false | 26 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmx9t4nbc002rig04pqtinhhj/analytics-settings | 200 | — | — | false | 32 | pass | pass |
| POST /api/v1/devices/cmx9t4nbc002rig04pqtinhhj/analytics/events | 202 | — | — | false | 14 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx9t4nbc002rig04pqtinhhj/feedback | 201 | — | 2026-12-05T02:42:38.193Z | false | 22 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx9t4nbc002rig04pqtinhhj/feature-flags | 200 | 49 | — | false | 8 | pass | pass |
| POST /api/v1/devices/cmx9t4nbc002rig04pqtinhhj/heartbeat | 200 | 0 | — | — | 18 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9t38il000hig04ddrj90xe&paired=true&online=true | 200 | 1 | 2026-12-05T02:42:38.792Z | false | 14 | pass | pass |
| GET /api/v1/admin/devices/cmx9t4nbc002rig04pqtinhhj | 200 | — | 2026-12-05T02:42:38.792Z | false | 16 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-05T02:42:39.408Z | false | 27 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx9t4vqn003qig04hvjh8frh | 200 | — | 2026-12-05T02:42:39.408Z | false | 26 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9t4nbc002rig04pqtinhhj | 200 | 1 | 2026-12-05T02:42:39.408Z | false | 16 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmx9t4vqn003qig04hvjh8frh | 204 | — | — | — | 21 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-05T02:42:41.228Z | false | 32 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 1 | 2026-12-05T02:42:41.228Z | false | 14 | pass | pass |
| GET /api/v1/devices/cmx9t4nbc002rig04pqtinhhj/broadcasts | 200 | 1 | 2026-12-05T02:42:41.228Z | false | 16 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmx9t4x570040ig04a6bjtwpv | 204 | — | — | — | 22 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx9t4gmb0005igasmmfwo7qh | 200 | — | 2026-12-05T02:42:42.431Z | false | 29 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 1 | 2026-12-05T02:42:42.431Z | false | 19 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmx9t4gmb0005igasmmfwo7qh | 204 | — | — | — | 20 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 3 | 2026-12-05T02:42:38.193Z | false | 18 | pass | pass |
| PATCH /api/v1/admin/feedback/cmx9t4gmh0007igasqseg4nwt | 200 | — | 2026-12-05T02:42:19.817Z | false | 23 | pass | pass |
| GET /api/v1/me/devices/cmx9t4nbc002rig04pqtinhhj/log-consents | 200 | 0 | — | false | 8 | pass | pass |
| POST /api/v1/me/devices/cmx9t4nbc002rig04pqtinhhj/log-consents | 201 | — | 2026-12-05T02:42:44.237Z | false | 15 | pass | pass |
| POST /api/v1/admin/devices/cmx9t4nbc002rig04pqtinhhj/log-requests | 202 | — | 2026-12-05T02:42:44.850Z | false | 26 | pass | pass |
| GET /api/v1/admin/devices/cmx9t4nbc002rig04pqtinhhj/log-requests | 200 | 1 | 2026-12-05T02:42:44.850Z | false | 16 | pass | pass |
| GET /api/v1/devices/cmx9t4nbc002rig04pqtinhhj/log-requests | 200 | 1 | 2026-12-05T02:42:44.850Z | false | 11 | pass | pass |
| POST /api/v1/devices/cmx9t4nbc002rig04pqtinhhj/log-requests/cmx9t4zxu004kig04slzr8f43/result | 200 | — | — | false | 18 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx9t4nbc002rig04pqtinhhj/log-requests/cmx9t4zxu004kig04slzr8f43 | 200 | 1 | 2026-12-05T02:42:44.850Z | false | 14 | pass | pass |
| DELETE /api/v1/me/devices/cmx9t4nbc002rig04pqtinhhj/log-consents/cmx9t4zgs004gig04fddnw46w | 204 | — | — | — | 12 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | true | 39 | pass | pass |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 56 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 11 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 6 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 10 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 4 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 9 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 8 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 47 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 43 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 42 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 49 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 41 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 40 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 50 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 50 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 69 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-11T21:00:00.000Z | false | 81 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 42 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 32 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 5 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 16 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 409 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 7 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 20 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 14 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 17 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T02:42:55.703Z | — | 20 | pass | pass |
| POST /api/v1/me/images | 201 | — | 2026-12-05T02:42:57.534Z | false | 35 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/me/images | 200 | 1 | 2026-12-05T02:42:57.548Z | false | 9 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| PATCH /api/v1/me/images/21b6e48f-76f1-4cef-bc4b-8bab333bb744 | 200 | — | 2026-12-05T02:42:58.126Z | false | 18 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/me/images/21b6e48f-76f1-4cef-bc4b-8bab333bb744/url | 200 | — | 2026-12-05T02:42:58.126Z | false | 17 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=21b6e48f-76f1-4cef-bc4b-8bab333bb744&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | — | — | 13 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img/info?assetId=21b6e48f-76f1-4cef-bc4b-8bab333bb744&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | 2026-12-05T02:42:58.126Z | false | 12 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/me/images/21b6e48f-76f1-4cef-bc4b-8bab333bb744/url | 200 | — | 2026-12-05T02:42:58.126Z | false | 18 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=21b6e48f-76f1-4cef-bc4b-8bab333bb744&token=[redacted]&w=64&fit=inside&format=avif | 200 | — | — | — | 14 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/devices/cmx9t58ba004tig048t8wh9yv/images | 200 | 1 | 2026-12-05T02:42:59.369Z | false | 7 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/devices/cmx9t58ba004tig048t8wh9yv/images/21b6e48f-76f1-4cef-bc4b-8bab333bb744/url | 200 | — | 2026-12-05T02:42:58.126Z | false | 19 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| DELETE /api/v1/me/images/21b6e48f-76f1-4cef-bc4b-8bab333bb744 | 204 | — | — | — | 163 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/devices/cmx9t58ba004tig048t8wh9yv/status | 200 | — | 2026-12-05T02:42:55.703Z | — | 7 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T02:42:55.703Z | false | 35 | pass | pass |
| PATCH /api/v1/me/devices/cmx9t58ba004tig048t8wh9yv | 200 | — | 2026-12-05T02:42:55.703Z | — | 12 | pass | pass |
| GET /api/v1/devices/cmx9t58ba004tig048t8wh9yv/display-settings | 200 | 11 | — | — | 6 | pass | pass |
| PUT /api/v1/devices/cmx9t58ba004tig048t8wh9yv/display-settings | 200 | 11 | — | — | 31 | pass | pass |
| GET /api/v1/devices/cmx9t58ba004tig048t8wh9yv/feed | 200 | 80 | 2026-12-05T02:43:01.806Z | false | 1071 | pass | pass · A qualifying display feed must contain at least one validated real-data scene. |
| POST /api/v1/devices/cmx9t58ba004tig048t8wh9yv/events | 202 | — | — | — | 52 | pass | pass |
| POST /api/v1/devices/cmx9t58ba004tig048t8wh9yv/heartbeat | 200 | 0 | — | — | 14 | pass | pass |
| GET /api/v1/admin/devices | 200 | 4 | 2026-12-05T02:43:03.473Z | false | 12 | pass | pass |
| POST /api/v1/devices/cmx9t58ba004tig048t8wh9yv/actions | 201 | — | 2026-12-05T02:43:04.074Z | — | 24 | pass | pass |
| GET /api/v1/devices/cmx9t58ba004tig048t8wh9yv/actions | 200 | 1 | 2026-12-05T02:43:04.074Z | false | 6 | pass | pass |
| POST /api/v1/devices/cmx9t58ba004tig048t8wh9yv/actions/cmx9t5ert005pig04x4igkoel/ack | 200 | — | — | — | 13 | pass | pass |
| GET /api/v1/devices/cmx9t58ba004tig048t8wh9yv/update?version=7.0.0&channel=stable | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 13 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 13 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 14 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/QAmkisPr1dPS | 302 | — | — | — | 22 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 3 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T19:00:00.000Z | false | 54 | pass | pass |
| DELETE /api/v1/me/devices/cmx9t58ba004tig048t8wh9yv | 204 | — | — | — | 24 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 14 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 5 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 18 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 293 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 279 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 337 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 5 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-04T05:30:00.000Z | false | 586 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/events | 200 | 100 | 2026-12-05T02:17:36.000Z | false | 143 | pass | pass |
| GET /api/v1/events/cmx3grrle01gpig08nphv06n5/briefing?language=et | 200 | 4 | — | false | 57 | pass | pass |
| GET /api/v1/events/cmx3grrle01gpig08nphv06n5/briefing?language=en | 200 | 4 | — | false | 60 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 79 | 2026-12-04T21:00:00.000Z | false | 196 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 131 | 2026-12-04T21:00:00.000Z | false | 232 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 21 | 2026-12-04T14:30:00.000Z | false | 170 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 127 | 2026-12-04T14:30:00.000Z | false | 235 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 251 | 2026-12-04T14:30:00.000Z | false | 323 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1255 | 2026-12-04T14:30:00.000Z | false | 1126 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 7 | — | false | 1572 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 4 | — | false | 1371 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 3 | — | false | 440 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 1 | — | false | 26 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 0 | — | false | 275 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 173 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 17 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-04T02:47:20.366Z | false | 67 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T02:55:17.104Z | false | 69 | pass | pass · Replay strictly after Last-Event-ID 5909 |

Passed 402/403. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
