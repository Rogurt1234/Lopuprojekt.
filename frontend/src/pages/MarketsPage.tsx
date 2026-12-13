import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UNIVERSES, type Universe } from '../api/types';
import { PageHeader } from '../components/PageHeader';
import { useI18n } from '../i18n/I18nProvider';
import { Heatmap } from '../markets/Heatmap';
import { MoversTicker } from '../markets/MoversTicker';
import { stockPath } from '../markets/paths';
import { StockSearch } from '../markets/StockSearch';
import { WatchlistTable } from '../panels/markets/MarketsPanel';
import { usePrefs } from '../prefs/PrefsProvider';

export default function MarketsPage() {
  const { t } = useI18n();
  const { prefs } = usePrefs();
  const navigate = useNavigate();
  const [universe, setUniverse] = useState<Universe>('us');
  const watchlist = prefs?.watchlist ?? [];

  return (
    <>
      <PageHeader title={t.stocks.title} lead={t.stocks.lead}>
        <StockSearch label={t.stocks.search} onPick={(instrument) => navigate(stockPath(instrument.symbol))} shortcut />
      </PageHeader>

      <section aria-label={t.stocks.movers} className="mt-6">
        <div role="group" aria-label={t.stocks.universeLabel} className="mb-2 flex gap-1">
          {UNIVERSES.map((id) => (
            <button key={id} type="button" className="chip" aria-pressed={universe === id} onClick={() => setUniverse(id)}>
              {t.stocks.universes[id]}
            </button>
          ))}
        </div>
        <MoversTicker universe={universe} />
      </section>

      <div className="mt-8 grid grid-cols-1 gap-x-10 gap-y-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <Heatmap />
        <section aria-labelledby="watchlist-heading" className="min-w-0">
          <h2 id="watchlist-heading" className="border-b border-ink pb-2 font-serif text-xl font-semibold">
            {t.stocks.watchlist}
          </h2>
          {prefs && watchlist.length > 0 ? (
            <div className="relative max-h-[560px] overflow-y-auto pr-1">
              <WatchlistTable symbols={watchlist} />
            </div>
          ) : (
            <p className="py-3 text-sm text-muted">{t.markets.empty}</p>
          )}
        </section>
      </div>

    </>
  );
}
