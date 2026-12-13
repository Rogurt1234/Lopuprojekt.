import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useHeatmap } from '../api/queries';
import { UNIVERSES, type HeatmapResponse, type HeatmapSymbol, type Universe } from '../api/types';
import { QueryView } from '../components/QueryView';
import { Skeleton } from '../components/Skeleton';
import { StaleNote } from '../components/StaleNote';
import { useI18n } from '../i18n/I18nProvider';
import { squarify, type Rect, type Tile } from '../lib/treemap';
import { stockPath } from './paths';

/** ±3 % saturates the scale; diverging green ↔ neutral grey ↔ red, all dark enough for white text. */
const SATURATE_AT = 3;
const SECTOR_HEADER = 18;
const GAP = 2;
/** Below this a tile is too small to be a tap target; its share is listed under the map instead. */
const MIN_TARGET = 24;

type Cells = { tile: Tile<Sector>; header: number; cells: Tile<HeatmapSymbol>[] };

function layoutSector(tile: Tile<Sector>): Cells {
  const header = tile.h > 60 && tile.w > 70 ? SECTOR_HEADER : 0;
  const cells = squarify(
    tile.item.symbols.map((item) => ({ item, value: item.marketCap ?? 0 })),
    { x: 0, y: 0, w: Math.max(0, tile.w - GAP), h: Math.max(0, tile.h - header - GAP) },
  );
  return { tile, header, cells };
}

const tooSmall = (cell: Rect) => cell.w - GAP < MIN_TARGET || cell.h - GAP < MIN_TARGET;

export function tileColor(changePct: number | null): string {
  if (changePct === null) return 'rgb(var(--sunken))';
  const strength = Math.min(1, Math.abs(changePct) / SATURATE_AT);
  const pole = changePct >= 0 ? '#156c3e' : '#b02424';
  return `color-mix(in oklab, ${pole} ${Math.round(strength * 100)}%, #5c5a54)`;
}

type Sector = HeatmapResponse['sectors'][number];

function useSize<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setSize({ w: entry.contentRect.width, h: entry.contentRect.height });
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return [ref, size] as const;
}

export function Heatmap() {
  const { t } = useI18n();
  const [universe, setUniverse] = useState<Universe>('baltic');
  const heatmap = useHeatmap(universe);

  return (
    <section aria-labelledby="heatmap-heading" className="min-w-0">
      <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-ink pb-2">
        <h2 id="heatmap-heading" className="font-serif text-xl font-semibold">
          {t.stocks.heatmap}
        </h2>
        <div role="group" aria-label={t.stocks.universeLabel} className="flex gap-1">
          {UNIVERSES.map((id) => (
            <button key={id} type="button" className="chip" aria-pressed={universe === id} onClick={() => setUniverse(id)}>
              {t.stocks.universes[id]}
            </button>
          ))}
        </div>
      </div>
      <p className="mt-2 text-xs text-muted">{t.stocks.heatmapHint}</p>
      <div className="mt-3">
        <QueryView query={heatmap} skeleton={<Skeleton className="h-[420px] w-full" />}>
          {(data) => <HeatmapBody sectors={data.sectors} updatedAt={data.updatedAt} stale={data.stale} />}
        </QueryView>
      </div>
    </section>
  );
}

