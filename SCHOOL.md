# Hommik koolis / Hommik at school

## Windows

1. Install [Node.js 24 LTS](https://nodejs.org/en/download) once.
2. Open the complete Hommik folder. Double-click **Käivita Hommik.bat**.
3. Wait for **Hommik töötab – ära sulge seda akent**. Hommik opens in your browser.
   Leave the status window open and double-click **Peata Hommik.bat** when finished.
4. To put the launcher on your desktop, double-click **Loo Hommiku otsetee.bat** once.

## macOS

Install [Node.js 24 LTS](https://nodejs.org/en/download) and open **start.command**
in Finder. Keep the window open during the presentation. Press **Control+C** in
that window to stop.

## Demo

- **Konto / Account** · `mari@hommik.example`
- **Parool / Password** · `Hommik-demo-2026!`
- **Töölaud / Dashboard** · [localhost:5173](http://localhost:5173)
- **Seinaekraan / Wall display** · `/ekraan?orientation=portrait&device=fixture-wall-display`
- **Andmebaas / Database** · the status window prints the Prisma Studio address,
  usually [127.0.0.1:5555](http://127.0.0.1:5555). Open the address to show the
  seeded demo tables. Studio is local and can edit the demo database.

The first run needs internet access to install the Node packages and Prisma
engines. Hommik prefers the configured local PostgreSQL service, or the normal
Docker Compose PostgreSQL if it is already running. Otherwise it starts its own
PostgreSQL child process. The default Windows data directory is
`%LOCALAPPDATA%\Hommik\db` and the macOS directory is
`~/Library/Application Support/Hommik/db`. Each checkout gets its own embedded
database and log directory. When the usual web port is busy, the launcher opens the
next available port and prints its exact address. On Windows the log is under
`%LOCALAPPDATA%\Hommik\runs`.

A legacy SQLite URL in `backend/.env` is replaced only after the PostgreSQL
migrations succeed. A copy of the old environment goes to the private
`Hommik/backups` directory outside the project. The SQLite database and its
sidecars remain an archive. This is a configuration cutover. Historical SQLite
rows require a separate data import.

For a public fallback link see [DEPLOY.md](DEPLOY.md).
