import type { Language } from '../api/types';

/** Picks `<field>_<lang>` from an API object (name_ru, description_et, …), falling back to Estonian. */
export function localise(entry: object, field: string, lang: Language): string {
  const record = entry as Record<string, unknown>;
  const value = record[`${field}_${lang}`] ?? record[`${field}_et`];
  return typeof value === 'string' ? value : '';
}
