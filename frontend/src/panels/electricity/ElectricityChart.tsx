import { memo, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { PendingHold } from '../../stage/prepare';
import type { FinalSlot, PriceWindow } from '../../api/types';
import { useI18n } from '../../i18n/I18nProvider';
import {
  componentsOf,
  PRICE_COMPONENTS,
  priceLevels,
  slotCents,
  type PriceComponent,
  type PriceLevel,
  type PriceMode,
} from '../../lib/electricity';
import { BAR_STAGGER_TOTAL_MS } from '../../motion/tokens';
import { useMinute } from '../../clock/ticker';

export type ElectricityChartProps = {
  prices: FinalSlot[];
  currentFrom: string | null;
  highlight: PriceWindow | null;
  label: string;
  /** Final price as stacked components (default), or the exchange price coloured by level. */
  mode?: PriceMode;
  height?: number;
  /** Set to a new value to grow the bars from the baseline (a new day or scene); null draws nothing. */
  draw?: string | null;
  /** Wait this long (ms) before growing, e.g. until a scene wipe has finished. */
  drawDelay?: number;
};

type Point = Record<PriceComponent, number> & {
  from: string;
  to: string;
  spot: number;
  final: number;
  level: PriceLevel;
  slot: FinalSlot;
};

const levelFill: Record<PriceLevel, string> = {
  cheap: 'fill-bar-cheap',
  mid: 'fill-bar-mid',
  dear: 'fill-bar-dear',
};

/** Component colours: the categorical series, in fixed order. */
export const componentFill: Record<PriceComponent, string> = {
  energy: 'fill-series-1',
  network: 'fill-series-2',
  state: 'fill-series-3',
  vat: 'fill-series-4',
};
export const componentSwatch: Record<PriceComponent, string> = {
  energy: 'bg-series-1',
  network: 'bg-series-2',
  state: 'bg-series-3',
  vat: 'bg-series-4',
};

function toPoints(prices: FinalSlot[], mode: PriceMode): Point[] {
  const level = priceLevels(prices, mode);
  return prices.map((slot) => ({
    from: slot.from,
    to: slot.to,
    spot: slotCents(slot, 'spot'),
    final: slotCents(slot, 'final'),
    level: level(slot),
    slot,
    ...(slot.breakdown ? componentsOf(slot.breakdown) : { energy: slotCents(slot, 'spot'), network: 0, state: 0, vat: 0 }),
  }));
}

/** Contiguous runs of slots matching a test, as [first from, last from] category pairs. */
function runs(data: Point[], test: (point: Point) => boolean): [string, string][] {
  const result: [string, string][] = [];
  let start: string | null = null;
  let last: string | null = null;
  for (const point of data) {
    if (test(point)) {
      start ??= point.from;
      last = point.from;
    } else if (start && last) {
      result.push([start, last]);
      start = null;
    }
  }
  if (start && last) result.push([start, last]);
  return result;
}

/** The day's prices: final price stacked by component (night network rate shaded), or the exchange price. */
export function ElectricityChart({
  prices,
  currentFrom,
  highlight,
  label,
  mode = 'final',
  height = 180,
  draw = null,
  drawDelay = 0,
}: ElectricityChartProps) {
  const { t } = useI18n();
  const plot = useRef<HTMLDivElement>(null);

  // A new draw value grows the bars already drawn, left to right within 300 ms: one class on the
  // plot starts every bar's CSS animation in a single style pass; the chart never re-renders for it.
  useLayoutEffect(() => {
    const element = plot.current;
    if (draw === null || !element) return undefined;
    element.classList.remove('bars-grow');
    void element.offsetWidth;
    element.classList.add('bars-grow');
    return () => element.classList.remove('bars-grow');
  }, [draw]);

  const hasNight = prices.some((slot) => slot.networkPeriod === 'night');
  return (
    <figure className="text-muted">
      <figcaption className="sr-only">{label}</figcaption>
      <div
        ref={plot}
        style={
          {
            height,
            '--bar-last': Math.max(1, prices.length - 1),
            '--bar-stagger': `${BAR_STAGGER_TOTAL_MS}ms`,
            '--bar-start': `${drawDelay}ms`,
          } as CSSProperties
        }
        aria-hidden="true"
        className="relative"
      >
        <Bars prices={prices} highlight={highlight} mode={mode} height={height} />
        {currentFrom && <NowMarker prices={prices} label={t.electricity.nowMarker} />}
      </div>
      <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs" aria-hidden="true">
        {mode === 'final' ? (
          PRICE_COMPONENTS.map((key) => (
            <LegendItem key={key} className={componentSwatch[key]} label={t.electricity.components[key]} />
          ))
        ) : (
          <>
            <LegendItem className="bg-bar-cheap" label={t.electricity.legendCheap} />
            <LegendItem className="bg-bar-mid" label={t.electricity.legendMid} />
            <LegendItem className="bg-bar-dear" label={t.electricity.legendDear} />
          </>
        )}
        {hasNight && <LegendItem className="bg-ink/10" label={t.electricity.legendNight} />}
        {highlight && <LegendItem className="bg-accent/25" label={t.electricity.legendWindow} />}
      </ul>
    </figure>
  );
}

/** A round step for about `count` axis intervals over `range`. */
function niceStep(range: number, count: number): number {
  const raw = range / Math.max(1, count);
  const power = 10 ** Math.floor(Math.log10(raw || 1));
  const unit = raw / power;
  return (unit <= 1 ? 1 : unit <= 2 ? 2 : unit <= 5 ? 5 : 10) * power;
}

/**
 * The plot as plain SVG (no chart library): one stacked bar per slot (or one exchange-price bar coloured by level),
 * the night network rate and the cheapest window shaded behind, a light grid, hour and price labels, and the receipt
 * of the slot under the pointer. Memoised on its data, so a minute tick or a draw replay never rebuilds it.
 */
const Bars = memo(function Bars({ prices, highlight, mode, height }: { prices: FinalSlot[]; highlight: PriceWindow | null; mode: PriceMode; height: number }) {
  const { fmt } = useI18n();
  const holder = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  useLayoutEffect(() => {
    const element = holder.current;
    if (!element) return undefined;
    setWidth(element.clientWidth);
    if (typeof ResizeObserver === 'undefined') return undefined;
    const observer = new ResizeObserver(() => setWidth(element.clientWidth));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const data = toPoints(prices, mode);
  const plotW = Math.max(0, width - PLOT.left);
  const plotH = Math.max(0, height - PLOT.top - PLOT.bottom);
  const stacks = data.map((point) => (mode === 'final' ? PRICE_COMPONENTS.map((key) => point[key]) : [point.spot]));
  const tops = stacks.map((parts) => parts.reduce((sum, value) => sum + Math.max(0, value), 0));
  const bottoms = stacks.map((parts) => parts.reduce((sum, value) => sum + Math.min(0, value), 0));
  const step = niceStep(Math.max(1, ...tops) - Math.min(0, ...bottoms), 3);
  const yMax = Math.ceil(Math.max(1, ...tops) / step) * step;
  const yMin = Math.floor(Math.min(0, ...bottoms) / step) * step;
  const y = (value: number) => PLOT.top + ((yMax - value) / (yMax - yMin)) * plotH;
  const band = data.length > 0 ? plotW / data.length : 0;
  const x = (index: number) => PLOT.left + index * band;
  const ticks: number[] = [];
  for (let value = yMin; value <= yMax + step / 2; value += step) ticks.push(value);
  const nights = runs(data, (point) => point.slot.networkPeriod === 'night');
  const window = highlight ? runs(data, (point) => point.from >= highlight.from && point.to <= highlight.to)[0] : undefined;
  const at = (from: string) => data.findIndex((point) => point.from === from);
  const shade = ([from, to]: [string, string]) => ({ x: x(at(from)), width: (at(to) - at(from) + 1) * band });
  const hovered = hover === null ? null : data[hover];

  return (
    <div
      ref={holder}
      className="absolute inset-0"
      onPointerMove={(event) => {
        const box = event.currentTarget.getBoundingClientRect();
        const index = Math.floor((event.clientX - box.left - PLOT.left) / (band || 1));
        setHover(index >= 0 && index < data.length ? index : null);
      }}
      onPointerLeave={() => setHover(null)}
    >
      {width === 0 ? (
        <PendingHold />
      ) : (
        <svg width={width} height={height} className="block overflow-visible">
          {nights.map((run) => (
            <rect key={run[0]} {...shade(run)} y={PLOT.top} height={plotH} className="fill-ink/[0.07]" />
          ))}
          {window && <rect {...shade(window)} y={PLOT.top} height={plotH} className="fill-accent/[0.12]" />}
          {ticks.map((value) => (
            <g key={value}>
              <line x1={PLOT.left} x2={width} y1={y(value)} y2={y(value)} stroke="currentColor" strokeOpacity={value === 0 ? 0.4 : 0.18} />
              <text x={PLOT.left - 6} y={y(value)} dy="0.32em" textAnchor="end" className="fill-current text-[11px]">
                {fmt.number(value, 0)}
              </text>
            </g>
          ))}
          {hovered && <rect x={x(hover ?? 0)} y={PLOT.top} width={band} height={plotH} className="fill-current opacity-[0.08]" />}
          {stacks.map((parts, index) => {
            let up = 0;
            let down = 0;
            const point = data[index];
            if (!point) return null;
            return parts.map((value, part) => {
              if (value === 0) return null;
              const from = value > 0 ? up : down;
              const to = from + value;
              if (value > 0) up = to;
              else down = to;
              const top = y(Math.max(from, to));
              const className = mode === 'final' ? componentFill[PRICE_COMPONENTS[part] ?? 'energy'] : levelFill[point.level];
              return (
                <rect
                  key={`${point.from}-${part}`}
                  x={x(index) + 0.5}
                  y={top}
                  width={Math.max(0.5, band - 1)}
                  height={Math.max(0, y(Math.min(from, to)) - top)}
                  className={`bar ${className}`}
                  style={{ '--bar-i': index, transformOrigin: `50% ${value > 0 ? 100 : 0}%` } as CSSProperties}
                />
              );
            });
          })}
          {data.map((point, index) => {
            const time = fmt.time(point.from);
            if (!time.endsWith(':00') || Number(time.slice(0, 2)) % 6 !== 0) return null;
            return (
              <text key={point.from} x={x(index)} y={height - PLOT.bottom + 16} className="fill-current text-[11px]">
                {time.slice(0, 2)}
              </text>
            );
          })}
        </svg>
      )}
      {hovered && (
        <div
          className="pointer-events-none absolute z-10"
          style={{ top: PLOT.top, left: Math.min(Math.max(0, x(hover ?? 0) + band + 8), Math.max(0, width - 224)) }}
        >
          <PriceTooltip point={hovered} mode={mode} />
        </div>
      )}
    </div>
  );
});

/** Plot-area offsets, matching the chart margins and axis sizes above. */
const PLOT = { left: 30, top: 16, bottom: 30 };

/**
 * "Now" as a line at the real time of day, moved once a minute with a short slide. Positioned in
 * the plot area with container units, so only its transform changes. It keeps its own clock so the
 * minute tick re-renders only this line.
 */
function NowMarker({ prices, label }: { prices: FinalSlot[]; label: string }) {
  const now = useMinute();
  const first = prices[0];
  const last = prices[prices.length - 1];
  if (!first || !last) return null;
  const start = Date.parse(first.from);
  const end = Date.parse(last.to);
  const share = (now - start) / (end - start);
  if (!(share >= 0 && share <= 1)) return null;
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute right-0 [container-type:inline-size]"
      style={{ left: PLOT.left, top: PLOT.top, bottom: PLOT.bottom }}
    >
      <div
        className="now-marker absolute inset-y-0 left-0 w-0 border-l-[1.5px] border-ink text-ink"
        style={{ transform: `translateX(calc(${share.toFixed(4)} * 100cqw))` }}
      >
        <span className="absolute -top-4 -translate-x-1/2 text-[11px] leading-none">{label}</span>
      </div>
    </div>
  );
}

function LegendItem({ className, label }: { className: string; label: string }) {
  return (
    <li className="flex items-center gap-1.5">
      <span className={`inline-block size-2.5 ${className}`} />
      {label}
    </li>
  );
}

/** Receipt-style breakdown for one slot. */
function PriceTooltip({ point, mode }: { point: Point; mode: PriceMode }) {
  const { fmt, t } = useI18n();
  return (
    <div className="min-w-[13rem] border border-rule bg-paper px-3 py-2 text-xs text-ink">
      <p className="text-muted">
        {fmt.time(point.from)}–{fmt.time(point.to)}
      </p>
      {point.slot.breakdown ? <Receipt slot={point.slot} /> : null}
      <p className="mt-1 flex justify-between gap-4 border-t border-ink pt-1 font-semibold">
        <span>{mode === 'final' ? t.electricity.finalLabel : t.electricity.spotLabel}</span>
        <span className="tabular-nums">
          {fmt.number(mode === 'final' ? point.final : point.spot, 2)} {t.electricity.unit}
        </span>
      </p>
    </div>
  );
}

/** The final price line by line: energy, margin, network (day/night), state fees, VAT. */
export function Receipt({ slot }: { slot: FinalSlot }) {
  const { fmt, t } = useI18n();
  const labels = t.onboarding.receipt;
  const rows = (['energy', 'sellerMargin', 'network', 'renewable', 'supplySecurity', 'balancing', 'excise', 'vat'] as const).filter(
    (key) => key !== 'sellerMargin' || slot.breakdown.sellerMargin !== 0,
  );
  return (
    <dl className="mt-1 space-y-0.5">
      {rows.map((key) => (
        <div key={key} className="flex justify-between gap-4">
          <dt>
            {labels[key]}
            {key === 'network' && <span className="text-muted"> ({slot.networkPeriod === 'day' ? labels.day : labels.night})</span>}
          </dt>
          <dd className="tabular-nums">{fmt.number(slot.breakdown[key], 2)}</dd>
        </div>
      ))}
    </dl>
  );
}
