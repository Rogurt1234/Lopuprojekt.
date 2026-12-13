import { ChevronDown } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';
import type { NewsSource, Region } from '../api/types';
import { useI18n } from '../i18n/I18nProvider';

type Props = {
  sources: NewsSource[];
  value: string[];
  onChange: (value: string[]) => void;
};

const REGIONS: Region[] = ['ee', 'world'];

/**
 * Sources as a multi-select, grouped by region: a button that opens a checkbox list. Escape or a
 * click outside closes it and returns focus to the button.
 */
export function SourcePicker({ sources, value, onChange }: Props) {
  const { t } = useI18n();
  const id = useId();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return undefined;
    const onPointer = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const toggle = (sourceId: string, on: boolean) =>
    onChange(on ? [...value, sourceId] : value.filter((item) => item !== sourceId));

  return (
    <div ref={root} className="relative">
      <button
        ref={button}
        type="button"
        className="chip gap-1"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-pressed={value.length > 0}
        onClick={() => setOpen((current) => !current)}
      >
        {t.news.sourcesButton(value.length)}
        <ChevronDown aria-hidden="true" className="size-3.5" />
      </button>
      {open && (
        <div
          id={`${id}-list`}
          className="absolute left-0 z-20 mt-1 max-h-[60vh] w-[min(22rem,calc(100vw-2rem))] overflow-y-auto border border-ink bg-paper p-3 text-sm"
        >
          {REGIONS.map((region) => {
            const group = sources.filter((source) => source.region === region);
            if (group.length === 0) return null;
            return (
              <fieldset key={region} className="mb-3 last:mb-0">
                <legend className="mb-1 text-xs font-medium text-muted">{t.news.sourcesGroup[region]}</legend>
                <ul className="grid grid-cols-1 gap-x-3 min-[420px]:grid-cols-2">
                  {group.map((source) => (
                    <li key={source.id}>
                      <label className="flex items-center gap-2 py-1">
                        <input
                          type="checkbox"
                          className="size-4 accent-[rgb(var(--accent))]"
                          checked={value.includes(source.id)}
                          onChange={(event) => toggle(source.id, event.target.checked)}
                        />
                        <span className="truncate">{source.name}</span>
                      </label>
                    </li>
                  ))}
                </ul>
              </fieldset>
            );
          })}
          {value.length > 0 && (
            <button type="button" className="mt-2 text-sm text-accent underline" onClick={() => onChange([])}>
              {t.news.sourcesClear}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
