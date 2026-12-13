import { backend, prepareSchool, runNode } from './school-packages.mjs';

if (process.argv[2] === 'build') {
  await prepareSchool({ hosted: true });
} else {
  if (process.env.HOMMIK_PUBLIC_PRESENTATION !== 'true' || process.env.NODE_ENV !== 'production')
    throw new Error('Public presentation needs the dedicated hosted configuration.');
  const url = new URL(process.env.DATABASE_URL);
  const site = new URL(process.env.RENDER_EXTERNAL_URL ?? process.env.PUBLIC_APP_URL);
  if (!['postgres:', 'postgresql:'].includes(url.protocol) || url.pathname !== '/hommik_presentation' ||
      site.protocol !== 'https:' || site.origin !== site.href.replace(/\/$/, ''))
    throw new Error('Use an HTTPS origin and the dedicated hommik_presentation PostgreSQL database.');
  const env = {
    ...process.env, PUBLIC_APP_URL: site.origin, VITE_ORIGIN: site.origin,
    MOCK_MODE: 'false', DEMO_MODE: 'false', JOBS_ENABLED: 'false',
    DOTENV_CONFIG_PATH: '.hommik-school-unused-env',
  };
  await runNode(['scripts/database.mjs', 'migrate'], { cwd: backend, env });
  await runNode(['--import', 'tsx', 'scripts/seed-hosted-presentation.ts'], { cwd: backend, env });
  await runNode(['--import', 'tsx', 'src/presentation.ts'], { cwd: backend, env });
}
