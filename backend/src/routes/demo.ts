import { Router } from 'express';
import { config } from '../config.js';
import { AppError } from '../lib/errors.js';
import { requireUser } from '../middleware/auth.js';
import { demoCatalogue } from '../services/demo-catalog.js';
export const demoRouter = Router({ caseSensitive: true });
demoRouter.get(
  '/demo/catalog',
  (req, res, next) => {
    res.set('Cache-Control', 'private, no-store');
    if (!config.DEMO_MODE || !config.MOCK_MODE || config.NODE_ENV === 'production')
      throw new AppError(404, 'NOT_FOUND', 'Not found.');
    return requireUser(req, res, next);
  },
  async (req, res) => {
    res.vary('Cookie');
    res.json(await demoCatalogue(req.user!.id));
  },
);
