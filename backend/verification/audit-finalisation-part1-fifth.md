# Real backend endpoint audit (finalisation-part1-fifth)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | 41 | — | — | 208 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/health | 200 | 41 | — | — | 110 | pass | pass |
| GET /health/ready | 200 | — | — | — | 40 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 336 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 300 | pass | pass |
| GET /api/v1/dashboard | 200 | 21 | — | true | 884 | pass | pass |
| GET /api/v1/map/basemap | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/map/style.json | 200 | 3 | — | — | 10 | pass | pass |
| GET /api/v1/map/world.pmtiles | 200 | — | — | — | 10 | pass | pass |
| GET /api/v1/map/tiles/0/0/0.mvt | 200 | — | — | — | 7 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 11 | pass | pass · Real mode must ignore the valid development clock. |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 7 | pass | pass · Real mode must ignore the invalid development clock. |
| GET /api/v1/demo/catalog | 404 | — | — | — | 5 | pass | pass · Demo previews require their explicit isolated runtime; real and ordinary mock servers do not expose them. |
| GET /api/v1/cities | 200 | 15 | — | — | 6 | pass | pass · Real mode must ignore development scenario empty. |
| GET /api/v1/cities | 200 | 15 | — | — | 4 | pass | pass · Real mode must ignore development scenario error-upstream. |
| GET /api/v1/cities | 200 | 15 | — | — | 4 | pass | pass · Real mode must ignore development scenario invalid. |
| GET /api/v1/capabilities?pageSize=200 | 200 | 70 | 2026-12-05T06:07:02.123Z | false | 18 | pass | pass |
| GET /api/v1/settings/schema | 200 | 16 | 2026-12-05T06:04:23.337Z | false | 25 | pass | pass |
| GET /api/v1/i18n/et | 200 | 829 | 2026-12-05T06:04:23.415Z | false | 10 | pass | pass |
| GET /api/v1/news/sources | 200 | 21 | — | — | 5 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 4 | pass | pass |
| GET /api/v1/catalog/i18n?language=en | 200 | 829 | — | false | 6 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-05T05:45:00.000Z | true | 18 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-05T05:45:00.000Z | true | 29 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-11 | false | 13 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-05T21:45:00.000Z | false | 34 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 4 | 2026-12-05T22:45:00.000Z | false | 10 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 27 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 10 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 20 | 2026-12-03T14:30:00.000Z | false | 9 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-04 | false | 5 | pass | pass |
| GET /api/v1/nameday | 200 | 2 | 2026-12-05 | — | 4 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-05T05:28:55.000Z | false | 83 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 209 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-05T06:07:15.937Z | false | 324 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 6 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 31 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 35 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-04 | false | 7 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-04 | false | 8 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-05T21:00:00.000+02:00 | false | 13 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 25 | — | true | 247 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 22 | — | false | 129 | pass | pass |
| GET /api/v1/calendar/today | 200 | 2 | 2026-12-24 | false | 44 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 4 | pass | pass |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T06:07:16.779Z | false | 9 | pass | pass |
| GET /api/v1/admin/client-errors | 200 | 1 | 2026-12-05T06:07:16.788Z | false | 10 | pass | pass |
| GET /api/v1/me/activity?limit=20 | 200 | 0 | 2026-12-05T06:07:16.804Z | false | 16 | pass | pass |
| GET /api/v1/me/preferences | 200 | 21 | — | — | 14 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 21 | — | — | 20 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 6 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-05T05:45:00.000Z | — | 5 | pass | pass |
| DELETE /api/v1/me/saved/cmx9zsilj002ligywzk0hr4cl | 204 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-05T06:07:19.201Z | — | 6 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-05T06:07:19.201Z | — | 4 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-05T06:07:19.247Z | false | 5 | pass | pass |
| PATCH /api/v1/me/notifications/cmxa0g2xa0001igqwyaozmmvc | 200 | — | 2026-12-05T06:07:19.247Z | — | 13 | pass | pass |
| DELETE /api/v1/me/alerts/cmxa0g2w100bbigm4xjlajmq7 | 204 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 4 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 9 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 11 | pass | pass |
| PUT /api/v1/me/portfolio/cmxa0g58500beigm4dmi4dyj1 | 200 | — | — | — | 7 | pass | pass |
| DELETE /api/v1/me/portfolio/cmxa0g58500beigm4dmi4dyj1 | 204 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 6 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 4 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 5 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-12 | false | 198 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 9 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-05T06:07:25.263Z | — | 8 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-05T05:40:00.000Z | false | 20 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-05T06:07:26.483Z | — | 19 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-05T06:07:26.483Z | — | 4 | pass | pass |
| DELETE /api/v1/me/news-filters/cmxa0g8ib00bjigm468b2fsrz | 204 | — | — | — | 4 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-05T06:07:25.027Z | — | 9 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-05T06:07:25.027Z | false | 10 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 50 | — | false | 8 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 34 | pass | pass |
| GET /metrics | 200 | — | — | — | 7 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 24 | 2026-12-05T05:45:00.000Z | false | 35 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 8 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 20 | 2026-12-05T03:36:38.309Z | false | 53 | pass | pass |
| GET /api/v1/layers/natural | 200 | 12 | 2026-12-03T12:00:00.000Z | true | 35 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | true | 1223 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 11 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 19 | 2026-12-04T22:26:01.000Z | false | 52 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 63 | 2026-12-05T00:00:00.000Z | false | 69 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 225 | 2026-12-05T05:38:23.000Z | false | 1648 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 11 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 10 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 11 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-05T04:55:00.000Z | false | 71 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-05T04:45:00.000Z | false | 56 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 153 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/countries/FI | 200 | 5 | 2026-12-05T06:00:00.000Z | true | 120 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-05T06:00:00.000Z | true | 181 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-05T05:28:55.000Z | false | 69 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-05 | false | 7 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 6 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 0 | 2026-12-05 | true | 6 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-05 | false | 453 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-05 | false | 7 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-05T05:50:00.000Z | false | 9 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T06:00:00.000Z | false | 183 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-05T08:00:00.000Z | false | 14 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-08T00:00:00.000Z | false | 14 | pass | pass |
| GET /api/v1/calendar/holidays?language=en | 200 | — | 2026-12-26 | false | 7 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-04T21:59:58.000Z | false | 8 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 12 | 2026-12-05T02:58:36.708Z | false | 6 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 8 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-05T06:00:00.000Z | true | 27 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-05T00:00:00.000Z | true | 24 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 68 | 2026-12-05T05:28:55.000Z | false | 81 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-05T06:00:00.000Z | false | 5 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796450400/0/0/0.png | 200 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T06:07:31.909Z | — | 13 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-05T06:07:31.909Z | false | 7 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-05T06:07:31.909Z | — | 11 | pass | pass |
| PUT /api/v1/me/alert-rules/cmxa0gcp100bvigm4pyzs3ksq | 200 | — | 2026-12-05T06:07:31.909Z | — | 7 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-05T06:07:33.163Z | false | 8 | pass | pass |
| POST /api/v1/me/notifications/cmxa0gdnv0003igqwhy7cly08/read | 200 | — | 2026-12-05T06:07:33.163Z | — | 8 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-05T06:07:33.163Z | false | 13 | pass | pass · Replay strictly after Last-Event-ID 9721 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 7 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-05T06:07:34.942Z | — | 9 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmxa0gf1a00bxigm4vg90c5k3 | 204 | — | — | — | 7 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 8 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 9 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T06:07:36.153Z | — | 11 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 3 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 6 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-05T06:07:37.992Z | false | 21 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-05T06:07:38.605Z | false | 17 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/41f27d2b-1da9-4be5-b72c-aeb9ee69033a | 200 | 0 | 2026-12-05T06:07:38.600Z | false | 5 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/f64cd59f-a5f6-4c0f-883d-edd7651e27e3 | 200 | — | 2026-12-05T06:07:37.992Z | false | 4 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 11 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/41f27d2b-1da9-4be5-b72c-aeb9ee69033a/switch | 409 | — | — | — | 9 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 9 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 3 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 8 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 3 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 3 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmxa0gfyw00bzigm4nzblessn/home | 200 | — | 2026-12-05T06:07:38.600Z | false | 19 | pass | pass |
| POST /api/v1/devices/cmxa0gfyw00bzigm4nzblessn/home/actions | 409 | — | — | — | 11 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmxa0gfyw00bzigm4nzblessn/automations/audit-missing/override | 404 | — | — | — | 6 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-05T06:07:44.054Z | false | 9 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmxa0gfyw00bzigm4nzblessn/home-commands/claim | 200 | — | — | false | 13 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmxa0gfyw00bzigm4nzblessn/home-commands/audit-missing/result | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/41f27d2b-1da9-4be5-b72c-aeb9ee69033a | 204 | — | — | — | 8 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 7 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-05T06:07:47.074Z | false | 10 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-05T06:07:47.074Z | false | 6 | pass | pass |
| GET /api/v1/households/cmxa0goe900c3igm4qfqvcg2n | 200 | 0 | 2026-12-05T06:07:47.074Z | false | 6 | pass | pass |
| PATCH /api/v1/households/cmxa0goe900c3igm4qfqvcg2n | 200 | — | 2026-12-05T06:07:47.074Z | false | 21 | pass | pass |
| GET /api/v1/households/cmxa0goe900c3igm4qfqvcg2n/space | 200 | — | 2026-12-05T06:07:47.074Z | false | 8 | pass | pass |
| GET /api/v1/households/cmxa0goe900c3igm4qfqvcg2n/invites | 200 | 0 | — | false | 7 | pass | pass |
| POST /api/v1/households/cmxa0goe900c3igm4qfqvcg2n/invites | 503 | — | — | — | 5 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmxa0goe900c3igm4qfqvcg2n/invites/missing | 204 | — | — | — | 8 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 5 | pass | pass |
| POST /api/v1/households/cmxa0goe900c3igm4qfqvcg2n/transfer | 400 | — | — | — | 9 | pass | pass |
| DELETE /api/v1/households/cmxa0goe900c3igm4qfqvcg2n/members/missing | 404 | — | — | — | 7 | pass | pass |
| POST /api/v1/households/cmxa0goe900c3igm4qfqvcg2n/lists | 201 | — | 2026-12-05T06:07:51.328Z | false | 19 | pass | pass |
| PATCH /api/v1/households/cmxa0goe900c3igm4qfqvcg2n/lists/cmxa0grof00c6igm4k4uhetlk | 200 | — | 2026-12-05T06:07:51.328Z | false | 15 | pass | pass |
| POST /api/v1/households/cmxa0goe900c3igm4qfqvcg2n/lists/cmxa0grof00c6igm4k4uhetlk/items | 201 | — | 2026-12-05T06:07:52.543Z | false | 16 | pass | pass |
| PATCH /api/v1/households/cmxa0goe900c3igm4qfqvcg2n/lists/cmxa0grof00c6igm4k4uhetlk/items/cmxa0gsm700c8igm4f5y4wjls | 200 | — | 2026-12-05T06:07:52.543Z | false | 23 | pass | pass |
| POST /api/v1/households/cmxa0goe900c3igm4qfqvcg2n/notes | 201 | — | 2026-12-05T06:07:53.764Z | false | 20 | pass | pass |
| PATCH /api/v1/households/cmxa0goe900c3igm4qfqvcg2n/notes/cmxa0gtk300caigm44iebx0eo | 200 | — | 2026-12-05T06:07:53.764Z | false | 17 | pass | pass |
| POST /api/v1/households/cmxa0goe900c3igm4qfqvcg2n/reminders | 201 | — | 2026-12-05T06:07:54.989Z | false | 17 | pass | pass |
| PATCH /api/v1/households/cmxa0goe900c3igm4qfqvcg2n/reminders/cmxa0gui500ccigm41uce4049 | 200 | — | 2026-12-05T06:07:54.989Z | false | 17 | pass | pass |
| POST /api/v1/households/cmxa0goe900c3igm4qfqvcg2n/notices/missing/read | 404 | — | — | — | 6 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 6 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 6 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T06:07:56.816Z | — | 8 | pass | pass |
| PUT /api/v1/households/cmxa0goe900c3igm4qfqvcg2n/devices/cmxa0gvww00ceigm4ted02qcu | 200 | — | 2026-12-05T06:07:47.074Z | false | 14 | pass | pass |
| GET /api/v1/devices/cmxa0gvww00ceigm4ted02qcu/household | 200 | — | 2026-12-05T06:07:54.989Z | false | 10 | pass | pass |
| GET /api/v1/devices/cmxa0gvww00ceigm4ted02qcu/agenda | 200 | 0 | — | false | 12 | pass | pass |
| POST /api/v1/devices/cmxa0gvww00ceigm4ted02qcu/household/actions | 200 | — | — | false | 22 | pass | pass |
| DELETE /api/v1/households/cmxa0goe900c3igm4qfqvcg2n/devices/cmxa0gvww00ceigm4ted02qcu | 204 | — | — | — | 17 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 6 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-05T06:08:00.465Z | false | 21 | pass | pass |
| DELETE /api/v1/me/parcels/1653b854-1ea0-498e-bbac-afc798622716 | 204 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 8 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-05T06:08:01.740Z | false | 237 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 150 | pass | pass |
| PATCH /api/v1/me/calendars/connections/51fb68f7-0525-4109-bbd7-1bb1ca08407e | 200 | — | 2026-12-05T06:08:01.740Z | false | 14 | pass | pass |
| POST /api/v1/me/calendars/connections/51fb68f7-0525-4109-bbd7-1bb1ca08407e/events | 503 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 4 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 6 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 4 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/51fb68f7-0525-4109-bbd7-1bb1ca08407e | 204 | — | — | — | 14 | pass | pass |
| DELETE /api/v1/households/cmxa0goe900c3igm4qfqvcg2n/lists/cmxa0grof00c6igm4k4uhetlk/items/cmxa0gsm700c8igm4f5y4wjls | 204 | — | — | — | 14 | pass | pass |
| DELETE /api/v1/households/cmxa0goe900c3igm4qfqvcg2n/lists/cmxa0grof00c6igm4k4uhetlk | 204 | — | — | — | 11 | pass | pass |
| DELETE /api/v1/households/cmxa0goe900c3igm4qfqvcg2n/notes/cmxa0gtk300caigm44iebx0eo | 204 | — | — | — | 16 | pass | pass |
| DELETE /api/v1/households/cmxa0goe900c3igm4qfqvcg2n/reminders/cmxa0gui500ccigm41uce4049 | 204 | — | — | — | 19 | pass | pass |
| DELETE /api/v1/households/cmxa0goe900c3igm4qfqvcg2n | 204 | — | — | — | 15 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-12T21:00:00.000Z | false | 51 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | 7 | 2026-12-12 | false | 57 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 48 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | 7 | 2026-12-12 | false | 57 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-12T19:00:00.000Z | false | 109 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 8 | 2026-12-05T06:05:00.208Z | false | 1353 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 5 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 3 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 4 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/me/admin-access | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/feature-flags | 200 | 49 | — | false | 5 | pass | pass |
| GET /api/v1/me/analytics-settings | 200 | — | — | false | 5 | pass | pass |
| PUT /api/v1/me/analytics-settings | 200 | — | — | false | 7 | pass | pass |
| POST /api/v1/analytics/events | 202 | — | — | false | 16 | pass | pass · Authenticated consent-off probe; no production analytics counters or batch ledger are written. |
| GET /api/v1/admin/analytics | 200 | 0 | — | true | 15 | pass | pass |
| GET /api/v1/me/email-settings | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/me/push-settings | 200 | — | — | false | 9 | pass | pass |
| PUT /api/v1/me/push-settings | 200 | — | — | false | 19 | pass | pass |
| GET /api/v1/me/push-subscriptions | 200 | 0 | — | false | 4 | pass | pass |
| PUT /api/v1/me/email-settings | 200 | — | — | false | 29 | pass | pass |
| GET /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 5 | pass | pass |
| POST /api/v1/email/unsubscribe?token=[redacted] | 200 | — | — | false | 25 | pass | pass |
| POST /api/v1/email/bounces | 503 | — | — | — | 4 | pass | pass · Unknown-delivery bounce probe; no real recipient is suppressed or contacted. |
| GET /api/v1/admin/email/deliveries | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/admin/email/suppressions | 200 | 1 | 2026-12-05T06:08:13.685Z | false | 8 | pass | pass |
| DELETE /api/v1/admin/email/suppressions/066f97f2-43f0-4630-a32a-5b1630f4e819 | 204 | — | — | — | 6 | pass | pass |
| POST /api/v1/me/feedback | 201 | — | 2026-12-05T06:08:15.495Z | false | 10 | pass | pass |
| GET /api/v1/me/feedback | 200 | 2 | 2026-12-05T06:08:15.495Z | false | 4 | pass | pass |
| PUT /api/v1/admin/feedback/cmxa0habq00d9igm43bz6g50m/label | 200 | — | — | false | 11 | pass | pass · Idempotent clear only; no production classifier example is created. |
| GET /api/v1/admin/classifier-examples | 200 | 0 | — | false | 6 | pass | pass |
| GET /api/v1/admin/feature-flags/evaluate?key=[redacted]&userId=cmxa0fyqe00b3igm4at3pz1q4 | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/admin/users?search=admin-audit-target-04fd3ce2352276741d3c | 200 | 1 | 2026-12-05T06:08:10.669Z | false | 8 | pass | pass |
| PATCH /api/v1/admin/users/cmxa0h6lo0004igqwy27grdlq | 200 | — | 2026-12-05T06:08:10.669Z | false | 12 | pass | pass |
| PATCH /api/v1/admin/users/cmxa0h6lo0004igqwy27grdlq | 200 | — | 2026-12-05T06:08:10.669Z | false | 13 | pass | pass |
| GET /api/v1/admin/data-sources | 200 | 60 | — | false | 58 | pass | pass |
| GET /api/v1/admin/data-quality | 200 | 64 | 2026-12-05T06:07:31.670Z | false | 715 | pass | pass |
| GET /api/v1/admin/data-quality/alerts | 200 | 15 | 2026-12-05T06:04:06.398Z | false | 8 | pass | pass |
| POST /api/v1/admin/data-quality/alerts/audit-missing-quality/ack | 404 | — | — | — | 8 | pass | pass · Missing incident guard; the audit does not acknowledge a real operational alert. Success/idempotence are exercised in isolated integration tests. |
| GET /api/v1/admin/job-catalog | 200 | 39 | 2026-12-05T06:08:15.028Z | false | 24 | pass | pass |
| POST /api/v1/admin/jobs/currency/runs | 202 | — | 2026-12-05T06:08:18.724Z | false | 13 | pass | pass · Durable safe ingestion request; its outcome is recorded asynchronously. |
| GET /api/v1/admin/job-requests | 200 | 5 | 2026-12-05T06:08:18.728Z | false | 9 | pass | pass |
| GET /api/v1/admin/audit-log?actorId=cmxa0fyqe00b3igm4at3pz1q4 | 200 | 24 | 2026-12-05T06:08:18.745Z | false | 16 | pass | pass |
| GET /api/v1/admin/feature-flags/catalog | 200 | 49 | — | false | 8 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 8 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 9 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T06:08:19.323Z | — | 11 | pass | pass |
| GET /api/v1/admin/experiments | 200 | 0 | — | false | 7 | pass | pass |
| POST /api/v1/admin/experiments | 201 | — | 2026-12-05T06:08:21.145Z | false | 16 | pass | pass · Temporary draft only; no real experiment is launched. |
| PATCH /api/v1/admin/experiments/cmxa0heoo00edigm4wvoexo3f | 200 | — | 2026-12-05T06:08:21.145Z | false | 18 | pass | pass |
| GET /api/v1/admin/experiments/cmxa0heoo00edigm4wvoexo3f/results | 200 | 0 | 2026-12-05T06:08:21.145Z | false | 19 | pass | pass |
| GET /api/v1/me/experiments | 200 | 0 | — | false | 12 | pass | pass |
| POST /api/v1/me/experiments/cmxa0heoo00edigm4wvoexo3f/events | 202 | — | — | false | 10 | pass | pass · Consent off; validated ignored receipt, no production counting. |
| GET /api/v1/devices/cmxa0hda300e7igm4rcz7tal9/experiments | 200 | 0 | — | false | 14 | pass | pass |
| POST /api/v1/devices/cmxa0hda300e7igm4rcz7tal9/experiments/cmxa0heoo00edigm4wvoexo3f/events | 202 | — | — | false | 10 | pass | pass · Virtual display, consent off; no production exposure. |
| GET /api/v1/releases?channel=stable&limit=20 | 200 | 0 | — | false | 9 | pass | pass |
| POST /api/v1/admin/releases | 201 | — | 2026-12-06T06:08:22.991Z | false | 15 | pass | pass · Future temporary notes only; no public publication, OTA artifact or fleet message. |
| GET /api/v1/devices/cmxa0hda300e7igm4rcz7tal9/releases?version=0.0.0-audit.probe93acc12b8e66193c | 200 | 0 | — | false | 11 | pass | pass |
| POST /api/v1/devices/cmxa0hda300e7igm4rcz7tal9/releases/cmxa0hgkd00ekigm4fes322bt/seen | 404 | — | — | — | 10 | pass | pass · Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases. |
| GET /api/v1/news/cmx9zsilj002ligywzk0hr4cl/translation?language=et | 200 | — | — | false | 10 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/news/translations | 200 | 1 | — | false | 8 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| POST /api/v1/devices/cmxa0hda300e7igm4rcz7tal9/translations | 200 | 1 | — | false | 17 | pass | pass · Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases. |
| GET /api/v1/events/cmx9uu14p00e5ig2s7pq2bppu/briefing/audio?lang=et | 200 | — | — | false | 100 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/me/digest/today/audio?lang=et | 200 | — | — | false | 74 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| POST /api/v1/devices/cmxa0hda300e7igm4rcz7tal9/narration | 200 | — | — | false | 107 | pass | pass · Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases. |
| GET /api/v1/narration/audio/0000000000000000000000000000000000000000000000000000000000000000 | 503 | — | — | — | 4 | pass | pass · Explicit permission/configuration guard, not a fake audio success. Binary success is separately validated with genuine self-authored test-synthesis WAVs. |
| GET /api/v1/news/stories/cmx9ze176001eigycicvgbrux/coverage | 200 | 2 | 2026-12-04T17:17:58.000Z | false | 24 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| POST /api/v1/devices/cmxa0hda300e7igm4rcz7tal9/coverage | 200 | 2 | 2026-12-04T17:17:58.000Z | false | 22 | pass | pass · Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls. |
| GET /api/v1/reference/coverage-regions | 200 | 250 | — | false | 6 | pass | pass |
| GET /api/v1/news/stories/cmx9qurnn003digr47mnszja1/summary | 200 | 2 | 2026-12-05T02:04:44.000Z | false | 28 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| POST /api/v1/devices/cmxa0hda300e7igm4rcz7tal9/story-summary | 200 | 2 | 2026-12-05T02:04:44.000Z | false | 25 | pass | pass · Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid. |
| GET /api/v1/reference/official-sources | 200 | 4 | 2026-12-05T05:48:54.281Z | false | 13 | pass | pass · Verified publisher/RSS metadata and current stored operational status; PPA/Rescue remain explicitly RSS_NOT_VERIFIED. No article-body scraping or emergency-service claim. |
| GET /api/v1/admin/classifiers/status | 200 | 2 | 2026-12-05T06:05:44.971Z | false | 15 | pass | pass · Reviewed-feedback scope; insufficient real labels remain unavailable, never invented accuracy. |
| GET /api/v1/admin/classifiers/accuracy?limit=20 | 200 | 20 | 2026-12-05T06:05:44.989Z | false | 18 | pass | pass |
| POST /api/v1/admin/classifiers/retrain | 202 | — | 2026-12-05T06:08:27.826Z | false | 13 | pass | pass · Audited evaluation only; never activates a classifier or sends a notification. |
| GET /api/v1/devices/cmxa0hda300e7igm4rcz7tal9/analytics-settings | 200 | — | — | false | 10 | pass | pass |
| POST /api/v1/devices/cmxa0hda300e7igm4rcz7tal9/analytics/events | 202 | — | — | false | 14 | pass | pass · Virtual device consent-off probe; no production analytics are collected. |
| POST /api/v1/devices/cmxa0hda300e7igm4rcz7tal9/feedback | 201 | — | 2026-12-05T06:08:29.055Z | false | 22 | pass | pass · Virtual device report; removed with its temporary audit owner. |
| GET /api/v1/devices/cmxa0hda300e7igm4rcz7tal9/feature-flags | 200 | 49 | — | false | 11 | pass | pass |
| POST /api/v1/devices/cmxa0hda300e7igm4rcz7tal9/heartbeat | 200 | 0 | — | — | 14 | pass | pass |
| GET /api/v1/admin/devices?ownerId=cmxa0fyqe00b3igm4at3pz1q4&paired=true&online=true | 200 | 1 | 2026-12-05T06:08:29.650Z | false | 10 | pass | pass |
| GET /api/v1/admin/devices/cmxa0hda300e7igm4rcz7tal9 | 200 | — | 2026-12-05T06:08:29.650Z | false | 16 | pass | pass |
| POST /api/v1/admin/feature-flags | 201 | — | 2026-12-05T06:08:30.256Z | false | 12 | pass | pass |
| PUT /api/v1/admin/feature-flags/cmxa0hlps00faigm44425qnjj | 200 | — | 2026-12-05T06:08:30.256Z | false | 12 | pass | pass |
| GET /api/v1/admin/feature-flags?scopeType=device&scopeId=cmxa0hda300e7igm4rcz7tal9 | 200 | 1 | 2026-12-05T06:08:30.256Z | false | 6 | pass | pass |
| DELETE /api/v1/admin/feature-flags/cmxa0hlps00faigm44425qnjj | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/admin/broadcasts | 201 | — | 2026-12-05T06:08:32.063Z | false | 13 | pass | pass · Targets only this disposable virtual device; no fleet message. |
| GET /api/v1/admin/broadcasts | 200 | 1 | 2026-12-05T06:08:32.063Z | false | 8 | pass | pass |
| GET /api/v1/devices/cmxa0hda300e7igm4rcz7tal9/broadcasts | 200 | 1 | 2026-12-05T06:08:32.063Z | false | 8 | pass | pass |
| DELETE /api/v1/admin/broadcasts/cmxa0hn3z00fkigm4eyjfg3k5 | 204 | — | — | — | 14 | pass | pass |
| PUT /api/v1/admin/curated-stories/cmxa0h6lq0005igqwvwj7tq4z | 200 | — | 2026-12-05T06:08:33.275Z | false | 18 | pass | pass |
| GET /api/v1/admin/curated-stories | 200 | 1 | 2026-12-05T06:08:33.275Z | false | 8 | pass | pass |
| DELETE /api/v1/admin/curated-stories/cmxa0h6lq0005igqwvwj7tq4z | 204 | — | — | — | 23 | pass | pass |
| GET /api/v1/admin/feedback | 200 | 3 | 2026-12-05T06:08:29.055Z | false | 8 | pass | pass |
| PATCH /api/v1/admin/feedback/cmxa0h6ls0007igqw17gcoeho | 200 | — | 2026-12-05T06:08:10.672Z | false | 9 | pass | pass |
| GET /api/v1/me/devices/cmxa0hda300e7igm4rcz7tal9/log-consents | 200 | 0 | — | false | 5 | pass | pass |
| POST /api/v1/me/devices/cmxa0hda300e7igm4rcz7tal9/log-consents | 201 | — | 2026-12-05T06:08:35.105Z | false | 11 | pass | pass |
| POST /api/v1/admin/devices/cmxa0hda300e7igm4rcz7tal9/log-requests | 202 | — | 2026-12-05T06:08:35.708Z | false | 13 | pass | pass |
| GET /api/v1/admin/devices/cmxa0hda300e7igm4rcz7tal9/log-requests | 200 | 1 | 2026-12-05T06:08:35.708Z | false | 7 | pass | pass |
| GET /api/v1/devices/cmxa0hda300e7igm4rcz7tal9/log-requests | 200 | 1 | 2026-12-05T06:08:35.708Z | false | 7 | pass | pass |
| POST /api/v1/devices/cmxa0hda300e7igm4rcz7tal9/log-requests/cmxa0hpx700g5igm4x89hyg2j/result | 200 | — | — | false | 10 | pass | pass · Virtual agent protocol probe; no physical hardware or raw logs. |
| GET /api/v1/admin/devices/cmxa0hda300e7igm4rcz7tal9/log-requests/cmxa0hpx700g5igm4x89hyg2j | 200 | 1 | 2026-12-05T06:08:35.708Z | false | 7 | pass | pass |
| DELETE /api/v1/me/devices/cmxa0hda300e7igm4rcz7tal9/log-consents/cmxa0hpgh00g1igm4tg4k3eqz | 204 | — | — | — | 7 | pass | pass |
| GET /api/v1/public/intro | 200 | 3 | — | — | 3 | pass | pass |
| GET /api/v1/me/admin-mode | 200 | — | — | false | 5 | pass | pass |
| PUT /api/v1/me/admin-mode | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/admin/stats/users | 403 | — | — | — | 3 | pass | pass |
| PUT /api/v1/me/admin-mode | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/onboarding/questions | 200 | — | — | false | 12 | pass | pass |
| PUT /api/v1/onboarding/answers/name | 200 | — | 2026-12-05T06:08:38.748Z | false | 44 | pass | pass |
| POST /api/v1/onboarding/address | 200 | 5 | 2026-12-05T06:08:38.748Z | false | 114 | pass | pass |
| GET /api/v1/me/loan | 200 | — | — | false | 5 | pass | pass |
| PUT /api/v1/me/loan | 200 | — | — | false | 9 | pass | pass |
| POST /api/v1/me/usage | 202 | — | — | — | 6 | pass | pass |
| GET /api/v1/admin/stats/users | 200 | — | 2026-12-05 | false | 14 | pass | pass |
| GET /api/v1/admin/stats/onboarding | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/admin/stats/usage | 200 | 1 | — | false | 7 | pass | pass |
| GET /api/v1/admin/stats/devices | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/admin/stats/system | 200 | 38 | — | false | 21 | pass | pass |
| GET /api/openapi.json | 200 | — | 2026-12-05T05:00:00.000Z | false | 500 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 2 | pass | pass |
| GET /api/v1/events | 200 | 100 | 2026-12-05T05:28:55.000Z | false | 119 | pass | pass |
| GET /api/v1/events/cmx7xd3lx001jig4c2wfpv325/briefing?language=et | 200 | 5 | — | false | 66 | pass | pass |
| GET /api/v1/events/cmx7xd3lx001jig4c2wfpv325/briefing?language=en | 200 | 5 | — | false | 59 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 79 | 2026-12-04T21:00:00.000Z | false | 176 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 131 | 2026-12-04T21:00:00.000Z | false | 190 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 21 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 127 | 2026-12-04T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 251 | 2026-12-04T14:30:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1255 | 2026-12-04T14:30:00.000Z | false | 16 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 7 | — | false | 1298 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 4 | — | false | 863 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 3 | — | false | 380 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 1 | — | false | 19 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 0 | — | false | 242 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 11 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-04T14:30:00.000Z | false | 12 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 484 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-04T07:40:08.976Z | false | 81 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-04T07:40:08.978Z | false | 100 | pass | pass · Replay strictly after Last-Event-ID 6204 |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-12 | true | 42 | pass | pass |
| GET /api/v1/catalog/news | 200 | 21 | — | false | 52 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 9 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 4 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | true | 9 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 5 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 7 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 8 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 31 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 32 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 29 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 36 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 29 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 40 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 27 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 28 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 29 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-11T21:00:00.000Z | true | 94 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 18 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 5 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 10 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 394 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 9 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 9 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 10 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 7 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 8 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-05T06:08:54.542Z | — | 10 | pass | pass |
| POST /api/v1/me/images | 201 | — | 2026-12-05T06:08:56.375Z | false | 24 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/me/images | 200 | 1 | 2026-12-05T06:08:56.385Z | false | 10 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| PATCH /api/v1/me/images/cda250ef-d209-4ccc-b5e3-c452c18911c5 | 200 | — | 2026-12-05T06:08:56.978Z | false | 10 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/me/images/cda250ef-d209-4ccc-b5e3-c452c18911c5/url | 200 | — | 2026-12-05T06:08:56.978Z | false | 18 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=cda250ef-d209-4ccc-b5e3-c452c18911c5&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | — | — | 14 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img/info?assetId=cda250ef-d209-4ccc-b5e3-c452c18911c5&token=[redacted]&w=64&fit=inside&format=webp | 200 | — | 2026-12-05T06:08:56.978Z | false | 12 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/me/images/cda250ef-d209-4ccc-b5e3-c452c18911c5/url | 200 | — | 2026-12-05T06:08:56.978Z | false | 24 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/img?assetId=cda250ef-d209-4ccc-b5e3-c452c18911c5&token=[redacted]&w=64&fit=inside&format=avif | 200 | — | — | — | 20 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| GET /api/v1/devices/cmxa0i4ge00gvigm46g7vnc64/images | 200 | 1 | 2026-12-05T06:08:58.228Z | false | 9 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/devices/cmxa0i4ge00gvigm46g7vnc64/images/cda250ef-d209-4ccc-b5e3-c452c18911c5/url | 200 | — | 2026-12-05T06:08:56.978Z | false | 23 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| DELETE /api/v1/me/images/cda250ef-d209-4ccc-b5e3-c452c18911c5 | 204 | — | — | — | 13 | pass | pass · Temporary audit-owner geometric image; removed before completion. |
| POST /api/v1/client-errors | 202 | — | 2026-12-05T06:09:00.010Z | false | 18 | pass | pass |
| GET /api/v1/devices/cmxa0i4ge00gvigm46g7vnc64/status | 200 | — | 2026-12-05T06:08:54.542Z | — | 13 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-05T06:08:54.542Z | false | 8 | pass | pass |
| PATCH /api/v1/me/devices/cmxa0i4ge00gvigm46g7vnc64 | 200 | — | 2026-12-05T06:08:54.542Z | — | 7 | pass | pass |
| GET /api/v1/devices/cmxa0i4ge00gvigm46g7vnc64/display-settings | 200 | 11 | — | — | 5 | pass | pass |
| PUT /api/v1/devices/cmxa0i4ge00gvigm46g7vnc64/display-settings | 200 | 11 | — | — | 16 | pass | pass |
| GET /api/v1/devices/cmxa0i4ge00gvigm46g7vnc64/feed | 200 | 80 | 2026-12-05T06:09:01.235Z | true | 1021 | pass | pass · A qualifying display feed must contain at least one validated real-data scene. |
| POST /api/v1/devices/cmxa0i4ge00gvigm46g7vnc64/events | 202 | — | — | — | 46 | pass | pass |
| POST /api/v1/devices/cmxa0i4ge00gvigm46g7vnc64/heartbeat | 200 | 0 | — | — | 12 | pass | pass |
| GET /api/v1/admin/devices | 200 | 4 | 2026-12-05T06:09:02.867Z | false | 7 | pass | pass |
| POST /api/v1/devices/cmxa0i4ge00gvigm46g7vnc64/actions | 201 | — | 2026-12-05T06:09:03.472Z | — | 10 | pass | pass |
| GET /api/v1/devices/cmxa0i4ge00gvigm46g7vnc64/actions | 200 | 1 | 2026-12-05T06:09:03.472Z | false | 9 | pass | pass |
| POST /api/v1/devices/cmxa0i4ge00gvigm46g7vnc64/actions/cmxa0ibcg00hrigm44hzok38h/ack | 200 | — | — | — | 8 | pass | pass |
| GET /api/v1/devices/cmxa0i4ge00gvigm46g7vnc64/update?version=7.0.0&channel=stable | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 6 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 6 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 6 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/V-Fhk5z88Dgv | 302 | — | — | — | 18 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 4 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-05T19:00:00.000Z | false | 44 | pass | pass |
| DELETE /api/v1/me/devices/cmxa0i4ge00gvigm46g7vnc64 | 204 | — | — | — | 14 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 9 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 4 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 10 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 336 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 316 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 355 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 6 | pass | pass |

Passed 422/422. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
