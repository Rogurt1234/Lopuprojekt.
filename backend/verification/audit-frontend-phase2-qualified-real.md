# Real backend endpoint audit (frontend-phase2-qualified-real)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 41 | — | — | 256 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 41 | — | — | 232 | pass | pass |
| GET /health/ready | 200 | — | — | — | 39 | pass | pass |
| GET /api/v1/dashboard | 200 | 24 | — | true | 2546 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 9 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 7 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 12 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 10 | pass | pass · Real mode must ignore the valid development clock. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 5 | pass | pass · Real mode must ignore the invalid development clock. |
| GET /api/v1/demo/catalog | 404 | — | — | — | 4 | pass | pass · Demo previews require their explicit isolated runtime; real and ordinary mock servers do not expose them. |
| GET /api/v1/cities | 200 | 15 | — | — | 5 | pass | pass · Real mode must ignore development scenario empty. |
| GET /api/v1/cities | 200 | 15 | — | — | 3 | pass | pass · Real mode must ignore development scenario error-upstream. |
| GET /api/v1/cities | 200 | 15 | — | — | 4 | pass | pass · Real mode must ignore development scenario invalid. |
| GET /api/v1/capabilities?pageSize=200 | 200 | 67 | 2026-12-04T23:23:48.387Z | false | 26 | pass | pass |
| GET /api/v1/news/sources | 200 | 24 | — | — | 7 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 4 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-04T22:58:04.000Z | true | 47 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T22:58:04.000Z | true | 36 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 18 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 46 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 4 | 2026-12-05T22:45:00.000Z | false | 8 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 35 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 12 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 22 | 2026-12-04T14:30:00.000Z | false | 12 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-04 | false | 5 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 3 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-04T22:58:04.000Z | false | 100 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 282 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-04T21:09:00.000Z | false | 335 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 7 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 46 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 44 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-04 | false | 5 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 7 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-04T21:00:00.000+02:00 | false | 366 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 25 | — | true | 247 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 0 | — | false | 99 | pass | pass |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 138 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 3 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 384 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 297 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 6 | pass | pass |
| GET /api/v1/me/preferences | 200 | 24 | — | — | 16 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 24 | — | — | 34 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T22:58:04.000Z | — | 9 | pass | pass |
| DELETE /api/v1/me/saved/cmx9lekgr002oigqoq2tljdb6 | 204 | — | — | — | 12 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-04T23:23:54.189Z | — | 15 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T23:23:54.189Z | — | 5 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T23:23:54.243Z | false | 8 | pass | pass |
| PATCH /api/v1/me/notifications/cmx9m1a820001igg4bo715srd | 200 | — | 2026-12-04T23:23:54.243Z | — | 25 | pass | pass |
| DELETE /api/v1/me/alerts/cmx9m1a6k001rigesl4xadlxf | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 8 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 12 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 14 | pass | pass |
| PUT /api/v1/me/portfolio/cmx9m1cin001tiges1togigpc | 200 | — | — | — | 10 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx9m1cin001tiges1togigpc | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 10 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 4 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 10 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 307 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 23 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T23:24:00.257Z | — | 11 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T22:57:28.000Z | false | 34 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-04T23:24:01.454Z | — | 19 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T23:24:01.454Z | — | 8 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx9m1fsd001xigeseb9y9877 | 204 | — | — | — | 8 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-04T23:24:00.054Z | — | 13 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-04T23:24:00.054Z | false | 18 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 50 | — | false | 14 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 39 | pass | pass |
| GET /metrics | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 24 | 2026-12-04T22:58:04.000Z | false | 87 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 9 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 19 | 2026-12-04T18:54:13.277Z | false | 1004 | pass | pass |
| GET /api/v1/layers/natural | 200 | 12 | 2026-12-03T12:00:00.000Z | true | 2128 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 843 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 28 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 21 | 2026-12-04T17:14:47.000Z | false | 285 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 121 | 2026-12-04T00:00:00.000Z | false | 2577 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 291 | 2026-12-04T19:40:04.000Z | false | 2671 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 12 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 13 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 14 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 19 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T22:55:00.000Z | false | 126 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T22:45:00.000Z | false | 67 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 202 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 365 | pass | pass |
| GET /api/v1/countries/FI | 200 | 5 | 2026-12-04T23:15:00.000Z | true | 429 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-04T23:15:00.000Z | true | 506 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 4 | 2026-12-04T22:35:42.000Z | false | 244 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-04 | false | 10 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 15 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-05 | true | 10 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 680 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 11 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T23:10:00.000Z | false | 903 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T23:20:00.000Z | false | 204 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T01:15:00.000Z | false | 184 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-07T00:00:00.000Z | false | 203 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 8 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T21:59:58.000Z | false | 218 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 12 | 2026-12-04T21:58:15.346Z | true | 2420 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 12 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 6 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T23:00:00.000Z | true | 30 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | true | 27 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 68 | 2026-12-04T20:58:00.000Z | false | 94 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T23:20:00.000Z | false | 5 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796426400/0/0/0.png | 200 | — | — | — | 202 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T23:24:19.057Z | — | 15 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T23:24:19.057Z | false | 5 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-04T23:24:19.057Z | — | 13 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx9m1tdd0029igesb84phqc4 | 200 | — | 2026-12-04T23:24:19.057Z | — | 15 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T23:24:20.335Z | false | 5 | pass | pass |
| POST /api/v1/me/notifications/cmx9m1ucu0003igg4gf2g3grp/read | 200 | — | 2026-12-04T23:24:20.335Z | — | 16 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T23:24:20.335Z | false | 21 | pass | pass · Replay strictly after Last-Event-ID 9391 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 12 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T23:24:22.104Z | — | 15 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx9m1vpz002biges26qvuoap | 204 | — | — | — | 16 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T23:24:23.313Z | — | 25 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 12 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T23:24:25.147Z | false | 43 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-04T23:24:25.747Z | false | 33 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/7f46e46c-3fb7-40b1-8e63-c736735583d8 | 200 | 0 | 2026-12-04T23:24:25.739Z | false | 8 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/63dd9e00-8e3e-46f2-a9a3-f33634ad345f | 200 | — | 2026-12-04T23:24:25.147Z | false | 6 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 24 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/7f46e46c-3fb7-40b1-8e63-c736735583d8/switch | 409 | — | — | — | 22 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 26 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 8 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 16 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx9m1wnl002ciges5d66g8b1/home | 200 | — | 2026-12-04T23:24:25.739Z | false | 13 | pass | pass |
| POST /api/v1/devices/cmx9m1wnl002ciges5d66g8b1/home/actions | 409 | — | — | — | 21 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx9m1wnl002ciges5d66g8b1/automations/audit-missing/override | 404 | — | — | — | 8 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-04T23:24:31.214Z | false | 12 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx9m1wnl002ciges5d66g8b1/home-commands/claim | 200 | — | — | false | 20 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx9m1wnl002ciges5d66g8b1/home-commands/audit-missing/result | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/7f46e46c-3fb7-40b1-8e63-c736735583d8 | 204 | — | — | — | 11 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-04T23:24:34.256Z | false | 17 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T23:24:34.256Z | false | 5 | pass | pass |
| GET /api/v1/households/cmx9m253j002eiges9vdwf5yt | 200 | 0 | 2026-12-04T23:24:34.256Z | false | 7 | pass | pass |
| PATCH /api/v1/households/cmx9m253j002eiges9vdwf5yt | 200 | — | 2026-12-04T23:24:34.256Z | false | 32 | pass | pass |
| GET /api/v1/households/cmx9m253j002eiges9vdwf5yt/space | 200 | — | 2026-12-04T23:24:34.256Z | false | 11 | pass | pass |
| GET /api/v1/households/cmx9m253j002eiges9vdwf5yt/invites | 200 | 0 | — | false | 7 | pass | pass |
| POST /api/v1/households/cmx9m253j002eiges9vdwf5yt/invites | 503 | — | — | — | 7 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx9m253j002eiges9vdwf5yt/invites/missing | 204 | — | — | — | 11 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 6 | pass | pass |
| POST /api/v1/households/cmx9m253j002eiges9vdwf5yt/transfer | 400 | — | — | — | 9 | pass | pass |
| DELETE /api/v1/households/cmx9m253j002eiges9vdwf5yt/members/missing | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/households/cmx9m253j002eiges9vdwf5yt/lists | 201 | — | 2026-12-04T23:24:38.507Z | false | 30 | pass | pass |
| PATCH /api/v1/households/cmx9m253j002eiges9vdwf5yt/lists/cmx9m28dm002gigeshripdflj | 200 | — | 2026-12-04T23:24:38.507Z | false | 30 | pass | pass |
| POST /api/v1/households/cmx9m253j002eiges9vdwf5yt/lists/cmx9m28dm002gigeshripdflj/items | 201 | — | 2026-12-04T23:24:39.725Z | false | 28 | pass | pass |
| PATCH /api/v1/households/cmx9m253j002eiges9vdwf5yt/lists/cmx9m28dm002gigeshripdflj/items/cmx9m29bh002iiges8ecnhpmh | 200 | — | 2026-12-04T23:24:39.725Z | false | 30 | pass | pass |
| POST /api/v1/households/cmx9m253j002eiges9vdwf5yt/notes | 201 | — | 2026-12-04T23:24:40.947Z | false | 27 | pass | pass |
| PATCH /api/v1/households/cmx9m253j002eiges9vdwf5yt/notes/cmx9m2a9e002kigesg6c2i54k | 200 | — | 2026-12-04T23:24:40.947Z | false | 27 | pass | pass |
| POST /api/v1/households/cmx9m253j002eiges9vdwf5yt/reminders | 201 | — | 2026-12-04T23:24:42.175Z | false | 34 | pass | pass |
| PATCH /api/v1/households/cmx9m253j002eiges9vdwf5yt/reminders/cmx9m2b7j002migesczfg4065 | 200 | — | 2026-12-04T23:24:42.175Z | false | 29 | pass | pass |
| POST /api/v1/households/cmx9m253j002eiges9vdwf5yt/notices/missing/read | 404 | — | — | — | 8 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T23:24:43.993Z | — | 19 | pass | pass |
| PUT /api/v1/households/cmx9m253j002eiges9vdwf5yt/devices/cmx9m2cm1002niges89v2vbhd | 200 | — | 2026-12-04T23:24:34.256Z | false | 37 | pass | pass |
| GET /api/v1/devices/cmx9m2cm1002niges89v2vbhd/household | 200 | — | 2026-12-04T23:24:42.175Z | false | 13 | pass | pass |
| GET /api/v1/devices/cmx9m2cm1002niges89v2vbhd/agenda | 200 | 0 | — | false | 15 | pass | pass |
| POST /api/v1/devices/cmx9m2cm1002niges89v2vbhd/household/actions | 200 | — | — | false | 41 | pass | pass |
| DELETE /api/v1/households/cmx9m253j002eiges9vdwf5yt/devices/cmx9m2cm1002niges89v2vbhd | 204 | — | — | — | 36 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 6 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 6 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-04T23:24:47.654Z | false | 38 | pass | pass |
| DELETE /api/v1/me/parcels/f8340a23-ebd7-469d-9bb6-14178232693d | 204 | — | — | — | 24 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 10 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-04T23:24:48.905Z | false | 270 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 196 | pass | pass |
| PATCH /api/v1/me/calendars/connections/7190abd4-a9e4-4173-b3c0-945b82181fd5 | 200 | — | 2026-12-04T23:24:48.905Z | false | 36 | pass | pass |
| POST /api/v1/me/calendars/connections/7190abd4-a9e4-4173-b3c0-945b82181fd5/events | 503 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 5 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 6 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 4 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/7190abd4-a9e4-4173-b3c0-945b82181fd5 | 204 | — | — | — | 27 | pass | pass |
| DELETE /api/v1/households/cmx9m253j002eiges9vdwf5yt/lists/cmx9m28dm002gigeshripdflj/items/cmx9m29bh002iiges8ecnhpmh | 204 | — | — | — | 34 | pass | pass |
| DELETE /api/v1/households/cmx9m253j002eiges9vdwf5yt/lists/cmx9m28dm002gigeshripdflj | 204 | — | — | — | 29 | pass | pass |
| DELETE /api/v1/households/cmx9m253j002eiges9vdwf5yt/notes/cmx9m2a9e002kigesg6c2i54k | 204 | — | — | — | 27 | pass | pass |
| DELETE /api/v1/households/cmx9m253j002eiges9vdwf5yt/reminders/cmx9m2b7j002migesczfg4065 | 204 | — | — | — | 25 | pass | pass |
| DELETE /api/v1/households/cmx9m253j002eiges9vdwf5yt | 204 | — | — | — | 25 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 61 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 60 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 53 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-12 | false | 50 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12T19:00:00.000Z | false | 105 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 8 | 2026-12-04T23:05:01.018Z | false | 1284 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 125 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 17 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 4 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 4 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 5 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 6 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 14 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 13 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 0 | — | false | 21 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 12 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 9 | pass | pass |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 30 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 5 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 139 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 6 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 656 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 4 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 0 | — | false | 1418 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 1 | 2026-12-04T23:25:01.587Z | false | 22 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/d138c53b-7d8e-49c0-9593-92b15a47376b | 204 | — | — | — | 555 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-04T23:25:03.686Z | false | 19 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-04T23:25:03.686Z | false | 6 | pass | pass |
| PUT /api/v1/admin/feedback/cmx9m2rt10033igesu9hce9pw/label | 200 | — | — | false | 22 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 0 | — | false | 21 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx9m183v001pigesbn8v2lo2 | 200 | — | — | false | 14 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-fd4311a81664e6f3bb6f | 200 | 1 | 2026-12-04T23:24:57.944Z | false | 17 | pass | pass |
| PATCH /api/v1/admin/users/cmx9m2ndj0004igg4p74fjez3 | 200 | — | 2026-12-04T23:24:57.944Z | false | 23 | pass | pass |
| PATCH /api/v1/admin/users/cmx9m2ndj0004igg4p74fjez3 | 200 | — | 2026-12-04T23:24:57.944Z | false | 20 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 60 | — | false | 96 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 64 | 2026-12-04T23:24:21.553Z | false | 651 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 11 | 2026-12-04T23:22:37.025Z | false | 14 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 13 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-04T23:25:05.033Z | false | 33 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-04T23:25:06.887Z | false | 19 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 50 | 2026-12-04T23:25:06.900Z | false | 30 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx9m183v001pigesbn8v2lo2 | 200 | 23 | 2026-12-04T23:25:06.939Z | false | 24 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 23 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T23:25:07.488Z | — | 22 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 0 | — | false | 13 | pass | pass |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-04T23:25:09.330Z | false | 25 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx9m2w5t0046igeseypw3y25 | 200 | — | 2026-12-04T23:25:09.330Z | false | 21 | pass | pass |
| GET /api/v1/admin/experiments/cmx9m2w5t0046igeseypw3y25/results | 200 | 0 | 2026-12-04T23:25:09.330Z | false | 26 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 17 | pass | pass |
| POST /api/v1/me/experiments/cmx9m2w5t0046igeseypw3y25/events | 202 | — | — | false | 14 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx9m2uqn0041igesztepilz0/experiments | 200 | 0 | — | false | 21 | pass | pass |
| POST /api/v1/devices/cmx9m2uqn0041igesztepilz0/experiments/cmx9m2w5t0046igeseypw3y25/events | 202 | — | — | false | 16 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 0 | — | false | 12 | pass | pass |
| POST /api/v1/admin/releases | 201 | — | 2026-12-05T23:25:11.176Z | false | 25 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx9m2uqn0041igesztepilz0/releases?version=0.0.0-audit.probe3d8fe01ccb8a8a5f | 200 | 0 | — | false | 17 | pass | pass |
| POST /api/v1/devices/cmx9m2uqn0041igesztepilz0/releases/cmx9m2y18004digesp78elgea/seen | 404 | — | — | — | 11 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/cmx9kh4ws007oigfs2drvjnz0/translation?language=et | 200 | — | — | false | 11 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/news/translations | 200 | 1 | — | false | 9 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx9m2uqn0041igesztepilz0/translations | 200 | 1 | — | false | 26 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/cmx9l6ru900n4ig840q96avfp/briefing/audio?lang=et | 200 | — | — | false | 135 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 97 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| POST /api/v1/devices/cmx9m2uqn0041igesztepilz0/narration | 200 | — | — | false | 92 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 503 | — | — | — | 4 | pass | pass · Explicit permission/configuration guard, not a fake audio success. Binary success is separately validated with genuine self-authored test-synthesis WAVs. |
| GET /api/v1/news/stories/cmx9l6ru900n4ig840q96avfp/coverage | 200 | 2 | 2026-12-04T22:57:28.000Z | false | 28 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| POST /api/v1/devices/cmx9m2uqn0041igesztepilz0/coverage | 200 | 2 | 2026-12-04T22:57:28.000Z | false | 30 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 5 | pass | pass |
| GET /api/v1/news/stories/cmx9cchky005aigskghzfs8r4/summary | 200 | 2 | 2026-12-04T18:51:40.000Z | false | 32 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| POST /api/v1/devices/cmx9m2uqn0041igesztepilz0/story-summary | 200 | 2 | 2026-12-04T18:51:40.000Z | false | 31 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | 2026-12-04T23:06:07.629Z | false | 19 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-04T22:43:03.232Z | false | 27 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 20 | 2026-12-04T22:43:03.273Z | false | 34 | pass | pass |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-04T23:25:15.991Z | false | 19 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmx9m2uqn0041igesztepilz0/analytics-settings | 200 | — | — | false | 26 | pass | pass |
| POST /api/v1/devices/cmx9m2uqn0041igesztepilz0/analytics/events | 202 | — | — | false | 16 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx9m2uqn0041igesztepilz0/feedback | 201 | — | 2026-12-04T23:25:17.278Z | false | 102 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx9m2uqn0041igesztepilz0/feature-flags | 200 | 49 | — | false | 8 | pass | pass |
| POST /api/v1/devices/cmx9m2uqn0041igesztepilz0/heartbeat | 200 | 0 | — | — | 42 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx9m183v001pigesbn8v2lo2&paired=true&online=true | 200 | 1 | 2026-12-04T23:25:17.818Z | false | 15 | pass | pass |
| GET /api/v1/admin/devices/cmx9m2uqn0041igesztepilz0 | 200 | — | 2026-12-04T23:25:17.818Z | false | 21 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-04T23:25:18.412Z | false | 20 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx9m33630050igesatzjjuuc | 200 | — | 2026-12-04T23:25:18.412Z | false | 20 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx9m2uqn0041igesztepilz0 | 200 | 1 | 2026-12-04T23:25:18.412Z | false | 19 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmx9m33630050igesatzjjuuc | 204 | — | — | — | 18 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-04T23:25:20.224Z | false | 21 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 1 | 2026-12-04T23:25:20.224Z | false | 14 | pass | pass |
| GET /api/v1/devices/cmx9m2uqn0041igesztepilz0/broadcasts | 200 | 1 | 2026-12-04T23:25:20.224Z | false | 20 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmx9m34kf005aiges0jvcewf6 | 204 | — | — | — | 16 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx9m2ndp0005igg4ibfs2tjo | 200 | — | 2026-12-04T23:25:21.440Z | false | 38 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 1 | 2026-12-04T23:25:21.440Z | false | 19 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmx9m2ndp0005igg4ibfs2tjo | 204 | — | — | — | 20 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 3 | 2026-12-04T23:25:17.278Z | false | 21 | pass | pass |
| PATCH /api/v1/admin/feedback/cmx9m2ndv0007igg4y1yeywla | 200 | — | 2026-12-04T23:24:57.955Z | false | 17 | pass | pass |
| GET /api/v1/me/devices/cmx9m2uqn0041igesztepilz0/log-consents | 200 | 0 | — | false | 8 | pass | pass |
| POST /api/v1/me/devices/cmx9m2uqn0041igesztepilz0/log-consents | 201 | — | 2026-12-04T23:25:23.250Z | false | 14 | pass | pass |
| POST /api/v1/admin/devices/cmx9m2uqn0041igesztepilz0/log-requests | 202 | — | 2026-12-04T23:25:23.859Z | false | 25 | pass | pass |
| GET /api/v1/admin/devices/cmx9m2uqn0041igesztepilz0/log-requests | 200 | 1 | 2026-12-04T23:25:23.859Z | false | 19 | pass | pass |
| GET /api/v1/devices/cmx9m2uqn0041igesztepilz0/log-requests | 200 | 1 | 2026-12-04T23:25:23.859Z | false | 14 | pass | pass |
| POST /api/v1/devices/cmx9m2uqn0041igesztepilz0/log-requests/cmx9m37df005uigesz2rm8fv4/result | 200 | — | — | false | 17 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx9m2uqn0041igesztepilz0/log-requests/cmx9m37df005uigesz2rm8fv4 | 200 | 1 | 2026-12-04T23:25:23.859Z | false | 14 | pass | pass |
| DELETE /api/v1/me/devices/cmx9m2uqn0041igesztepilz0/log-consents/cmx9m36wh005qigesnj1fxmea | 204 | — | — | — | 44 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | true | 38 | pass | pass |
| GET /api/v1/catalog/news | 200 | 24 | — | false | 76 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 12 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 5 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 10 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 5 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 11 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 10 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 42 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 37 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 43 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 48 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 42 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 37 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 41 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 43 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 41 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-11T21:00:00.000Z | true | 87 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 47 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 44 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 6 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 15 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 495 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 16 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 17 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 17 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T23:25:34.752Z | — | 19 | pass | pass |
| GET /api/v1/devices/cmx9m3fs00063igespq3v5bpf/status | 200 | — | 2026-12-04T23:25:34.752Z | — | 7 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T23:25:34.752Z | false | 5 | pass | pass |
| PATCH /api/v1/me/devices/cmx9m3fs00063igespq3v5bpf | 200 | — | 2026-12-04T23:25:34.752Z | — | 12 | pass | pass |
| GET /api/v1/devices/cmx9m3fs00063igespq3v5bpf/display-settings | 200 | 11 | — | — | 7 | pass | pass |
| PUT /api/v1/devices/cmx9m3fs00063igespq3v5bpf/display-settings | 200 | 11 | — | — | 31 | pass | pass |
| GET /api/v1/devices/cmx9m3fs00063igespq3v5bpf/feed | 200 | 80 | 2026-12-04T23:25:37.215Z | true | 1124 | pass | pass · A qualifying display feed must contain at least one validated real-data scene. |
| POST /api/v1/devices/cmx9m3fs00063igespq3v5bpf/events | 202 | — | — | — | 59 | pass | pass |
| POST /api/v1/devices/cmx9m3fs00063igespq3v5bpf/heartbeat | 200 | 0 | — | — | 13 | pass | pass |
| GET /api/v1/admin/devices | 200 | 4 | 2026-12-04T23:25:38.939Z | false | 11 | pass | pass |
| POST /api/v1/devices/cmx9m3fs00063igespq3v5bpf/actions | 201 | — | 2026-12-04T23:25:39.540Z | — | 19 | pass | pass |
| GET /api/v1/devices/cmx9m3fs00063igespq3v5bpf/actions | 200 | 1 | 2026-12-04T23:25:39.540Z | false | 8 | pass | pass |
| POST /api/v1/devices/cmx9m3fs00063igespq3v5bpf/actions/cmx9m3jgz006uiges5hralau7/ack | 200 | — | — | — | 21 | pass | pass |
| GET /api/v1/devices/cmx9m3fs00063igespq3v5bpf/update?version=7.0.0&channel=stable | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 11 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 10 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 11 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/9JH9hGzinmyN | 302 | — | — | — | 24 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 4 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T19:00:00.000Z | false | 59 | pass | pass |
| DELETE /api/v1/me/devices/cmx9m3fs00063igespq3v5bpf | 204 | — | — | — | 26 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 14 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 5 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 15 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 309 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 368 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 379 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 5 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-04T05:30:00.000Z | false | 564 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/events | 200 | 100 | 2026-12-04T22:58:04.000Z | false | 124 | pass | pass |
| GET /api/v1/events/cmx3grrle01gpig08nphv06n5/briefing?language=et | 200 | 4 | — | false | 50 | pass | pass |
| GET /api/v1/events/cmx3grrle01gpig08nphv06n5/briefing?language=en | 200 | 4 | — | false | 63 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 79 | 2026-12-04T21:00:00.000Z | false | 13 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 131 | 2026-12-04T21:00:00.000Z | false | 226 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 22 | 2026-12-04T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 128 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 252 | 2026-12-04T14:30:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1255 | 2026-12-04T14:30:00.000Z | false | 16 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 7 | — | false | 1241 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 4 | — | false | 31 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 3 | — | false | 462 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 1 | — | false | 28 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 0 | — | false | 281 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 13 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 19 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-04T00:00:02.694Z | false | 90 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T00:42:56.120Z | false | 82 | pass | pass · Replay strictly after Last-Event-ID 5476 |

Passed 389/389. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
