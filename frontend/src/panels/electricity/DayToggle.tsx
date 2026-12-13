import { useElectricity } from '../../api/queries';
import type { Day } from '../../api/types';
import { useI18n } from '../../i18n/I18nProvider';

/** Today / tomorrow switch; tomorrow stays disabled until Nord Pool has published its prices. */
export function DayToggle({ day, onChange }: { day: Day; onChange: (day: Day) => void }) {
  const { t } = useI18n();
  const tomorrow = useElectricity('tomorrow');
  const tomorrowReady = tomorrow.data?.available === true;
  const pending = tomorrow.data !== undefined && !tomorrowReady;

  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
      <div role="group" aria-label={t.electricity.dayToggle} className="flex">
        <button type="button" className="chip" aria-pressed={day === 'today'} onClick={() => onChange('today')}>
          {t.electricity.today}
        </button>
        <button
          type="button"
          className="chip -ml-px disabled:cursor-not-allowed disabled:opacity-50"
          aria-pressed={day === 'tomorrow'}
          aria-describedby={pending ? 'tomorrow-pending' : undefined}
          disabled={!tomorrowReady}
          onClick={() => onChange('tomorrow')}
        >
          {t.electricity.tomorrow}
        </button>
      </div>
      {pending && (
        <p id="tomorrow-pending" className="text-xs text-muted">
          {t.electricity.tomorrowPending}
        </p>
      )}
    </div>
  );
}
