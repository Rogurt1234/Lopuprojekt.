import { developmentClockEnabled, developmentClockNow } from './development-clock.js';
import { requestContext } from './request-context.js';
export const activeScenario = () =>
  developmentClockEnabled() ? requestContext.getStore()?.developmentScenario : undefined;
export function developmentReadKey() {
  const scenario = activeScenario(),
    clock = developmentClockNow();
  return scenario || clock !== undefined ? `${scenario ?? 'clock'}:${clock ?? 'real'}` : null;
}
export function usesMockElectricity(day: 'today' | 'tomorrow') {
  const scenario = activeScenario();
  return (
    developmentClockNow() !== undefined ||
    scenario === 'negative-prices' ||
    (scenario === 'no-tomorrow-prices' && day === 'tomorrow')
  );
}
