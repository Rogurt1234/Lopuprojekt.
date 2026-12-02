# Operations: hardening phase

The API uses the root `docker-compose.yml`. PostgreSQL and metrics have no public port; Caddy obtains HTTPS certificates for `API_DOMAIN`. The frontend host is `APP_DOMAIN` and is deployed by its owner. Run staging on a separate host/project with its own secrets and persistent state directory.

Copy `ops/production.env.example` or `ops/staging.env.example` to a private environment file, and `backend/.env.example` to `ops/runtime.env`. Replace all sample secrets/domains. Use an alphanumeric database password here, or URI-encode it in a separately configured connection URL. Files must be owner-readable only. Export `HOMMIK_STATE_DIR` to the same absolute directory as in that environment file. Initialize Caddy's persistent configuration before the first start:

```sh
umask 077
export HOMMIK_STATE_DIR=/srv/hommik-state
mkdir -p "$HOMMIK_STATE_DIR/proxy"
cp ops/proxy/Caddyfile "$HOMMIK_STATE_DIR/proxy/Caddyfile"
cp ops/proxy/runtime/upstream.caddy "$HOMMIK_STATE_DIR/proxy/upstream.caddy"
docker compose --env-file ops/production.env up -d --build
```

Subsequent releases use `bash ops/deploy.sh ops/production.env`. The script requires Linux `flock`, Docker Compose and two API replicas' worth of capacity. It builds the inactive replica, applies additive migrations, waits for readiness, atomically changes Caddy's upstream, then drains the old API. Failed candidate health leaves traffic on the old API; failed Caddy reload restores the upstream configuration. Existing SSE clients reconnect using Last-Event-ID. Schema changes must remain compatible with both versions; use separate expand/contract releases. Database rollback is not an automatic down migration. To roll back application code, check out the previous reviewed release and run the same deploy script; verify compatibility first.

The deploy workflow is manual. Create `staging` and `production` GitHub environments; set production **required reviewers** and restrict branches. Configure environment secrets `DEPLOY_ENV` (the Compose environment file) and `RUNTIME_ENV`, and variable `DEPLOY_STATE_DIR`. Use a dedicated Linux runner labeled `hommik-deploy`. GitHub configuration outside the repository is required for approval enforcement. No live deployment was attempted from this workstation.

## Backup and restore

The backup service runs a PostgreSQL 17 custom-format dump at 02:00 UTC every night. Each completed dump has a SHA-256 JSON manifest; temporary partial dumps are never used for restoration. Completed dumps older than 14 days are removed. A lock prevents overlap. After a crash, confirm no backup process exists before removing a stale `.backup.lock`. Put the `backups` volume on encrypted storage and copy completed dump/manifest pairs off-host. Retention on a single host is not disaster recovery.

Run a backup on demand:

```sh
docker compose --env-file ops/production.env exec -T backup node scripts/pg-backup.mjs
```

For host-side use, install Node 20.19+ and PostgreSQL 17 client tools, set `DATABASE_URL` and `BACKUP_DIR`, then run `bash backend/scripts/backup.sh`. On Windows set `PG_BIN` to the client-tools directory and invoke the `.mjs` script with Node or the shell wrapper with Git Bash. These scripts do not automatically load `.env`; export private variables in the process environment. Credentials are sent through PostgreSQL environment variables, never command-line URLs.

Create a separate empty PostgreSQL database and set `RESTORE_DATABASE_URL` before restoring. The script verifies the manifest/checksum, refuses a non-empty database and uses one transaction with exit-on-error:

```sh
export RESTORE_DATABASE_URL='postgresql://USER:PASSWORD@HOST:5432/hommik_restore'
bash backend/scripts/restore.sh /secure/backups/hommik-TIMESTAMP.dump --confirm-empty
```

