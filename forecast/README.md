# Hommik forecast service

This private FastAPI service fits LightGBM on real, content-addressed price datasets exported by the Node backend. It has no provider credentials and never fetches weather or electricity data itself. Bind it to localhost, or an internal Docker network; do not proxy its routes publicly.

Use Python 3.12 or newer. From this directory:

```sh
python -m venv .venv
# Activate the virtual environment for your shell.
python -m pip install --require-hashes -r requirements.txt
export FORECAST_SERVICE_TOKEN='a-private-random-secret-at-least-32-characters'
python -m uvicorn src.app:app --host 127.0.0.1 --port 8010 --workers 1 --limit-concurrency 16 --timeout-keep-alive 5
```

PowerShell uses `$env:FORECAST_SERVICE_TOKEN='...'`; activate with `.venv\Scripts\Activate.ps1`, or call `.venv\Scripts\python.exe` directly. Give the Node backend the same `FORECAST_SERVICE_TOKEN` and `FORECAST_SERVICE_URL=http://127.0.0.1:8010`. Never place the token in a URL. An empty/short token disables authenticated routes. `FORECAST_DATA_DIR` defaults to this directory's `var` and must match the Node dataset/artifact volume.

`requirements.in` pins direct packages; `requirements.txt` pins and hashes transitive packages too. Reproduce the lock with `uv pip compile requirements.in -o requirements.txt --generate-hashes`, then `uv pip sync requirements.txt`. No development fixture belongs in `var/datasets`.

Export prices from `backend` with `node --import tsx scripts/forecast-export.ts`. Its JSON result contains a SHA-256 dataset ID. The exporter writes `forecast/var/datasets/<id>.jsonl`; training verifies the entire hash. Files contain public market data, no accounts or settings. Historical source revisions are documented in the root [FORECAST.md](../FORECAST.md).

The private API uses strict JSON bodies and `Authorization: Bearer <FORECAST_SERVICE_TOKEN>`:

| Route                   | Request / response                                                                                                                                                                                                                                  |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `GET /health`           | Public liveness `{status:'ok'}`; no data.                                                                                                                                                                                                           |
| `GET /ready`            | Public `{ready:boolean,modelLoaded:boolean,training:boolean}`.                                                                                                                                                                                      |
| `POST /train`           | `{datasetId:string}` (64 lowercase hex) → 202 `{jobId:string,status:'queued'}`; 409 if busy.                                                                                                                                                        |
| `GET /training/:jobId`  | `{status:'queued'                                                                                                                                                                                                                                   | 'running'}`or`{status:'succeeded',version,artifactHash,report}`or`{status:'failed',error:'TRAINING_FAILED'}`. Jobs are bounded in-memory status records; the Node JobRun/ForecastRun remains the durable operator record. |
| `POST /models/activate` | `{version:string}` → `{baselineVersion,horizons:Record<string,string>,decisions:Record<string,string>,warnings:string[]}`. Re-evaluates admission and compares matching prior out-of-sample origins before atomically updating the active manifest. |
| `POST /predict`         | `{datasetId:string}` → `{slots:{from,to,p10,p50,p90,confidence,modelVersion,engine:'lightgbm'                                                                                                                                                       | 'baseline'}[],modelVersion,generatedAt,warnings}`. All numbers are spot EUR/MWh; Node applies current user tariffs and official-price replacement. 503 before a completed evaluation.                                     |
| `POST /plan`            | Final-price quarter-slot arrays, groups/minima, remaining count and runtime bounds documented in CONTRACT v9 → `{status,selected,objective,reason}`. A two-second exact SciPy/HiGHS solve; Node verifies every constraint again.                    |
| `GET /accuracy`         | `{active,report}` for the selected artifact; Node publishes only its public accuracy schema.                                                                                                                                                        |

Bodies are bounded to 4 KB (32 KB for `/plan`); dataset IDs and version names cannot select arbitrary filesystem paths. Run one worker: the single training lock and model activation manifest are process-scoped. The Node distributed lease elects one retraining job. Inference is limited to two concurrent calls. Keep the service behind the backend's authenticated internal connection, not a browser.

Artifacts are immutable text LightGBM models and JSON under `var/models/<version>`, with compressed out-of-sample predictions and a SHA-256 hash returned to Node. No pickle deserialization is used. Back up the shared volume with the database; never delete active or rollback versions. A process restart can interrupt training, but cannot activate a partial directory because activation requires a complete report. Re-run the Node job after its lease expires; incomplete artifacts are never served.

For a local operator training run, `python -m src.cli <dataset-id>` writes progress and a candidate version. It does **not** activate it. Automated activation is performed through the authenticated route after the public report and rollback checks are stored. Test with `python -m pytest -q`.

The implementation predicts negative prices without clipping them. Separate classifiers route negative/spike regimes into prior-residual quantile calibration; the median is a LightGBM L1 estimate. Training and validation target prices are publication-time filtered. Calibration has its own preceding 35-day window. Monthly walk-forward folds simulate independent 08:00 UTC origins across the last twelve complete months/days; weekly operational retraining uses the same admission rules. Quantile coverage and exact cheapest-window hit rates are published even when weak. See [FORECAST.md](../FORECAST.md) for measured results and source gaps.
