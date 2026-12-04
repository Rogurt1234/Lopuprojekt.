import { Router } from 'express';
import { officialSources } from '../services/official-sources/catalogue.js';
export const officialSourcesRouter = Router();
officialSourcesRouter.get('/reference/official-sources', async (_req, res) =>
  res.json(await officialSources()),
);
