import { useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { useElectricity } from '../api/queries';
import { useI18n } from '../i18n/I18nProvider';
import { applyMotionChoice, readMotionChoice, useReducedMotion } from '../lib/motion';
import { play } from '../motion/animate';
import { runFrames } from '../motion/frames';
import { RollingNumber } from '../motion/RollingNumber';
import { SplitFlap } from '../motion/SplitFlap';
import { duration, easing, distance, RING_REPEATS } from '../motion/tokens';
import type { Pace } from '../stage/choreography';
import type { StageItem } from '../stage/playlist';
import { FitLines } from '../stage/prepare';
import { SceneStage, type StageControls } from '../stage/SceneStage';
import { ElectricityChart } from '../panels/electricity/LazyElectricityChart';
import { Sparkline } from '../panels/markets/Sparkline';

/**
 * /dev/motion (development builds only): every animation of the motion system side by side, each
 * with a replay button, and a reduced-motion switch for this tab.
 */
export default function DevMotionPage() {
  const { t } = useI18n();
  const m = t.devMotion;
  const reduced = useReducedMotion();
  const [initial] = useState(readMotionChoice);
  useLayoutEffect(() => () => applyMotionChoice(initial, false), [initial]);

  return (
    <div className="space-y-2 pb-16">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-ink pb-4">
        <div>
          <h1 className="font-serif text-4xl font-semibold">{m.title}</h1>
          <p className="mt-1 max-w-prose text-sm text-muted">{m.lead}</p>
        </div>
        <label className="flex items-center gap-2 text-sm font-medium">
          <input
            type="checkbox"
            className="size-4 accent-[rgb(var(--accent))]"
            checked={reduced}
            onChange={(event) => applyMotionChoice(event.target.checked ? 'on' : 'off', false)}
          />
          {m.reduced}
        </label>
      </header>
      <Tokens />
      <div className="grid gap-px bg-rule md:grid-cols-2">
        <FlapDemo />
        <RollDemo />
        <ChartDemo />
        <NowDemo />
        <SceneDemo />
        <BreakingDemo />
        <MapDemo />
        <TouchDemo />
        <ListDemo />
      </div>
      <p className="pt-4 text-sm">
        {/* The display is its own app (separate entry), so these are full page loads. */}
        <a className="text-accent underline" href="/ekraan">
          {m.openDisplay}
        </a>{' '}
        ·{' '}
        <a className="text-accent underline" href="/ekraan?perf=lite">
          {m.openDisplayLite}
        </a>
      </p>
    </div>
  );
}

function Demo({ title, note, onReplay, children }: { title: string; note: string; onReplay?: () => void; children: ReactNode }) {
  const { t } = useI18n();
  return (
    <section className="space-y-4 bg-paper p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="font-serif text-xl font-semibold">{title}</h2>
          <p className="text-sm text-muted">{note}</p>
        </div>
        {onReplay && (
          <button type="button" className="button-quiet h-8 shrink-0" onClick={onReplay}>
            {t.devMotion.replay}
          </button>
        )}
      </div>
      {children}
    </section>
  );
}

function Tokens() {
  const { t } = useI18n();
  const dots = useRef<(HTMLSpanElement | null)[]>([]);
  const names = Object.keys(duration) as (keyof typeof duration)[];
  const replay = () =>
    dots.current.forEach((dot, index) => {
      const name = names[index];
      if (dot && name) play(dot, [{ transform: 'translateX(0)' }, { transform: 'translateX(calc(100cqw - 100%))' }], { duration: name, fill: 'forwards' });
    });
  return (
    <Demo title={t.devMotion.tokens} note={t.devMotion.tokensNote(easing.standard, easing.exit, distance.max)} onReplay={replay}>
      <ul className="space-y-2">
        {names.map((name, index) => (
          <li key={name} className="grid grid-cols-[7rem_1fr] items-center gap-3 text-sm">
            <span className="tabular-nums">
              {name} · {duration[name]} ms
            </span>
            <span className="relative block h-3 border-b border-rule [container-type:inline-size]">
              <span ref={(element) => (dots.current[index] = element)} className="absolute left-0 top-0 block size-3 bg-ink" />
            </span>
          </li>
        ))}
      </ul>
    </Demo>
  );
}

const CLOCKS = ['07:41', '07:42', '07:59', '08:00'];
const PRICES = ['11,8', '12,4', '9,7', '10,2'];
const DEPARTURES = ['08:15', '08:17', '08:24', '08:31'];

function FlapDemo() {
  const { t } = useI18n();
  const [step, setStep] = useState(0);
  const at = (list: string[]) => list[step % list.length] ?? '';
  return (
    <Demo title={t.devMotion.flap} note={t.devMotion.flapNote} onReplay={() => setStep((value) => value + 1)}>
      <div className="dark flex flex-wrap items-end gap-6 bg-paper p-4 text-ink">
        <SplitFlap value={at(CLOCKS)} tiles className="text-5xl font-normal" />
        <SplitFlap value={at(PRICES)} className="text-5xl font-normal" />
        <SplitFlap value={at(DEPARTURES)} tiles className="text-3xl" />
      </div>
    </Demo>
  );
}

function RollDemo() {
  const { t, fmt } = useI18n();
  const [values, setValues] = useState({ stock: 187.42, temp: -3, rate: 1.0842 });
  const nudge = (sign: 1 | -1) =>
    setValues((v) => ({ stock: v.stock + sign * 1.37, temp: v.temp + sign, rate: v.rate + sign * 0.0031 }));
  return (
    <Demo title={t.devMotion.roll} note={t.devMotion.rollNote}>
      <div className="flex flex-wrap items-end gap-6 text-4xl font-normal">
        <RollingNumber value={values.stock} text={fmt.number(values.stock, 2)} arrow />
        <RollingNumber value={values.temp} text={fmt.temp(values.temp)} />
        <RollingNumber value={values.rate} text={fmt.number(values.rate, 4)} />
      </div>
      <div className="flex gap-2">
        <button type="button" className="button-quiet h-8" onClick={() => nudge(1)}>
          {t.devMotion.up}
        </button>
        <button type="button" className="button-quiet h-8" onClick={() => nudge(-1)}>
          {t.devMotion.down}
        </button>
      </div>
    </Demo>
  );
}

const SPARK = [3, 4, 3.6, 5, 4.4, 6, 5.2, 6.8, 6.1, 7.4];

function ChartDemo() {
  const { t } = useI18n();
  const electricity = useElectricity('today');
  const [run, setRun] = useState(0);
  const prices = electricity.data?.prices ?? [];
  return (
    <Demo title={t.devMotion.charts} note={t.devMotion.chartsNote} onReplay={() => setRun((value) => value + 1)}>
      {prices.length > 0 ? (
        <ElectricityChart prices={prices} currentFrom={null} highlight={null} label={t.devMotion.charts} height={140} draw={`run${run}`} />
      ) : (
        <p className="text-sm text-muted">{t.devMotion.noData}</p>
      )}
      <Sparkline key={run} values={SPARK} label={t.devMotion.charts} draw={0} className="h-10 w-48" />
    </Demo>
  );
}

function NowDemo() {
  const { t } = useI18n();
  const [share, setShare] = useState(0.3);
  return (
    <Demo title={t.devMotion.now} note={t.devMotion.nowNote} onReplay={() => setShare((value) => (value + 1 / 24) % 1)}>
      <div className="relative h-16 border-b border-ink [container-type:inline-size]">
        <div
          className="now-marker absolute inset-y-0 left-0 border-l-[1.5px] border-ink"
          style={{ transform: `translateX(calc(${share.toFixed(4)} * 100cqw))` }}
        />
      </div>
    </Demo>
  );
}

type DemoScene = StageItem & { name: string; headline: string };
const STYLES: (Pace | 'lite')[] = ['calm', 'normal', 'fast', 'lite'];

/** The wall's stage with three stories: each switch in the chosen choreography (reduced motion follows the switch above). */
function SceneDemo() {
  const { t } = useI18n();
  const reduced = useReducedMotion();
  const controls = useRef<StageControls | null>(null);
  const [style, setStyle] = useState<Pace | 'lite'>('calm');
  // Long enough that only the button moves it.
  const scenes = useMemo<DemoScene[]>(
    () => [1, 2, 3].map((index) => ({ id: `demo-${index}`, dwellMs: 3_600_000, group: 'news', name: t.devMotion.sceneName(index), headline: t.devMotion.sceneHeadline(index) })),
    [t],
  );
  return (
    <Demo title={t.devMotion.scene} note={t.devMotion.sceneNote}>
      <SceneStage
        items={scenes}
        style={reduced ? 'reduced' : style}
        held={false}
        label={t.devMotion.scene}
        controls={controls}
        className="h-44 border border-rule"
        render={(scene) => (
          <article className="p-4">
            <p data-ch="label" className="border-b border-ink pb-1 text-xs font-semibold">
              {scene.name}
            </p>
            <FitLines as="p" role="headline" text={scene.headline} sizes={[30, 26, 22]} lines={3} className="mt-2 font-serif font-semibold leading-tight [text-wrap:balance]" />
            <FitLines role="summary" text={t.devMotion.longHeadline} sizes={[15, 14, 13]} lines={2} className="mt-2 text-muted [text-wrap:pretty]" />
          </article>
        )}
      />
      <div className="flex flex-wrap gap-2">
        {STYLES.map((value) => (
          <button key={value} type="button" className="chip h-8" aria-pressed={style === value} onClick={() => setStyle(value)}>
            {value === 'lite' ? t.devMotion.lite : t.remote.speeds[value]}
          </button>
        ))}
        <button type="button" className="button-quiet h-8" onClick={() => controls.current?.step(1)}>
          {t.devMotion.next}
        </button>
      </div>
    </Demo>
  );
}


function BreakingDemo() {
  const { t } = useI18n();
  const [run, setRun] = useState(0);
  return (
    <Demo title={t.devMotion.breaking} note={t.devMotion.breakingNote} onReplay={() => setRun((value) => value + 1)}>
      <div className="overflow-hidden border border-rule">
        <div key={run} className="just-in bg-breaking px-3 py-1.5 text-sm text-on-breaking">
          <span className="font-semibold">{t.world.justIn}</span> · {t.devMotion.sceneHeadline(1)}
        </div>
        <div className="h-10" />
      </div>
    </Demo>
  );
}

/** The same parameters the globe uses: markers 0.8 → 1 with a fade (fast), one ring up to three times. */
function MapDemo() {
  const { t } = useI18n();
  const marker = useRef<SVGCircleElement>(null);
  const ring = useRef<SVGCircleElement>(null);
  const stops = useRef<(() => void)[]>([]);
  const replay = () => {
    stops.current.forEach((stop) => stop());
    stops.current = [];
    const m = marker.current;
    const r = ring.current;
    if (!m || !r) return;
    stops.current.push(
      runFrames('fast', 'standard', (k) => {
        m.setAttribute('r', String(8 * (0.8 + 0.2 * k)));
        m.style.opacity = String(k);
      }),
    );
    const round = (n: number) => {
      stops.current.push(
        runFrames(
          'slow',
          'standard',
          (k, raw) => {
            r.setAttribute('r', String(8 + 16 * k));
            r.style.opacity = String(1 - raw);
          },
          () => (n + 1 < RING_REPEATS ? round(n + 1) : (r.style.opacity = '0')),
        ),
      );
    };
    round(0);
  };
  return (
    <Demo title={t.devMotion.map} note={t.devMotion.mapNote} onReplay={replay}>
      <svg viewBox="0 0 200 80" className="h-24 w-full bg-[#17191d]" aria-hidden="true">
        <circle ref={ring} cx={100} cy={40} r={8} fill="none" stroke="#ff5b4f" strokeWidth={2} opacity={0} />
        <circle ref={marker} cx={100} cy={40} r={8} fill="#ff5b4f" />
      </svg>
    </Demo>
  );
}

function TouchDemo() {
  const { t } = useI18n();
  const card = useRef<HTMLDivElement>(null);
  const start = useRef<number | null>(null);
  const [tap, setTap] = useState<{ x: number; y: number; key: number } | null>(null);
  const dot = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    if (tap && dot.current) play(dot.current, [{ opacity: 0 }, { opacity: 1 }], { duration: 'fast' });
  }, [tap]);
  return (
    <Demo title={t.devMotion.touch} note={t.devMotion.touchNote}>
      <button type="button" className="button-quiet h-10">
        {t.devMotion.press}
      </button>
      <div
        className="relative h-24 touch-none select-none overflow-hidden border border-rule"
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId);
          start.current = event.clientX;
          const box = event.currentTarget.getBoundingClientRect();
          setTap({ x: event.clientX - box.left, y: event.clientY - box.top, key: event.timeStamp });
        }}
        onPointerMove={(event) => {
          if (start.current === null || !card.current) return;
          card.current.style.transform = `translateX(${event.clientX - start.current}px)`;
        }}
        onPointerUp={(event) => {
          const from = start.current;
          start.current = null;
          const element = card.current;
          if (from === null || !element) return;
          const dx = event.clientX - from;
          element.style.transform = '';
          play(element, [{ transform: `translateX(${dx}px)` }, { transform: 'translateX(0)' }], { duration: 'base' });
        }}
      >
        <div ref={card} className="absolute inset-2 flex items-center justify-center bg-sunken text-sm text-muted">
          {t.devMotion.swipeHere}
        </div>
        {tap && (
          <span
            key={tap.key}
            ref={dot}
            aria-hidden="true"
            className="pointer-events-none absolute size-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink/80"
            style={{ left: tap.x, top: tap.y }}
          />
        )}
      </div>
    </Demo>
  );
}

function ListDemo() {
  const { t } = useI18n();
  const [run, setRun] = useState(0);
  const [gone, setGone] = useState(false);
  return (
    <Demo
      title={t.devMotion.lists}
      note={t.devMotion.listsNote(distance.line, distance.max)}
      onReplay={() => {
        setRun((value) => value + 1);
        setGone(false);
      }}
    >
      <ul className="divide-y divide-rule border-y border-rule text-sm">
        <li key={run} className="slide-in py-2">
          {t.devMotion.arrived}
        </li>
        <li className="leave py-2" data-gone={gone}>
          <button type="button" className="underline" onClick={() => setGone(true)}>
            {t.devMotion.dismiss}
          </button>
        </li>
      </ul>
      <div key={`s${run}`} className="step-forward border border-rule p-2 text-sm">
        {t.devMotion.step}
      </div>
      <span aria-hidden="true" className="skeleton-pulse block h-4 w-2/3 bg-rule/70" />
    </Demo>
  );
}
