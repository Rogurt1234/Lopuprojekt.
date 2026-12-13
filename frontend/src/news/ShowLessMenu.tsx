import { EyeOff } from 'lucide-react';
import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import type { Article, NewsFilterKind } from '../api/types';
import { useI18n } from '../i18n/I18nProvider';
import { categoryLabel } from '../world/category';

/** Distinct longer words from the headline, offered as keywords to hide. */
function suggestions(title: string): string[] {
  const words = title.match(/[\p{L}\p{N}][\p{L}\p{N}'’-]{4,}/gu) ?? [];
  return [...new Set(words.map((word) => word.toLocaleLowerCase()))].slice(0, 4);
}

type Props = { article: Article; onHide: (kind: NewsFilterKind, value: string) => Promise<void> };

export function ShowLessMenu({ article, onHide }: Props) {
  const { t } = useI18n();
  const id = useId();
  const [open, setOpen] = useState(false);
  const [keyword, setKeyword] = useState('');
  const [failed, setFailed] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return undefined;
    const onPointer = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      trigger.current?.focus();
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const hide = async (kind: NewsFilterKind, value: string) => {
    setFailed(false);
    try {
      await onHide(kind, value);
      setOpen(false);
    } catch {
      setFailed(true);
    }
  };

  const submitKeyword = (event: FormEvent) => {
    event.preventDefault();
    const value = keyword.trim();
    if (value.length >= 2 && value.length <= 100) void hide('keyword', value);
  };

  return (
    <div ref={root} className="relative">
      <button
        ref={trigger}
        type="button"
        aria-expanded={open}
        aria-controls={`${id}-menu`}
        aria-label={t.news.showLessLabel(article.title)}
        title={t.news.showLess}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex size-8 items-center justify-center text-muted hover:text-ink"
      >
        <EyeOff aria-hidden="true" className="size-4" />
      </button>
      {open && (
        <div
          id={`${id}-menu`}
          role="group"
          aria-label={t.news.showLess}
          className="absolute right-0 top-full z-20 mt-1 w-72 border border-ink bg-paper p-3 text-sm"
        >
          <p className="mb-2 font-medium">{t.news.showLess}</p>
          <div className="flex flex-col items-start gap-1">
            <button type="button" className="text-left hover:underline" onClick={() => void hide('source', article.source)}>
              {t.news.hideSource(article.sourceName)}
            </button>
            <button type="button" className="text-left hover:underline" onClick={() => void hide('category', article.category)}>
              {t.news.hideCategory(categoryLabel(article.category, t))}
            </button>
          </div>
          <form onSubmit={submitKeyword} className="mt-3 border-t border-rule pt-3">
            <label htmlFor={`${id}-keyword`} className="block text-xs text-muted">
              {t.news.hideKeyword}
            </label>
            <div className="mt-1 flex gap-2">
              <input
                id={`${id}-keyword`}
                className="field h-8"
                value={keyword}
                minLength={2}
                maxLength={100}
                aria-describedby={`${id}-hint`}
                onChange={(event) => setKeyword(event.target.value)}
              />
              <button type="submit" className="button-quiet" disabled={keyword.trim().length < 2}>
                {t.news.hide}
              </button>
            </div>
            <p id={`${id}-hint`} className="mt-1 text-xs text-muted">
              {t.news.keywordHint}
            </p>
            <div className="mt-2 flex flex-wrap gap-1">
              {suggestions(article.title).map((word) => (
                <button key={word} type="button" className="chip h-6 text-xs" onClick={() => setKeyword(word)}>
                  {word}
                </button>
              ))}
            </div>
          </form>
          {failed && <p className="mt-2 text-xs text-dear">{t.news.filterFailed}</p>}
        </div>
      )}
    </div>
  );
}
