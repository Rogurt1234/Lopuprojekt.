import 'dotenv/config';
import path from 'node:path';
import { readEnvironment } from './env-schema.js';
const { result, warnings } = readEnvironment(process.env);
if (warnings.length)
  console.warn(
    JSON.stringify({
      level: 'warn',
      message: 'Invalid optional configuration disabled; core server can start',
      variables: [...new Set(warnings.map((warning) => warning.key))],
    }),
  );
if (!result.success)
  throw new Error(
    'Invalid environment:\n' +
      result.error.issues
        .map((issue) => '  ' + issue.path.join('.') + ': ' + issue.message)
        .join('\n'),
  );
export const config = result.data;

if (config.NODE_ENV === 'production' && new URL(config.PUBLIC_APP_URL).protocol !== 'https:')
  throw new Error('Production PUBLIC_APP_URL must use HTTPS.');
if (
  config.NODE_ENV === 'production' &&
  (config.MOCK_MODE || config.SESSION_SECRET.startsWith('replace-'))
) {
  throw new Error('Production requires a private SESSION_SECRET and MOCK_MODE=false');
}
if (config.NODE_ENV === 'production' && /(?:^|[\\/])(?:demo|mock)\.db$/.test(config.DATABASE_URL))
  throw new Error('Production cannot serve a demo/mock fixture database.');
if (config.DATABASE_URL.startsWith('file:')) {
  config.DATABASE_URL = `file:${path.resolve(config.DATABASE_URL.slice(5)).replaceAll('\\', '/')}`;
}
