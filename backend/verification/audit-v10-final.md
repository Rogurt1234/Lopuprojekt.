# Real backend endpoint audit (v10-final)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | — | — | — | 32 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/dashboard | 200 | 22 | — | — | 8 | pass | pass |
| GET /api/v1/news/sources | 200 | 22 | — | — | 5 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 4 | pass | pass |
| GET /api/v1/catalog/i18n?language=ru | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-01T21:03:42.000Z | true | 669 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-02T05:43:08.000Z | true | 15 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-08 | false | 420 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-02T21:45:00.000Z | false | 125 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 4 | 2026-12-02T22:45:00.000Z | false | 71 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 26 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 391 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 4 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 21 | 2026-12-01T14:30:00.000Z | false | 183 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-01 | false | 1334 | pass | pass |
| GET /api/v1/nameday | 200 | 3 | 2026-12-02 | — | 3 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-01T21:03:42.000Z | false | 824 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 108 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-01T16:40:00.000Z | false | 324 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 5 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 29 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 28 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-01 | false | 4 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 21 | 2026-12-01 | false | 7711 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-02T05:00:00.000+02:00 | false | 368 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 25 | — | true | 223 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 30 | — | false | 154 | pass | pass |
| GET /api/v1/calendar/today | 200 | 3 | 2026-12-24 | false | 115 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 2 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 341 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 300 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/me/preferences | 200 | 22 | — | — | 19 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 22 | — | — | 30 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 14 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-02T05:43:08.000Z | — | 11 | pass | pass |
| DELETE /api/v1/me/saved/cmx5pv5r404wiig4gpcei1j3v | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-02T06:02:57.302Z | — | 12 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-02T06:02:57.302Z | — | 4 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-02T06:02:57.346Z | false | 6 | pass | pass |
| PATCH /api/v1/me/notifications/cmx5pywua0001igmcruhe28uu | 200 | — | 2026-12-02T06:02:57.346Z | — | 20 | pass | pass |
| DELETE /api/v1/me/alerts/cmx5pywt2005kigt8negdgxz1 | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 7 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 3 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 20 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 11 | pass | pass |
| PUT /api/v1/me/portfolio/cmx5pyz50005migt818baaka1 | 200 | — | — | — | 224 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx5pyz50005migt818baaka1 | 204 | — | — | — | 51 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 11 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 4 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 18 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-08 | true | 1105 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 16 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-02T06:03:03.878Z | — | 9 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-02T05:39:15.000Z | false | 26 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-02T06:03:05.089Z | — | 15 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-02T06:03:05.089Z | — | 4 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx5pz2td005qigt871n4htus | 204 | — | — | — | 8 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-02T06:03:05.012Z | — | 7 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-02T06:03:05.012Z | false | 9 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 50 | — | false | 6 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 2 | pass | pass |
| GET /metrics | 200 | — | — | — | 6 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 22 | 2026-12-02T05:43:08.000Z | true | 67 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | false | 6 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 19 | 2026-12-02T03:18:47.226Z | false | 711 | pass | pass |
| GET /api/v1/layers/natural | 200 | 10 | 2026-10-30T00:00:00.000Z | false | 36 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 0 | — | false | 85 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 17 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 21 | 2026-12-01T19:00:00.000Z | false | 587 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 23 | 2026-12-02T00:00:00.000Z | false | 33 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 212 | 2026-12-02T05:39:49.000Z | false | 194 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 10 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 10 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 13 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 9 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-02T04:55:00.000Z | false | 110 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-02T04:45:00.000Z | false | 195 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 96 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 12 | pass | pass |
| GET /api/v1/countries/FI | 200 | 2 | 2026-12-02T06:00:00.000Z | true | 300 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-02T06:00:00.000Z | true | 368 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-02T05:15:54.000Z | true | 80 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-02 | false | 14979 | pass | pass |
| GET /api/v1/transport/status | 200 | — | — | true | 7 | pass | pass |
| GET /api/v1/transport/ferries | 200 | 40 | 2026-12-02 | true | 11 | pass | pass |
| GET /api/v1/transport/airport?direction=departures | 200 | — | 2026-12-02 | false | 572 | pass | pass |
| GET /api/v1/transport/airport?direction=arrivals | 200 | — | 2026-12-02 | false | 6 | pass | pass |
| GET /api/v1/transport/roads | 200 | — | 2026-12-02T05:50:00.000Z | false | 213 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-02T06:00:00.000Z | false | 201 | pass | pass |
| GET /api/v1/weather/nowcast | 200 | — | 2026-12-02T08:00:00.000Z | false | 260 | pass | pass |
| GET /api/v1/weather/nature | 200 | — | 2026-12-05T00:00:00.000Z | false | 243 | pass | pass |
| GET /api/v1/calendar/holidays?language=ru | 200 | — | 2026-12-26 | false | 5 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-02T05:53:19.000Z | false | 563 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 12 | 2026-12-02T05:49:48.896Z | false | 3201 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 504 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 572 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-02T06:00:00.000Z | false | 67 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-02T00:00:00.000Z | false | 16 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 62 | 2026-12-01T21:03:42.000Z | true | 5873 | pass | pass |
| GET /api/v1/weather/radar | 200 | — | 2026-12-02T06:00:00.000Z | false | 4 | pass | pass |
| GET /api/v1/weather/radar/tiles/1796191200/0/0/0.png | 200 | — | — | — | 173 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-02T06:03:36.155Z | — | 13 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-02T06:03:36.155Z | false | 4 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-02T06:03:36.155Z | — | 14 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx5pzqsa005uigt8vod750gd | 200 | — | 2026-12-02T06:03:36.155Z | — | 12 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-02T06:03:37.416Z | false | 4 | pass | pass |
| POST /api/v1/me/notifications/cmx5pzrrb0003igmceujj3nvg/read | 200 | — | 2026-12-02T06:03:37.416Z | — | 18 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-02T06:03:37.416Z | false | 19 | pass | pass · Replay strictly after Last-Event-ID 4017 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 12 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-02T06:03:39.172Z | — | 13 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx5pzt44005wigt8hdfmfv3z | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 13 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 16 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-02T06:03:40.380Z | — | 23 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 3 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 3 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 7 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-02T06:03:42.204Z | false | 35 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-02T06:03:42.809Z | false | 33 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/6fbcd7b7-fa36-4e4f-9d92-8b631bdfd800 | 200 | 0 | 2026-12-02T06:03:42.800Z | false | 5 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/ba212971-7d23-4fd3-b366-270de8a682a6 | 200 | — | 2026-12-02T06:03:42.204Z | false | 4 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 19 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/6fbcd7b7-fa36-4e4f-9d92-8b631bdfd800/switch | 409 | — | — | — | 20 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 17 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 3 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 15 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 3 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx5pzu1o005xigt85ioxonsm/home | 200 | — | 2026-12-02T06:03:42.800Z | false | 8 | pass | pass |
| POST /api/v1/devices/cmx5pzu1o005xigt85ioxonsm/home/actions | 409 | — | — | — | 25 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx5pzu1o005xigt85ioxonsm/automations/audit-missing/override | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-02T06:03:48.228Z | false | 13 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx5pzu1o005xigt85ioxonsm/home-commands/claim | 200 | — | — | false | 20 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx5pzu1o005xigt85ioxonsm/home-commands/audit-missing/result | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/6fbcd7b7-fa36-4e4f-9d92-8b631bdfd800 | 204 | — | — | — | 10 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-02T06:03:51.253Z | false | 14 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-02T06:03:51.253Z | false | 5 | pass | pass |
| GET /api/v1/households/cmx5q02fo005zigt87ugqfow6 | 200 | 0 | 2026-12-02T06:03:51.253Z | false | 6 | pass | pass |
| PATCH /api/v1/households/cmx5q02fo005zigt87ugqfow6 | 200 | — | 2026-12-02T06:03:51.253Z | false | 26 | pass | pass |
| GET /api/v1/households/cmx5q02fo005zigt87ugqfow6/space | 200 | — | 2026-12-02T06:03:51.253Z | false | 8 | pass | pass |
| GET /api/v1/households/cmx5q02fo005zigt87ugqfow6/invites | 200 | 0 | — | false | 4 | pass | pass |
| POST /api/v1/households/cmx5q02fo005zigt87ugqfow6/invites | 503 | — | — | — | 4 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx5q02fo005zigt87ugqfow6/invites/missing | 204 | — | — | — | 13 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 4 | pass | pass |
| POST /api/v1/households/cmx5q02fo005zigt87ugqfow6/transfer | 400 | — | — | — | 8 | pass | pass |
| DELETE /api/v1/households/cmx5q02fo005zigt87ugqfow6/members/missing | 404 | — | — | — | 8 | pass | pass |
| POST /api/v1/households/cmx5q02fo005zigt87ugqfow6/lists | 201 | — | 2026-12-02T06:03:55.491Z | false | 33 | pass | pass |
| PATCH /api/v1/households/cmx5q02fo005zigt87ugqfow6/lists/cmx5q05pe0061igt8yhina4ip | 200 | — | 2026-12-02T06:03:55.491Z | false | 25 | pass | pass |
| POST /api/v1/households/cmx5q02fo005zigt87ugqfow6/lists/cmx5q05pe0061igt8yhina4ip/items | 201 | — | 2026-12-02T06:03:56.704Z | false | 30 | pass | pass |
| PATCH /api/v1/households/cmx5q02fo005zigt87ugqfow6/lists/cmx5q05pe0061igt8yhina4ip/items/cmx5q06n30063igt8xnzx4gxa | 200 | — | 2026-12-02T06:03:56.704Z | false | 27 | pass | pass |
| POST /api/v1/households/cmx5q02fo005zigt87ugqfow6/notes | 201 | — | 2026-12-02T06:03:57.919Z | false | 26 | pass | pass |
| PATCH /api/v1/households/cmx5q02fo005zigt87ugqfow6/notes/cmx5q07kv0065igt8nact86fm | 200 | — | 2026-12-02T06:03:57.919Z | false | 31 | pass | pass |
| POST /api/v1/households/cmx5q02fo005zigt87ugqfow6/reminders | 201 | — | 2026-12-02T06:03:59.138Z | false | 32 | pass | pass |
| PATCH /api/v1/households/cmx5q02fo005zigt87ugqfow6/reminders/cmx5q08ip0067igt8hsldaza8 | 200 | — | 2026-12-02T06:03:59.138Z | false | 28 | pass | pass |
| POST /api/v1/households/cmx5q02fo005zigt87ugqfow6/notices/missing/read | 404 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 42 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-02T06:04:00.993Z | — | 18 | pass | pass |
| PUT /api/v1/households/cmx5q02fo005zigt87ugqfow6/devices/cmx5q09y90068igt8kxgx4rzq | 200 | — | 2026-12-02T06:03:51.253Z | false | 33 | pass | pass |
| GET /api/v1/devices/cmx5q09y90068igt8kxgx4rzq/household | 200 | — | 2026-12-02T06:03:59.138Z | false | 11 | pass | pass |
| GET /api/v1/devices/cmx5q09y90068igt8kxgx4rzq/agenda | 200 | 0 | — | false | 13 | pass | pass |
| POST /api/v1/devices/cmx5q09y90068igt8kxgx4rzq/household/actions | 200 | — | — | false | 35 | pass | pass |
| DELETE /api/v1/households/cmx5q02fo005zigt87ugqfow6/devices/cmx5q09y90068igt8kxgx4rzq | 204 | — | — | — | 30 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 4 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 4 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-02T06:04:04.613Z | false | 34 | pass | pass |
| DELETE /api/v1/me/parcels/6878485b-00db-4edb-bb8a-f0b02caf216c | 204 | — | — | — | 23 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 8 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-02T06:04:05.897Z | false | 438 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 346 | pass | pass |
| PATCH /api/v1/me/calendars/connections/afac2b8b-4899-4b8d-b3e9-2311257087ef | 200 | — | 2026-12-02T06:04:05.897Z | false | 45 | pass | pass |
| POST /api/v1/me/calendars/connections/afac2b8b-4899-4b8d-b3e9-2311257087ef/events | 503 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 4 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 4 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 4 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/afac2b8b-4899-4b8d-b3e9-2311257087ef | 204 | — | — | — | 25 | pass | pass |
| DELETE /api/v1/households/cmx5q02fo005zigt87ugqfow6/lists/cmx5q05pe0061igt8yhina4ip/items/cmx5q06n30063igt8xnzx4gxa | 204 | — | — | — | 24 | pass | pass |
| DELETE /api/v1/households/cmx5q02fo005zigt87ugqfow6/lists/cmx5q05pe0061igt8yhina4ip | 204 | — | — | — | 25 | pass | pass |
| DELETE /api/v1/households/cmx5q02fo005zigt87ugqfow6/notes/cmx5q07kv0065igt8nact86fm | 204 | — | — | — | 23 | pass | pass |
| DELETE /api/v1/households/cmx5q02fo005zigt87ugqfow6/reminders/cmx5q08ip0067igt8hsldaza8 | 204 | — | — | — | 30 | pass | pass |
| DELETE /api/v1/households/cmx5q02fo005zigt87ugqfow6 | 204 | — | — | — | 23 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-08T21:00:00.000Z | true | 46 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 8 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | — | 2026-12-08 | true | 41 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | — | 2026-12-08 | true | 47 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | — | 2026-12-08 | true | 41 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-08 | true | 94 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 8 | 2026-12-01T21:05:01.555Z | false | 1301 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 6 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 4 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 3 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-08T21:00:00.000Z | true | 32 | pass | pass |
| GET /api/v1/catalog/news | 200 | 22 | — | false | 36 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 10 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 4 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 5 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 4 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 7 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 48 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 39 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 33 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 39 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 44 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 36 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 37 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 41 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 39 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 42 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-08T21:00:00.000Z | true | 57 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 34 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 32 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 5 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 14 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 391 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 7 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 6 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 6 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-02T06:04:24.583Z | — | 18 | pass | pass |
| GET /api/v1/devices/cmx5q0s5i006digt86wkzizol/status | 200 | — | 2026-12-02T06:04:24.583Z | — | 6 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-02T06:04:24.583Z | false | 4 | pass | pass |
| PATCH /api/v1/me/devices/cmx5q0s5i006digt86wkzizol | 200 | — | 2026-12-02T06:04:24.583Z | — | 11 | pass | pass |
| GET /api/v1/devices/cmx5q0s5i006digt86wkzizol/display-settings | 200 | 11 | — | — | 5 | pass | pass |
| PUT /api/v1/devices/cmx5q0s5i006digt86wkzizol/display-settings | 200 | 11 | — | — | 27 | pass | pass |
| GET /api/v1/devices/cmx5q0s5i006digt86wkzizol/feed | 200 | 80 | 2026-12-02T06:04:27.053Z | true | 3475 | pass | pass |
| POST /api/v1/devices/cmx5q0s5i006digt86wkzizol/events | 202 | — | — | — | 50 | pass | pass |
| POST /api/v1/devices/cmx5q0s5i006digt86wkzizol/heartbeat | 200 | 0 | — | — | 13 | pass | pass |
| GET /api/v1/admin/devices | 200 | 1 | 2026-12-02T06:04:31.129Z | false | 5 | pass | pass |
| POST /api/v1/devices/cmx5q0s5i006digt86wkzizol/actions | 201 | — | 2026-12-02T06:04:31.731Z | — | 14 | pass | pass |
| GET /api/v1/devices/cmx5q0s5i006digt86wkzizol/actions | 200 | 1 | 2026-12-02T06:04:31.731Z | false | 6 | pass | pass |
| POST /api/v1/devices/cmx5q0s5i006digt86wkzizol/actions/cmx5q0xo2006qigt8fkrg2fjj/ack | 200 | — | — | — | 14 | pass | pass |
| GET /api/v1/devices/cmx5q0s5i006digt86wkzizol/update?version=7.0.0&channel=stable | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 5 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 4 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 5 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/8JOa_C-A7f8s | 302 | — | — | — | 26 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 7 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-02T06:04:31.731Z | true | 54 | pass | pass |
| DELETE /api/v1/me/devices/cmx5q0s5i006digt86wkzizol | 204 | — | — | — | 23 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 18 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 5 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 304 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 287 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 296 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 3 | pass | pass |
| GET /api/openapi.json | 200 | — | — | — | 78 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/events | 200 | 90 | 2026-12-01T21:03:42.000Z | true | 1469 | pass | pass |
| GET /api/v1/events/cmx3jm2d2001cigisamn1hssa/briefing?language=et | 200 | 5 | — | true | 129 | pass | pass |
| GET /api/v1/events/cmx3jm2d2001cigisamn1hssa/briefing?language=en | 200 | 5 | — | true | 82 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 79 | 2026-12-01T21:00:00.000Z | false | 268 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 120 | 2026-12-01T21:00:00.000Z | false | 284 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 21 | 2026-12-01T14:30:00.000Z | false | 267 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 127 | 2026-12-01T14:30:00.000Z | false | 331 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 251 | 2026-12-01T14:30:00.000Z | false | 356 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1254 | 2026-12-01T14:30:00.000Z | false | 945 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 7 | — | false | 1824 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 4 | — | false | 1182 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 3 | — | false | 480 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 7 | — | false | 26 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-11-30T17:21:28.000Z | true | 213 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-01T14:30:00.000Z | false | 172 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 1078 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-12-01T06:40:09.141Z | false | 34 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-01T06:40:09.263Z | false | 44 | pass | pass · Replay strictly after Last-Event-ID 1677 |

Passed 283/283. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
