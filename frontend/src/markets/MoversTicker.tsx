import { Pause, Play } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useMovers } from '../api/queries';
import type { Mover, Universe } from '../api/types';
import { useI18n } from '../i18n/I18nProvider';
import { useReducedMotion } from '../lib/motion';
import { formatPrice } from './LivePrice';
import { stockPath } from './paths';
import { inertRef } from '../lib/inert';

const SECONDS_PER_ITEM = 3.2;

type Group = { label: string; items: Mover[] };

/**
 * Gainers, losers and most active as a departure-board strip. It scrolls because the feed is live;
 * hover, keyboard focus and the pause button stop it, and reduced motion makes it a static row.
 */
export function MoversTicker({ universe }: { universe: Universe }) {
  const { t } = useI18n();
  const movers = useMovers(universe);
  const reducedMotion = useReducedMotion();
  const [paused, setPaused] = useState(false);

  const groups: Group[] = movers.data
    ? [
        { label: t.stocks.gainers, items: movers.data.gainers },
        { label: t.stocks.losers, items: movers.data.losers },
        { label: t.stocks.mostActive, items: movers.data.mostActive },
      ].filter((group) => group.items.length > 0)
    : [];
  const count = groups.reduce((sum, group) => sum + group.items.length + 1, 0);
  const moving = !reducedMotion && count > 0;

  return (
    <div className="flex items-stretch bg-board text-board-ink">
      <p className="flex shrink-0 items-center border-r border-board-rule px-3 text-xs font-semibold text-amber">
        {t.stocks.movers}
      </p>
      <div
        className={`ticker min-w-0 flex-1 ${moving ? 'overflow-hidden' : 'scrollbar-none overflow-x-auto'}`}
        data-paused={paused}
        aria-live="off"
      >
        {movers.isError && <p className="px-3 py-2 text-sm text-board-muted">{t.state.unavailable}</p>}
        {movers.isPending && <p className="px-3 py-2 text-sm text-board-muted">…</p>}
        {movers.data && count === 0 && <p className="px-3 py-2 text-sm text-board-muted">{t.stocks.noMovers}</p>}
        {count > 0 && (
          <div
            className={moving ? 'ticker-track' : 'flex w-max'}
            style={moving ? { ['--ticker-duration' as string]: `${count * SECONDS_PER_ITEM}s` } : undefined}
          >
            <Row groups={groups} />
            {moving && <Row groups={groups} hidden />}
          </div>
        )}
      </div>
      {moving && (
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          aria-pressed={paused}
          aria-label={paused ? t.stocks.playTicker : t.stocks.pauseTicker}
          className="shrink-0 border-l border-board-rule px-3 text-board-muted hover:text-board-ink"
        >
          {paused ? <Play aria-hidden="true" className="size-4" /> : <Pause aria-hidden="true" className="size-4" />}
        </button>
      )}
    </div>
  );
}

/** The second copy exists only to make the loop seamless, so it is hidden from assistive tech. */
function Row({ groups, hidden = false }: { groups: Group[]; hidden?: boolean }) {
  const { fmt } = useI18n();
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined} ref={hidden ? inertRef : undefined}>
      {groups.map((group) => (
        <li key={group.label} className="flex items-center">
          <span className="px-3 text-[11px] font-semibold text-amber">{group.label}</span>
          <ul className="flex items-center">
            {group.items.map((mover) => {
              const up = mover.changePct > 0;
              const down = mover.changePct < 0;
              return (
                <li key={mover.symbol}>
                  <Link
                    to={stockPath(mover.symbol)}
                    tabIndex={hidden ? -1 : undefined}
                    className="flex items-baseline gap-2 whitespace-nowrap border-r border-board-rule px-3 py-2 text-sm hover:bg-board-raised"
                  >
                    <span className="font-semibold">{mover.symbol}</span>
                    <span className="text-board-muted">{formatPrice(fmt, mover.price)}</span>
                    <span className={up ? 'text-board-up' : down ? 'text-board-down' : 'text-board-muted'}>
                      <span aria-hidden="true">{up ? '▲' : down ? '▼' : ''}</span>
                      {fmt.signed(mover.changePct, 2)}%
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </li>
      ))}
    </ul>
  );
}
