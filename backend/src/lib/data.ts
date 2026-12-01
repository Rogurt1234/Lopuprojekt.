import { config } from '../config.js';
export const dataMeta = () => ({ updatedAt: new Date().toISOString(), stale: false });
export const dataOrigin = () =>
  config.MOCK_MODE || config.NODE_ENV === 'test' ? {} : { origin: 'real' };
