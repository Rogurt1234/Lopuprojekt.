import { LogOut, Menu, X } from 'lucide-react';
import { useEffect, useRef, type RefObject } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../auth/AuthProvider';
import { useI18n } from '../i18n/I18nProvider';
import { LanguageToggle, ThemeToggle } from './Header';
import { locate, NAV_GROUPS, PROFILE_ITEMS, visibleItems } from './nav';

/**
 * Phones: the five sections as a bottom tab bar, plus "more" for the account pages, language and theme.
 * The bar sits above the home indicator (safe-area inset); the page reserves room for it.
 */
export function BottomBar() {
  const { t } = useI18n();
  const { user } = useAuth();
  const { pathname } = useLocation();
  const { group } = locate(pathname);
  const sheet = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    sheet.current?.close();
  }, [pathname]);

  // Signed out there are no sections to move between; the welcome page has its own way in.
  if (!user) return null;

  return (
    <>
      <nav
        aria-label={t.nav.main}
        className="fixed inset-x-0 bottom-0 z-30 border-t border-ink bg-paper pb-[env(safe-area-inset-bottom)] md:hidden"
      >
        <ul className="grid grid-cols-6">
          {NAV_GROUPS.map((entry) => {
            const first = visibleItems(entry.items, Boolean(user))[0];
            if (!first) return null;
            const active = entry.id === group?.id;
            const Icon = entry.icon;
            return (
              <li key={entry.id}>
                <Link
                  to={first.to}
                  aria-current={active ? 'true' : undefined}
                  className={`flex min-h-14 flex-col items-center justify-center gap-0.5 px-0.5 text-[11px] leading-tight ${
                    active ? 'font-semibold text-ink' : 'text-muted'
                  }`}
                >
                  <Icon aria-hidden="true" className={`size-5 ${active ? 'text-accent' : ''}`} />
                  <span className="max-w-full truncate">{entry.label(t)}</span>
                </Link>
              </li>
            );
          })}
          <li>
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => sheet.current?.showModal()}
              className="flex min-h-14 w-full flex-col items-center justify-center gap-0.5 px-0.5 text-[11px] leading-tight text-muted"
            >
              <Menu aria-hidden="true" className="size-5" />
              <span className="max-w-full truncate">{t.nav.more}</span>
            </button>
          </li>
        </ul>
      </nav>
      <MoreSheet dialog={sheet} />
    </>
  );
}

function MoreSheet({ dialog }: { dialog: RefObject<HTMLDialogElement> }) {
  const { t } = useI18n();
  const { user, logout } = useAuth();
  const close = () => dialog.current?.close();
  return (
    <dialog
      ref={dialog}
      aria-labelledby="more-sheet-title"
      // A tap on the backdrop (the dialog element itself, outside its content) closes the sheet.
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
      className="sheet m-0 mt-auto w-full max-w-none border-t border-ink bg-paper p-0 text-ink backdrop:bg-ink/30"
    >
      <div className="px-4 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-3">
        <div className="flex items-center justify-between border-b border-rule pb-2">
          <h2 id="more-sheet-title" className="font-serif text-lg font-semibold">
            {user ? user.displayName : t.nav.account}
          </h2>
          <button type="button" onClick={close} className="inline-flex size-11 items-center justify-center text-muted" aria-label={t.nav.close}>
            <X aria-hidden="true" className="size-5" />
          </button>
        </div>
        <ul className="divide-y divide-rule">
          {visibleItems(PROFILE_ITEMS, Boolean(user)).map((item) => (
            <li key={item.to}>
              <Link to={item.to} onClick={close} className="flex min-h-12 items-center">
                {item.label(t)}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-2 flex items-center justify-between gap-4 border-t border-rule pt-3 text-sm">
          <LanguageToggle />
          <ThemeToggle />
        </div>
        <div className="mt-3 border-t border-rule pt-3">
          {user ? (
            <button
              type="button"
              className="flex min-h-11 items-center gap-2 text-sm"
              onClick={() => {
                close();
                void logout();
              }}
            >
              <LogOut aria-hidden="true" className="size-4 text-muted" />
              {t.header.logout}
            </button>
          ) : (
            <Link to="/login" onClick={close} className="button w-full">
              {t.header.login}
            </Link>
          )}
        </div>
      </div>
    </dialog>
  );
}
