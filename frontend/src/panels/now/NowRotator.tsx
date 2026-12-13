import { useQuery } from '@tanstack/react-query';
import { getApiV1Screen, type GetApiV1ScreenResponse } from '@hommik/api-client';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiUrl, hommik } from '../../api/client';
import { Skeleton } from '../../components/Skeleton';
import { useI18n } from '../../i18n/I18nProvider';
import { useReducedMotion } from '../../lib/motion';
import { storyImage } from '../../stage/images';
import type { StageItem } from '../../stage/playlist';
import { FitLines, StageImage } from '../../stage/prepare';
import { SceneStage, type StageControls } from '../../stage/SceneStage';
import { categoryLabel } from '../../world/category';
import { EVENT_PARAM, WORLD_PATH } from '../../world/JustIn';

const STAGE_HEIGHT = 'h-[25rem] sm:h-[17rem]';

type Rotation = NonNullable<GetApiV1ScreenResponse['rotation']>[number];
type Sections = GetApiV1ScreenResponse['sections'];
type NewsData = Extract<Sections['news'], { status: 'ok' | 'stale' }>['data'];
type Story = NonNullable<NewsData['lead']>;
type MapEvent = Extract<Sections['map'], { status: 'ok' | 'stale' }>['data']['events'][number];
type NowItem = StageItem & { images: Rotation['images'] } & ({ kind: 'story'; story: Story } | { kind: 'event'; event: MapEvent });

/** The rotation's entries with what they point to (stories and map events on the same snapshot); unknown ones are left out. */
function resolve(screen: GetApiV1ScreenResponse | undefined): NowItem[] {
  if (!screen?.rotation) return [];
  const news = screen.sections.news.status === 'ok' || screen.sections.news.status === 'stale' ? screen.sections.news.data : null;
  const stories = news ? [...(news.lead ? [news.lead] : []), ...news.headlines] : [];
  const events = screen.sections.map.status === 'ok' || screen.sections.map.status === 'stale' ? screen.sections.map.data.events : [];
  return screen.rotation.flatMap((entry): NowItem[] => {
    const base = { id: entry.id, dwellMs: entry.dwellMs, group: entry.transitionGroup, images: entry.images };
    if (entry.type === 'news') {
      const story = stories.find((item) => item.id === entry.id);
      return story ? [{ ...base, kind: 'story', story }] : [];
    }
    const event = events.find((item) => item.id === entry.id);
    return event ? [{ ...base, kind: 'event', event }] : [];
  });
}

/**
 * "Praegu" at the top of the overview: the day's leading stories and world events one after another, on the same
 * stage as the wall (prepared before shown, the calm switch). It holds still under the pointer or keyboard focus and
 * has its own previous, pause and next buttons, so nothing moves that the reader cannot stop.
 */
export function NowRotator() {
  const { t, lang } = useI18n();
  const reduced = useReducedMotion();
  const controls = useRef<StageControls | null>(null);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const screen = useQuery({
    queryKey: ['screen', 'desktop', lang],
    queryFn: () => getApiV1Screen(hommik, { params: { query: { layout: 'desktop' } } }),
    staleTime: 5 * 60_000,
    refetchInterval: (query) => (query.state.data?.refreshAfterSeconds ?? 300) * 1000,
  });
  const items = useMemo(() => resolve(screen.data), [screen.data]);
  // Its place is kept while it loads, so the panels below never move when it arrives.
  if (screen.isPending) {
    return (
      <section aria-labelledby="now-title" aria-busy="true" className="border-b border-ink py-5">
        <h2 id="now-title" className="mb-3 font-serif text-xl font-semibold leading-8">
          {t.now.title}
        </h2>
        <Skeleton className={STAGE_HEIGHT} />
      </section>
    );
  }
  if (items.length < 2) return null;

  return (
    <section
      aria-labelledby="now-title"
      className="border-b border-ink py-5"
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false);
      }}
    >
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 id="now-title" className="font-serif text-xl font-semibold leading-8">
          {t.now.title}
        </h2>
        <div className="flex gap-1">
          <button type="button" className="button-quiet size-8 px-0" aria-label={t.now.previous} onClick={() => controls.current?.step(-1)}>
            <ChevronLeft aria-hidden="true" className="size-4" />
          </button>
          <button type="button" className="button-quiet size-8 px-0" aria-label={paused ? t.now.play : t.now.pause} onClick={() => setPaused((value) => !value)}>
            {paused ? <Play aria-hidden="true" className="size-4" /> : <Pause aria-hidden="true" className="size-4" />}
          </button>
          <button type="button" className="button-quiet size-8 px-0" aria-label={t.now.next} onClick={() => controls.current?.step(1)}>
            <ChevronRight aria-hidden="true" className="size-4" />
          </button>
        </div>
      </div>
      <SceneStage
        items={items}
        style={reduced ? 'reduced' : 'calm'}
        held={paused || hovered || focused}
        label={t.now.label}
        controls={controls}
        className={STAGE_HEIGHT}
        imagesOf={(item) => {
          const src = storyImage(item.images, item.kind === 'story' ? item.story.imageUrl : null);
          return src ? [src.url] : [];
        }}
        render={(item) => <NowCard item={item} />}
      />
    </section>
  );
}

function NowCard({ item }: { item: NowItem }) {
  const { t, fmt } = useI18n();
  const image =
    item.kind === 'story'
      ? storyImage(item.images, item.story.imageUrl)
      : (storyImage(item.images, null) ?? { url: apiUrl(`/display/map/${encodeURIComponent(item.event.id)}`) });
  const headline = item.kind === 'story' ? item.story.title : item.event.title;
  const fitted = <FitLines as="span" role="headline" text={headline} sizes={[30, 26, 22]} lines={3} className="block font-serif font-semibold leading-tight [text-wrap:balance]" />;
  return (
    <article className="grid h-full grid-rows-[10rem_minmax(0,1fr)] gap-4 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:grid-rows-1 sm:gap-6">
      {image ? <StageImage src={image.url} width={image.width} height={image.height} className="h-full w-full border border-rule object-cover" /> : <span aria-hidden="true" className="h-full w-full bg-sunken" />}
      <div className="flex min-w-0 flex-col gap-2">
        <p data-ch="label" className="text-xs text-muted">
          {item.kind === 'story'
            ? `${fmt.stamp(item.story.publishedAt)} · ${item.story.sourceName}`
            : `${categoryLabel(item.event.category, t)} · ${item.event.location.name}`}
        </p>
        <h3>
          {item.kind === 'story' ? (
            <a href={item.story.url} target="_blank" rel="noopener noreferrer" className="hover:underline">
              {fitted}
            </a>
          ) : (
            <Link to={`${WORLD_PATH}?${EVENT_PARAM}=${encodeURIComponent(item.event.id)}`} className="hover:underline">
              {fitted}
            </Link>
          )}
        </h3>
        {item.kind === 'story' ? (
          item.story.summary && <FitLines role="summary" text={item.story.summary} sizes={[16, 15, 14]} lines={4} className="text-ink/85 [text-wrap:pretty]" />
        ) : (
          <p data-ch="summary" className="text-sm text-muted">
            {t.display.outlets(item.event.outletCount)}
          </p>
        )}
      </div>
    </article>
  );
}
