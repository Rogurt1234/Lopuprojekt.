# Hommik public presentation backup

Use Render for a free Node web service and its managed PostgreSQL. The Blueprint
uses a new database named `hommik_presentation` and a public, synthetic demo
account. Render's free database expires 30 days after creation. Its free web
service can sleep after 15 idle minutes, so open your link a few minutes before
the presentation. [Render free plan and limits](https://render.com/docs/free)

## Create the link

1. Use the complete school repository, including `frontend/` and `render.yaml`.
   Check the repository on GitHub contains the source and only example environment
   files. The copy in `C:\projects\hommik-github` includes the frontend.
2. Create and sign in to your own [Render account](https://dashboard.render.com/).
   Connect the GitHub repository when Render prompts for access.
3. Choose **New → Blueprint** and select the repository and branch. Use the root
   `render.yaml` file. Confirm that both the web service and the PostgreSQL
   database show **Free** before applying the Blueprint. An existing free
   PostgreSQL instance may use the workspace's free database allowance.
4. Wait for the first build and health check. The startup command applies
   migrations and seeds the dedicated demo database. Render sets its own
   HTTPS hostname and generates the session configuration.
5. Open the service's `https://…onrender.com` URL. Sign in with
   `mari@hommik.example` and `Hommik-demo-2026!`. Open `/ekraan?orientation=portrait&device=fixture-wall-display`
   for the wall display. Present from the local launcher first and keep this link
   as a fallback.

The public site reads synthetic examples from PostgreSQL, including an electricity
planner, map and sample wall display. Registration preview is temporary. Account
creation, changes to shared demo data, outbound integrations and access to
Prisma Studio belong to the local demonstration. The public demo account has no
admin privileges. Keep the Render database dedicated to this presentation.

[Blueprint configuration reference](https://render.com/docs/blueprint-spec)
