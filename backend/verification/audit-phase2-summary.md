# Real backend endpoint audit (phase2-summary)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 39 | — | — | 184 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 39 | — | — | 152 | pass | pass |
| GET /health/ready | 200 | — | — | — | 38 | pass | pass |
| GET /api/v1/dashboard | 200 | 22 | — | false | 805 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 7 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 7 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 11 | pass | pass |
| GET /api/v1/news/sources | 200 | 22 | — | — | 7 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 6 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-04T08:31:29.000Z | false | 17 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-04T08:31:58.000Z | false | 24 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-10 | false | 15 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-04T21:45:00.000Z | false | 38 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 4 | 2026-12-04T22:45:00.000Z | false | 74 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 26 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 13 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 21 | 2026-12-03T14:30:00.000Z | false | 13 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-03 | false | 4 | pass | pass |
| GET /api/v1/nameday | 200 | 6 | 2026-12-04 | — | 3 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-04T08:31:29.000Z | false | 736 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 201 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-04T05:26:00.000Z | false | 295 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 4 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 29 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 31 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-03 | false | 4 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-03 | false | 6 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | — | false | 11 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 25 | — | true | 221 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 30 | — | false | 140 | pass | pass |
| GET /api/v1/calendar/today | 200 | 6 | 2026-12-24 | false | 134 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 2 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 373 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 301 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 7 | pass | pass |
| GET /api/v1/me/preferences | 200 | 22 | — | — | 28 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 22 | — | — | 30 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 12 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-04T08:31:58.000Z | — | 8 | pass | pass |
| DELETE /api/v1/me/saved/cmx8qapi4002yig1c0w1i6hqi | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-04T08:39:22.023Z | — | 14 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-04T08:39:22.023Z | — | 5 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-04T08:39:22.074Z | false | 8 | pass | pass |
| PATCH /api/v1/me/notifications/cmx8qfrh60001ig88jk3joojj | 200 | — | 2026-12-04T08:39:22.074Z | — | 23 | pass | pass |
| DELETE /api/v1/me/alerts/cmx8qfrfr000oig54uge4xsit | 204 | — | — | — | 12 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 8 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 11 | pass | pass |
| PUT /api/v1/me/portfolio/cmx8qftrk000qig54q3o39wxf | 200 | — | — | — | 15 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx8qftrk000qig54q3o39wxf | 204 | — | — | — | 16 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 12 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 6 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 10 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-11 | true | 924 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 15 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-04T08:39:28.396Z | — | 9 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-04T08:31:29.000Z | false | 24 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-04T08:39:29.611Z | — | 16 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-04T08:39:29.611Z | — | 5 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx8qfxai000uig54w1ifpcvy | 204 | — | — | — | 11 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-04T08:39:30.028Z | — | 15 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-04T08:39:30.028Z | false | 23 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 50 | — | false | 14 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 29 | pass | pass |
| GET /metrics | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 22 | 2026-12-04T08:31:58.000Z | false | 83 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 9 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 20 | 2026-12-04T06:34:55.847Z | false | 733 | pass | pass |
| GET /api/v1/layers/natural | 200 | 10 | 2026-10-30T00:00:00.000Z | true | 42 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 775 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 14 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 21 | 2026-12-04T04:38:48.000Z | false | 995 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 92 | 2026-12-04T00:00:00.000Z | false | 77 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 226 | 2026-12-04T08:23:28.000Z | false | 209 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 11 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 11 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 8 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 19 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 10 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-04T07:55:00.000Z | false | 9 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-04T07:45:00.000Z | false | 7 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 94 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 14 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-04T08:15:00.000Z | true | 252 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-04T08:29:18.000Z | true | 184 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 6 | 2026-12-04T08:29:18.000Z | false | 114 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-04 | false | 9 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 7 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-04 | true | 7 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-04 | false | 490 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-04 | false | 7 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-04T08:30:00.000Z | false | 179 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T08:30:00.000Z | false | 203 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-04T10:30:00.000Z | false | 190 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-07T00:00:00.000Z | false | 15 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 5 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T08:29:28.000Z | false | 206 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 12 | 2026-12-03T22:43:12.285Z | false | 6 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 11 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-04T08:00:00.000Z | true | 23 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-04T00:00:00.000Z | true | 19 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 68 | 2026-12-04T07:40:00.000Z | false | 1697 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-04T08:30:00.000Z | false | 4 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796373000/0/0/0.png | 200 | — | — | — | 201 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T08:39:37.283Z | — | 15 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-04T08:39:37.283Z | false | 4 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-04T08:39:37.283Z | — | 14 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx8qg37n0014ig54m69colo9 | 200 | — | 2026-12-04T08:39:37.283Z | — | 20 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-04T08:39:38.554Z | false | 17 | pass | pass |
| POST /api/v1/me/notifications/cmx8qg46x0003ig883wln97vk/read | 200 | — | 2026-12-04T08:39:38.554Z | — | 18 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T08:39:38.554Z | false | 20 | pass | pass · Replay strictly after Last-Event-ID 6272 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-04T08:39:40.299Z | — | 17 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx8qg5jf0016ig54ovz9ubgp | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 17 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T08:39:41.519Z | — | 29 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 9 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-04T08:39:43.358Z | false | 47 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-04T08:39:43.951Z | false | 33 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/fd71ced2-42dc-4934-bb30-d16e5b21e783 | 200 | 0 | 2026-12-04T08:39:43.942Z | false | 5 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/d3088e20-2628-4c2a-a967-5ca53fec6993 | 200 | — | 2026-12-04T08:39:43.358Z | false | 4 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 27 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/fd71ced2-42dc-4934-bb30-d16e5b21e783/switch | 409 | — | — | — | 21 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 24 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 18 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 3 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx8qg6hb0017ig5428qx84d2/home | 200 | — | 2026-12-04T08:39:43.942Z | false | 11 | pass | pass |
| POST /api/v1/devices/cmx8qg6hb0017ig5428qx84d2/home/actions | 409 | — | — | — | 25 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx8qg6hb0017ig5428qx84d2/automations/audit-missing/override | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-04T08:39:49.385Z | false | 12 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx8qg6hb0017ig5428qx84d2/home-commands/claim | 200 | — | — | false | 23 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx8qg6hb0017ig5428qx84d2/home-commands/audit-missing/result | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/fd71ced2-42dc-4934-bb30-d16e5b21e783 | 204 | — | — | — | 14 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 13 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-04T08:39:52.407Z | false | 19 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-04T08:39:52.407Z | false | 5 | pass | pass |
| GET /api/v1/households/cmx8qgevr0019ig54avnztfuo | 200 | 0 | 2026-12-04T08:39:52.407Z | false | 7 | pass | pass |
| PATCH /api/v1/households/cmx8qgevr0019ig54avnztfuo | 200 | — | 2026-12-04T08:39:52.407Z | false | 30 | pass | pass |
| GET /api/v1/households/cmx8qgevr0019ig54avnztfuo/space | 200 | — | 2026-12-04T08:39:52.407Z | false | 8 | pass | pass |
| GET /api/v1/households/cmx8qgevr0019ig54avnztfuo/invites | 200 | 0 | — | false | 5 | pass | pass |
| POST /api/v1/households/cmx8qgevr0019ig54avnztfuo/invites | 503 | — | — | — | 5 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx8qgevr0019ig54avnztfuo/invites/missing | 204 | — | — | — | 11 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 6 | pass | pass |
| POST /api/v1/households/cmx8qgevr0019ig54avnztfuo/transfer | 400 | — | — | — | 83 | pass | pass |
| DELETE /api/v1/households/cmx8qgevr0019ig54avnztfuo/members/missing | 404 | — | — | — | 10 | pass | pass |
| POST /api/v1/households/cmx8qgevr0019ig54avnztfuo/lists | 201 | — | 2026-12-04T08:39:56.634Z | false | 41 | pass | pass |
| PATCH /api/v1/households/cmx8qgevr0019ig54avnztfuo/lists/cmx8qgi55001big547j8gior3 | 200 | — | 2026-12-04T08:39:56.634Z | false | 29 | pass | pass |
| POST /api/v1/households/cmx8qgevr0019ig54avnztfuo/lists/cmx8qgi55001big547j8gior3/items | 201 | — | 2026-12-04T08:39:57.837Z | false | 33 | pass | pass |
| PATCH /api/v1/households/cmx8qgevr0019ig54avnztfuo/lists/cmx8qgi55001big547j8gior3/items/cmx8qgj2l001dig54ckkjlt4y | 200 | — | 2026-12-04T08:39:57.837Z | false | 32 | pass | pass |
| POST /api/v1/households/cmx8qgevr0019ig54avnztfuo/notes | 201 | — | 2026-12-04T08:39:59.043Z | false | 34 | pass | pass |
| PATCH /api/v1/households/cmx8qgevr0019ig54avnztfuo/notes/cmx8qgk03001fig54stosd2hf | 200 | — | 2026-12-04T08:39:59.043Z | false | 34 | pass | pass |
| POST /api/v1/households/cmx8qgevr0019ig54avnztfuo/reminders | 201 | — | 2026-12-04T08:40:00.249Z | false | 583 | pass | pass |
| PATCH /api/v1/households/cmx8qgevr0019ig54avnztfuo/reminders/cmx8qgkxk001hig54t9nt5m5e | 200 | — | 2026-12-04T08:40:00.249Z | false | 53 | pass | pass |
| POST /api/v1/households/cmx8qgevr0019ig54avnztfuo/notices/missing/read | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T08:40:02.055Z | — | 75 | pass | pass |
| PUT /api/v1/households/cmx8qgevr0019ig54avnztfuo/devices/cmx8qgmbr001iig541uwxv0zw | 200 | — | 2026-12-04T08:39:52.407Z | false | 128 | pass | pass |
| GET /api/v1/devices/cmx8qgmbr001iig541uwxv0zw/household | 200 | — | 2026-12-04T08:40:00.249Z | false | 33 | pass | pass |
| GET /api/v1/devices/cmx8qgmbr001iig541uwxv0zw/agenda | 200 | 0 | — | false | 16 | pass | pass |
| POST /api/v1/devices/cmx8qgmbr001iig541uwxv0zw/household/actions | 200 | — | — | false | 340 | pass | pass |
| DELETE /api/v1/households/cmx8qgevr0019ig54avnztfuo/devices/cmx8qgmbr001iig541uwxv0zw | 204 | — | — | — | 623 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 6 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-04T08:40:06.104Z | false | 402 | pass | pass |
| DELETE /api/v1/me/parcels/2b5cea9a-f580-42e6-8ddf-18452f1886c3 | 204 | — | — | — | 66 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 55 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-04T08:40:07.060Z | false | 438 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 241 | pass | pass |
| PATCH /api/v1/me/calendars/connections/69dddada-4914-4fc3-a90c-69d138ea32cf | 200 | — | 2026-12-04T08:40:07.060Z | false | 145 | pass | pass |
| POST /api/v1/me/calendars/connections/69dddada-4914-4fc3-a90c-69d138ea32cf/events | 503 | — | — | — | 6 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 5 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 8 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 4 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 4 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/69dddada-4914-4fc3-a90c-69d138ea32cf | 204 | — | — | — | 56 | pass | pass |
| DELETE /api/v1/households/cmx8qgevr0019ig54avnztfuo/lists/cmx8qgi55001big547j8gior3/items/cmx8qgj2l001dig54ckkjlt4y | 204 | — | — | — | 26 | pass | pass |
| DELETE /api/v1/households/cmx8qgevr0019ig54avnztfuo/lists/cmx8qgi55001big547j8gior3 | 204 | — | — | — | 31 | pass | pass |
| DELETE /api/v1/households/cmx8qgevr0019ig54avnztfuo/notes/cmx8qgk03001fig54stosd2hf | 204 | — | — | — | 25 | pass | pass |
| DELETE /api/v1/households/cmx8qgevr0019ig54avnztfuo/reminders/cmx8qgkxk001hig54t9nt5m5e | 204 | — | — | — | 32 | pass | pass |
| DELETE /api/v1/households/cmx8qgevr0019ig54avnztfuo | 204 | — | — | — | 31 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-11T21:00:00.000Z | true | 51 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-11 | true | 61 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-11 | true | 50 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | 7 | 2026-12-11 | true | 42 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-11 | true | 90 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 8 | 2026-12-04T08:05:02.074Z | false | 1180 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 5 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 10 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 47 | — | false | 5 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 5 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 15 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 17 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 0 | — | false | 21 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 8 | pass | pass |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 34 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 4 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 40 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 3 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 36 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 4 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 0 | — | false | 24 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 1 | 2026-12-04T08:40:18.827Z | false | 28 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/a03a8369-8048-42c4-ab17-dc37c25b9975 | 204 | — | — | — | 20 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-04T08:40:20.649Z | false | 20 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-04T08:40:20.649Z | false | 5 | pass | pass |
| PUT /api/v1/admin/feedback/cmx8qh0o9001yig54aeykly7q/label | 200 | — | — | false | 24 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmx8qfpc7000mig54mgjikkfu | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-7bd4af216b1e44efe971 | 200 | 1 | 2026-12-04T08:40:15.814Z | false | 14 | pass | pass |
| PATCH /api/v1/admin/users/cmx8qgwxy0004ig88vmcbr3iq | 200 | — | 2026-12-04T08:40:15.814Z | false | 22 | pass | pass |
| PATCH /api/v1/admin/users/cmx8qgwxy0004ig88vmcbr3iq | 200 | — | 2026-12-04T08:40:15.814Z | false | 24 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 58 | — | false | 95 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 62 | 2026-12-04T08:40:11.663Z | false | 340 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 6 | 2026-12-04T08:35:53.528Z | false | 16 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 12 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 37 | 2026-12-04T08:40:20.009Z | false | 28 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-04T08:40:23.681Z | false | 25 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 21 | 2026-12-04T08:40:23.693Z | false | 26 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmx8qfpc7000mig54mgjikkfu | 200 | 23 | 2026-12-04T08:40:23.729Z | false | 23 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 47 | — | false | 24 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T08:40:24.277Z | — | 21 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 0 | — | false | 9 | pass | pass |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-04T08:40:26.101Z | false | 33 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmx8qh4vp0031ig549hvz89hr | 200 | — | 2026-12-04T08:40:26.101Z | false | 24 | pass | pass |
| GET /api/v1/admin/experiments/cmx8qh4vp0031ig549hvz89hr/results | 200 | 0 | 2026-12-04T08:40:26.101Z | false | 28 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 16 | pass | pass |
| POST /api/v1/me/experiments/cmx8qh4vp0031ig549hvz89hr/events | 202 | — | — | false | 12 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmx8qh3h1002wig54cy048c4f/experiments | 200 | 0 | — | false | 17 | pass | pass |
| POST /api/v1/devices/cmx8qh3h1002wig54cy048c4f/experiments/cmx8qh4vp0031ig549hvz89hr/events | 202 | — | — | false | 18 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 0 | — | false | 10 | pass | pass |
| POST /api/v1/admin/releases | 201 | — | 2026-12-05T08:40:27.939Z | false | 28 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmx8qh3h1002wig54cy048c4f/releases?version=0.0.0-audit.probec5eb5280d1c7e027 | 200 | 0 | — | false | 21 | pass | pass |
| POST /api/v1/devices/cmx8qh3h1002wig54cy048c4f/releases/cmx8qh6qw0038ig547426pdlv/seen | 404 | — | — | — | 15 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/cmx8qbggn002gig7wrd768fb6/translation?language=et | 200 | — | — | false | 12 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/news/translations | 200 | 1 | — | false | 8 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmx8qh3h1002wig54cy048c4f/translations | 200 | 1 | — | false | 29 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/cmx8qaqnf002zig1cjwqemn1u/briefing/audio?lang=et | 200 | — | — | false | 105 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 22 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| POST /api/v1/devices/cmx8qh3h1002wig54cy048c4f/narration | 200 | — | — | false | 48 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 503 | — | — | — | 6 | pass | pass · Explicit permission/configuration guard, not a fake audio success. Binary success is separately validated with genuine self-authored test-synthesis WAVs. |
| GET /api/v1/news/stories/cmx8qaqnf002zig1cjwqemn1u/coverage | 200 | 2 | 2026-12-03T12:47:07.000Z | false | 50 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| POST /api/v1/devices/cmx8qh3h1002wig54cy048c4f/coverage | 200 | 2 | 2026-12-03T12:47:07.000Z | false | 44 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 5 | pass | pass |
| GET /api/v1/news/stories/cmx8q4aby00dqigz09mtp7sx1/summary | 200 | 2 | 2026-12-04T08:29:18.000Z | false | 55 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| POST /api/v1/devices/cmx8qh3h1002wig54cy048c4f/story-summary | 200 | 2 | 2026-12-04T08:29:18.000Z | false | 55 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/devices/cmx8qh3h1002wig54cy048c4f/analytics-settings | 200 | — | — | false | 8 | pass | pass |
| POST /api/v1/devices/cmx8qh3h1002wig54cy048c4f/analytics/events | 202 | — | — | false | 13 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmx8qh3h1002wig54cy048c4f/feedback | 201 | — | 2026-12-04T08:40:34.458Z | false | 19 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmx8qh3h1002wig54cy048c4f/feature-flags | 200 | 47 | — | false | 7 | pass | pass |
| POST /api/v1/devices/cmx8qh3h1002wig54cy048c4f/heartbeat | 200 | 0 | — | — | 15 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmx8qfpc7000mig54mgjikkfu&paired=true&online=true | 200 | 1 | 2026-12-04T08:40:35.052Z | false | 14 | pass | pass |
| GET /api/v1/admin/devices/cmx8qh3h1002wig54cy048c4f | 200 | — | 2026-12-04T08:40:35.052Z | false | 17 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-04T08:40:35.676Z | false | 26 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmx8qhc9n003iig54xn8fh6d6 | 200 | — | 2026-12-04T08:40:35.676Z | false | 22 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmx8qh3h1002wig54cy048c4f | 200 | 1 | 2026-12-04T08:40:35.676Z | false | 15 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmx8qhc9n003iig54xn8fh6d6 | 204 | — | — | — | 22 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-04T08:40:37.488Z | false | 29 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 1 | 2026-12-04T08:40:37.488Z | false | 16 | pass | pass |
| GET /api/v1/devices/cmx8qh3h1002wig54cy048c4f/broadcasts | 200 | 1 | 2026-12-04T08:40:37.488Z | false | 17 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmx8qhdo0003sig54hfz83eqn | 204 | — | — | — | 19 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmx8qgwy30005ig88e0ofzx19 | 200 | — | 2026-12-04T08:40:38.696Z | false | 37 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 1 | 2026-12-04T08:40:38.696Z | false | 22 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmx8qgwy30005ig88e0ofzx19 | 204 | — | — | — | 20 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 3 | 2026-12-04T08:40:34.458Z | false | 19 | pass | pass |
| PATCH /api/v1/admin/feedback/cmx8qgwy80007ig88xrxeg3js | 200 | — | 2026-12-04T08:40:15.824Z | false | 19 | pass | pass |
| GET /api/v1/me/devices/cmx8qh3h1002wig54cy048c4f/log-consents | 200 | 0 | — | false | 9 | pass | pass |
| POST /api/v1/me/devices/cmx8qh3h1002wig54cy048c4f/log-consents | 201 | — | 2026-12-04T08:40:40.499Z | false | 18 | pass | pass |
| POST /api/v1/admin/devices/cmx8qh3h1002wig54cy048c4f/log-requests | 202 | — | 2026-12-04T08:40:41.118Z | false | 30 | pass | pass |
| GET /api/v1/admin/devices/cmx8qh3h1002wig54cy048c4f/log-requests | 200 | 1 | 2026-12-04T08:40:41.118Z | false | 13 | pass | pass |
| GET /api/v1/devices/cmx8qh3h1002wig54cy048c4f/log-requests | 200 | 1 | 2026-12-04T08:40:41.118Z | false | 10 | pass | pass |
| POST /api/v1/devices/cmx8qh3h1002wig54cy048c4f/log-requests/cmx8qhggt004cig54o91h8yan/result | 200 | — | — | false | 25 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmx8qh3h1002wig54cy048c4f/log-requests/cmx8qhggt004cig54o91h8yan | 200 | 1 | 2026-12-04T08:40:41.118Z | false | 15 | pass | pass |
| DELETE /api/v1/me/devices/cmx8qh3h1002wig54cy048c4f/log-consents/cmx8qhfzm0048ig54489j46aa | 204 | — | — | — | 12 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-11 | true | 27 | pass | pass |
| GET /api/v1/catalog/news | 200 | 22 | — | false | 50 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 10 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 4 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 7 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 4 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 9 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 8 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 42 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 39 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 43 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 61 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 43 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 42 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 53 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 41 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 39 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-10T21:00:00.000Z | true | 64 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 36 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 43 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 5 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 16 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 364 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 7 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 14 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 14 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 16 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-04T08:40:52.001Z | — | 23 | pass | pass |
| GET /api/v1/devices/cmx8qhov5004lig5434nwuzc7/status | 200 | — | 2026-12-04T08:40:52.001Z | — | 9 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-04T08:40:52.001Z | false | 5 | pass | pass |
| PATCH /api/v1/me/devices/cmx8qhov5004lig5434nwuzc7 | 200 | — | 2026-12-04T08:40:52.001Z | — | 13 | pass | pass |
| GET /api/v1/devices/cmx8qhov5004lig5434nwuzc7/display-settings | 200 | 11 | — | — | 6 | pass | pass |
| PUT /api/v1/devices/cmx8qhov5004lig5434nwuzc7/display-settings | 200 | 11 | — | — | 34 | pass | pass |
| GET /api/v1/devices/cmx8qhov5004lig5434nwuzc7/feed | 200 | 80 | 2026-12-04T08:40:54.461Z | true | 3112 | pass | pass |
| POST /api/v1/devices/cmx8qhov5004lig5434nwuzc7/events | 202 | — | — | — | 44 | pass | pass |
| POST /api/v1/devices/cmx8qhov5004lig5434nwuzc7/heartbeat | 200 | 0 | — | — | 14 | pass | pass |
| GET /api/v1/admin/devices | 200 | 3 | 2026-12-04T08:40:58.182Z | false | 12 | pass | pass |
| POST /api/v1/devices/cmx8qhov5004lig5434nwuzc7/actions | 201 | — | 2026-12-04T08:40:58.786Z | — | 20 | pass | pass |
| GET /api/v1/devices/cmx8qhov5004lig5434nwuzc7/actions | 200 | 1 | 2026-12-04T08:40:58.786Z | false | 6 | pass | pass |
| POST /api/v1/devices/cmx8qhov5004lig5434nwuzc7/actions/cmx8qhu3m005eig546zysugc2/ack | 200 | — | — | — | 13 | pass | pass |
| GET /api/v1/devices/cmx8qhov5004lig5434nwuzc7/update?version=7.0.0&channel=stable | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 12 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 11 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 117 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/-HQeoprHfgHu | 302 | — | — | — | 27 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 3 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-04T08:41:00.592Z | true | 52 | pass | pass |
| DELETE /api/v1/me/devices/cmx8qhov5004lig5434nwuzc7 | 204 | — | — | — | 53 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 13 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 5 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 14 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 314 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 293 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 311 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 3 | pass | pass |
| GET /api/openapi.json | 200 | — | — | — | 108 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/events | 200 | 100 | 2026-12-04T08:31:29.000Z | false | 1771 | pass | pass |
| GET /api/v1/events/cmx882pgp002migdw6msgms9n/briefing?language=et | 200 | 5 | — | false | 110 | pass | pass |
| GET /api/v1/events/cmx882pgp002migdw6msgms9n/briefing?language=en | 200 | 5 | — | false | 99 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 79 | 2026-12-03T21:00:00.000Z | false | 198 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 120 | 2026-12-03T21:00:00.000Z | false | 203 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 21 | 2026-12-03T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 127 | 2026-12-03T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 251 | 2026-12-03T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1254 | 2026-12-03T14:30:00.000Z | false | 15 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 7 | — | true | 3466 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 4 | — | false | 885 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 3 | — | false | 197 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 3 | — | false | 26 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 0 | — | false | 237 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-03T14:30:00.000Z | false | 11 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 16 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-03T19:05:29.000Z | false | 39 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-03T19:05:30.000Z | false | 49 | pass | pass · Replay strictly after Last-Event-ID 4659 |

Passed 378/378. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
