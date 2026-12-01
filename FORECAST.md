# Estonian electricity forecast

Hommik separates published day-ahead prices from estimates. A model must pass a twelve-month walk-forward benchmark against both price baselines before its horizon can be activated. Rejected horizons use a calibrated baseline and say so in the API. No mock accuracy numbers are production evidence.

Collection stores original source values, valid intervals, issue/availability timestamps and provenance in the portable Prisma database. Checkpoints make the three-year backfill resumable. Failed requests retain the preceding real data and do not manufacture records. The default backfill begins 2023-12-01; it can be extended with `FORECAST_BACKFILL_START` or the CLI dates.

| Source                                | Data and access                                                                                                                                         | Rights / limitations                                                                                                                                                                                                                                        |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Elering                               | EE/FI/LV/LT prices; Estonian system totals, renewable/solar; FI/LV border capacities and physical cable flows. Verified historical December 2023 reads. | Elering/Nord Pool attribution and original rights. Historical prices are final snapshots; no complete original revision archive. Renewable is not wind; residual production is not oil shale. Border NTC cannot be assigned to an individual Estlink cable. |
| ENTSO-E                               | Adapter for SE1/SE3 day-ahead XML. Free approved `ENTSOE_TOKEN` required; unauthenticated endpoint returned 401.                                        | No authenticated success or completed Swedish backfill is claimed without a token. Originating TSOs / ENTSO-E terms apply.                                                                                                                                  |
| Fingrid                               | Consumption, total, wind, solar and nuclear datasets. Free `FINGRID_API_KEY` header required; unauthenticated endpoint returned 401.                    | CC BY 4.0, “Source Fingrid / data.fingrid.fi”; at least 2.1 seconds between requests. Missing data remains absent.                                                                                                                                          |
| Open-Meteo archive                    | Temperature, 100m wind, solar radiation and cloud cover at ten EE/FI/LV/LT points. Historical weather is reanalysis, stored separately.                 | Open-Meteo / ECMWF, CC BY 4.0. Hosted free API is for noncommercial use; commercial use requires separately permitted access. Never future-target backtest features.                                                                                        |
| Open-Meteo single runs                | Original NOAA GFS forecasts from April 2026; initialization plus eight hours is the earliest permitted availability. Verified original April 3 run.     | Open-Meteo / NOAA GFS credit; hosted free-access restrictions above. Older ECMWF reconstructed hindcasts are excluded from no-leakage evaluation.                                                                                                           |
| Calendar                              | EE/FI holidays, local hour/weekday, DST/offset.                                                                                                         | Deterministic calendar facts; Estonia/Finland holiday rules. Finnish demand calendar also marks Christmas/Midsummer eves.                                                                                                                                   |
| Energy-Charts SE1/SE3                 | Working endpoints **excluded**.                                                                                                                         | Price-specific response license forbids external use of raw **or derived** data; the general API CC BY notice does not override it.                                                                                                                         |
| TTF / EU carbon / maintenance history | No verified free reusable daily historical feed or original issue-time archive.                                                                         | Explicit gaps; no fabricated series, backward-filled outages or paid feed.                                                                                                                                                                                  |

The initial qualifying model uses price/calendar features. An original-weather candidate has now been trained and rejected by the admission checks below; its shorter archive is not disguised as a three-year or twelve-month as-issued dataset. Historical actual grid, capacity and weather records cannot prove they were available at a past decision time and are excluded from those future-target features.

Run collection with `cd backend` then `node --import tsx scripts/forecast-collect.ts --from 2023-12-01 --to 2026-12-01`. `--kinds prices,system,capacity,weather,calendar` selects sources; `weather-runs` resumes the original daily run archive, with at least 15 seconds between multi-location requests. ENTSO-E and Fingrid are skipped explicitly when unconfigured. `--force` revalidates existing checkpoints. The scheduled job refreshes data at 09:00 UTC and uses the existing renewable distributed job lease.

## Measured twelve-month benchmark

Candidate **lgbm-20261201T151505Z-4c21589f61**, dataset SHA-256 `4c21589f61630dab442ac4e1aa76f4f3dfaa50f35643f61ed9631d68b28e9fdb`, evaluated on target dates **2025-12-01 through 2026-11-30**. Each horizon has **8,760 hourly samples and 365 complete local days**, including the 23/25-hour DST days. These are real market observations, not mock fixtures. Artifact hash: `a319e90fe77d8577588026abc1af8554a13034616f23dd70f3156791d0f7b57e`. The reproducible machine report is [forecast-backtest-v9.json](backend/verification/forecast-backtest-v9.json).

