import { ChevronDown, LogOut, Monitor, Moon, Settings, Sun, Zap } from 'lucide-react';
import { getApiV1MeClockSettings } from '@hommik/api-client';
import { useQuery } from '@tanstack/react-query';
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { isActiveItem, locate, NAV_GROUPS, PROFILE_ITEMS, visibleItems, type NavItem } from './nav';
import { LANGUAGES } from '../api/types';
import { hommik } from '../api/client';
import { v10 } from '../api/v10';
import { Clock } from '../clock/Clock';
import { startClockSync } from '../clock/startSync';
import { NotificationBell } from '../notifications/Bell';
import { SearchButton } from './SearchDialog';
import { useElectricity, useNameday, useWeather } from '../api/queries';
import { hasSessionHint, useAuth } from '../auth/AuthProvider';
import { useI18n } from '../i18n/I18nProvider';
import { tallinnDateKey } from '../i18n/format';
import { weatherInfo } from '../lib/weatherCodes';
import { useTheme } from '../lib/theme';
import { usePrefs } from '../prefs/PrefsProvider';

export function Header() {
  const { t } = useI18n();
  const { user, ready } = useAuth();
  const { pathname } = useLocation();
  const { group } = locate(pathname);
  // While sign-in is still being checked for a browser that had a session, the header takes its signed-in shape
  // (section links, sub-tabs), so the page does not move down when the answer comes. Reads still wait for the user.
  const signedIn = Boolean(user) || (!ready && hasSessionHint());
  const subItems = group ? visibleItems(group.items, signedIn) : [];

  return (
    <header className="border-b border-ink">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3 border-b border-rule py-2 text-sm">
          <DateLine signedIn={Boolean(user)} />
          <div className="flex shrink-0 items-center gap-3 sm:gap-4">
            {/* Every read needs a session: signed out, the bar keeps only the date, language, theme and sign-in. */}
            {user && (
              <>
                <SearchButton />
                <NotificationBell />
                <PriceLine />
                <WeatherLine />
              </>
            )}
            {/* On phones these live in the "more" sheet of the bottom bar; signed out (no bar) they stay here. */}
            <div className={`items-center gap-4 ${signedIn ? 'hidden md:flex' : 'flex'}`}>
              <LanguageToggle />
              <ThemeToggle />
              <AccountMenu />
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-1 pt-3 md:flex-row md:items-end md:justify-between md:gap-8">
          <Link to="/" className="shrink-0 self-start font-serif text-3xl font-semibold leading-none tracking-tight md:text-5xl">
            {t.appName}
          </Link>
          {/* The five sections; on phones they are the bottom bar instead. */}
          {signedIn && (
            <nav aria-label={t.nav.main} className="hidden md:block">
              <ul className="flex gap-6 text-base">
                {NAV_GROUPS.map((entry) => {
                  const first = visibleItems(entry.items, signedIn)[0];
                  if (!first) return null;
                  const active = entry.id === group?.id;
                  return (
                    <li key={entry.id}>
                      <Link
                        to={first.to}
                        aria-current={active ? 'true' : undefined}
                        className={`inline-block border-b-2 py-2 ${active ? 'border-ink font-semibold' : 'border-transparent text-muted hover:text-ink'}`}
                      >
                        {entry.label(t)}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          )}
        </div>
        {signedIn && subItems.length > 1 && <SubTabs items={subItems} label={group ? group.label(t) : ''} />}
      </div>
    </header>
  );
}

/** The pages of the current section, as tabs under the masthead (scrollable on phones). */
function SubTabs({ items, label }: { items: NavItem[]; label: string }) {
  const { t } = useI18n();
  const { pathname } = useLocation();
  // The tab bar fades at its edges only when there are more tabs than room.
  const nav = useRef<HTMLElement>(null);
  const [overflow, setOverflow] = useState(false);
  useEffect(() => {
    const element = nav.current;
    if (!element) return undefined;
    const measure = () => setOverflow(element.scrollWidth > element.clientWidth + 1);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return (
    <nav
      ref={nav}
      aria-label={`${label} · ${t.nav.sections}`}
      data-overflow={overflow}
      className="fade-x scrollbar-none -mx-4 mt-1 min-w-0 overflow-x-auto border-t border-rule px-4 sm:-mx-6 sm:px-6 md:mx-0 md:px-0 lg:-mx-0"
    >
      <ul className="flex gap-5 whitespace-nowrap text-[15px]">
        {items.map((item) => {
          const active = isActiveItem(item, pathname);
          return (
            <li key={item.to}>
              <Link
                to={item.to}
                aria-current={active ? 'page' : undefined}
                className={`inline-flex min-h-11 items-center border-b-2 ${active ? 'border-ink font-medium' : 'border-transparent text-muted hover:text-ink'}`}
              >
                {item.label(t)}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** The payable electricity price right now, linked to the electricity page. */
function PriceLine() {
  const { t, fmt } = useI18n();
  const electricity = useElectricity('today');
  const cents = electricity.data?.current?.finalCentsKwh;
  if (cents === undefined) return null;
  return (
    <Link to="/elekter" className="hit-icon inline-flex items-center gap-1 whitespace-nowrap tabular-nums hover:underline">
      <Zap aria-hidden="true" className="size-4 text-muted" />
      <span aria-hidden="true">{fmt.number(cents, 1)}</span>
      <span className="hidden text-muted lg:inline" aria-hidden="true">
        {t.electricity.unit}
      </span>
      <span className="sr-only">{t.header.priceNow(fmt.number(cents, 1))}</span>
    </Link>
  );
}

function DateLine({ signedIn }: { signedIn: boolean }) {
  const { fmt } = useI18n();
  const today = tallinnDateKey();
  return (
    <p className="min-w-0 truncate text-ink">
      {signedIn && <HeaderClock />}
      <span className="font-medium sm:hidden">
        {fmt.weekday(today)}, {fmt.calendarDate(today)}
      </span>
      <span className="hidden font-medium sm:inline">{fmt.longDate(new Date())}</span>
      {signedIn && (
        <>
          <NamedayLine className="hidden md:inline" prefix=" · " />
          <HolidayLine />
        </>
      )}
    </p>
  );
}

/** The same clock as the wall, small: server time, the account's 12/24-hour choice. */
function HeaderClock() {
  const settings = useQuery({ queryKey: ['clock-settings'], queryFn: () => getApiV1MeClockSettings(hommik), staleTime: 60 * 60_000 });
  useEffect(() => startClockSync(), []);
  return (
    <span className="font-medium tabular-nums">
      <Clock variant="header" settings={settings.data ?? null} />
      {' · '}
    </span>
  );
}

/** The next public holiday, from tablet width up. */
function HolidayLine() {
  const { t, lang } = useI18n();
  const today = useQuery({
    queryKey: ['calendar-today', lang],
    queryFn: () => v10.calendarToday(lang),
    staleTime: 60 * 60_000,
  });
  const next = today.data?.nextHoliday;
  const days = today.data?.daysUntilNextHoliday;
  if (!next || days === null || days === undefined) return null;
  const name = lang === 'en' && next.nameEn ? next.nameEn : next.name;
  return <span className="hidden text-muted lg:inline"> · {t.header.nextHoliday(name, days)}</span>;
}

/** Today's name days: in the header from tablet width up, at the top of the dashboard on phones. */
export function NamedayLine({ className = '', prefix = '' }: { className?: string; prefix?: string }) {
  const { t } = useI18n();
  const nameday = useNameday(tallinnDateKey());
  if (!nameday.data) return null;
  const names = nameday.data.names;
  return (
    <span className={`text-muted ${className}`}>
      {prefix}
      {names.length > 0 ? t.header.nameday(names.join(', ')) : t.header.noNameday}
    </span>
  );
}

function WeatherLine() {
  const { t, fmt } = useI18n();
  const { prefs } = usePrefs();
  const weather = useWeather(prefs?.city.id);
  if (!weather.data) return null;
  const { current, city } = weather.data;
  const { label, Icon } = weatherInfo(current.code, t);
  return (
    <p className="inline-flex items-center gap-1.5 whitespace-nowrap">
      <Icon aria-hidden="true" className="size-4 text-muted" />
      <span>
        <span className="hidden sm:inline">{city.name} </span>
        {fmt.temp(current.tempC)}
        <span className="sr-only">
          , {city.name}, {label}
        </span>
      </span>
    </p>
  );
}

export function LanguageToggle() {
  const { t, lang } = useI18n();
  const { update } = usePrefs();
  return (
    <label className="relative inline-flex items-center">
      <span className="sr-only">{t.header.language}</span>
      <select
        value={lang}
        onChange={(event) => {
          const next = LANGUAGES.find((language) => language === event.target.value);
          if (next) update({ language: next });
        }}
        className="-my-3 cursor-pointer appearance-none bg-transparent py-3 pr-1 font-medium text-muted hover:text-ink"
      >
        {LANGUAGES.map((language) => (
          <option key={language} value={language} lang={language}>
            {t.settings.languageNames[language]}
          </option>
        ))}
      </select>
    </label>
  );
}

export function ThemeToggle() {
  const { t } = useI18n();
  const { theme, cycle } = useTheme();
  const Icon = theme === 'dark' ? Moon : theme === 'light' ? Sun : Monitor;
  return (
    <button
      type="button"
      onClick={cycle}
      aria-label={t.header.theme[theme]}
      title={t.header.theme[theme]}
      className="hit-icon text-muted hover:text-ink"
    >
      <Icon aria-hidden="true" className="size-4" />
    </button>
  );
}

/** Signed in: the account's pages and sign-out in one menu. Signed out: sign in, and settings stay reachable. */
function AccountMenu() {
  const { t } = useI18n();
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return undefined;
    const close = (event: MouseEvent | KeyboardEvent) => {
      if (event instanceof KeyboardEvent ? event.key === 'Escape' : !box.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', close);
    return () => {
      document.removeEventListener('mousedown', close);
      document.removeEventListener('keydown', close);
    };
  }, [open]);
  if (!user) {
    return (
      <span className="flex items-center gap-4">
        <Link to="/seaded" className="hit-icon text-muted hover:text-ink" aria-label={t.nav.settings} title={t.nav.settings}>
          <Settings aria-hidden="true" className="size-4" />
        </Link>
        <Link to="/login" className="font-medium text-accent hover:underline">
          {t.header.login}
        </Link>
      </span>
    );
  }
  return (
    <div ref={box} className="relative">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="hit-icon inline-flex max-w-[12rem] items-center gap-1 truncate hover:text-ink"
        title={user.email}
      >
        <span className="truncate">{user.displayName}</span>
        <ChevronDown aria-hidden="true" className="size-4 shrink-0 text-muted" />
      </button>
      {open && (
        <div className="absolute right-0 top-full z-40 mt-3 w-56 border border-ink bg-paper py-1 text-sm">
          <p className="truncate border-b border-rule px-3 py-2 text-xs text-muted">{user.email}</p>
          <ul>
            {visibleItems(PROFILE_ITEMS, true).map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="flex min-h-11 items-center px-3 hover:bg-sunken">
                  {item.label(t)}
                </Link>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="flex min-h-11 w-full items-center gap-2 border-t border-rule px-3 text-left hover:bg-sunken"
            onClick={() => void logout()}
          >
            <LogOut aria-hidden="true" className="size-4 text-muted" />
            {t.header.logout}
          </button>
        </div>
      )}
    </div>
  );
}
