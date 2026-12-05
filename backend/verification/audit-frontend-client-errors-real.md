# Real backend endpoint audit (frontend-client-errors-real)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 41 | — | — | 278 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 41 | — | — | 239 | pass | pass |
| GET /health/ready | 200 | — | — | — | 38 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | false | 575 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 8 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 7 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 14 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 9 | pass | pass · Real mode must ignore the valid development clock. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 5 | pass | pass · Real mode must ignore the invalid development clock. |
| GET /api/v1/demo/catalog | 404 | — | — | — | 4 | pass | pass · Demo previews require their explicit isolated runtime; real and ordinary mock servers do not expose them. |
| GET /api/v1/cities | 200 | 15 | — | — | 5 | pass | pass · Real mode must ignore development scenario empty. |
| GET /api/v1/cities | 200 | 15 | — | — | 3 | pass | pass · Real mode must ignore development scenario error-upstream. |
| GET /api/v1/cities | 200 | 15 | — | — | 4 | pass | pass · Real mode must ignore development scenario invalid. |
| GET /api/v1/capabilities?pageSize=200 | 200 | 70 | 2026-12-05T03:05:05.815Z | false | 23 | pass | pass |
| GET /api/v1/settings/schema | 200 | 16 | 2026-12-05T03:05:13.301Z | false | 142 | pass | pass |
| GET /api/v1/i18n/et | 200 | 820 | 2026-12-05T03:05:13.440Z | false | 46 | pass | pass |
| GET /api/v1/news/sources | 200 | 24 | — | — | 6 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 3 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | 820 | — | false | 6 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-05T02:17:36.000Z | false | 17 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T02:54:04.000Z | false | 28 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 18 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 40 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 4 | 2026-12-05T22:45:00.000Z | false | 10 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 33 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 12 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 20 | 2026-12-03T14:30:00.000Z | false | 13 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-04 | false | 5 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 3 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-05T02:17:36.000Z | false | 93 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 277 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T03:05:14.260Z | false | 377 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 56 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 31 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 37 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-04 | false | 5 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 7 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-05T02:00:00.000+02:00 | false | 394 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 25 | — | true | 247 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 3 | — | false | 145 | pass | pass |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 189 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 4 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 421 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 306 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 5 | pass | pass |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T03:05:16.746Z | false | 17 | pass | pass |
| GET /api/v1/admin/client-errors | 200 | 1 | 2026-12-05T03:05:16.763Z | false | 16 | pass | pass |
| GET /api/v1/me/activity?limit=20 | 200 | 0 | 2026-12-05T03:05:16.781Z | false | 17 | pass | pass |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 18 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 76 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 17 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T02:54:04.000Z | — | 7 | pass | pass |
| DELETE /api/v1/me/saved/cmx9ttyfu0035ig8w8w3gm1an | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-05T03:05:19.195Z | — | 18 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T03:05:19.195Z | — | 6 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T03:05:19.253Z | false | 7 | pass | pass |
| PATCH /api/v1/me/notifications/cmx9ty1050001ig009sxkj5ts | 200 | — | 2026-12-05T03:05:19.253Z | — | 27 | pass | pass |
| DELETE /api/v1/me/alerts/cmx9ty0yj003big4kjqbnoqro | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 8 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 47 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 15 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 67 | pass | pass |
| PUT /api/v1/me/portfolio/cmx9ty3ae003dig4k1rsjr0d1 | 200 | — | — | — | 16 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx9ty3ae003dig4k1rsjr0d1 | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 52 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 5 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 15 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 284 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 67 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T03:05:25.231Z | — | 9 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T02:33:24.000Z | false | 26 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 16 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-05T03:05:26.442Z | — | 18 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T03:05:26.442Z | — | 5 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx9ty6ju003hig4kfj4hq8oi | 204 | — | — | — | 14 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-05T03:05:25.113Z | — | 16 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-05T03:05:25.113Z | false | 19 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 50 | — | false | 15 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 31 | pass | pass |
| GET /metrics | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 24 | 2026-12-05T02:54:04.000Z | false | 102 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 49 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 17 | 2026-12-04T22:15:57.478Z | false | 66 | pass | pass |
| GET /api/v1/layers/natural | 200 | 12 | 2026-12-03T12:00:00.000Z | true | 45 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 801 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 33 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 19 | 2026-12-04T17:14:47.000Z | false | 282 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 44 | 2026-12-05T00:00:00.000Z | false | 65 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 308 | 2026-12-05T01:24:01.000Z | false | 331 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 11 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 11 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 46 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T01:55:00.000Z | false | 158 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T01:45:00.000Z | false | 91 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 205 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 24 | pass | pass |
| GET /api/v1/countries/FI | 200 | 5 | 2026-12-05T03:00:00.000Z | true | 443 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-05T03:00:00.000Z | true | 570 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 3 | 2026-12-05T00:43:18.000Z | false | 163 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 11 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 8 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-05 | true | 9 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 522 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 7 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-05T02:50:00.000Z | false | 215 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:00:00.000Z | false | 244 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T05:00:00.000Z | false | 219 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-08T00:00:00.000Z | false | 234 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 7 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T21:59:58.000Z | false | 282 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 12 | 2026-12-05T01:22:15.854Z | true | 2413 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 12 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 9 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T03:00:00.000Z | true | 28 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | true | 30 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 68 | 2026-12-04T22:36:44.000Z | false | 102 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T03:00:00.000Z | false | 6 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796439600/0/0/0.png | 200 | — | — | — | 304 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T03:05:35.365Z | — | 17 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T03:05:35.365Z | false | 4 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-05T03:05:35.365Z | — | 21 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx9tydfp003rig4konuxb04h | 200 | — | 2026-12-05T03:05:35.365Z | — | 51 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T03:05:36.666Z | false | 7 | pass | pass |
| POST /api/v1/me/notifications/cmx9tyeft0003ig0004n04cbn/read | 200 | — | 2026-12-05T03:05:36.666Z | — | 45 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T03:05:36.666Z | false | 23 | pass | pass · Replay strictly after Last-Event-ID 9594 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 16 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T03:05:38.392Z | — | 15 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx9tyfrs003tig4ka730swdx | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 17 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 99 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:05:39.601Z | — | 49 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 8 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-05T03:05:41.490Z | false | 87 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-05T03:05:42.052Z | false | 40 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/821c4e5f-068a-4455-9398-8b72b9c7762b | 200 | 0 | 2026-12-05T03:05:42.043Z | false | 6 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/960002a9-bd44-456b-8a1a-a577b24909a6 | 200 | — | 2026-12-05T03:05:41.490Z | false | 5 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 44 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/821c4e5f-068a-4455-9398-8b72b9c7762b/switch | 409 | — | — | — | 26 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 38 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 9 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 34 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 11 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 8 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 9 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 8 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx9tygpd003uig4kxmkt90rz/home | 200 | — | 2026-12-05T03:05:42.043Z | false | 20 | pass | pass |
| POST /api/v1/devices/cmx9tygpd003uig4kxmkt90rz/home/actions | 409 | — | — | — | 23 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx9tygpd003uig4kxmkt90rz/automations/audit-missing/override | 404 | — | — | — | 9 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-05T03:05:47.471Z | false | 14 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx9tygpd003uig4kxmkt90rz/home-commands/claim | 200 | — | — | false | 27 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx9tygpd003uig4kxmkt90rz/home-commands/audit-missing/result | 404 | — | — | — | 9 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/821c4e5f-068a-4455-9398-8b72b9c7762b | 204 | — | — | — | 14 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 67 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-05T03:05:50.499Z | false | 19 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T03:05:50.499Z | false | 8 | pass | pass |
| GET /api/v1/households/cmx9typ43003wig4k546w72ud | 200 | 0 | 2026-12-05T03:05:50.499Z | false | 9 | pass | pass |
| PATCH /api/v1/households/cmx9typ43003wig4k546w72ud | 200 | — | 2026-12-05T03:05:50.499Z | false | 72 | pass | pass |
| GET /api/v1/households/cmx9typ43003wig4k546w72ud/space | 200 | — | 2026-12-05T03:05:50.499Z | false | 10 | pass | pass |
| GET /api/v1/households/cmx9typ43003wig4k546w72ud/invites | 200 | 0 | — | false | 6 | pass | pass |
| POST /api/v1/households/cmx9typ43003wig4k546w72ud/invites | 503 | — | — | — | 7 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx9typ43003wig4k546w72ud/invites/missing | 204 | — | — | — | 14 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 11 | pass | pass |
| POST /api/v1/households/cmx9typ43003wig4k546w72ud/transfer | 400 | — | — | — | 13 | pass | pass |
| DELETE /api/v1/households/cmx9typ43003wig4k546w72ud/members/missing | 404 | — | — | — | 10 | pass | pass |
| POST /api/v1/households/cmx9typ43003wig4k546w72ud/lists | 201 | — | 2026-12-05T03:05:54.743Z | false | 31 | pass | pass |
| PATCH /api/v1/households/cmx9typ43003wig4k546w72ud/lists/cmx9tysdz003yig4kr83lsw8o | 200 | — | 2026-12-05T03:05:54.743Z | false | 31 | pass | pass |
| POST /api/v1/households/cmx9typ43003wig4k546w72ud/lists/cmx9tysdz003yig4kr83lsw8o/items | 201 | — | 2026-12-05T03:05:55.944Z | false | 31 | pass | pass |
| PATCH /api/v1/households/cmx9typ43003wig4k546w72ud/lists/cmx9tysdz003yig4kr83lsw8o/items/cmx9tytbb0040ig4k2doz5llp | 200 | — | 2026-12-05T03:05:55.944Z | false | 34 | pass | pass |
| POST /api/v1/households/cmx9typ43003wig4k546w72ud/notes | 201 | — | 2026-12-05T03:05:57.156Z | false | 67 | pass | pass |
| PATCH /api/v1/households/cmx9typ43003wig4k546w72ud/notes/cmx9tyu900042ig4ktmuixb2x | 200 | — | 2026-12-05T03:05:57.156Z | false | 99 | pass | pass |
| POST /api/v1/households/cmx9typ43003wig4k546w72ud/reminders | 201 | — | 2026-12-05T03:05:58.361Z | false | 34 | pass | pass |
| PATCH /api/v1/households/cmx9typ43003wig4k546w72ud/reminders/cmx9tyv6h0044ig4ktrm7vuie | 200 | — | 2026-12-05T03:05:58.361Z | false | 37 | pass | pass |
| POST /api/v1/households/cmx9typ43003wig4k546w72ud/notices/missing/read | 404 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 66 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:06:00.169Z | — | 41 | pass | pass |
| PUT /api/v1/households/cmx9typ43003wig4k546w72ud/devices/cmx9tywkp0045ig4k7ne770xf | 200 | — | 2026-12-05T03:05:50.499Z | false | 114 | pass | pass |
| GET /api/v1/devices/cmx9tywkp0045ig4k7ne770xf/household | 200 | — | 2026-12-05T03:05:58.361Z | false | 18 | pass | pass |
| GET /api/v1/devices/cmx9tywkp0045ig4k7ne770xf/agenda | 200 | 0 | — | false | 24 | pass | pass |
| POST /api/v1/devices/cmx9tywkp0045ig4k7ne770xf/household/actions | 200 | — | — | false | 82 | pass | pass |
| DELETE /api/v1/households/cmx9typ43003wig4k546w72ud/devices/cmx9tywkp0045ig4k7ne770xf | 204 | — | — | — | 33 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 5 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-05T03:06:03.818Z | false | 41 | pass | pass |
| DELETE /api/v1/me/parcels/1b871817-8d0e-4672-a66d-95ac3f1d0439 | 204 | — | — | — | 87 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 12 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-05T03:06:06.097Z | false | 1265 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 163 | pass | pass |
| PATCH /api/v1/me/calendars/connections/df067aca-17f2-4cc4-a144-80c3aabf9608 | 200 | — | 2026-12-05T03:06:06.097Z | false | 25 | pass | pass |
| POST /api/v1/me/calendars/connections/df067aca-17f2-4cc4-a144-80c3aabf9608/events | 503 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 5 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 6 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 5 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 6 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/df067aca-17f2-4cc4-a144-80c3aabf9608 | 204 | — | — | — | 34 | pass | pass |
| DELETE /api/v1/households/cmx9typ43003wig4k546w72ud/lists/cmx9tysdz003yig4kr83lsw8o/items/cmx9tytbb0040ig4k2doz5llp | 204 | — | — | — | 30 | pass | pass |
| DELETE /api/v1/households/cmx9typ43003wig4k546w72ud/lists/cmx9tysdz003yig4kr83lsw8o | 204 | — | — | — | 31 | pass | pass |
| DELETE /api/v1/households/cmx9typ43003wig4k546w72ud/notes/cmx9tyu900042ig4ktmuixb2x | 204 | — | — | — | 32 | pass | pass |
| DELETE /api/v1/households/cmx9typ43003wig4k546w72ud/reminders/cmx9tyv6h0044ig4ktrm7vuie | 204 | — | — | — | 25 | pass | pass |
| DELETE /api/v1/households/cmx9typ43003wig4k546w72ud | 204 | — | — | — | 31 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 62 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 14 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 58 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 54 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 56 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12T19:00:00.000Z | false | 96 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 8 | 2026-12-05T03:05:01.353Z | false | 1214 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 10 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 4 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 6 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 7 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 12 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 18 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 0 | — | false | 28 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 12 | pass | pass |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 28 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 5 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 37 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 4 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 34 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 4 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 0 | — | false | 16 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 1 | 2026-12-05T03:06:17.765Z | false | 17 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/ae4922c1-18e3-4a63-9891-bc60a365d161 | 204 | — | — | — | 17 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-05T03:06:19.586Z | false | 15 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T03:06:19.586Z | false | 4 | pass | pass |
| PUT /api/v1/admin/feedback/cmx9tzbk2004lig4kck5t60z4/label | 200 | — | — | false | 19 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 0 | — | false | 17 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9txyds0035ig4k8cj4a4d1 | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-21583b36eb97a9b9a17d | 200 | 1 | 2026-12-05T03:06:14.750Z | false | 19 | pass | pass |
| PATCH /api/v1/admin/users/cmx9tz7tq0004ig008ft7fyn5 | 200 | — | 2026-12-05T03:06:14.750Z | false | 23 | pass | pass |
| PATCH /api/v1/admin/users/cmx9tz7tq0004ig008ft7fyn5 | 200 | — | 2026-12-05T03:06:14.750Z | false | 17 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 60 | — | false | 95 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 64 | 2026-12-05T03:05:36.089Z | false | 673 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 14 | 2026-12-05T03:01:59.019Z | false | 14 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 13 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-05T03:06:20.038Z | false | 31 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-05T03:06:22.815Z | false | 24 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 50 | 2026-12-05T03:06:22.830Z | false | 36 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx9txyds0035ig4k8cj4a4d1 | 200 | 24 | 2026-12-05T03:06:22.879Z | false | 29 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 28 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:06:23.420Z | — | 19 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 0 | — | false | 12 | pass | pass |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-05T03:06:25.240Z | false | 28 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx9tzfx4005oig4kfj9vwox5 | 200 | — | 2026-12-05T03:06:25.240Z | false | 21 | pass | pass |
| GET /api/v1/admin/experiments/cmx9tzfx4005oig4kfj9vwox5/results | 200 | 0 | 2026-12-05T03:06:25.240Z | false | 24 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 17 | pass | pass |
| POST /api/v1/me/experiments/cmx9tzfx4005oig4kfj9vwox5/events | 202 | — | — | false | 14 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx9tzeik005jig4kgpvb9229/experiments | 200 | 0 | — | false | 16 | pass | pass |
| POST /api/v1/devices/cmx9tzeik005jig4kgpvb9229/experiments/cmx9tzfx4005oig4kfj9vwox5/events | 202 | — | — | false | 16 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 0 | — | false | 11 | pass | pass |
| POST /api/v1/admin/releases | 201 | — | 2026-12-06T03:06:27.085Z | false | 23 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx9tzeik005jig4kgpvb9229/releases?version=0.0.0-audit.probe4f0c7beaa3cdfa8c | 200 | 0 | — | false | 19 | pass | pass |
| POST /api/v1/devices/cmx9tzeik005jig4kgpvb9229/releases/cmx9tzhsl005vig4k3vfe9lhz/seen | 404 | — | — | — | 11 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/cmx9pghnf002pigssuaj0jrpx/translation?language=et | 200 | — | — | false | 10 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/news/translations | 200 | 1 | — | false | 8 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx9tzeik005jig4kgpvb9229/translations | 200 | 1 | — | false | 112 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/cmx83loqe00msigxw9nrcmkn9/briefing/audio?lang=et | 200 | — | — | false | 197 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 131 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| POST /api/v1/devices/cmx9tzeik005jig4kgpvb9229/narration | 200 | — | — | false | 183 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 503 | — | — | — | 4 | pass | pass · Explicit permission/configuration guard, not a fake audio success. Binary success is separately validated with genuine self-authored test-synthesis WAVs. |
| GET /api/v1/news/stories/cmx9qurnn003digr47mnszja1/coverage | 200 | 3 | 2026-12-05T02:04:44.000Z | false | 28 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| POST /api/v1/devices/cmx9tzeik005jig4kgpvb9229/coverage | 200 | 3 | 2026-12-05T02:04:44.000Z | false | 35 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 6 | pass | pass |
| GET /api/v1/news/stories/cmx9qurnn003digr47mnszja1/summary | 200 | 2 | 2026-12-05T02:04:44.000Z | false | 32 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| POST /api/v1/devices/cmx9tzeik005jig4kgpvb9229/story-summary | 200 | 2 | 2026-12-05T02:04:44.000Z | false | 30 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | 2026-12-05T03:02:00.614Z | false | 18 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-05T02:45:17.589Z | false | 27 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 20 | 2026-12-05T02:45:17.624Z | false | 30 | pass | pass |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-05T03:06:31.924Z | false | 24 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmx9tzeik005jig4kgpvb9229/analytics-settings | 200 | — | — | false | 25 | pass | pass |
| POST /api/v1/devices/cmx9tzeik005jig4kgpvb9229/analytics/events | 202 | — | — | false | 18 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx9tzeik005jig4kgpvb9229/feedback | 201 | — | 2026-12-05T03:06:33.134Z | false | 16 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx9tzeik005jig4kgpvb9229/feature-flags | 200 | 49 | — | false | 8 | pass | pass |
| POST /api/v1/devices/cmx9tzeik005jig4kgpvb9229/heartbeat | 200 | 0 | — | — | 23 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9txyds0035ig4k8cj4a4d1&paired=true&online=true | 200 | 1 | 2026-12-05T03:06:33.734Z | false | 13 | pass | pass |
| GET /api/v1/admin/devices/cmx9tzeik005jig4kgpvb9229 | 200 | — | 2026-12-05T03:06:33.734Z | false | 15 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-05T03:06:34.349Z | false | 22 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx9tzmy5006iig4kv8m3hcn7 | 200 | — | 2026-12-05T03:06:34.349Z | false | 23 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9tzeik005jig4kgpvb9229 | 200 | 1 | 2026-12-05T03:06:34.349Z | false | 13 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmx9tzmy5006iig4kv8m3hcn7 | 204 | — | — | — | 22 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-05T03:06:36.159Z | false | 25 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 1 | 2026-12-05T03:06:36.159Z | false | 14 | pass | pass |
| GET /api/v1/devices/cmx9tzeik005jig4kgpvb9229/broadcasts | 200 | 1 | 2026-12-05T03:06:36.159Z | false | 18 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmx9tzocf006sig4kzpstyzxp | 204 | — | — | — | 23 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx9tz7tw0005ig002adayua9 | 200 | — | 2026-12-05T03:06:37.388Z | false | 28 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 1 | 2026-12-05T03:06:37.388Z | false | 24 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmx9tz7tw0005ig002adayua9 | 204 | — | — | — | 28 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 3 | 2026-12-05T03:06:33.134Z | false | 20 | pass | pass |
| PATCH /api/v1/admin/feedback/cmx9tz7u10007ig00gx8kiy5z | 200 | — | 2026-12-05T03:06:14.762Z | false | 22 | pass | pass |
| GET /api/v1/me/devices/cmx9tzeik005jig4kgpvb9229/log-consents | 200 | 0 | — | false | 9 | pass | pass |
| POST /api/v1/me/devices/cmx9tzeik005jig4kgpvb9229/log-consents | 201 | — | 2026-12-05T03:06:39.204Z | false | 17 | pass | pass |
| POST /api/v1/admin/devices/cmx9tzeik005jig4kgpvb9229/log-requests | 202 | — | 2026-12-05T03:06:39.814Z | false | 26 | pass | pass |
| GET /api/v1/admin/devices/cmx9tzeik005jig4kgpvb9229/log-requests | 200 | 1 | 2026-12-05T03:06:39.814Z | false | 14 | pass | pass |
| GET /api/v1/devices/cmx9tzeik005jig4kgpvb9229/log-requests | 200 | 1 | 2026-12-05T03:06:39.814Z | false | 11 | pass | pass |
| POST /api/v1/devices/cmx9tzeik005jig4kgpvb9229/log-requests/cmx9tzr5x007cig4krr9xfe5q/result | 200 | — | — | false | 18 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx9tzeik005jig4kgpvb9229/log-requests/cmx9tzr5x007cig4krr9xfe5q | 200 | 1 | 2026-12-05T03:06:39.814Z | false | 14 | pass | pass |
| DELETE /api/v1/me/devices/cmx9tzeik005jig4kgpvb9229/log-consents/cmx9tzqp00078ig4kdt8vu4cw | 204 | — | — | — | 17 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | true | 31 | pass | pass |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 57 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 9 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 5 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 7 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 3 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 10 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 9 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 49 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 40 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 45 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 51 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 43 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 44 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 41 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 46 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 40 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-11T21:00:00.000Z | false | 69 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 44 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 35 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 6 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 19 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 402 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 9 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 14 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 13 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T03:06:50.702Z | — | 23 | pass | pass |
| POST /api/v1/me/images | 201 | — | 2026-12-05T03:06:52.545Z | false | 35 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/me/images | 200 | 1 | 2026-12-05T03:06:52.559Z | false | 9 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| PATCH /api/v1/me/images/e53b2097-bd64-45b3-b5e8-0ba523c09e2a | 200 | — | 2026-12-05T03:06:53.134Z | false | 17 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/me/images/e53b2097-bd64-45b3-b5e8-0ba523c09e2a/url | 200 | — | 2026-12-05T03:06:53.134Z | false | 17 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=e53b2097-bd64-45b3-b5e8-0ba523c09e2a&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | — | — | 13 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img/info?assetId=e53b2097-bd64-45b3-b5e8-0ba523c09e2a&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | 2026-12-05T03:06:53.134Z | false | 12 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/me/images/e53b2097-bd64-45b3-b5e8-0ba523c09e2a/url | 200 | — | 2026-12-05T03:06:53.134Z | false | 18 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=e53b2097-bd64-45b3-b5e8-0ba523c09e2a&token=[redacted]&w=64&fit=inside&format=avif | 200 | — | — | — | 16 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/devices/cmx9tzzke007lig4kb88sqtsa/images | 200 | 1 | 2026-12-05T03:06:54.375Z | false | 7 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/devices/cmx9tzzke007lig4kb88sqtsa/images/e53b2097-bd64-45b3-b5e8-0ba523c09e2a/url | 200 | — | 2026-12-05T03:06:53.134Z | false | 16 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| DELETE /api/v1/me/images/e53b2097-bd64-45b3-b5e8-0ba523c09e2a | 204 | — | — | — | 14 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T03:06:56.163Z | false | 18 | pass | pass |
| GET /api/v1/devices/cmx9tzzke007lig4kb88sqtsa/status | 200 | — | 2026-12-05T03:06:50.702Z | — | 8 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T03:06:50.702Z | false | 5 | pass | pass |
| PATCH /api/v1/me/devices/cmx9tzzke007lig4kb88sqtsa | 200 | — | 2026-12-05T03:06:50.702Z | — | 15 | pass | pass |
| GET /api/v1/devices/cmx9tzzke007lig4kb88sqtsa/display-settings | 200 | 11 | — | — | 5 | pass | pass |
| PUT /api/v1/devices/cmx9tzzke007lig4kb88sqtsa/display-settings | 200 | 11 | — | — | 35 | pass | pass |
| GET /api/v1/devices/cmx9tzzke007lig4kb88sqtsa/feed | 200 | 80 | 2026-12-05T03:06:57.416Z | false | 1030 | pass | pass · A qualifying display feed must contain at least one validated real-data scene. |
| POST /api/v1/devices/cmx9tzzke007lig4kb88sqtsa/events | 202 | — | — | — | 46 | pass | pass |
| POST /api/v1/devices/cmx9tzzke007lig4kb88sqtsa/heartbeat | 200 | 0 | — | — | 15 | pass | pass |
| GET /api/v1/admin/devices | 200 | 4 | 2026-12-05T03:06:59.046Z | false | 11 | pass | pass |
| POST /api/v1/devices/cmx9tzzke007lig4kb88sqtsa/actions | 201 | — | 2026-12-05T03:06:59.646Z | — | 20 | pass | pass |
| GET /api/v1/devices/cmx9tzzke007lig4kb88sqtsa/actions | 200 | 1 | 2026-12-05T03:06:59.646Z | false | 7 | pass | pass |
| POST /api/v1/devices/cmx9tzzke007lig4kb88sqtsa/actions/cmx9u06gt008jig4k32dbu37t/ack | 200 | — | — | — | 142 | pass | pass |
| GET /api/v1/devices/cmx9tzzke007lig4kb88sqtsa/update?version=7.0.0&channel=stable | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 13 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 11 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 11 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/cvNBbPMQkQNt | 302 | — | — | — | 22 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 3 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T19:00:00.000Z | false | 54 | pass | pass |
| DELETE /api/v1/me/devices/cmx9tzzke007lig4kb88sqtsa | 204 | — | — | — | 25 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 19 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 5 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 15 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 293 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 290 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 309 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 4 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-04T05:30:00.000Z | false | 462 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/events | 200 | 100 | 2026-12-05T02:17:36.000Z | false | 109 | pass | pass |
| GET /api/v1/events/cmx3grrle01gpig08nphv06n5/briefing?language=et | 200 | 4 | — | false | 45 | pass | pass |
| GET /api/v1/events/cmx3grrle01gpig08nphv06n5/briefing?language=en | 200 | 4 | — | false | 42 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 79 | 2026-12-04T21:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 131 | 2026-12-04T21:00:00.000Z | false | 212 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 21 | 2026-12-04T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 127 | 2026-12-04T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 251 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1255 | 2026-12-04T14:30:00.000Z | false | 15 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 7 | — | false | 1236 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 4 | — | false | 29 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 3 | — | false | 415 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 1 | — | false | 28 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 0 | — | false | 281 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 11 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 17 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-04T04:10:13.327Z | false | 60 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T07:40:08.976Z | false | 68 | pass | pass · Replay strictly after Last-Event-ID 6080 |

Passed 406/406. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