| Horizon | Candidate MAE €/MWh | Candidate RMSE €/MWh | Yesterday MAE | Last-week MAE | P10–P90 coverage | Exact cheapest 3h hit | Selected engine |
| ------- | ------------------- | -------------------- | ------------- | ------------- | ---------------- | --------------------- | --------------- |
| D+1     | 45.27               | 61.43                | 48.33         | 58.81         | 72.4%            | 17.5%                 | lightgbm        |
| D+2     | 46.95               | 63.17                | 56.84         | 58.81         | 73.2%            | 16.4%                 | lightgbm        |
| D+3     | 47.44               | 63.68                | 60.00         | 58.81         | 72.3%            | 15.9%                 | lightgbm        |
| D+4     | 47.70               | 64.12                | 60.52         | 58.81         | 71.9%            | 17.5%                 | lightgbm        |
| D+5     | 48.33               | 64.79                | 62.06         | 58.82         | 70.4%            | 14.5%                 | lightgbm        |
| D+6     | 48.05               | 64.62                | 59.05         | 58.81         | 70.1%            | 14.2%                 | baseline        |
| D+7     | 48.34               | 64.92                | 58.81         | 58.81         | 69.8%            | 12.6%                 | baseline        |

The model beats both baselines on MAE/RMSE at every horizon. **D+6 and D+7 fail the cheapest-window non-regression check**, so those horizons use a calibrated baseline. D+6 hit rate is 14.25%, against yesterday's 14.52%; D+7 is 12.60%, against 12.88%. This table shows candidate quality; the public accuracy endpoint reports the **actually deployed strategy**, including separately reconstructed out-of-sample baseline quantiles for fallback horizons. It must not advertise candidate error as baseline error.

**The uncertainty bands under-cover:** approximately 70–73% of actual prices fall inside the nominal 80% interval. Forecast confidence is low for those poorly covered horizons, and the API carries P10_P90_UNDERCOVERAGE. An exact-window hit is a strict metric; choosing a nearby inexpensive window still counts as a miss. No guaranteed savings or safe future tariff level is inferred from this result.

## Method and admission

The decision origin is 08:00 UTC. Every feature checks availableAt, even when the underlying price is for a future delivery hour that has already been published. Historical prices use a conservative previous-local-day 14:00 UTC availability assumption; original correction/revision history is unavailable and remains a limitation. Labels enter fitting/calibration only after their publication cutoff. The twelve-month test uses monthly walk-forward fits with a separate preceding 35-day calibration window; operational retraining is weekly. No target-date observed/reanalysis weather or reconstructed hindcast enters these features.

The same-hour-yesterday baseline repeats the latest already-published local-day profile recursively for distant horizons. The last-week baseline matches the target's local hour/fold seven days earlier; missing spring hours fall back only to older published matches. Both baselines obey the same cutoff, rather than looking up future actual prices. Negative prices and spikes are retained. The model uses LightGBM L1 median prediction and separate negative/spike classifiers to route prior-residual quantile calibration. There is no positive-price clipping.

Promotion requires at least 330 evaluated days, MAE and RMSE below both baselines, an exact three-hour-window hit rate at least as high as both, and no last-30-day cost-error regression. When replacing an incumbent, compare matching stored out-of-sample origins from their overlapping recent window; inadequate overlap cannot promote a replacement. A worse candidate keeps the qualifying incumbent or rolls back to the baseline. Model text, reports and prediction evidence are immutable; active selection is an atomic manifest.

## Known limits

- Prices can spike because of outages, bidding behavior or generation constraints absent from free data. This first qualified model is price/calendar-only; the weather-enhanced candidate below is **not deployed**.
- Free ENTSO-E and Fingrid credentials are absent. SE1/SE3 prices and Finnish production have not been backfilled. Elering does not expose all requested production subtypes.
- Ten-point historical weather has three years of collection; the original single-run archive is shorter and is collected separately with resumable, rate-limited checkpoints. A three-year original weather-forecast history does not exist in this verified source.
- Capacity snapshots have no proven original issue timestamp and cannot serve as historical as-issued outage forecasts. No reusable free daily TTF/carbon series was verified.
- Quantile coverage is empirical and below target. Summing slot quantiles for a task is a scenario cost range, not a simultaneous 80% probability interval.
- Forecast plans are tentative. Only a fresh official current interval can authorize automatic ON; manual OFF, runtime limits, local failsafes and action logging remain independent.

