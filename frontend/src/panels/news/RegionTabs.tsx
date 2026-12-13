import type { Region } from '../../api/types';
import { useI18n } from '../../i18n/I18nProvider';

/** Kõik / Eesti / Maailm: the one region choice shared by the dashboard and /uudised. */
export function RegionTabs({ value, onChange }: { value: Region | undefined; onChange: (value: Region | undefined) => void }) {
  const { t } = useI18n();
  const options: { id: Region | undefined; label: string }[] = [
    { id: undefined, label: t.news.all },
    { id: 'ee', label: t.news.regionEe },
    { id: 'world', label: t.news.regionWorld },
  ];
  return (
    <div role="group" aria-label={t.news.regionFilter} className="flex border-b border-rule">
      {options.map((option) => (
        <button
          key={option.id ?? 'all'}
          type="button"
          aria-pressed={value === option.id}
          onClick={() => onChange(option.id)}
          className="-mb-px border-b-2 border-transparent px-3 py-1.5 text-sm text-muted hover:text-ink aria-pressed:border-ink aria-pressed:font-medium aria-pressed:text-ink"
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
