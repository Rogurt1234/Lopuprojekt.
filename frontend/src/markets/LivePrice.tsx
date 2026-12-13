import { MARKET_RANGES, type MarketRange } from '../api/types';
import { useI18n } from '../i18n/I18nProvider';
import type { Formatters } from '../i18n/format';
import { RollingNumber } from '../motion/RollingNumber';

/** Sub-euro Baltic shares need three decimals; everything else reads well with two. */
export function priceDigits(value: number): [number, number] {
  return Math.abs(value) < 1 ? [3, 4] : [2, 2];
}

export function formatPrice(fmt: Formatters, value: number): string {
  const [min, max] = priceDigits(value);
  return fmt.number(value, min, max);
}

/**
 * A live price: the digits roll to the new value with a short green/red underline, and a ▲/▼
 * stays beside it so the direction never depends on colour or motion.
 */
export function LivePrice({ value, className = '' }: { value: number; className?: string }) {
  const { fmt } = useI18n();
  return <RollingNumber value={value} text={formatPrice(fmt, value)} className={className} arrow />;
}

/** LIVE label with a steady dot: no pulsing. */
export function LiveBadge() {
  const { t } = useI18n();
  return (
    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-cheap" title={t.stocks.liveLabel}>
      <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
      {t.stocks.live}
      <span className="sr-only">, {t.stocks.liveLabel}</span>
    </span>
  );
}

export function RangeButtons({ value, onChange }: { value: MarketRange; onChange: (range: MarketRange) => void }) {
  const { t } = useI18n();
  return (
    <div role="group" aria-label={t.stocks.rangeLabel} className="flex flex-wrap gap-1">
      {MARKET_RANGES.map((range) => (
        <button
          key={range}
          type="button"
          className="chip min-w-[2.5rem] justify-center"
          aria-pressed={value === range}
          aria-label={`${t.stocks.ranges[range]}, ${t.stocks.rangeNames[range]}`}
          title={t.stocks.rangeNames[range]}
          onClick={() => onChange(range)}
        >
          {t.stocks.ranges[range]}
        </button>
      ))}
    </div>
  );
}
