import { lazy, Suspense, useEffect, useRef } from 'react';
import { SkeletonLines } from '../components/Skeleton';
import { useI18n } from '../i18n/I18nProvider';
import type { StopPickerProps } from './StopPicker';

const load = () => import('./StopPicker');
const StopPicker = lazy(load);

/** Loads the map picker (MapLibre and the PMTiles reader) in idle time, on the step before it is needed. */
export function prefetchStopPicker(): void {
  const start = () => void load();
  if ('requestIdleCallback' in window) window.requestIdleCallback(start, { timeout: 4000 });
  else setTimeout(start, 1500);
}

/**
 * The stop picker as a full-screen dialog. Its code (and MapLibre) loads only when it opens; Escape or "Valmis"
 * closes it and focus returns to the button that opened it.
 */
export function StopPickerDialog(props: StopPickerProps & { open: boolean }) {
  const { t } = useI18n();
  const opener = useRef<Element | null>(null);
  const { open, onClose } = props;
  useEffect(() => {
    if (!open) return undefined;
    opener.current = document.activeElement;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      if (opener.current instanceof HTMLElement) opener.current.focus();
    };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div role="dialog" aria-modal="true" aria-label={t.stops.title} className="fixed inset-0 z-50 bg-paper">
      <Suspense
        fallback={
          <div className="p-6" role="status" aria-busy="true">
            <SkeletonLines count={6} />
          </div>
        }
      >
        <StopPicker {...props} />
      </Suspense>
    </div>
  );
}
