import {
  putApiV1MeEnergySettingsV2,
  putApiV1MeEnergySettingsMoney,
  putApiV1MePreferencesMoney,
  putApiV1MePortfolioByIdMoney,
  putApiV1OnboardingStepsByStepIdMoney,
  postApiV1MeFeedbackMoney,
} from '../src/operations.generated.js';
import type { HommikClient } from '../src/client.js';
declare const client: HommikClient;
putApiV1MeEnergySettingsV2(client, { body: { sellerMarginCentsKwh: 1 } });
putApiV1MeEnergySettingsMoney(client, {
  body: { sellerMargin: { amount: 1, currency: 'EUR', unit: 'c/kWh', incVat: false } },
});
putApiV1MePreferencesMoney(client, {
  body: { notifications: { electricityBelow: null }, energy: { fixedPrice: null } },
});
putApiV1MePortfolioByIdMoney(client, {
  params: { path: { id: 'holding' } },
  body: { quantity: 2 },
});
putApiV1MePortfolioByIdMoney(client, {
  params: { path: { id: 'holding' } },
  body: { buyPrice: { amount: 10, currency: 'USD', unit: 'quote', incVat: null }, currency: 'USD' },
});
putApiV1OnboardingStepsByStepIdMoney(client, {
  params: { path: { stepId: 'energy' } },
  body: { data: { sellerMargin: { amount: 1, currency: 'EUR', unit: 'c/kWh', incVat: false } } },
});
putApiV1OnboardingStepsByStepIdMoney(client, {
  params: { path: { stepId: 'news' } },
  body: { data: { sources: ['err-et'] } },
});
// @ts-expect-error Existing V2 helpers keep their numeric JSON body.
putApiV1MeEnergySettingsV2(client, {
  body: { sellerMargin: { amount: 1, currency: 'EUR', unit: 'c/kWh', incVat: false } },
});
// @ts-expect-error Money helpers reject native numeric aliases.
putApiV1MeEnergySettingsMoney(client, { body: { sellerMarginCentsKwh: 1 } });
// @ts-expect-error Electricity inputs require cents/kWh.
putApiV1MeEnergySettingsMoney(client, {
  body: { sellerMargin: { amount: 1, currency: 'EUR', unit: 'EUR/MWh', incVat: false } },
});
// @ts-expect-error Seller margin is an ex-VAT input.
putApiV1MeEnergySettingsMoney(client, {
  body: { sellerMargin: { amount: 1, currency: 'EUR', unit: 'c/kWh', incVat: true } },
});
// @ts-expect-error A price update requires an explicit quote currency.
putApiV1MePortfolioByIdMoney(client, {
  params: { path: { id: 'holding' } },
  body: { buyPrice: { amount: 1, currency: 'EUR', unit: 'quote', incVat: null } },
});
// @ts-expect-error Onboarding must correlate path and body section.
putApiV1OnboardingStepsByStepIdMoney(client, {
  params: { path: { stepId: 'news' } },
  body: { data: { sellerMargin: { amount: 1, currency: 'EUR', unit: 'c/kWh', incVat: false } } },
});
// @ts-expect-error Onboarding sections are flat, not nested under another energy key.
putApiV1OnboardingStepsByStepIdMoney(client, {
  params: { path: { stepId: 'energy' } },
  body: { data: { energy: {} } },
});
// @ts-expect-error Canonical preferences exclude derived legacy language fields.
putApiV1MePreferencesMoney(client, { body: { language: 'fi' } });
// @ts-expect-error Feedback price tax basis is unknown and must be null.
postApiV1MeFeedbackMoney(client, {
  body: {
    itemType: 'electricity',
    itemId: 'slot',
    issue: 'price',
    context: { expectedPrice: { amount: 1, currency: 'EUR', unit: 'c/kWh', incVat: true } },
  },
});
// @ts-expect-error Unsupported operations are excluded from the raw canonical-input transport.
client.rawMoney.POST('/api/v1/auth/login', {
  body: { email: 'demo@hommik.test', password: 'password' },
});
