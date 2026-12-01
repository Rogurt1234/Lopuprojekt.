# Real backend endpoint audit (v8-phase3)

| Endpoint | HTTP | Items | Newest item timestamp | Stale | ms | Zod | Result |
|---|---:|---:|---|---|---:|---|---|
| GET /health | 200 | — | — | — | 35 | pass | pass · Real server; provenance checked in local database |
| GET /api/v1/dashboard | 200 | 19 | — | — | 8 | pass | pass |
| GET /api/v1/news/sources | 200 | 19 | — | — | 4 | pass | pass |
| GET /api/v1/cities | 200 | 15 | — | — | 3 | pass | pass |
| GET /api/v1/news?limit=20 | 200 | 20 | 2026-12-01T09:01:08.000Z | false | 1279 | pass | pass |
| GET /api/v1/news?sort=latest&limit=20 | 200 | 20 | 2026-12-01T09:21:39.000Z | false | 20 | pass | pass |
| GET /api/v1/weather?city=tallinn | 200 | 24 | 2026-12-07 | false | 14 | pass | pass |
| GET /api/v1/electricity?day=today | 200 | 96 | 2026-12-01T21:45:00.000Z | false | 30 | pass | pass |
| GET /api/v1/electricity?day=tomorrow | 200 | 4 | 2026-12-01T22:45:00.000Z | false | 6 | pass | pass |
| GET /api/v1/electricity/window?hours=3 | 200 | — | — | — | 26 | pass | pass |
| GET /api/v1/markets?symbols=TAL1T,AAPL | 200 | 2 | — | false | 9 | pass | pass |
| GET /api/v1/markets/search?q=apple | 200 | 1 | — | false | 4 | pass | pass |
| GET /api/v1/markets/AAPL?range=1M | 200 | 20 | 2026-11-30T14:30:00.000Z | false | 7 | pass | pass |
| GET /api/v1/currency | 200 | 5 | 2026-11-30 | false | 3 | pass | pass |
| GET /api/v1/nameday | 200 | 3 | 2026-12-01 | — | 3 | pass | pass |
| GET /api/v1/news/stories | 200 | 20 | 2026-12-01T08:54:00.000Z | false | 276 | pass | pass |
| GET /api/v1/news/trending | 200 | 20 | — | false | 68 | pass | pass |
| GET /api/v1/search?q=Eesti | 200 | 20 | 2026-12-01T07:40:00.000Z | false | 8 | pass | pass |
| GET /api/v1/electricity/appliances | 200 | 5 | — | false | 3 | pass | pass |
| GET /api/v1/electricity/cost?kwh=2&durationMinutes=90 | 200 | — | — | false | 26 | pass | pass |
| GET /api/v1/electricity/stats?period=week | 200 | — | — | false | 26 | pass | pass |
| GET /api/v1/currency/convert?from=EUR&to=USD&amount=100 | 200 | — | 2026-11-30 | false | 4 | pass | pass |
| GET /api/v1/currency/history?code=USD&days=30 | 200 | 21 | 2026-11-30 | false | 4 | pass | pass |
| GET /api/v1/weather/compare?cities=tallinn,tartu | 200 | 2 | 2026-12-01T14:00:00.000+02:00 | false | 8 | pass | pass |
| GET /api/v1/transport/stops?q=Estonia | 200 | 6 | — | false | 15 | pass | pass |
| GET /api/v1/transport/departures?stopId=1627 | 200 | 30 | — | false | 164 | pass | pass |
| GET /api/v1/calendar/today | 200 | 3 | 2026-12-24 | false | 109 | pass | pass |
| GET /api/v1/push/key | 200 | — | — | — | 2 | pass | pass |
| POST /api/v1/auth/register | 201 | — | — | — | 337 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 305 | pass | pass |
| GET /api/v1/auth/me | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/me/preferences | 200 | 19 | — | — | 32 | pass | pass |
| PUT /api/v1/me/preferences | 200 | 19 | — | — | 18 | pass | pass |
| POST /api/v1/me/saved | 201 | — | — | — | 10 | pass | pass |
| GET /api/v1/me/saved | 200 | 1 | 2026-12-01T09:21:39.000Z | — | 4 | pass | pass |
| DELETE /api/v1/me/saved/cmx4hw4y1004wigds0gy865ao | 204 | — | — | — | 9 | pass | pass |
| POST /api/v1/me/alerts | 201 | — | 2026-12-01T09:31:50.985Z | — | 10 | pass | pass |
| GET /api/v1/me/alerts | 200 | 1 | 2026-12-01T09:31:50.985Z | — | 3 | pass | pass |
| GET /api/v1/me/notifications | 200 | 1 | 2026-12-01T09:31:51.022Z | false | 5 | pass | pass |
| PATCH /api/v1/me/notifications/cmx4hzp7y0001ig5oh6f87gz8 | 200 | — | 2026-12-01T09:31:51.022Z | — | 12 | pass | pass |
| DELETE /api/v1/me/alerts/cmx4hzp6x00aeigdstasq6sl4 | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/push-subscriptions | 503 | — | — | — | 6 | pass | pass · Expected PUSH_DISABLED: outbound push is intentionally unconfigured |
| DELETE /api/v1/me/push-subscriptions/audit-none | 204 | — | — | — | 4 | pass | pass |
| POST /api/v1/me/portfolio | 201 | — | — | — | 9 | pass | pass |
| GET /api/v1/me/portfolio | 200 | 1 | — | false | 12 | pass | pass |
| PUT /api/v1/me/portfolio/cmx4hzriz00agigdswxp7oyvv | 200 | — | — | — | 14 | pass | pass |
| DELETE /api/v1/me/portfolio/cmx4hzriz00agigdswxp7oyvv | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/stops | 201 | — | — | — | 11 | pass | pass |
| GET /api/v1/me/stops | 200 | 1 | — | — | 4 | pass | pass |
| DELETE /api/v1/me/stops/1627 | 204 | — | — | — | 9 | pass | pass |
| GET /api/v1/me/digest/today | 200 | — | 2026-12-07 | false | 355 | pass | pass |
| POST /api/v1/me/history | 201 | — | — | — | 16 | pass | pass |
| GET /api/v1/me/history | 200 | 1 | 2026-12-01T09:31:57.053Z | — | 9 | pass | pass |
| GET /api/v1/me/recommendations | 200 | 20 | 2026-12-01T09:05:00.000Z | false | 23 | pass | pass |
| DELETE /api/v1/me/history | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/me/news-filters | 201 | — | 2026-12-01T09:31:58.261Z | — | 12 | pass | pass |
| GET /api/v1/me/news-filters | 200 | 1 | 2026-12-01T09:31:58.261Z | — | 4 | pass | pass |
| DELETE /api/v1/me/news-filters/cmx4hzut000aligdsb5lidrcw | 204 | — | — | — | 8 | pass | pass |
| GET /api/v1/admin/jobs | 200 | 50 | 2026-12-01T09:31:55.014Z | — | 5 | pass | pass |
| GET /api/v1/admin/status | 200 | 25 | 2026-12-01T09:31:55.014Z | false | 8 | pass | pass |
| GET /api/v1/admin/dead-letters | 200 | 43 | — | false | 5 | pass | pass |
| GET /live | 200 | — | — | — | 1 | pass | pass |
| GET /ready | 200 | — | — | — | 2 | pass | pass |
| GET /metrics | 200 | — | — | — | 5 | pass | pass |
| GET /api/v1/admin/feeds | 200 | 19 | 2026-12-01T09:21:39.000Z | false | 42 | pass | pass |
| GET /api/v1/layers | 200 | 11 | — | false | 4 | pass | pass |
| GET /api/v1/layers/earthquakes | 200 | 21 | 2026-12-01T07:20:46.193Z | false | 38 | pass | pass |
| GET /api/v1/layers/natural | 200 | 10 | 2026-10-30T00:00:00.000Z | false | 2037 | pass | pass |
| GET /api/v1/layers/disasters | 200 | 2 | 2026-11-30T20:24:20.000Z | false | 84 | pass | pass |
| GET /api/v1/layers/wildfires | 200 | 0 | — | false | 14 | pass | pass |
| GET /api/v1/layers/news-events | 200 | 22 | 2026-12-01T01:35:00.000Z | false | 359 | pass | pass |
| GET /api/v1/layers/conflict | 200 | 78 | 2026-12-01T00:00:00.000Z | false | 819 | pass | pass |
| GET /api/v1/layers/weather-alerts | 200 | 210 | 2026-12-01T09:14:10.000Z | false | 175 | pass | pass |
| GET /api/v1/layers/ships | 200 | 0 | — | false | 12 | pass | pass |
| GET /api/v1/layers/cables | 200 | 6 | 1970-01-01T00:00:00.000Z | false | 9 | pass | pass |
| GET /api/v1/layers/energy | 200 | 3 | 1970-01-01T00:00:00.000Z | false | 7 | pass | pass |
| GET /api/v1/layers/flights?bbox=24,59,26,61 | 200 | 0 | — | false | 12 | pass | pass |
| GET /api/v1/layers/earthquakes?bbox=20,50,32,66&from=2026-11-29&to=2026-12-01 | 200 | 0 | — | false | 8 | pass | pass |
| GET /api/v1/baltic/interconnectors | 200 | 3 | 2026-12-01T08:55:00.000Z | false | 94 | pass | pass |
| GET /api/v1/baltic/grid | 200 | — | 2026-12-01T08:45:00.000Z | false | 63 | pass | pass |
| GET /api/v1/baltic/incidents | 200 | 3 | 2024-12-25T10:26:00.000Z | false | 72 | pass | pass |
| GET /api/v1/baltic/ships | 200 | 0 | — | false | 7 | pass | pass |
| GET /api/v1/countries/FI | 200 | 0 | 2026-12-01T09:15:00.000Z | false | 147 | pass | pass |
| GET /api/v1/countries/EE | 200 | 5 | 2026-12-01T09:15:00.000Z | false | 163 | pass | pass |
| GET /api/v1/countries/UA/timeline | 200 | 2 | 2026-12-01T08:54:00.000Z | false | 60 | pass | pass |
| GET /api/v1/signals/central-banks | 200 | 3 | 2026-12-01 | false | 7 | pass | pass |
| GET /api/v1/signals/commodities | 200 | 4 | 2026-12-01T09:19:42.000Z | false | 7 | pass | pass |
| GET /api/v1/signals/predictions | 200 | 12 | 2026-12-01T02:30:19.613Z | false | 6 | pass | pass |
| GET /api/v1/signals/macro?region=ee | 200 | 3 | — | false | 9 | pass | pass |
| GET /api/v1/signals/macro?region=eu | 200 | 3 | — | false | 5 | pass | pass |
| GET /api/v1/timeline/summary?bucket=hour | 200 | 25 | 2026-12-01T09:00:00.000Z | false | 19 | pass | pass |
| GET /api/v1/timeline/summary?bucket=day | 200 | 2 | 2026-12-01T00:00:00.000Z | false | 26 | pass | pass |
| GET /api/v1/events?from=2026-11-29&to=2026-12-01 | 200 | 48 | 2026-12-01T08:00:01.000Z | false | 530 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-01T09:32:03.749Z | — | 13 | pass | pass |
| GET /api/v1/me/alert-rules | 200 | 1 | 2026-12-01T09:32:03.749Z | false | 4 | pass | pass |
| PUT /api/v1/me/alert-rules | 200 | — | 2026-12-01T09:32:03.749Z | — | 13 | pass | pass |
| PUT /api/v1/me/alert-rules/cmx4hzz1g00azigdsppijpf52 | 200 | — | 2026-12-01T09:32:03.749Z | — | 10 | pass | pass |
| GET /api/v1/me/notifications | 200 | 2 | 2026-12-01T09:32:05.223Z | false | 16 | pass | pass |
| POST /api/v1/me/notifications/cmx4i006e0003ig5oyow5h7sq/read | 200 | — | 2026-12-01T09:32:05.223Z | — | 9 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-12-01T09:32:05.223Z | false | 14 | pass | pass · Replay strictly after Last-Event-ID 1729 |
| DELETE /api/v1/me/alert-rules | 204 | — | — | — | 63 | pass | pass |
| POST /api/v1/me/alert-rules | 201 | — | 2026-12-01T09:32:06.776Z | — | 13 | pass | pass |
| DELETE /api/v1/me/alert-rules/cmx4i01dj00b2igdsjxt72unl | 204 | — | — | — | 8 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 12 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-01T09:32:07.979Z | — | 23 | pass | pass |
| GET /api/v1/me/integrations | 200 | — | — | false | 5 | pass | pass |
| GET /api/v1/me/integrations/homeassistant | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/homeassistant/entities | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/indoor | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/me/integrations/shelly | 200 | — | — | false | 3 | pass | pass |
| GET /api/v1/me/automations | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/automations/savings | 200 | 0 | — | false | 7 | pass | pass |
| PUT /api/v1/me/integrations/homeassistant | 200 | — | 2026-12-01T09:32:09.808Z | false | 38 | pass | pass · Audit-owned, offline bridge; queues only. No LAN call or fabricated observation. |
| POST /api/v1/me/integrations/shelly | 201 | — | 2026-12-01T09:32:10.408Z | false | 30 | pass | pass · Pending connection on the audit-owned offline bridge; no device state is invented. |
| GET /api/v1/me/integrations/shelly/4e7a10a6-8521-4ac6-80a2-87c9382f935e | 200 | 0 | 2026-12-01T09:32:10.400Z | false | 5 | pass | pass · Pending connection; empty observed state. |
| GET /api/v1/me/integrations/actions/cfcfb558-fd2b-4cff-9cb1-cb1c664ad266 | 200 | — | 2026-12-01T09:32:09.808Z | false | 4 | pass | pass · Queued; no hardware observation. |
| POST /api/v1/me/integrations/homeassistant/services | 409 | — | — | — | 16 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/4e7a10a6-8521-4ac6-80a2-87c9382f935e/switch | 409 | — | — | — | 16 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations | 409 | — | — | — | 13 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing | 404 | — | — | — | 3 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| PATCH /api/v1/me/automations/audit-missing | 404 | — | — | — | 13 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/schedule | 404 | — | — | — | 3 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/automations/audit-missing/override | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/me/automations/audit-missing/actions | 404 | — | — | — | 3 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/automations/audit-missing | 404 | — | — | — | 4 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| GET /api/v1/devices/cmx4i02az00b3igdsdjiw0zki/home | 200 | — | 2026-12-01T09:32:10.400Z | false | 8 | pass | pass |
| POST /api/v1/devices/cmx4i02az00b3igdsdjiw0zki/home/actions | 409 | — | — | — | 20 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/devices/cmx4i02az00b3igdsdjiw0zki/automations/audit-missing/override | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| POST /api/v1/me/integrations/shelly/discover | 202 | — | 2026-12-01T09:32:15.856Z | false | 11 | pass | pass · Discovery is queued for an offline audit bridge; no LAN scan is run. |
| POST /api/v1/devices/cmx4i02az00b3igdsdjiw0zki/home-commands/claim | 200 | — | — | false | 17 | pass | pass · Claims schema/ownership only; audit never executes a hardware command. |
| POST /api/v1/devices/cmx4i02az00b3igdsdjiw0zki/home-commands/audit-missing/result | 404 | — | — | — | 5 | pass | pass · No real HA/Shelly observation supplied; this row verifies the documented unavailable/ownership guard. It does not certify hardware interoperability. |
| DELETE /api/v1/me/integrations/shelly/4e7a10a6-8521-4ac6-80a2-87c9382f935e | 204 | — | — | — | 13 | pass | pass |
| DELETE /api/v1/me/integrations/homeassistant | 204 | — | — | — | 11 | pass | pass |
| POST /api/v1/me/households | 201 | — | 2026-12-01T09:32:18.882Z | false | 20 | pass | pass |
| GET /api/v1/me/households | 200 | 1 | 2026-12-01T09:32:18.882Z | false | 7 | pass | pass |
| GET /api/v1/households/cmx4i0apu00b7igds94klq0bc | 200 | 0 | 2026-12-01T09:32:18.882Z | false | 15 | pass | pass |
| PATCH /api/v1/households/cmx4i0apu00b7igds94klq0bc | 200 | — | 2026-12-01T09:32:18.882Z | false | 18 | pass | pass |
| GET /api/v1/households/cmx4i0apu00b7igds94klq0bc/space | 200 | — | 2026-12-01T09:32:18.882Z | false | 9 | pass | pass |
| GET /api/v1/households/cmx4i0apu00b7igds94klq0bc/invites | 200 | 0 | — | false | 5 | pass | pass |
| POST /api/v1/households/cmx4i0apu00b7igds94klq0bc/invites | 503 | — | — | — | 5 | pass | pass · Configuration guard only; outbound household email is not qualified by this audit. |
| DELETE /api/v1/households/cmx4i0apu00b7igds94klq0bc/invites/missing | 204 | — | — | — | 14 | pass | pass · Revoking an absent invitation is idempotent. |
| POST /api/v1/me/household-invites/accept | 404 | — | — | — | 6 | pass | pass |
| POST /api/v1/households/cmx4i0apu00b7igds94klq0bc/transfer | 400 | — | — | — | 8 | pass | pass |
| DELETE /api/v1/households/cmx4i0apu00b7igds94klq0bc/members/missing | 404 | — | — | — | 6 | pass | pass |
| POST /api/v1/households/cmx4i0apu00b7igds94klq0bc/lists | 201 | — | 2026-12-01T09:32:23.107Z | false | 26 | pass | pass |
| PATCH /api/v1/households/cmx4i0apu00b7igds94klq0bc/lists/cmx4i0dz700baigds65h7inid | 200 | — | 2026-12-01T09:32:23.107Z | false | 19 | pass | pass |
| POST /api/v1/households/cmx4i0apu00b7igds94klq0bc/lists/cmx4i0dz700baigds65h7inid/items | 201 | — | 2026-12-01T09:32:24.311Z | false | 20 | pass | pass |
| PATCH /api/v1/households/cmx4i0apu00b7igds94klq0bc/lists/cmx4i0dz700baigds65h7inid/items/cmx4i0ewm00bcigdswxbgk12o | 200 | — | 2026-12-01T09:32:24.311Z | false | 18 | pass | pass |
| POST /api/v1/households/cmx4i0apu00b7igds94klq0bc/notes | 201 | — | 2026-12-01T09:32:25.519Z | false | 21 | pass | pass |
| PATCH /api/v1/households/cmx4i0apu00b7igds94klq0bc/notes/cmx4i0fu700bfigds654a2djs | 200 | — | 2026-12-01T09:32:25.519Z | false | 17 | pass | pass |
| POST /api/v1/households/cmx4i0apu00b7igds94klq0bc/reminders | 201 | — | 2026-12-01T09:32:26.733Z | false | 23 | pass | pass |
| PATCH /api/v1/households/cmx4i0apu00b7igds94klq0bc/reminders/cmx4i0grw00bhigdskvfojaf7 | 200 | — | 2026-12-01T09:32:26.733Z | false | 24 | pass | pass |
| POST /api/v1/households/cmx4i0apu00b7igds94klq0bc/notices/missing/read | 404 | — | — | — | 8 | pass | pass |
| POST /api/v1/devices/register | 201 | — | — | — | 9 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 9 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-01T09:32:28.555Z | — | 16 | pass | pass |
| PUT /api/v1/households/cmx4i0apu00b7igds94klq0bc/devices/cmx4i0i6j00biigdskyo0vijg | 200 | — | 2026-12-01T09:32:18.882Z | false | 36 | pass | pass |
| GET /api/v1/devices/cmx4i0i6j00biigdskyo0vijg/household | 200 | — | 2026-12-01T09:32:26.733Z | false | 12 | pass | pass |
| GET /api/v1/devices/cmx4i0i6j00biigdskyo0vijg/agenda | 200 | 0 | — | false | 12 | pass | pass |
| POST /api/v1/devices/cmx4i0i6j00biigdskyo0vijg/household/actions | 200 | — | — | false | 25 | pass | pass |
| DELETE /api/v1/households/cmx4i0apu00b7igds94klq0bc/devices/cmx4i0i6j00biigdskyo0vijg | 204 | — | — | — | 23 | pass | pass |
| GET /api/v1/parcels/carriers | 200 | 3 | — | false | 4 | pass | pass |
| GET /api/v1/me/parcels | 200 | 0 | — | false | 4 | pass | pass |
| POST /api/v1/me/parcels | 201 | — | 2026-12-01T09:32:32.206Z | false | 21 | pass | pass |
| DELETE /api/v1/me/parcels/88a4722c-ed43-41ce-8ae9-17f9a8e06444 | 204 | — | — | — | 16 | pass | pass |
| GET /api/v1/me/calendars/connections | 200 | 0 | — | false | 4 | pass | pass |
| GET /api/v1/me/agenda | 200 | 0 | — | false | 7 | pass | pass |
| POST /api/v1/me/calendars/ics | 201 | — | 2026-12-01T09:32:33.433Z | false | 290 | pass | pass · Real GOV.UK calendar used for parsing qualification; removed after this audit; no fixture fallback. |
| GET /api/v1/me/agenda?date=2026-12-25&days=7 | 200 | 2 | 2026-12-27T22:00:00.000Z | false | 250 | pass | pass |
| PATCH /api/v1/me/calendars/connections/2fe973c0-f3f2-4444-8978-7639d7f266ec | 200 | — | 2026-12-01T09:32:33.433Z | false | 19 | pass | pass |
| POST /api/v1/me/calendars/connections/2fe973c0-f3f2-4444-8978-7639d7f266ec/events | 503 | — | — | — | 5 | pass | pass |
| POST /api/v1/me/calendars/oauth/google/start | 503 | — | — | — | 5 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/google/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| POST /api/v1/me/calendars/oauth/outlook/start | 503 | — | — | — | 4 | pass | pass · Provider credentials absent; explicit configuration error, no fixture substitute. |
| POST /api/v1/me/calendars/oauth/outlook/complete | 409 | — | — | — | 5 | pass | pass · Single-use state rejection; authenticated provider interoperability remains unverified. |
| DELETE /api/v1/me/calendars/connections/2fe973c0-f3f2-4444-8978-7639d7f266ec | 204 | — | — | — | 18 | pass | pass |
| DELETE /api/v1/households/cmx4i0apu00b7igds94klq0bc/lists/cmx4i0dz700baigds65h7inid/items/cmx4i0ewm00bcigdswxbgk12o | 204 | — | — | — | 18 | pass | pass |
| DELETE /api/v1/households/cmx4i0apu00b7igds94klq0bc/lists/cmx4i0dz700baigds65h7inid | 204 | — | — | — | 14 | pass | pass |
| DELETE /api/v1/households/cmx4i0apu00b7igds94klq0bc/notes/cmx4i0fu700bfigds654a2djs | 204 | — | — | — | 21 | pass | pass |
| DELETE /api/v1/households/cmx4i0apu00b7igds94klq0bc/reminders/cmx4i0grw00bhigdskvfojaf7 | 204 | — | — | — | 18 | pass | pass |
| DELETE /api/v1/households/cmx4i0apu00b7igds94klq0bc | 204 | — | — | — | 22 | pass | pass |
| GET /api/v1/catalog/features | 200 | 10 | 2026-12-07T21:00:00.000Z | false | 38 | pass | pass |
| GET /api/v1/catalog/news | 200 | 19 | — | false | 19 | pass | pass |
| GET /api/v1/catalog/energy | 200 | 3 | — | false | 9 | pass | pass |
| GET /api/v1/catalog/markets/presets | 200 | 7 | — | false | 4 | pass | pass |
| GET /api/v1/catalog/map | 200 | 11 | — | false | 5 | pass | pass |
| GET /api/v1/presets | 200 | 6 | — | false | 3 | pass | pass |
| GET /api/v1/chokepoints | 200 | 8 | — | false | 7 | pass | pass |
| GET /api/v1/cities/nearest?lat=59.437&lon=24.754 | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/onboarding | 200 | — | — | — | 7 | pass | pass |
| PUT /api/v1/onboarding/steps/location | 200 | — | — | — | 30 | pass | pass |
| PUT /api/v1/onboarding/steps/features | 200 | — | — | — | 27 | pass | pass |
| PUT /api/v1/onboarding/steps/news | 200 | — | — | — | 27 | pass | pass |
| PUT /api/v1/onboarding/steps/energy | 200 | — | — | — | 30 | pass | pass |
| PUT /api/v1/onboarding/steps/markets | 200 | — | — | — | 26 | pass | pass |
| PUT /api/v1/onboarding/steps/map | 200 | — | — | — | 25 | pass | pass |
| PUT /api/v1/onboarding/steps/transport | 200 | — | — | — | 26 | pass | pass |
| PUT /api/v1/onboarding/steps/notifications | 200 | — | — | — | 29 | pass | pass |
| PUT /api/v1/onboarding/steps/display | 200 | — | — | — | 29 | pass | pass |
| POST /api/v1/onboarding/preview | 200 | 2 | 2026-12-07T21:00:00.000Z | true | 221 | pass | pass |
| POST /api/v1/onboarding/complete | 200 | — | — | — | 38 | pass | pass |
| POST /api/v1/onboarding/skip | 200 | — | — | — | 20 | pass | pass |
| GET /api/v1/me/energy-settings | 200 | — | — | — | 4 | pass | pass |
| PUT /api/v1/me/energy-settings | 200 | — | — | — | 12 | pass | pass |
| GET /api/v1/electricity/monthly-estimate | 200 | — | — | false | 397 | pass | pass |
| GET /api/v1/electricity/tariffs | 200 | 5 | — | false | 8 | pass | pass |
| POST /api/v1/admin/tariffs/components | 409 | — | — | — | 5 | pass | pass · Expected overlap; audit does not invent a production tax rate. |
| POST /api/v1/admin/tariffs/network | 409 | — | — | — | 8 | pass | pass · Expected overlap with the actual current published package. |
| POST /api/v1/devices/register | 201 | — | — | — | 10 | pass | pass |
| POST /api/v1/devices/pairing-code | 200 | — | — | — | 11 | pass | pass |
| POST /api/v1/devices/pair | 200 | — | 2026-12-01T09:32:50.377Z | — | 20 | pass | pass |
| GET /api/v1/devices/cmx4i0z0o00btigdsl45bveed/status | 200 | — | 2026-12-01T09:32:50.377Z | — | 6 | pass | pass |
| GET /api/v1/me/devices | 200 | 1 | 2026-12-01T09:32:50.377Z | false | 4 | pass | pass |
| PATCH /api/v1/me/devices/cmx4i0z0o00btigdsl45bveed | 200 | — | 2026-12-01T09:32:50.377Z | — | 11 | pass | pass |
| GET /api/v1/devices/cmx4i0z0o00btigdsl45bveed/display-settings | 200 | 10 | — | — | 4 | pass | pass |
| PUT /api/v1/devices/cmx4i0z0o00btigdsl45bveed/display-settings | 200 | 10 | — | — | 18 | pass | pass |
| GET /api/v1/devices/cmx4i0z0o00btigdsl45bveed/feed | 200 | 80 | 2026-12-01T09:32:52.820Z | true | 3082 | pass | pass |
| POST /api/v1/devices/cmx4i0z0o00btigdsl45bveed/events | 202 | — | — | — | 45 | pass | pass |
| POST /api/v1/devices/cmx4i0z0o00btigdsl45bveed/heartbeat | 200 | 0 | — | — | 15 | pass | pass |
| GET /api/v1/admin/devices | 200 | 1 | 2026-12-01T09:32:56.524Z | false | 7 | pass | pass |
| POST /api/v1/devices/cmx4i0z0o00btigdsl45bveed/actions | 201 | — | 2026-12-01T09:32:57.140Z | — | 18 | pass | pass |
| GET /api/v1/devices/cmx4i0z0o00btigdsl45bveed/actions | 200 | 1 | 2026-12-01T09:32:57.140Z | false | 5 | pass | pass |
| POST /api/v1/devices/cmx4i0z0o00btigdsl45bveed/actions/cmx4i148k00c9igdsf01jbu85/ack | 200 | — | — | — | 11 | pass | pass |
| GET /api/v1/devices/cmx4i0z0o00btigdsl45bveed/update?version=7.0.0&channel=stable | 200 | — | — | false | 6 | pass | pass |
| GET /api/v1/admin/device-releases | 200 | 0 | — | false | 4 | pass | pass |
| POST /api/v1/admin/device-releases | 400 | — | — | — | 4 | pass | pass · Expected invalid version; no nonexistent production release is registered. |
| PATCH /api/v1/admin/device-releases/audit-missing-release | 404 | — | — | — | 3 | pass | pass · Expected missing release; no real release artifact is configured. |
| GET /api/v1/s/ILRbRAaNufH8 | 302 | — | — | — | 18 | pass | pass |
| GET /api/v1/media/0000000000000000000000000000000000000000000000000000000000000000.webp | 404 | — | — | — | 3 | pass | pass · Expected missing image: no publisher image is cached. |
| GET /api/v1/me/export | 200 | 0 | 2026-12-01T09:32:50.377Z | — | 11 | pass | pass |
| DELETE /api/v1/me/devices/cmx4i0z0o00btigdsl45bveed | 204 | — | — | — | 22 | pass | pass |
| POST /api/v1/auth/forgot | 202 | — | — | — | 172 | pass | pass |
| POST /api/v1/auth/resend-verification | 202 | — | — | — | 5 | pass | pass |
| POST /api/v1/auth/verify-email | 200 | — | — | — | 13 | pass | pass |
| POST /api/v1/auth/reset | 200 | — | — | — | 293 | pass | pass |
| POST /api/v1/auth/login | 200 | — | — | — | 284 | pass | pass |
| DELETE /api/v1/me | 204 | — | — | — | 303 | pass | pass |
| POST /api/v1/auth/logout | 204 | — | — | — | 4 | pass | pass |
| GET /api/openapi.json | 200 | — | — | — | 77 | pass | pass |
| GET /api/docs/ | 200 | — | — | — | 3 | pass | pass |
| GET /api/v1/events | 200 | 57 | 2026-12-01T08:54:00.000Z | false | 551 | pass | pass |
| GET /api/v1/events/cmx3wq3ar00k7ig64hciknmv0/briefing?language=et | 200 | 5 | — | false | 73 | pass | pass |
| GET /api/v1/events/cmx3wq3ar00k7ig64hciknmv0/briefing?language=en | 200 | 5 | — | false | 58 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1D | 200 | 79 | 2026-11-30T21:00:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5D | 200 | 120 | 2026-11-30T21:00:00.000Z | false | 235 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1M | 200 | 20 | 2026-11-30T14:30:00.000Z | false | 5 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=6M | 200 | 127 | 2026-11-30T14:30:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=1Y | 200 | 251 | 2026-11-30T14:30:00.000Z | false | 7 | pass | pass |
| GET /api/v1/markets/AAPL/candles?range=5Y | 200 | 1254 | 2026-11-30T14:30:00.000Z | false | 17 | pass | pass |
| GET /api/v1/markets/heatmap?universe=baltic | 200 | 7 | — | false | 1449 | pass | pass |
| GET /api/v1/markets/heatmap?universe=us | 200 | 4 | — | false | 1029 | pass | pass |
| GET /api/v1/markets/heatmap?universe=eu | 200 | 3 | — | false | 234 | pass | pass |
| GET /api/v1/markets/movers?universe=us | 200 | 5 | — | false | 18 | pass | pass |
| GET /api/v1/markets/AAPL/news | 200 | 6 | 2026-11-30T17:21:28.000Z | false | 162 | pass | pass |
| GET /api/v1/markets/AAPL/profile | 200 | — | — | false | 4 | pass | pass |
| GET /api/v1/markets/compare?symbols=AAPL,MSFT&range=1M | 200 | 2 | 2026-11-30T14:30:00.000Z | false | 9 | pass | pass |
| GET /api/v1/markets/whatif?symbol=AAPL&amount=1000&date=2025-01-02 | 200 | — | — | false | 13 | pass | pass |
| GET /api/v1/stream?symbols=AAPL,MSFT&lastEventId=0 | 200 | 1 | 2026-11-30T16:06:38.584Z | false | 20 | pass | pass · Durable replay; validated typed SSE frame |
| GET /api/v1/stream?symbols=AAPL,MSFT | 200 | 1 | 2026-11-30T16:06:38.608Z | false | 22 | pass | pass · Replay strictly after Last-Event-ID 42 |

Passed 260/260. Disabled outbound push and absent notification checks are explicitly labeled expected errors.
