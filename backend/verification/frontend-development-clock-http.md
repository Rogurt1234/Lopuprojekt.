| Endpoint | Case | Mode | HTTP | ms | Zod | Result |
|---|---|---|---:|---:|---|---|
| GET /nameday | Christmas nameday | mock | 200 | 90 | pass | pass |
| GET /nameday?tz=Pacific%2FHonolulu&lang=en | Canonical shared calendar zone | mock | 200 | 69 | pass | pass |
| GET /calendar/today | Holiday | mock | 200 | 18 | pass | pass |
| GET /electricity?day=tomorrow | Before fixture publication | mock | 200 | 28 | pass | pass |
| GET /electricity?day=tomorrow | After fixture publication | mock | 200 | 97 | pass | pass |
| GET /electricity?day=today | Current clocked slot | mock | 200 | 50 | pass | pass |
| GET /electricity?day=today | Autumn DST day | mock | 200 | 45 | pass | pass |
| GET /electricity | Missing dated tariff remains an error | mock | 503 | 24 | pass | pass |
| GET /nameday | Invalid mock header | mock | 400 | 4 | pass | pass |
| GET /nameday | Ordinary mock read | mock | 200 | 9 | pass | pass |
| GET /nameday | Real ignores valid clock | real | 200 | 26 | pass | pass |
| GET /nameday | Real ignores invalid clock | real | 200 | 8 | pass | pass |
| GET /me/digest/today | Private ephemeral digest | mock | 200 | 215 | pass | pass |