## Completed weather experiment and deployment

The database contains **1,555,268 real observations**. EE/FI/LV/LT each have 57,170 market intervals, beginning 2023-12-01 and continuing through the latest published day. Historical ten-point weather contains 263,040 point-hours. The original-run backfill completed 242 daily runs without failed chunks (522,720 point-hours), then collected the current run: **524,880 original forecast point-hours across 243 runs**, initialized 2026-04-03 through 2026-12-01. Their future delivery hours extend to December 10; that is forecast coverage, not future observed weather. Source counts, gaps, completed runs and checkpoints are recorded in [forecast-data-v9.json](backend/verification/forecast-data-v9.json).

Weather candidate **lgbm-20261201T163630Z-beae5c0937** used dataset SHA-256 `beae5c0937a26ec681ccddd9b5a6e8374530b65fcebf86fa9b1bc3b86d69b62f` with **753,560 exported rows**. Feature generation uses only the latest original run whose initialization plus eight hours and recorded availability precede the decision origin. Observed/reanalysis weather is excluded. Before the archive, weather columns remain missing. Fully supported-weather subsets contain 240/239/238/237/236/235/234 complete days for D+1 through D+7; their separate metrics are in [forecast-weather-v9.json](backend/verification/forecast-weather-v9.json). The twelve-month hybrid comparison uses the same fixed model parameters and 8,760 hourly samples per horizon.

| Horizon | Weather candidate MAE |  RMSE | P10–P90 coverage | Exact 3h hit |
| ------- | --------------------: | ----: | ---------------: | -----------: |
| D+1     |                 44.01 | 60.37 |            72.3% |        19.5% |
| D+2     |                 45.44 | 62.01 |            73.4% |        19.5% |
| D+3     |                 46.34 | 62.84 |            72.4% |        14.5% |
| D+4     |                 46.89 | 63.57 |            72.2% |        15.6% |
| D+5     |                 47.69 | 64.71 |            71.1% |        15.9% |
| D+6     |                 47.66 | 64.76 |            70.4% |        15.3% |
| D+7     |                 48.44 | 65.68 |            70.5% |        14.0% |

**The weather candidate was automatically rejected.** Although annual MAE improved for most horizons, D+3 did not meet the baseline window-hit gate. D+1, D+2, D+4 and D+5 also regressed against the incumbent on paired last-30-day errors. The service retained the complete incumbent bundle; it did not substitute the candidate’s lower annual errors into public accuracy. D+6/D+7 individually passed the candidate gates, but the conservative whole-bundle rollback kept their existing baseline too. This is a measured rejected experiment, not a claim that the active model uses weather.

| Horizon | Incumbent recent MAE | Weather recent MAE | Incumbent recent RMSE | Weather recent RMSE |
| ------- | -------------------: | -----------------: | --------------------: | ------------------: |
| D+1     |                68.89 |              73.45 |                 91.54 |               95.09 |
| D+2     |                71.14 |              73.97 |                 93.48 |               97.05 |
| D+3     |                71.33 |              74.55 |                 93.42 |               96.26 |
| D+4     |                70.93 |              76.43 |                 93.53 |               98.84 |
| D+5     |                71.31 |              74.97 |                 93.88 |               99.12 |

Each recent comparison pairs 720 identical origin/target hours. The cold-season recent errors are substantially worse than annual averages, even for the retained model. Weather does not eliminate outage, bidding or fuel-price risk. No candidate was promoted by retuning on these results.

The **active public accuracy** remains the price/calendar model for D+1–D+5 and the weekly baseline for D+6–D+7. MAE and RMSE below are spot EUR/MWh; the window hit metric also uses spot prices. Planning still converts every candidate slot through the user’s dated network package, fees, fixed/spot contract and VAT.

