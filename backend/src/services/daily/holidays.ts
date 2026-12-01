import { DateTime } from 'luxon';
import { holidaysForYear } from '../calendar.js';
export const russianHolidays: Record<string, string> = {
  Uusaasta: 'Новый год',
  Iseseisvuspäev: 'День независимости',
  Kevadpüha: 'Праздник весны',
  Võidupüha: 'День победы',
  Jaanipäev: 'Иванов день',
  Taasiseseisvumispäev: 'День восстановления независимости',
  Jõululaupäev: 'Сочельник',
  'Esimene jõulupüha': 'Первый день Рождества',
  'Teine jõulupüha': 'Второй день Рождества',
  'Suur reede': 'Страстная пятница',
  'Ülestõusmispühade 1. püha': 'Пасха',
  'Nelipühade 1. püha': 'Троица',
};
export function publicHolidays(
  year = DateTime.now().setZone('Europe/Tallinn').year,
  language: 'et' | 'en' | 'ru' = 'et',
) {
  return {
    year,
    holidays: holidaysForYear(year).map((row) => {
      const name_ru = russianHolidays[row.name] ?? row.name;
      return {
        date: row.date,
        name: language === 'et' ? row.name : language === 'en' ? row.nameEn : name_ru,
        name_et: row.name,
        name_en: row.nameEn,
        name_ru,
      };
    }),
    sourceUrl: 'https://www.riigiteataja.ee/akt/P%C3%9CTS',
    updatedAt: new Date().toISOString(),
    stale: false as const,
  };
}
