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

export function createApp() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', config.TRUST_PROXY_HOPS);
  app.use(helmet());
  app.use(cors({ origin: new URL(config.VITE_ORIGIN).origin, credentials: true }));
  app.use(express.json({ limit: '16kb' }));
  app.use(cookieParser());
  app.use(
    '/api/v1',
    (_req, res, next) => {
      res.set('Cache-Control', 'no-store');
      next();
    },
    protectOrigin,
    authenticate,
  );
  app.use('/api/v1/auth', authRouter);
  app.use('/api/v1/me', meRouter);
  app.use('/api/v1/me', personalRouter);
  app.use('/api/v1', featureRouter);
  app.use('/api/v1', dataRouter);
  app.use((_req, res) => {
    res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Endpoint not found.' } });
  });
  app.use(errorHandler);
  return app;
}