| Horizon | Active engine |   MAE |  RMSE | P10–P90 coverage | Exact 3h hit |
| ------- | ------------- | ----: | ----: | ---------------: | -----------: |
| D+1     | lightgbm      | 45.27 | 61.43 |            72.4% |        17.5% |
| D+2     | lightgbm      | 46.95 | 63.17 |            73.2% |        16.4% |
| D+3     | lightgbm      | 47.44 | 63.68 |            72.3% |        15.9% |
| D+4     | lightgbm      | 47.70 | 64.12 |            71.9% |        17.5% |
| D+5     | lightgbm      | 48.33 | 64.79 |            70.4% |        14.5% |
| D+6     | baseline      | 58.81 | 80.83 |            75.4% |        12.9% |
| D+7     | baseline      | 58.81 | 80.83 |            76.0% |        12.9% |

The real Node → FastAPI training job completed successfully with `activated:false`; the rejected model and its immutable artifacts remain available for review. JobRun/ForecastRun distinguish a successful evaluation/rejection from a failed training run. One earlier export was deliberately interrupted during query-plan investigation and remains labeled `EXPORT_QUERY_PLAN_INTERRUPTED`; it was not hidden as a successful run. SQLite export now pages by primary key before filtering out fixtures, actual weather and unrelated observations. Stable conservative price-publication timestamps prevent unchanged input data from receiving a new dataset hash on each refresh. On Windows, open-file size metadata did not reflect progress; direct reads and the final content hash verified completion.

Deadline planning uses an exact bounded integer optimizer for one remaining task across multiple days. Official publication and changed forecasts invalidate device plans; forecast reservations are tentative. Only a fresh official current interval can authorize automatic ON. Measured costs/savings never count forecast counterfactuals as measurements. Change notices are opt-in, private and suppressed for stale data; their text and the `electricity-week` scene use numeric templates in et/en/ru.

The real read qualification returned seven complete daily outlooks and seven task windows, with 243 slots: 100 official quarter-hours and 143 forecast hours, `stale:false`. The four additional official quarter-hours belong to the already-published first hour beyond tomorrow; live replacement uses received official data even before the deliberately conservative historical publication cutoff. See [forecast-live-v9.json](backend/verification/forecast-live-v9.json). The source model is hourly; quarter-hour official values retain their actual resolution.

Model versions and content-addressed training datasets are retained for reproducibility and require backup/storage monitoring. The actual source database is the durable collection; source gaps and license restrictions above remain unresolved without credentials/permissions. No original three-year weather-forecast archive, Swedish authenticated backfill, free fuel/carbon history, commercial data license, Docker execution, physical relay test or new touchscreen renderer is claimed.

## Verification

Verified against the real server on 2026-12-01. The [complete audit table](backend/verification/audit-v9.md) records every HTTP status, count, newest timestamp, stale flag, response time and Zod result. [Machine verification](backend/verification/forecast-verification-v9.json) includes actual cron JobRun entries, the real training/rejection record and a validated durable `electricity.forecast.updated` message. Secret query values are redacted in audit artifacts.

| Check                                            | Result                               |
| ------------------------------------------------ | ------------------------------------ |
| SQLite full suite                                | 518 passed, 2 skipped                |
| PostgreSQL full suite                            | 515 passed, 1 skipped                |
| PostgreSQL export/collection/refresh regressions | 13 passed                            |
| Final export/date regressions                    | 10 passed                            |
| Python model/feature/optimizer checks            | 19 passed                            |
| Device tests                                     | 32 passed                            |
| Existing local frontend/browser smoke            | 4 passed                             |
| Real endpoint audit                              | 271/271 rows; 220 operations covered |
| Coverage                                         | 92.59% lines; 80.31% branches        |
| TypeScript / formatting / production build       | passed                               |
| npm / Python runtime dependency audits           | zero known vulnerabilities           |

The full suites skip the opt-in live-provider test; SQLite also skips the PostgreSQL-only stream-order check. The latter runs in PostgreSQL. Separate regression checks exercise the final primary-key export on both database providers. The warning from Starlette’s deprecated httpx TestClient transport is a test dependency warning, not a failed check.

Browser smoke uses the current local frontend as requested; its owner must commit that source for CI. No new UI renderer was written. Docker, physical relays and a 24-hour v9 soak were not exercised. An earlier v8 baseline soak is separate and cannot qualify v9. The Python service is internal on port 8010; the real API runs on port 3001. All seven new public endpoint curl commands, along with existing endpoints, are in [API_EXAMPLES.md](backend/API_EXAMPLES.md).