function HeatmapBody({ sectors, updatedAt, stale }: { sectors: Sector[]; updatedAt: string; stale: boolean }) {
  const { t, fmt } = useI18n();
  const [ref, size] = useSize<HTMLDivElement>();
  const known = sectors
    .map((sector) => ({ ...sector, symbols: sector.symbols.filter((item) => item.marketCap !== null && item.marketCap > 0) }))
    .filter((sector) => sector.symbols.length > 0);
  const unknown = sectors.flatMap((sector) => sector.symbols.filter((item) => item.marketCap === null)).map((item) => item.symbol);

  const sectorTiles = squarify(
    known.map((sector) => ({ item: sector, value: sector.symbols.reduce((sum, item) => sum + (item.marketCap ?? 0), 0) })),
    { x: 0, y: 0, w: size.w, h: size.h },
  ).map(layoutSector);
  const small = sectorTiles.flatMap((sector) => sector.cells.filter(tooSmall).map((cell) => cell.item));

  return (
    <>
      <div ref={ref} className="relative h-[460px] w-full overflow-hidden bg-paper sm:h-[420px] dark:bg-board">
        {known.length === 0 && <p className="p-4 text-sm text-muted">{t.stocks.heatmapEmpty}</p>}
        {sectorTiles.map((sector) => (
          <SectorBox key={sector.tile.item.sectorId ?? sector.tile.item.sector} {...sector} />
        ))}
      </div>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
        <Legend />
        <StaleNote updatedAt={updatedAt} stale={stale} />
      </div>
      {small.length > 0 && (
        <p className="mt-1 text-xs text-muted">
          {t.stocks.smallTiles}{' '}
          {small.map((item, index) => (
            <span key={item.symbol}>
              {index > 0 && ', '}
              <Link to={stockPath(item.symbol)} className="text-ink underline underline-offset-2">
                {item.symbol}
              </Link>{' '}
              {item.changePct === null ? '–' : `${fmt.signed(item.changePct, 2)}%`}
            </span>
          ))}
        </p>
      )}
      {unknown.length > 0 && <p className="mt-1 text-xs text-muted">{t.stocks.noCap(unknown.join(', '))}</p>}
    </>
  );
}

function SectorBox({ tile, header, cells: inner }: Cells) {
  return (
    <div
      role="group"
      aria-label={tile.item.sector}
      className="absolute"
      style={{ left: tile.x, top: tile.y, width: tile.w, height: tile.h }}
    >
      {header > 0 && (
        <p className="truncate px-1 text-[11px] leading-[18px] text-muted" aria-hidden="true">
          {tile.item.sector}
        </p>
      )}
      <div className="absolute" style={{ left: 0, top: header, right: GAP, bottom: GAP }}>
        {inner.map((cell) => (
          <SymbolTile key={cell.item.symbol} tile={cell} />
        ))}
      </div>
    </div>
  );
}

function SymbolTile({ tile }: { tile: Tile<HeatmapSymbol> }) {
  const { t, fmt } = useI18n();
  const { item } = tile;
  const change = item.changePct === null ? '–' : `${fmt.signed(item.changePct, 2)}%`;
  const box = {
    left: tile.x,
    top: tile.y,
    width: Math.max(0, tile.w - GAP),
    height: Math.max(0, tile.h - GAP),
    backgroundColor: tileColor(item.changePct),
  };
  if (tooSmall(tile)) return <div aria-hidden="true" title={`${item.name} · ${change}`} className="absolute" style={box} />;
  const roomy = tile.w > 54 && tile.h > 34;
  return (
    <Link
      to={stockPath(item.symbol)}
      aria-label={t.stocks.tileLabel(`${item.symbol} ${change}`, item.name)}
      title={`${item.name} · ${change}`}
      className="absolute flex flex-col items-center justify-center overflow-hidden text-white outline-offset-[-2px] hover:brightness-110"
      style={box}
    >
      {roomy && (
        <>
          <span className="text-xs font-semibold leading-tight">{item.symbol}</span>{' '}
          <span className="text-[11px] leading-tight opacity-90">{change}</span>
        </>
      )}
    </Link>
  );
}

function Legend() {
  const { fmt } = useI18n();
  const stops = [-SATURATE_AT, -1.5, 0, 1.5, SATURATE_AT];
  return (
    <div className="flex flex-wrap items-center gap-x-1 gap-y-1 text-[11px] text-muted" aria-hidden="true">
      {stops.map((value) => (
        <span key={value} className="flex items-center gap-1">
          <span className="inline-block h-3 w-5" style={{ backgroundColor: tileColor(value) }} />
          {fmt.signed(value, 1)}%
        </span>
      ))}
    </div>
  );
}
