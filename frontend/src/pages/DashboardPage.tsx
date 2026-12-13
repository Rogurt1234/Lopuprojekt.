import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import type { PanelId, Preferences } from '../api/types';
import { useI18n } from '../i18n/I18nProvider';
import { ErrorNote } from '../components/QueryView';
import { Skeleton } from '../components/Skeleton';
import { CurrencyPanel } from '../panels/currency/CurrencyPanel';
import { ElectricityPanel } from '../panels/electricity/ElectricityPanel';
import { MarketsPanel } from '../panels/markets/MarketsPanel';
import { NewsPanel } from '../panels/news/NewsPanel';
import { WeatherPanel } from '../panels/weather/WeatherPanel';
import { usePrefs } from '../prefs/PrefsProvider';
import { WorldPanel } from '../world/WorldPanel';
import { BalticPanel, DigestPanel, SignalsPanel, TransportPanel } from '../panels/extra/ExtraPanels';
import { NamedayLine } from '../components/Header';
import { NowRotator } from '../panels/now/NowRotator';

/** Panels this dashboard can draw, with their column width. Other v6 panel ids are skipped until built. */
const WIDTH: Partial<Record<PanelId, number>> = {
  news: 2,
  weather: 1,
  electricity: 1,
  markets: 1,
  currency: 1,
  map: 2,
  baltic: 1,
  signals: 1,
  transport: 1,
  digest: 1,
};
const drawable = (layout: PanelId[]) => layout.filter((id) => WIDTH[id] !== undefined);

type Place = { span: number; col: number; row: number };

/**
 * Places panels, in the user's order, on a grid with the given number of columns. News takes
 * two columns; the last panel of an unfilled row stretches so rows never leave an empty hole.
 * Knowing each panel's column lets the dashboard draw rules between columns only.
 */
function place(layout: PanelId[], columns: number): Place[] {
  const places: Place[] = [];
  let row = 0;
  let used = 0;
  const closeRow = () => {
    const last = places[places.length - 1];
    if (last && last.row === row) last.span += columns - used;
    row += 1;
    used = 0;
  };
  for (const id of layout) {
    const width = Math.min(WIDTH[id] ?? 1, columns);
    if (used + width > columns) closeRow();
    places.push({ span: width, col: used, row });
    used += width;
  }
  if (used > 0) closeRow();
  return places;
}

// Full class names, so Tailwind can find them in the source.
const md = {
  span: { 1: 'md:col-span-1', 2: 'md:col-span-2' } as Record<number, string>,
  first: 'md:border-l-0 md:pl-0',
  later: 'md:border-l md:pl-6',
  end: 'md:pr-0',
  inner: 'md:pr-6',
  top: 'md:border-t-0',
  below: 'md:border-t',
};
const xl = {
  span: {
    1: 'xl:col-span-1',
    2: 'xl:col-span-2',
    3: 'xl:col-span-3',
  } as Record<number, string>,
  first: 'xl:border-l-0 xl:pl-0',
  later: 'xl:border-l xl:pl-6',
  end: 'xl:pr-0',
  inner: 'xl:pr-6',
  top: 'xl:border-t-0',
  below: 'xl:border-t',
};

function placeClasses(p: Place, columns: number, set: typeof md): string {
  return [
    set.span[p.span],
    p.col === 0 ? set.first : set.later,
    p.col + p.span >= columns ? set.end : set.inner,
    p.row === 0 ? set.top : set.below,
  ].join(' ');
}

/**
 * Panels further down mount (and fetch) when they come near the viewport, so the first screen is not
 * held up by data nobody sees yet. A placeholder keeps their place meanwhile.
 */
function WhenNear({ children }: { children: ReactNode }) {
  const holder = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  // Already on screen: mount before the first paint, so nothing shifts.
  useLayoutEffect(() => {
    const box = holder.current?.getBoundingClientRect();
    if (box && box.top < window.innerHeight + 400) setNear(true);
  }, []);
  useEffect(() => {
    const element = holder.current;
    if (!element || near) return undefined;
    if (typeof IntersectionObserver === 'undefined') {
      setNear(true);
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => entry?.isIntersecting && setNear(true), { rootMargin: '400px' });
    observer.observe(element);
    return () => observer.disconnect();
  }, [near]);
  return near ? <>{children}</> : <div ref={holder} className="min-h-[24rem]" aria-hidden="true" />;
}

function Panel({ id, prefs }: { id: PanelId; prefs: Preferences }) {
  switch (id) {
    case 'news':
      return <NewsPanel prefs={prefs} />;
    case 'weather':
      return <WeatherPanel city={prefs.city} />;
    case 'electricity':
      return <ElectricityPanel />;
    case 'markets':
      return <MarketsPanel watchlist={prefs.watchlist} />;
    case 'currency':
      return <CurrencyPanel />;
    case 'map':
      return <WorldPanel />;
    case 'baltic':
      return <BalticPanel />;
    case 'signals':
      return <SignalsPanel />;
    case 'transport':
      return <TransportPanel />;
    case 'digest':
      return <DigestPanel />;
    default:
      return null;
  }
}

/** The page's heading is for assistive tech and outlines; the masthead already names the paper visually. */
export function DashboardPage() {
  const { t } = useI18n();
  return (
    <>
      <h1 className="sr-only">{t.dashboard.heading}</h1>
      {/* On phones the header has no room for name days; they open the page instead. */}
      <p className="pt-3 text-sm md:hidden">
        <NamedayLine />
      </p>
      {/* Needs no preferences: it holds its place from the first paint, so nothing below moves when it arrives. */}
      <NowRotator />
      <DashboardBody />
    </>
  );
}

function DashboardBody() {
  const { prefs, error } = usePrefs();
  const { t } = useI18n();

  if (!prefs) {
    if (error) return <ErrorNote error={error} onRetry={() => window.location.reload()} />;
    return (
      <div className="grid grid-cols-1 gap-8 py-6 md:grid-cols-2 xl:grid-cols-3" role="status" aria-busy="true">
        {/* Roughly the loaded panels' height, so the page does not jump when they arrive. */}
        <Skeleton className="h-[56rem] md:col-span-2" />
        <Skeleton className="h-[40rem]" />
      </div>
    );
  }

  const layout = drawable(prefs.layout);

  if (layout.length === 0) {
    return (
      <p className="py-10 text-muted">
        {t.dashboard.allHidden}{' '}
        <Link to="/seaded" className="text-accent underline">
          {t.nav.settings}
        </Link>
      </p>
    );
  }

  const twoColumns = place(layout, 2);
  const threeColumns = place(layout, 3);

  return (
    <>
      <div className="grid grid-cols-1 border-rule md:grid-cols-2 xl:grid-cols-3">
        {layout.map((id, index) => {
          const atMd = twoColumns[index];
          const atXl = threeColumns[index];
          if (!atMd || !atXl) return null;
          return (
            <div
              key={id}
              className={`min-w-0 border-rule py-6 ${index === 0 ? 'border-t-0' : 'border-t'} ${placeClasses(
                atMd,
                2,
                md,
              )} ${placeClasses(atXl, 3, xl)}`}
            >
              {index === 0 ? (
                <Panel id={id} prefs={prefs} />
              ) : (
                <WhenNear>
                  <Panel id={id} prefs={prefs} />
                </WhenNear>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}
