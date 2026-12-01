import 'dotenv/config';
import path from 'node:path';
import { z } from 'zod';

const boolean = z.enum(['true', 'false']).transform((value) => value === 'true');
const schema = z.object({
  ADMIN_EMAILS: z
    .string()
    .default('')
    .transform((value) =>
      value
        .split(',')
        .map((email) => email.trim().toLowerCase())
        .filter(Boolean),
    ),
  API_RATE_LIMIT: z.coerce.number().int().min(1).default(300),
  USER_RATE_LIMIT: z.coerce.number().int().min(1).default(600),
  WRITE_RATE_LIMIT: z.coerce.number().int().min(1).default(120),
  DB_POOL_SIZE: z.coerce.number().int().min(1).max(100).default(10),
  DB_POOL_TIMEOUT_SECONDS: z.coerce.number().int().min(1).max(120).default(10),
  CIRCUIT_FAILURE_THRESHOLD: z.coerce.number().int().min(1).max(100).default(5),
  CIRCUIT_RESET_MS: z.coerce.number().int().min(1000).max(300000).default(30000),
  METRICS_TOKEN: z.string().default(''),
  SENTRY_DSN: z.union([z.literal(''), z.url()]).default(''),
  INTEGRATIONS_KEY: z.string().default(''),
  INTEGRATIONS_PREVIOUS_KEYS: z.string().max(1000).default(''),
  GOOGLE_CALENDAR_CLIENT_ID: z.string().default(''),
  GOOGLE_CALENDAR_CLIENT_SECRET: z.string().default(''),
  OUTLOOK_CLIENT_ID: z.string().default(''),
  OUTLOOK_CLIENT_SECRET: z.string().default(''),
  OUTLOOK_TENANT: z
    .string()
    .regex(/^[A-Za-z0-9.-]+$/)
    .default('common'),
  CALENDAR_WRITES_ENABLED: boolean.default(false),
  SSE_BROKER_MS: z.coerce.number().int().min(100).max(5000).default(250),
  DATABASE_URL: z.string().default('file:./dev.db'),
  SESSION_SECRET: z.string().min(32),
  FINNHUB_KEY: z.string().default(''),
  MARKET_DATA_PROVIDER: z.enum(['legacy', 'twelvedata']).default('legacy'),
  MARKET_DATA_COMMERCIAL: boolean.default(false),
  TWELVE_DATA_KEY: z.string().default(''),
  TWELVE_DATA_EXTERNAL_DISPLAY_APPROVED: boolean.default(false),
  TWELVE_DATA_LICENSED_SYMBOLS: z.string().default(''),
  TWELVE_DATA_RETENTION_DAYS: z.coerce.number().int().min(1).max(3650).default(1),
  TWELVE_DATA_MIN_INTERVAL_MS: z.coerce.number().int().min(0).max(60000).default(1000),
  ENTSOE_TOKEN: z.string().default(''),
  FINGRID_API_KEY: z.string().default(''),
  FORECAST_SERVICE_URL: z
    .url()
    .refine((value) => {
      const url = new URL(value);
      return (
        ['http:', 'https:'].includes(url.protocol) &&
        !url.username &&
        !url.password &&
        !url.search &&
        !url.hash &&
        url.pathname === '/'
      );
    }, 'Forecast service URL must be an HTTP(S) origin')
    .default('http://127.0.0.1:8010'),
  FORECAST_DATA_DIR: z.string().default('../forecast/var'),
  FORECAST_SERVICE_TOKEN: z.string().default(''),
  FORECAST_ENABLED: boolean.default(true),
  FORECAST_BACKFILL_START: z.iso.date().default('2023-12-01'),
  FORECAST_HTTP_TIMEOUT_MS: z.coerce.number().int().min(1000).max(120000).default(60000),
  FORECAST_WEATHER_INTERVAL_MS: z.coerce.number().int().min(1500).max(60000).default(2500),
  FIRMS_MAP_KEY: z.string().default(''),
  PREDICTIONS_PROVIDER: z.enum(['manifold', 'polymarket']).default('manifold'),
  AISSTREAM_KEY: z.string().default(''),
  MAP_JOBS_ENABLED: boolean.default(true),
  MAP_HTTP_TIMEOUT_MS: z.coerce.number().int().min(100).max(30000).default(8000),
  MAP_HISTORY_DAYS: z.coerce.number().int().min(31).max(3660).default(366),
  FINNHUB_WS_ENABLED: boolean.default(true),
  FINNHUB_WS_MAX_SYMBOLS: z.coerce.number().int().min(1).max(50).default(20),
  EVENT_BREAKING_THRESHOLD: z.coerce.number().int().min(0).max(100).default(80),
  EVENT_BREAKING_MIN_OUTLETS: z.coerce.number().int().min(1).max(20).default(3),
  STREAM_POLL_SECONDS: z.coerce.number().int().min(10).max(600).default(60),
  STREAM_RETENTION_HOURS: z.coerce.number().int().min(24).max(168).default(24),
  STREAM_MAX_CLIENTS: z.coerce.number().int().min(1).max(10000).default(2000),
  ALPHAVANTAGE_KEY: z.string().default(''),
  PORT: z.coerce.number().int().min(1).max(65535).default(3001),
  HOST: z.string().default('127.0.0.1'),
  VITE_ORIGIN: z.url().default('http://localhost:5173'),
  PUBLIC_APP_URL: z.url().default('http://localhost:5173'),
  MEDIA_DIR: z.string().default('./var/media'),
  DEVICE_RELEASE_HOSTS: z.string().default(''),
  OPENSKY_LICENSED: boolean.default(false),
  OPENSKY_CLIENT_ID: z.string().default(''),
  OPENSKY_CLIENT_SECRET: z.string().default(''),
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  MOCK_MODE: boolean.default(false),
  JOBS_ENABLED: boolean.default(true),
  LOG_LEVEL: z.enum(['silent', 'fatal', 'error', 'warn', 'info', 'debug', 'trace']).default('info'),
  HTTP_TIMEOUT_MS: z.coerce.number().int().min(100).max(60000).default(10000),
  HTTP_RETRIES: z.coerce.number().int().min(0).max(3).default(2),
  MARKET_MIN_INTERVAL_MS: z.coerce.number().int().min(0).default(12000),
  SESSION_DAYS: z.coerce.number().int().min(1).max(90).default(30),
  TRUST_PROXY_HOPS: z.coerce.number().int().min(0).max(5).default(0),
  ELECTRICITY_VAT_RATE: z.coerce.number().min(0).max(1).default(0.24),
  SMTP_HOST: z.string().default(''),
  SMTP_PORT: z.coerce.number().int().min(1).max(65535).default(587),
  SMTP_USER: z.string().default(''),
  SMTP_PASS: z.string().default(''),
  SMTP_FROM: z.string().default(''),
  SMTP_SECURE: boolean.default(false),
  VAPID_PUBLIC_KEY: z.string().default(''),
  VAPID_PRIVATE_KEY: z.string().default(''),
  VAPID_SUBJECT: z.string().default(''),
});
export const config = schema.parse(process.env);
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
