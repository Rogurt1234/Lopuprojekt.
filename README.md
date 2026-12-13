# Hommik

## Esitlus ühe klõpsuga / One-click presentation

Windowsis topeltklõpsa **Käivita Hommik.bat**. Peatamiseks ava **Peata Hommik.bat**.
macOS-is ava **start.command**. Vaja on Node.js 24 LTS-i.

Demo konto / account **mari@hommik.example**, parool / password **Hommik-demo-2026!**.
K?ivitusaken n?itab brauseri ja kohaliku Prisma Studio aadresse.
[Kooliesitluse juhend / School guide](SCHOOL.md) ? [Avaliku varulingi juhend / Public backup](DEPLOY.md)

```sh
# Install Node >=20.19 and Python >=3.12, then open this repository.
docker compose up -d db
npm run setup
npm run dev:all
# Open http://localhost:5173 (API: http://127.0.0.1:3001, forecast: 8010).
npm run doctor
```

Setup installs locked Node dependencies, creates a private backend environment when absent, generates Prisma, migrates/seeds the database, and installs the forecast environment. Existing environment values are preserved. If the separately owned frontend package is absent, setup and `dev:all` explicitly skip it; the API remains usable for frontend development. No UI is generated. On Windows use `npm.cmd` if PowerShell blocks npm.ps1. Python uses the local forecast virtual environment; the Windows Python Store alias is not used.

Development and production both use PostgreSQL. The local Compose service listens on loopback. `npm test` runs the core suite, `npm run test:full` adds the full contract and integration suites and a browser smoke test, and `npm run test:slow` runs the nightly checks. Tests provision their own databases on the same local PostgreSQL service. See [TESTING.md](TESTING.md) for measurements and isolation details.

`dev:all` labels output by service and reuses an existing responding service. Stop existing services before setup upgrades dependencies. Optional API keys are not required to serve the dashboard. Production setup and HTTPS deployment are documented in [ops/README.md](ops/README.md).

Setup finds an installed Python >=3.12 through PATH, the Windows launcher or standard Windows Python/uv installation directories. It skips Microsoft Store aliases. Set `HOMMIK_PYTHON` to an explicit executable when needed. If Python is absent, setup reports the forecast unavailable and completes the Node backend; `dev:all` and doctor keep that optional service separate.
