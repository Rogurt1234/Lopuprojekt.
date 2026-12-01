import type { PlaceLanguage } from '../place-names.js';
const labels = new Map<string, Intl.DisplayNames>();
export function countryDisplayName(
  type: 'currency' | 'language',
  code: string,
  language: PlaceLanguage,
  fallback: string | null,
) {
  const key = language + ':' + type;
  let names = labels.get(key);
  if (!names) {
    names = new Intl.DisplayNames([language], { type, fallback: 'code' });
    labels.set(key, names);
  }
  try {
    const name = names.of(code);
    return name && name !== code ? name : fallback;
  } catch {
    return fallback;
  }
}
const indicators: Record<string, Record<PlaceLanguage, string>> = {
  'NY.GDP.MKTP.CD': { et: 'SKP', en: 'GDP', ru: 'ВВП' },
  'NY.GDP.MKTP.KD.ZG': { et: 'SKP reaalkasv', en: 'Real GDP growth', ru: 'Реальный рост ВВП' },
  'FP.CPI.TOTL.ZG': {
    et: 'Tarbijahindade inflatsioon',
    en: 'CPI inflation',
    ru: 'Инфляция потребительских цен',
  },
  'SL.UEM.TOTL.ZS': { et: 'Töötuse määr', en: 'Unemployment', ru: 'Безработица' },
};
export const countryIndicatorName = (id: string, language: PlaceLanguage, fallback: string) =>
  indicators[id]?.[language] ?? fallback;
