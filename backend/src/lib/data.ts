import { config } from '../config.js';
import type { Prisma } from '@prisma/client';
export const dataMeta = () => ({ updatedAt: new Date().toISOString(), stale: false });
export const dataOrigin = () =>
  config.MOCK_MODE || config.NODE_ENV === 'test' ? {} : { origin: 'real' };
export const projectionStoryOrigin = (): Prisma.StoryWhereInput =>
  config.MOCK_MODE || config.NODE_ENV === 'test'
    ? {}
    : { articles: { some: { origin: 'real' }, none: { origin: { not: 'real' } } } };
