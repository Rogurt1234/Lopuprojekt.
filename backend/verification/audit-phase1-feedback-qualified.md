# Real backend endpoint audit (phase1-feedback-qualified)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 31 | — | — | 127 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 31 | — | — | 81 | pass | pass |
| GET /health/ready | 200 | — | — | — | 36 | pass | pass |
| GET /api/v1/dashboard | 200 | 22 | — | false | 257 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 14 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 23 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 13 | pass | pass |
| GET /api/v1/news/sources | 200 | 22 | — | — | 9 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 6 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-04T00:30:00.000Z | false | 19 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T00:57:11.000Z | false | 31 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-10 | false | 20 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-04T21:45:00.000Z | false | 59 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 4 | 2026-12-04T22:45:00.000Z | false | 9 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 46 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 17 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 10 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 22 | 2026-12-03T14:30:00.000Z | false | 25 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-03 | false | 8 | pass | pass |
| GET /api/v1/nameday | 200 | 6 | 2026-12-04 | — | 5 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-04T00:30:00.000Z | false | 1048 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 225 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-03T21:17:00.000Z | false | 353 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 7 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 62 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 46 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-03 | false | 6 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-03 | false | 7 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-03T13:00:00.000+02:00 | false | 591 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 25 | — | true | 260 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 0 | — | false | 97 | pass | pass |
| GET /api/v1/calendar/today | 200 | 6 | 2026-12-24 | false | 148 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 3 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 437 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 416 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 7 | pass | pass |
| GET /api/v1/me/preferences | 200 | 22 | — | — | 35 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 22 | — | — | 43 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 11 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T00:57:11.000Z | — | 7 | pass | pass |
| DELETE /api/v1/me/saved/cmx8a114c002aigd8hys5ynwm | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-04T01:03:04.013Z | — | 17 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T01:03:04.013Z | — | 6 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T01:03:04.070Z | false | 12 | pass | pass |
| PATCH /api/v1/me/notifications/cmx8a4yh20001igh4t63lfa1l | 200 | — | 2026-12-04T01:03:04.070Z | — | 256 | pass | pass |
| DELETE /api/v1/me/alerts/cmx8a4yfh002uigd80n9n522m | 204 | — | — | — | 175 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 12 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 6 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 16 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 17 | pass | pass |
| PUT /api/v1/me/portfolio/cmx8a50ri002xigd81p23nud9 | 200 | — | — | — | 14 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx8a50ri002xigd81p23nud9 | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 10 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 5 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 8 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-11 | false | 1263 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 15 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T01:03:10.731Z | — | 12 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T00:41:55.000Z | false | 32 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-04T01:03:11.935Z | — | 15 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T01:03:11.935Z | — | 6 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx8a54jj0032igd8k7fc015o | 204 | — | — | — | 8 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-04T01:03:10.426Z | — | 16 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-04T01:03:10.426Z | false | 21 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 50 | — | false | 15 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 37 | pass | pass |
| GET /metrics | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 22 | 2026-12-04T00:57:11.000Z | false | 89 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 9 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 23 | 2026-12-03T19:25:14.899Z | false | 996 | pass | pass |
| GET /api/v1/layers/natural | 200 | 10 | 2026-10-30T00:00:00.000Z | true | 54 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 2558 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 18 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 13 | 2026-12-03T22:45:20.000Z | false | 1106 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 64 | 2026-12-04T00:00:00.000Z | false | 73 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 166 | 2026-12-03T19:20:58.000Z | false | 2577 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 14 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 11 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 38 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 11 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-03T23:55:00.000Z | false | 127 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-03T23:45:00.000Z | false | 67 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 123 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-04T01:00:00.000Z | true | 360 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-04T01:00:00.000Z | true | 358 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 4 | 2026-12-04T00:13:24.000Z | false | 411 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-03 | false | 11 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 7 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-04 | true | 17 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-04 | false | 523 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-04 | false | 9 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T00:50:00.000Z | false | 236 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T01:00:00.000Z | false | 221 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-04T03:00:00.000Z | false | 1217 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-07T00:00:00.000Z | false | 673 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 7 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T00:53:16.000Z | false | 228 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 12 | 2026-12-03T22:43:12.285Z | true | 2421 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 17 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 7 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T01:00:00.000Z | true | 27 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | true | 21 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 68 | 2026-12-04T00:30:00.000Z | false | 2128 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T01:00:00.000Z | false | 5 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796346000/0/0/0.png | 200 | — | — | — | 178 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T01:03:29.636Z | — | 14 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T01:03:29.636Z | false | 5 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-04T01:03:29.636Z | — | 18 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx8a5i78003figd87s4akmpu | 200 | — | 2026-12-04T01:03:29.636Z | — | 13 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T01:03:30.935Z | false | 9 | pass | pass |
| POST /api/v1/me/notifications/cmx8a5j7a0003igh4lmx851kz/read | 200 | — | 2026-12-04T01:03:30.935Z | — | 22 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T01:03:30.935Z | false | 40 | pass | pass · Replay strictly after Last-Event-ID 5646 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 190 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T01:03:32.666Z | — | 17 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx8a5kjd003jigd8ubsw6ysi | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T01:03:33.868Z | — | 37 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 8 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 14 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T01:03:35.700Z | false | 48 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-04T01:03:36.300Z | false | 35 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/d61ee32d-d2d6-436b-bffe-003cd3ce36c0 | 200 | 0 | 2026-12-04T01:03:36.290Z | false | 7 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/a84aad30-c8a6-445f-8163-29ce26de82c4 | 200 | — | 2026-12-04T01:03:35.700Z | false | 6 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 22 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/d61ee32d-d2d6-436b-bffe-003cd3ce36c0/switch | 409 | — | — | — | 19 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 21 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 17 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx8a5lgs003kigd8kzgqrxn9/home | 200 | — | 2026-12-04T01:03:36.290Z | false | 18 | pass | pass |
| POST /api/v1/devices/cmx8a5lgs003kigd8kzgqrxn9/home/actions | 409 | — | — | — | 23 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx8a5lgs003kigd8kzgqrxn9/automations/audit-missing/override | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-04T01:03:41.742Z | false | 13 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx8a5lgs003kigd8kzgqrxn9/home-commands/claim | 200 | — | — | false | 19 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx8a5lgs003kigd8kzgqrxn9/home-commands/audit-missing/result | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/d61ee32d-d2d6-436b-bffe-003cd3ce36c0 | 204 | — | — | — | 21 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-04T01:03:44.769Z | false | 18 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T01:03:44.769Z | false | 7 | pass | pass |
| GET /api/v1/households/cmx8a5tvk003oigd87oj8l83v | 200 | 0 | 2026-12-04T01:03:44.769Z | false | 8 | pass | pass |
| PATCH /api/v1/households/cmx8a5tvk003oigd87oj8l83v | 200 | — | 2026-12-04T01:03:44.769Z | false | 28 | pass | pass |
| GET /api/v1/households/cmx8a5tvk003oigd87oj8l83v/space | 200 | — | 2026-12-04T01:03:44.769Z | false | 9 | pass | pass |
| GET /api/v1/households/cmx8a5tvk003oigd87oj8l83v/invites | 200 | 0 | — | false | 5 | pass | pass |
| POST /api/v1/households/cmx8a5tvk003oigd87oj8l83v/invites | 503 | — | — | — | 8 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx8a5tvk003oigd87oj8l83v/invites/missing | 204 | — | — | — | 12 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 6 | pass | pass |
| POST /api/v1/households/cmx8a5tvk003oigd87oj8l83v/transfer | 400 | — | — | — | 9 | pass | pass |
| DELETE /api/v1/households/cmx8a5tvk003oigd87oj8l83v/members/missing | 404 | — | — | — | 11 | pass | pass |
| POST /api/v1/households/cmx8a5tvk003oigd87oj8l83v/lists | 201 | — | 2026-12-04T01:03:48.996Z | false | 29 | pass | pass |
| PATCH /api/v1/households/cmx8a5tvk003oigd87oj8l83v/lists/cmx8a5x4z003rigd8bv447c2m | 200 | — | 2026-12-04T01:03:48.996Z | false | 33 | pass | pass |
| POST /api/v1/households/cmx8a5tvk003oigd87oj8l83v/lists/cmx8a5x4z003rigd8bv447c2m/items | 201 | — | 2026-12-04T01:03:50.203Z | false | 29 | pass | pass |
| PATCH /api/v1/households/cmx8a5tvk003oigd87oj8l83v/lists/cmx8a5x4z003rigd8bv447c2m/items/cmx8a5y2j003uigd8n93977lv | 200 | — | 2026-12-04T01:03:50.203Z | false | 27 | pass | pass |
| POST /api/v1/households/cmx8a5tvk003oigd87oj8l83v/notes | 201 | — | 2026-12-04T01:03:51.408Z | false | 28 | pass | pass |
| PATCH /api/v1/households/cmx8a5tvk003oigd87oj8l83v/notes/cmx8a5z00003wigd8u7760pv4 | 200 | — | 2026-12-04T01:03:51.408Z | false | 25 | pass | pass |
| POST /api/v1/households/cmx8a5tvk003oigd87oj8l83v/reminders | 201 | — | 2026-12-04T01:03:52.620Z | false | 33 | pass | pass |
| PATCH /api/v1/households/cmx8a5tvk003oigd87oj8l83v/reminders/cmx8a5zxo003yigd8dachk6bc | 200 | — | 2026-12-04T01:03:52.620Z | false | 28 | pass | pass |
| POST /api/v1/households/cmx8a5tvk003oigd87oj8l83v/notices/missing/read | 404 | — | — | — | 7 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 25 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T01:03:54.424Z | — | 28 | pass | pass |
| PUT /api/v1/households/cmx8a5tvk003oigd87oj8l83v/devices/cmx8a61bs003zigd8kh53atgp | 200 | — | 2026-12-04T01:03:44.769Z | false | 54 | pass | pass |
| GET /api/v1/devices/cmx8a61bs003zigd8kh53atgp/household | 200 | — | 2026-12-04T01:03:52.620Z | false | 20 | pass | pass |
| GET /api/v1/devices/cmx8a61bs003zigd8kh53atgp/agenda | 200 | 0 | — | false | 27 | pass | pass |
| POST /api/v1/devices/cmx8a61bs003zigd8kh53atgp/household/actions | 200 | — | — | false | 56 | pass | pass |
| DELETE /api/v1/households/cmx8a5tvk003oigd87oj8l83v/devices/cmx8a61bs003zigd8kh53atgp | 204 | — | — | — | 40 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 6 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 7 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-04T01:03:58.058Z | false | 40 | pass | pass |
| DELETE /api/v1/me/parcels/50143a5c-dc84-4d85-81f3-d40df88f4189 | 204 | — | — | — | 34 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 52 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-04T01:03:59.373Z | false | 448 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 302 | pass | pass |
| PATCH /api/v1/me/calendars/connections/1a72aa88-9072-4fed-934e-6ae45ed7e4f9 | 200 | — | 2026-12-04T01:03:59.373Z | false | 227 | pass | pass |
| POST /api/v1/me/calendars/connections/1a72aa88-9072-4fed-934e-6ae45ed7e4f9/events | 503 | — | — | — | 6 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 6 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 8 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/1a72aa88-9072-4fed-934e-6ae45ed7e4f9 | 204 | — | — | — | 30 | pass | pass |
| DELETE /api/v1/households/cmx8a5tvk003oigd87oj8l83v/lists/cmx8a5x4z003rigd8bv447c2m/items/cmx8a5y2j003uigd8n93977lv | 204 | — | — | — | 23 | pass | pass |
| DELETE /api/v1/households/cmx8a5tvk003oigd87oj8l83v/lists/cmx8a5x4z003rigd8bv447c2m | 204 | — | — | — | 31 | pass | pass |
| DELETE /api/v1/households/cmx8a5tvk003oigd87oj8l83v/notes/cmx8a5z00003wigd8u7760pv4 | 204 | — | — | — | 33 | pass | pass |
| DELETE /api/v1/households/cmx8a5tvk003oigd87oj8l83v/reminders/cmx8a5zxo003yigd8dachk6bc | 204 | — | — | — | 33 | pass | pass |
| DELETE /api/v1/households/cmx8a5tvk003oigd87oj8l83v | 204 | — | — | — | 35 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-11T21:00:00.000Z | false | 94 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 25 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | — | 2026-12-11 | false | 91 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | — | 2026-12-11 | false | 68 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | — | 2026-12-11 | false | 108 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-11 | false | 273 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 8 | 2026-12-04T00:05:01.109Z | false | 1473 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 7 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 4 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 36 | — | false | 8 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-04T01:04:09.474Z | false | 22 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-04T01:04:09.474Z | false | 5 | pass | pass |
| PUT /api/v1/admin/feedback/cmx8a6cxt004jigd8fcksr86d/label | 200 | — | — | false | 20 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | — | — | false | 15 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx8a4wdp002sigd8p4fefiei | 200 | — | — | false | 14 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-5cd51207b62388aa086d | 200 | 1 | 2026-12-04T01:04:08.879Z | false | 17 | pass | pass |
| PATCH /api/v1/admin/users/cmx8a6cha0004igh41qr6etb4 | 200 | — | 2026-12-04T01:04:08.879Z | false | 28 | pass | pass |
| PATCH /api/v1/admin/users/cmx8a6cha0004igh41qr6etb4 | 200 | — | 2026-12-04T01:04:08.879Z | false | 19 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 55 | — | false | 99 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 59 | 2026-12-04T01:03:28.196Z | false | 264 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 7 | 2026-12-04T01:02:04.168Z | false | 16 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 20 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 31 | 2026-12-04T01:04:10.023Z | false | 29 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-04T01:04:12.487Z | false | 20 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 7 | 2026-12-04T01:04:12.500Z | false | 27 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx8a4wdp002sigd8p4fefiei | 200 | 19 | 2026-12-04T01:04:12.542Z | false | 31 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 36 | — | false | 15 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 27 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T01:04:13.092Z | — | 32 | pass | pass |
| POST /api/v1/devices/cmx8a6fqc005iigd8sw5r4etr/feedback | 201 | — | 2026-12-04T01:04:14.927Z | false | 19 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx8a6fqc005iigd8sw5r4etr/feature-flags | 200 | 36 | — | false | 10 | pass | pass |
| POST /api/v1/devices/cmx8a6fqc005iigd8sw5r4etr/heartbeat | 200 | 0 | — | — | 18 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx8a4wdp002sigd8p4fefiei&paired=true&online=true | 200 | 1 | 2026-12-04T01:04:15.522Z | false | 23 | pass | pass |
| GET /api/v1/admin/devices/cmx8a6fqc005iigd8sw5r4etr | 200 | — | 2026-12-04T01:04:15.522Z | false | 20 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-04T01:04:16.144Z | false | 24 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx8a6i33005tigd85djdhlo7 | 200 | — | 2026-12-04T01:04:16.144Z | false | 28 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx8a6fqc005iigd8sw5r4etr | 200 | 1 | 2026-12-04T01:04:16.144Z | false | 18 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmx8a6i33005tigd85djdhlo7 | 204 | — | — | — | 20 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-04T01:04:17.950Z | false | 22 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 1 | 2026-12-04T01:04:17.950Z | false | 14 | pass | pass |
| GET /api/v1/devices/cmx8a6fqc005iigd8sw5r4etr/broadcasts | 200 | 1 | 2026-12-04T01:04:17.950Z | false | 20 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmx8a6jha0063igd8gzq586bx | 204 | — | — | — | 16 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx8a6chg0005igh4vvbvmmqv | 200 | — | 2026-12-04T01:04:19.168Z | false | 32 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 1 | 2026-12-04T01:04:19.168Z | false | 25 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmx8a6chg0005igh4vvbvmmqv | 204 | — | — | — | 20 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 3 | 2026-12-04T01:04:14.927Z | false | 24 | pass | pass |
| PATCH /api/v1/admin/feedback/cmx8a6chm0007igh4qiepkotf | 200 | — | 2026-12-04T01:04:08.890Z | false | 19 | pass | pass |
| GET /api/v1/me/devices/cmx8a6fqc005iigd8sw5r4etr/log-consents | 200 | 0 | — | false | 9 | pass | pass |
| POST /api/v1/me/devices/cmx8a6fqc005iigd8sw5r4etr/log-consents | 201 | — | 2026-12-04T01:04:20.974Z | false | 13 | pass | pass |
| POST /api/v1/admin/devices/cmx8a6fqc005iigd8sw5r4etr/log-requests | 202 | — | 2026-12-04T01:04:21.589Z | false | 25 | pass | pass |
| GET /api/v1/admin/devices/cmx8a6fqc005iigd8sw5r4etr/log-requests | 200 | 1 | 2026-12-04T01:04:21.589Z | false | 15 | pass | pass |
| GET /api/v1/devices/cmx8a6fqc005iigd8sw5r4etr/log-requests | 200 | 1 | 2026-12-04T01:04:21.589Z | false | 12 | pass | pass |
| POST /api/v1/devices/cmx8a6fqc005iigd8sw5r4etr/log-requests/cmx8a6mad006oigd83hrjevoa/result | 200 | — | — | false | 15 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx8a6fqc005iigd8sw5r4etr/log-requests/cmx8a6mad006oigd83hrjevoa | 200 | 1 | 2026-12-04T01:04:21.589Z | false | 13 | pass | pass |
| DELETE /api/v1/me/devices/cmx8a6fqc005iigd8sw5r4etr/log-consents/cmx8a6lta006kigd8feqskzip | 204 | — | — | — | 11 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-11 | true | 31 | pass | pass |
| GET /api/v1/catalog/news | 200 | 22 | — | false | 54 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 12 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 5 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 8 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 4 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 14 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 10 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 41 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 51 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 46 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 44 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 39 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 37 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 41 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 46 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 56 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-10T21:00:00.000Z | false | 86 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 37 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 46 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 5 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 15 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 607 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 11 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 14 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 16 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T01:04:32.504Z | — | 23 | pass | pass |
| GET /api/v1/devices/cmx8a6upj0070igd8hras1dv6/status | 200 | — | 2026-12-04T01:04:32.504Z | — | 12 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T01:04:32.504Z | false | 9 | pass | pass |
| PATCH /api/v1/me/devices/cmx8a6upj0070igd8hras1dv6 | 200 | — | 2026-12-04T01:04:32.504Z | — | 14 | pass | pass |
| GET /api/v1/devices/cmx8a6upj0070igd8hras1dv6/display-settings | 200 | 11 | — | — | 13 | pass | pass |
| PUT /api/v1/devices/cmx8a6upj0070igd8hras1dv6/display-settings | 200 | 11 | — | — | 43 | pass | pass |
| GET /api/v1/devices/cmx8a6upj0070igd8hras1dv6/feed | 200 | 80 | 2026-12-04T01:04:34.978Z | false | 3679 | pass | pass |
| POST /api/v1/devices/cmx8a6upj0070igd8hras1dv6/events | 202 | — | — | — | 62 | pass | pass |
| POST /api/v1/devices/cmx8a6upj0070igd8hras1dv6/heartbeat | 200 | 0 | — | — | 16 | pass | pass |
| GET /api/v1/admin/devices | 200 | 3 | 2026-12-04T01:04:39.254Z | false | 14 | pass | pass |
| POST /api/v1/devices/cmx8a6upj0070igd8hras1dv6/actions | 201 | — | 2026-12-04T01:04:39.861Z | — | 23 | pass | pass |
| GET /api/v1/devices/cmx8a6upj0070igd8hras1dv6/actions | 200 | 1 | 2026-12-04T01:04:39.861Z | false | 10 | pass | pass |
| POST /api/v1/devices/cmx8a6upj0070igd8hras1dv6/actions/cmx8a70dw007uigd8hxogddy2/ack | 200 | — | — | — | 17 | pass | pass |
| GET /api/v1/devices/cmx8a6upj0070igd8hras1dv6/update?version=7.0.0&channel=stable | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 13 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 12 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 11 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/AXzM0A6EsFZG | 302 | — | — | — | 30 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 5 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-04T01:04:41.663Z | false | 67 | pass | pass |
| DELETE /api/v1/me/devices/cmx8a6upj0070igd8hras1dv6 | 204 | — | — | — | 31 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 16 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 7 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 15 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 383 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 367 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 442 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 6 | pass | pass |
| GET /api/openapi.json | 200 | — | — | — | 215 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/events | 200 | 99 | 2026-12-04T00:30:00.000Z | false | 2743 | pass | pass |
| GET /api/v1/events/cmx89f1mt008pigkch9maamtr/briefing?language=et | 200 | 5 | — | false | 123 | pass | pass |
| GET /api/v1/events/cmx89f1mt008pigkch9maamtr/briefing?language=en | 200 | 5 | — | false | 114 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 79 | 2026-12-03T21:00:00.000Z | false | 185 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 120 | 2026-12-03T21:00:00.000Z | false | 246 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 22 | 2026-12-03T14:30:00.000Z | false | 40 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 128 | 2026-12-03T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 252 | 2026-12-03T14:30:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1255 | 2026-12-03T14:30:00.000Z | false | 18 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 7 | — | false | 1567 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 4 | — | false | 1057 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 3 | — | false | 593 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 3 | — | false | 46 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 0 | — | false | 375 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-03T14:30:00.000Z | false | 16 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 27 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-03T19:05:29.000Z | false | 38 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-03T19:05:30.000Z | false | 80 | pass | pass · Replay strictly after Last-Event-ID 4659 |

Passed 337/337. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
