import type { z } from 'zod';
import type { rawForecastSchema } from '../api/forecast-types.js';
import type { PriceSlot } from '../services/electricity.js';
import { activeScenario } from '../lib/development-controls.js';
import fixture from './data/v30-scenarios.json' with { type: 'json' };
type Slots = z.infer<typeof rawForecastSchema>['slots'];
export function scenarioForecast(slots: Slots, observed: PriceSlot[], tomorrowEnd: Date) {
  const scenario = activeScenario();
  if (scenario === 'negative-prices') {
    const p50 = fixture.settings.negativeSpotEurMwh;
    return {
      slots: slots.map((slot) => ({
        ...slot,
        p10: p50 - (slot.p50 - slot.p10),
        p50,
        p90: p50 + (slot.p90 - slot.p50),
      })),
      observed: observed.map((slot) => ({ ...slot, price: p50 })),
    };
  }
  return {
    slots,
    observed:
      scenario === 'no-tomorrow-prices'
        ? observed.filter((slot) => Date.parse(slot.from) >= +tomorrowEnd)
        : observed,
  };
}
