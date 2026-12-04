import { config } from '../config.js';
import { requestContext } from './request-context.js';
export const developmentClockEnabled = () => config.MOCK_MODE && config.NODE_ENV !== 'production';
export function developmentClockNow() {
  return developmentClockEnabled() ? requestContext.getStore()?.developmentClock : undefined;
}
