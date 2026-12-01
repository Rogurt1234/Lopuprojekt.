# Real backend endpoint audit (v10-part1)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | — | — | — | 41 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/dashboard | 200 | 19 | — | — | 11 | pass | pass |
| GET /api/v1/news/sources | 200 | 19 | — | — | 7 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 5 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-01T18:15:00.000Z | false | 18 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-01T18:15:00.000Z | false | 18 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-07 | false | 20 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-01T21:45:00.000Z | false | 50 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 96 | 2026-12-02T21:45:00.000Z | false | 36 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 32 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 11 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 21 | 2026-12-01T14:30:00.000Z | false | 13 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-12-01 | false | 5 | pass | pass |
| GET /api/v1/nameday | 200 | 3 | 2026-12-01 | — | 4 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-01T18:15:00.000Z | false | 906 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 103 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-01T16:40:00.000Z | false | 11 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 4 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 36 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 40 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-12-01 | false | 5 | pass | pass |
| GET /api/v1/currency/history?code=[redacted]&days=30 | 200 | 22 | 2026-12-01 | false | 8 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-02T07:00:00.000+02:00 | false | 358 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 6 | — | false | 20 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 30 | — | false | 513 | pass | pass |
| GET /api/v1/calendar/today | 200 | 3 | 2026-12-24 | false | 122 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 3 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 369 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 312 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/me/preferences | 200 | 19 | — | — | 20 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 19 | — | — | 19 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 11 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-01T18:15:00.000Z | — | 6 | pass | pass |
| DELETE /api/v1/me/saved/cmx50sno4004jig006tcv2ncj | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-01T18:18:46.633Z | — | 11 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-01T18:18:46.633Z | — | 4 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-01T18:18:46.744Z | false | 9 | pass | pass |
| PATCH /api/v1/me/notifications/cmx50tc2g0001igwsvm58ltga | 200 | — | 2026-12-01T18:18:46.744Z | — | 12 | pass | pass |
| DELETE /api/v1/me/alerts/cmx50tbzc008nig005tq3xiw4 | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 6 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 14 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 15 | pass | pass |
| PUT /api/v1/me/portfolio/cmx50tebh008pig00tp8moxfq | 200 | — | — | — | 12 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx50tebh008pig00tp8moxfq | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 7 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 8 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-07 | false | 1024 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 13 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-01T18:18:53.142Z | — | 10 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-01T17:51:00.000Z | false | 24 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 7 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-01T18:18:54.393Z | — | 67 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-01T18:18:54.393Z | — | 34 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx50thz1008uig00zqidckeo | 204 | — | — | — | 8 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-01T18:18:50.013Z | — | 8 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-01T18:18:50.013Z | false | 11 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 50 | — | false | 7 | pass | pass |
| GET /live | 200 | — | — | — | 2 | pass | pass |
| GET /ready | 200 | — | — | — | 2 | pass | pass |
| GET /metrics | 200 | — | — | — | 4 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 19 | 2026-12-01T18:15:00.000Z | false | 56 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | true | 11 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 18 | 2026-12-01T12:52:48.585Z | false | 49 | pass | pass |
| GET /api/v1/layers/natural | 200 | 10 | 2026-10-30T00:00:00.000Z | false | 38 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 1 | 2026-11-30T20:24:20.000Z | false | 85 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 26 | 2026-12-01T10:56:36.000Z | false | 659 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 114 | 2026-12-01T00:00:00.000Z | false | 96 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 217 | 2026-12-01T17:06:29.000Z | false | 244 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 9 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 11 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 15 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 9 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-01T17:55:00.000Z | false | 104 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-01T17:45:00.000Z | false | 72 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 116 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/countries/FI | 200 | 2 | 2026-12-01T18:15:00.000Z | false | 3373 | pass | pass |
| GET /api/v1/countries/EE | 200 | 10 | 2026-12-01T18:15:00.000Z | false | 7851 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 1 | 2026-12-01T17:21:47.000Z | false | 78 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-01 | false | 8 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-01T18:08:55.000Z | false | 162 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 12 | 2026-12-01T16:19:35.937Z | false | 2284 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 10 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-01T18:00:00.000Z | false | 21 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-01T00:00:00.000Z | false | 16 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 59 | 2026-12-01T18:04:00.000Z | false | 1644 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-01T18:19:12.049Z | — | 17 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-01T18:19:12.049Z | false | 4 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-01T18:19:12.049Z | — | 14 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx50tvld0098ig00vkzjarhi | 200 | — | 2026-12-01T18:19:12.049Z | — | 13 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-01T18:19:13.330Z | false | 4 | pass | pass |
| POST /api/v1/me/notifications/cmx50twkx0003igwsh3nsrk7f/read | 200 | — | 2026-12-01T18:19:13.330Z | — | 18 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-01T18:19:13.330Z | false | 27 | pass | pass · Replay strictly after Last-Event-ID 2999 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 10 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-01T18:19:15.085Z | — | 14 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx50txxp009big007h0ekzqf | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 15 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 14 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-01T18:19:16.304Z | — | 25 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 7 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 8 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 10 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-01T18:19:18.142Z | false | 44 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-01T18:19:18.753Z | false | 40 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/db4ce2eb-93b3-4402-b72e-13e0f22d929f | 200 | 0 | 2026-12-01T18:19:18.744Z | false | 11 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/908305d0-9c97-4a8c-b20d-c05e6e54a80e | 200 | — | 2026-12-01T18:19:18.142Z | false | 9 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 17 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/db4ce2eb-93b3-4402-b72e-13e0f22d929f/switch | 409 | — | — | — | 17 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 16 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 13 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 3 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx50tyvj009cig00v6x27ndd/home | 200 | — | 2026-12-01T18:19:18.744Z | false | 9 | pass | pass |
| POST /api/v1/devices/cmx50tyvj009cig00v6x27ndd/home/actions | 409 | — | — | — | 20 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx50tyvj009cig00v6x27ndd/automations/audit-missing/override | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-01T18:19:24.177Z | false | 11 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx50tyvj009cig00v6x27ndd/home-commands/claim | 200 | — | — | false | 16 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx50tyvj009cig00v6x27ndd/home-commands/audit-missing/result | 404 | — | — | — | 7 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/db4ce2eb-93b3-4402-b72e-13e0f22d929f | 204 | — | — | — | 13 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-01T18:19:27.217Z | false | 16 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-01T18:19:27.217Z | false | 7 | pass | pass |
| GET /api/v1/households/cmx50u7ao009gig00wihyrup8 | 200 | 0 | 2026-12-01T18:19:27.217Z | false | 8 | pass | pass |
| PATCH /api/v1/households/cmx50u7ao009gig00wihyrup8 | 200 | — | 2026-12-01T18:19:27.217Z | false | 19 | pass | pass |
| GET /api/v1/households/cmx50u7ao009gig00wihyrup8/space | 200 | — | 2026-12-01T18:19:27.217Z | false | 9 | pass | pass |
| GET /api/v1/households/cmx50u7ao009gig00wihyrup8/invites | 200 | 0 | — | false | 6 | pass | pass |
| POST /api/v1/households/cmx50u7ao009gig00wihyrup8/invites | 503 | — | — | — | 4 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx50u7ao009gig00wihyrup8/invites/missing | 204 | — | — | — | 11 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 9 | pass | pass |
| POST /api/v1/households/cmx50u7ao009gig00wihyrup8/transfer | 400 | — | — | — | 9 | pass | pass |
| DELETE /api/v1/households/cmx50u7ao009gig00wihyrup8/members/missing | 404 | — | — | — | 8 | pass | pass |
| POST /api/v1/households/cmx50u7ao009gig00wihyrup8/lists | 201 | — | 2026-12-01T18:19:31.475Z | false | 20 | pass | pass |
| PATCH /api/v1/households/cmx50u7ao009gig00wihyrup8/lists/cmx50uakz009kig00flqourmu | 200 | — | 2026-12-01T18:19:31.475Z | false | 19 | pass | pass |
| POST /api/v1/households/cmx50u7ao009gig00wihyrup8/lists/cmx50uakz009kig00flqourmu/items | 201 | — | 2026-12-01T18:19:32.702Z | false | 23 | pass | pass |
| PATCH /api/v1/households/cmx50u7ao009gig00wihyrup8/lists/cmx50uakz009kig00flqourmu/items/cmx50ubj2009mig00n0v5ic50 | 200 | — | 2026-12-01T18:19:32.702Z | false | 21 | pass | pass |
| POST /api/v1/households/cmx50u7ao009gig00wihyrup8/notes | 201 | — | 2026-12-01T18:19:33.912Z | false | 21 | pass | pass |
| PATCH /api/v1/households/cmx50u7ao009gig00wihyrup8/notes/cmx50ucgn009oig00r2x6iy5d | 200 | — | 2026-12-01T18:19:33.912Z | false | 19 | pass | pass |
| POST /api/v1/households/cmx50u7ao009gig00wihyrup8/reminders | 201 | — | 2026-12-01T18:19:35.128Z | false | 24 | pass | pass |
| PATCH /api/v1/households/cmx50u7ao009gig00wihyrup8/reminders/cmx50udef009rig001zxalne9 | 200 | — | 2026-12-01T18:19:35.128Z | false | 19 | pass | pass |
| POST /api/v1/households/cmx50u7ao009gig00wihyrup8/notices/missing/read | 404 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-01T18:19:36.941Z | — | 566 | pass | pass |
| PUT /api/v1/households/cmx50u7ao009gig00wihyrup8/devices/cmx50uest009sig00m5kt06pw | 200 | — | 2026-12-01T18:19:27.217Z | false | 29 | pass | pass |
| GET /api/v1/devices/cmx50uest009sig00m5kt06pw/household | 200 | — | 2026-12-01T18:19:35.128Z | false | 16 | pass | pass |
| GET /api/v1/devices/cmx50uest009sig00m5kt06pw/agenda | 200 | 0 | — | false | 23 | pass | pass |
| POST /api/v1/devices/cmx50uest009sig00m5kt06pw/household/actions | 200 | — | — | false | 29 | pass | pass |
| DELETE /api/v1/households/cmx50u7ao009gig00wihyrup8/devices/cmx50uest009sig00m5kt06pw | 204 | — | — | — | 26 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 4 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 5 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-01T18:19:40.586Z | false | 23 | pass | pass |
| DELETE /api/v1/me/parcels/d1d70d8c-19c1-472c-a72a-e37fcc4832e8 | 204 | — | — | — | 21 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 5 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 9 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-01T18:19:41.897Z | false | 296 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 196 | pass | pass |
| PATCH /api/v1/me/calendars/connections/06e08d18-844e-4c30-911b-4886fa7893dc | 200 | — | 2026-12-01T18:19:41.897Z | false | 19 | pass | pass |
| POST /api/v1/me/calendars/connections/06e08d18-844e-4c30-911b-4886fa7893dc/events | 503 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 4 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 6 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 3 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 4 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/06e08d18-844e-4c30-911b-4886fa7893dc | 204 | — | — | — | 14 | pass | pass |
| DELETE /api/v1/households/cmx50u7ao009gig00wihyrup8/lists/cmx50uakz009kig00flqourmu/items/cmx50ubj2009mig00n0v5ic50 | 204 | — | — | — | 18 | pass | pass |
| DELETE /api/v1/households/cmx50u7ao009gig00wihyrup8/lists/cmx50uakz009kig00flqourmu | 204 | — | — | — | 15 | pass | pass |
| DELETE /api/v1/households/cmx50u7ao009gig00wihyrup8/notes/cmx50ucgn009oig00r2x6iy5d | 204 | — | — | — | 19 | pass | pass |
| DELETE /api/v1/households/cmx50u7ao009gig00wihyrup8/reminders/cmx50udef009rig001zxalne9 | 204 | — | — | — | 17 | pass | pass |
| DELETE /api/v1/households/cmx50u7ao009gig00wihyrup8 | 204 | — | — | — | 17 | pass | pass |
| GET /api/v1/electricity/forecast?days=7 | 200 | — | 2026-12-08T21:00:00.000Z | false | 114 | pass | pass |
| GET /api/v1/electricity/forecast/accuracy | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=et | 200 | — | 2026-12-08 | false | 116 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=en | 200 | — | 2026-12-08 | false | 94 | pass | pass |
| GET /api/v1/electricity/forecast/summary?language=ru | 200 | — | 2026-12-08 | false | 102 | pass | pass |
| GET /api/v1/electricity/forecast/best-days?hours=3&kwh=6 | 200 | — | 2026-12-08 | false | 181 | pass | pass |
| GET /api/v1/admin/forecast | 200 | 8 | 2026-12-01T18:05:01.009Z | false | 1339 | pass | pass |
| GET /api/v1/me/forecast-settings | 200 | — | — | false | 12 | pass | pass |
| PUT /api/v1/me/forecast-settings | 200 | — | — | false | 19 | pass | pass |
| GET /api/v1/electricity/forecast?days=8 | 400 | — | — | — | 6 | pass | pass · Invalid horizon rejected |
| GET /api/v1/electricity/forecast/best-days?hours=1.1 | 400 | — | — | — | 4 | pass | pass · Invalid duration increment rejected |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-07T21:00:00.000Z | true | 46 | pass | pass |
| GET /api/v1/catalog/news | 200 | 19 | — | false | 45 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 13 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 6 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 7 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 5 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 12 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 10 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 34 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 30 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 29 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 33 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 28 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 28 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 29 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 26 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 32 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-07T21:00:00.000Z | false | 64 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 29 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 23 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 4 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 13 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 396 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 10 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 6 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 469 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 1108 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 2402 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-01T18:20:01.850Z | — | 2326 | pass | pass |
| GET /api/v1/devices/cmx50uy0p00biig00vxwe8999/status | 200 | — | 2026-12-01T18:20:01.850Z | — | 43 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-01T18:20:01.850Z | false | 10 | pass | pass |
| PATCH /api/v1/me/devices/cmx50uy0p00biig00vxwe8999 | 200 | — | 2026-12-01T18:20:01.850Z | — | 59 | pass | pass |
| GET /api/v1/devices/cmx50uy0p00biig00vxwe8999/display-settings | 200 | 11 | — | — | 19 | pass | pass |
| PUT /api/v1/devices/cmx50uy0p00biig00vxwe8999/display-settings | 200 | 11 | — | — | 521 | pass | pass |
| GET /api/v1/devices/cmx50uy0p00biig00vxwe8999/feed | 200 | 80 | 2026-12-01T18:20:07.793Z | false | 3609 | pass | pass |
| POST /api/v1/devices/cmx50uy0p00biig00vxwe8999/events | 202 | — | — | — | 65 | pass | pass |
| POST /api/v1/devices/cmx50uy0p00biig00vxwe8999/heartbeat | 200 | 0 | — | — | 15 | pass | pass |
| GET /api/v1/admin/devices | 200 | 1 | 2026-12-01T18:20:12.008Z | false | 6 | pass | pass |
| POST /api/v1/devices/cmx50uy0p00biig00vxwe8999/actions | 201 | — | 2026-12-01T18:20:12.612Z | — | 17 | pass | pass |
| GET /api/v1/devices/cmx50uy0p00biig00vxwe8999/actions | 200 | 1 | 2026-12-01T18:20:12.612Z | false | 6 | pass | pass |
| POST /api/v1/devices/cmx50uy0p00biig00vxwe8999/actions/cmx50v6bo00deig00br1w4j7v/ack | 200 | — | — | — | 11 | pass | pass |
| GET /api/v1/devices/cmx50uy0p00biig00vxwe8999/update?version=7.0.0&channel=stable | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 4 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 4 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 4 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/H-zTtUiryHU1 | 302 | — | — | — | 17 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 3 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-01T18:20:01.850Z | — | 12 | pass | pass |
| DELETE /api/v1/me/devices/cmx50uy0p00biig00vxwe8999 | 204 | — | — | — | 19 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 13 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 5 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 15 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 331 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 301 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 317 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 3 | pass | pass |
| GET /api/openapi.json | 200 | — | — | — | 81 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/events | 200 | 79 | 2026-12-01T18:15:00.000Z | false | 1713 | pass | pass |
| GET /api/v1/events/cmx3r4v50022sig5g4hw5bb8h/briefing?language=et | 200 | 5 | — | false | 83 | pass | pass |
| GET /api/v1/events/cmx3r4v50022sig5g4hw5bb8h/briefing?language=en | 200 | 5 | — | false | 74 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 47 | 2026-12-01T18:20:19.000Z | false | 262 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 110 | 2026-12-01T18:20:20.000Z | false | 198 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 21 | 2026-12-01T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 128 | 2026-12-01T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 252 | 2026-12-01T14:30:00.000Z | false | 6 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1255 | 2026-12-01T14:30:00.000Z | false | 15 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 7 | — | false | 1536 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 4 | — | false | 983 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 3 | — | false | 428 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 6 | — | false | 30 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 1 | 2026-11-30T17:21:28.000Z | false | 245 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 9 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-12-01T14:30:00.000Z | false | 12 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 22 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-11-30T18:20:46.000Z | false | 26 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-11-30T18:20:46.000Z | false | 59 | pass | pass · Replay strictly after Last-Event-ID 834 |

Passed 271/271. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