Verify row counts, login/session behavior and `/ready` on an isolated API before switching production to the restored database. Never restore over the running database. Test evidence is in `backend/verification/backup-v8.json` when the test run has completed; it checks Unicode/binary values, corruption rejection, non-empty-target rejection and retention. The local test uses an isolated PostgreSQL 17.12 server and the official EDB binaries, verified against the [published SHA-256](https://get.enterprisedb.com/postgresql/postgresql-17.12-2-windows-x64-binaries.zip.sha256).

## Observability and long-running checks

To bootstrap an administrator, register the intended account, verify its email through SMTP, list it in `ADMIN_EMAILS`, then run `npm run admin:grant -- ADDRESS` from the backend on the trusted server. A source checkout must run `npm run build` first; the production image already includes the compiled CLI. The CLI revokes existing sessions. Registration and reference seeding never grant the role automatically.

Use `/api/v1/admin/status`, `/api/v1/admin/dead-letters`, `/api/v1/admin/feeds` and `/api/v1/admin/jobs` with an admin session. Scrape `/metrics` privately with `Authorization: Bearer $METRICS_TOKEN`. Correlate safe logs with `X-Request-ID`. Alert on readiness failure, job failures, growing dead letters, stale feeds, device disconnections and unexpected SSE growth. Keep Sentry disabled unless a DSN and data-processing policy are configured.

`cd backend && npm run test:e2e` uses the current frontend on an isolated port/database. CI requires its owner to commit the source/lockfile. `npm run soak` requires committed backend/device code, copies the tracked source into an isolated frozen directory and starts a real 24-hour hardware simulation with headless Chromium. It copies no `.env` or external service credentials. The report defaults to `verification/soak-v10.json`; it records the commit, source hashes, RSS/heap, CPU as a percentage of one core, process resources and display reconnects. Every 15 minutes it simulates a five-second network outage and verifies cached serving/recovery. Windows records handles; FDs are null. Linux records `/proc` FDs. Later working-tree edits cannot change the frozen code. A full pass requires unchanged hashes, the full elapsed day and the documented leak/recovery limits. Short runs are qualification only and cannot pass 24-hour acceptance.

For concurrent runs use distinct loopback ports, for example `npm run soak -- --api-port=3129 --agent-port=8808 --control-port=8809 --output=verification/soak-v10.json`. A quick runner check can use `--hours=0.02 --fault-seconds=15 --output=verification/soak-smoke-v10.json`; its `passed:false` is expected because it has not elapsed 24 hours. Never present that short run or an older commit's soak as acceptance for the current release. Leave a frozen snapshot available while its report runs. Use a dedicated self-hosted runner labeled `hommik-soak`; hosted GitHub jobs cannot run for 24 hours. This is hardware-simulated validation, not a claim that Pi Wi-Fi/touch/power-loss/relay tests were performed.

Keep the host running throughout the day. A sampling gap over three minutes or a backwards wall clock marks the run interrupted, including a suspend that jumps past the final deadline. That elapsed time cannot qualify stability. Windows process sampling records Chromium children that exit during enumeration as missing rather than treating ordinary process churn as a failed command. CPU is accumulated per process, retaining the last observed contribution of exited children. Preserve interrupted/failed reports before starting a fresh run; they are evidence, not 24-hour passes. An idle-sleep inhibitor cannot override explicit user suspend or an externally paused machine.

During a fleet incident, pause affected releases with the existing admin release endpoint, inspect health/error codes without collecting personal screen contents, and compare the affected version with the previous healthy version. Preserve diagnostic evidence before restarting. Secret rotation and full consent-based remote diagnostics are extended in later phases; do not improvise shell access through the public API.

## Forecast service

Set a separate private `FORECAST_SERVICE_TOKEN` in the Compose environment file. `docker compose --env-file ops/production.env up -d --build forecast api` runs FastAPI on the internal network; port 8010 has no host mapping and must not be added to Caddy. Both services use UID 1000 for their shared `forecast_data` volume. The API's `FORECAST_DATA_DIR=/app/var/forecast` and Python's `/data` refer to that volume. Back up immutable datasets/models and `active.json` alongside the database; a database-only backup cannot reconstruct the selected artifact.

Start the service before requesting `node dist/scripts/forecast-run.js --action train` in the API container. A first training run needs the explicit source backfill described in the backend README. Inspect `/api/v1/admin/forecast`, source entries in `/health`, and `forecast-train`/`forecast-refresh` JobRun records. Training failure retains the active manifest. A candidate that regresses on a currently qualified horizon retains the whole incumbent bundle, with its original accuracy period. No public admin API accepts arbitrary model files or paths.

The hosted Open-Meteo free API is noncommercial. The local school/development verification does not establish a commercial subscription or redistribution license. Elering's reachable price API is not itself proof of a commercial data license. Resolve those rights for a commercial wall-display service; excluded paid/restricted sources are listed in FORECAST.md. Container configuration is supplied but has not been run on this Windows host, where Docker is absent.
