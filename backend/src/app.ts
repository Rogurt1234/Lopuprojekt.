import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import { config } from './config.js';
import { authenticate, protectOrigin } from './middleware/auth.js';
import { errorHandler } from './lib/errors.js';
import { dataRouter } from './routes/data.js';
import { authRouter } from './routes/auth.js';
import { meRouter } from './routes/me.js';
import { featureRouter } from './routes/features.js';
import { personalRouter } from './routes/personal.js';
import rateLimit from 'express-rate-limit';
import swaggerUi from 'swagger-ui-express';
import { contractMiddleware, openApiDocument, healthSchema } from './api/schemas.js';
import { healthStatus } from './services/monitoring.js';
import { operationsRouter } from './routes/operations.js';
import { logger } from './logger.js';
import { v3Router } from './routes/v3.js';
import { v4Router } from './routes/v4.js';

export function createApp() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', config.TRUST_PROXY_HOPS);
  app.use(helmet());
  app.use((req, res, next) => {
    const start = Date.now();
    res.once('finish', () =>
      logger.info(
        {
          method: req.method,
          path: req.path,
          statusCode: res.statusCode,
          durationMs: Date.now() - start,
        },
        'HTTP request',
      ),
    );
    next();
  });
  app.use(cors({ origin: new URL(config.VITE_ORIGIN).origin, credentials: true }));
  app.use(
    '/api/v1',
    rateLimit({
      windowMs: 15 * 60_000,
      limit: config.API_RATE_LIMIT,
      standardHeaders: 'draft-8',
      legacyHeaders: false,
      message: {
        error: { code: 'RATE_LIMITED', message: 'Too many requests. Please retry later.' },
      },
    }),
  );
  for (const path of ['/api/v1/auth/login', '/api/v1/auth/register'])
    app.use(
      path,
      rateLimit({
        windowMs: 15 * 60_000,
        limit: 20,
        standardHeaders: 'draft-8',
        legacyHeaders: false,
        message: {
          error: {
            code: 'RATE_LIMITED',
            message: 'Too many authentication attempts. Please retry later.',
          },
        },
      }),
    );
  app.use(express.json({ limit: '16kb' }));
  app.use(cookieParser());
  app.get('/health', async (_req, res) => {
    const status = healthSchema.parse(await healthStatus());
    res.status(status.database === 'ok' ? 200 : 503).json(status);
  });
  app.get('/api/openapi.json', (_req, res) => res.json(openApiDocument()));
  app.use(
    '/api/docs',
    swaggerUi.serve,
    swaggerUi.setup(openApiDocument(), { customSiteTitle: 'Hommik API' }),
  );
  app.use(
    '/api/v1',
    (_req, res, next) => {
      res.set('Cache-Control', 'no-store');
      next();
    },
    protectOrigin,
    authenticate,
  );
  app.use(
    '/api/v1',
    rateLimit({
      windowMs: 15 * 60_000,
      limit: config.USER_RATE_LIMIT,
      keyGenerator: (req) => req.user?.id ?? 'guest',
      skip: (req) => !req.user,
      standardHeaders: 'draft-8',
      legacyHeaders: false,
      message: { error: { code: 'RATE_LIMITED', message: 'Account request limit reached.' } },
    }),
    contractMiddleware,
  );
  app.use('/api/v1/admin', operationsRouter);
  app.use('/api/v1/auth', authRouter);
  app.use('/api/v1/me', meRouter);
  app.use('/api/v1/me', personalRouter);
  app.use('/api/v1', v4Router);
  app.use('/api/v1', v3Router);
  app.use('/api/v1', featureRouter);
  app.use('/api/v1', dataRouter);
  app.use((_req, res) => {
    res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Endpoint not found.' } });
  });
  app.use(errorHandler);
  return app;
}
