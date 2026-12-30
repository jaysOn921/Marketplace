import { Suspense, useLayoutEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, NavLink, Outlet, useLocation, useNavigate, useNavigationType } from 'react-router';
import { ConverterMenu } from './ConverterMenu';
import { LanguageSwitcher } from './LanguageSwitcher';
import { HeaderIcons } from './HeaderIcons';
import { SearchBar } from './SearchBar';
import { UserMenu } from './UserMenu';
import { askInstall, canInstall, promptInstall, usePwa } from '../lib/pwa';
import { AppPrompts } from './AppPrompts';
import { useLogout, useMe } from '../lib/auth';

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium ${
    isActive ? 'bg-brand-50 text-brand-800' : 'text-stone-700 hover:bg-stone-100'
  }`;

function Logo() {
  const { t } = useTranslation();
  return (
    <Link to="/" className="flex shrink-0 items-center gap-2" aria-label={t('nav.homeLabel')}>
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-700 text-sm font-bold text-white">
        TZ
      </span>
      <span className="text-xl font-bold tracking-tight text-brand-800">
        TZ<span className="text-accent-600">ed</span>
      </span>
    </Link>
  );
}

/**
 * Opens each new page at the top. Going back is left to the browser, which returns to where
 * the person was in the list; links to a part of a page (#problem) are left to that page.
 */
function useScrollToTop() {
  const { pathname, hash } = useLocation();
  const type = useNavigationType();
  useLayoutEffect(() => {
    if (type !== 'POP' && !hash) window.scrollTo(0, 0);
    // Only when the page changes, not its filters or tabs.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);
}

export function Layout() {
  useScrollToTop();
  const { t } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);
  const { data: user } = useMe();
  const logout = useLogout();
  const navigate = useNavigate();
  const pwa = usePwa();
  const links = [
    { to: '/search', label: t('nav.browse') },
    { to: '/sell', label: t('nav.sell') },
    { to: '/converter', label: t('nav.converter') },
    { to: '/help', label: t('nav.help') },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-10 border-b border-stone-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3">
          <Logo />
          <SearchBar className="hidden md:flex" />
          <nav className="hidden items-center gap-1 md:flex" aria-label={t('nav.mainLabel')}>
            {links
              .filter((l) => l.to !== '/converter')
              .map((l) => (
                <NavLink key={l.to} to={l.to} className={navLinkClass}>
                  {l.label}
                </NavLink>
              ))}
            <UserMenu />
          </nav>
          <div className="ml-auto md:ml-0">
            <div className="flex items-center gap-1">
              <HeaderIcons />
              <ConverterMenu />
            </div>
          </div>
          <button
            type="button"
            className="rounded-md p-2 text-stone-700 hover:bg-stone-100 md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span className="sr-only">{t('nav.menu')}</span>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M4 7h16M4 12h16M4 17h16"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
        <div className="px-4 pb-3 md:hidden">
          <SearchBar />
        </div>
        {menuOpen && (
          <nav
            id="mobile-menu"
            className="border-t border-stone-200 px-4 py-2 md:hidden"
            aria-label={t('nav.mobileLabel')}
          >
            <LanguageSwitcher className="px-3 py-2 text-sm" />
            {[
              ...links,
              ...(user
                ? [
                    { to: '/account', label: t('nav.account') },
                    { to: '/orders', label: t('nav.orders') },
                    { to: '/messages', label: t('header.messages') },
                    { to: '/saved', label: t('saved.title') },
                    { to: '/account/listings', label: t('nav.myListings') },
                    { to: '/account/seller', label: t('nav.sellerProfile') },
                    ...(user.role === 'ADMIN' ? [{ to: '/admin', label: t('nav.admin') }] : []),
                  ]
                : [{ to: '/login', label: t('nav.signIn') }]),
            ].map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={(s) => `block ${navLinkClass(s)}`}
                onClick={() => setMenuOpen(false)}
              >
                {l.label}
              </NavLink>
            ))}
            {canInstall(pwa) && (
              <button
                type="button"
                className={`block w-full text-left ${navLinkClass({ isActive: false })}`}
                onClick={() => {
                  setMenuOpen(false);
                  if (pwa.installEvent) void promptInstall();
                  else askInstall();
                }}
              >
                {t('pwa.installMenu')}
              </button>
            )}
            {user && (
              <button
                type="button"
                className={`block w-full text-left ${navLinkClass({ isActive: false })}`}
                onClick={() => {
                  setMenuOpen(false);
                  // Leave protected pages first, so they don't redirect to sign-in.
                  navigate('/');
                  logout.mutate();
                }}
              >
                {t('nav.signOut')}
              </button>
            )}
          </nav>
        )}
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        <Suspense fallback={<p className="text-stone-600">{t('common.loading')}</p>}>
          <Outlet />
        </Suspense>
      </main>

      <footer className="border-t border-stone-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-sm text-stone-600 md:flex-row md:items-center md:justify-between">
          <p>{t('footer.countries')}</p>
          <LanguageSwitcher />
          <nav className="flex flex-wrap gap-4" aria-label={t('nav.footerLabel')}>
            <Link to="/help" className="hover:text-brand-700">
              {t('footer.help')}
            </Link>
            <Link to="/converter" className="hover:text-brand-700">
              {t('footer.converter')}
            </Link>
            <Link to="/terms" className="hover:text-brand-700">
              {t('footer.terms')}
            </Link>
            <Link to="/privacy" className="hover:text-brand-700">
              {t('footer.privacy')}
            </Link>
          </nav>
          <p>{t('footer.rights', { year: new Date().getFullYear() })}</p>
        </div>
      </footer>
      <AppPrompts />
    </div>
  );
}
