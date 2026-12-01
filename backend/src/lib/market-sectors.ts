export const SECTORS = {
  financials: { et: 'Finantssektor', en: 'Financials', ru: 'Финансы' },
  technology: { et: 'Tehnoloogia', en: 'Technology', ru: 'Технологии' },
  industrials: { et: 'Tööstus', en: 'Industrials', ru: 'Промышленность' },
  utilities: { et: 'Kommunaalteenused', en: 'Utilities', ru: 'Коммунальные услуги' },
  'consumer-staples': {
    et: 'Igapäevakaubad',
    en: 'Consumer Staples',
    ru: 'Потребительские товары первой необходимости',
  },
  'consumer-discretionary': {
    et: 'Kestvuskaubad',
    en: 'Consumer Discretionary',
    ru: 'Потребительские товары и услуги',
  },
  'communication-services': {
    et: 'Sideteenused',
    en: 'Communication Services',
    ru: 'Услуги связи',
  },
  'health-care': { et: 'Tervishoid', en: 'Health Care', ru: 'Здравоохранение' },
  energy: { et: 'Energia', en: 'Energy', ru: 'Энергетика' },
  materials: { et: 'Materjalid', en: 'Materials', ru: 'Материалы' },
  'real-estate': { et: 'Kinnisvara', en: 'Real Estate', ru: 'Недвижимость' },
  other: { et: 'Muu', en: 'Other', ru: 'Другое' },
} as const;
export type SectorLanguage = 'et' | 'en' | 'ru';
const aliases: Record<string, keyof typeof SECTORS> = {
  finance: 'financials',
  'financial services': 'financials',
  banking: 'financials',
  banks: 'financials',
  bank: 'financials',
  'information technology': 'technology',
  software: 'technology',
  semiconductors: 'technology',
  healthcare: 'health-care',
  'health technology': 'health-care',
  'real estate': 'real-estate',
  retail: 'consumer-discretionary',
  'consumer cyclical': 'consumer-discretionary',
  'consumer defensive': 'consumer-staples',
  'basic materials': 'materials',
  telecommunications: 'communication-services',
};
export function localizedSector(raw: string, language: SectorLanguage) {
  const name = raw.trim().toLowerCase().replace(/[-_]/g, ' '),
    sectorId = Object.keys(SECTORS).find((id) => id.replaceAll('-', ' ') === name) as
      | keyof typeof SECTORS
      | undefined;
  const id = sectorId ?? aliases[name] ?? 'other',
    sectorNames = SECTORS[id];
  return { sectorId: id, sectorNames, sector: sectorNames[language] };
}
