import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import logoImg from '../assets/images/Logo.png';

/**
 * Primary navigation items mapped to their React Router paths.
 * `id` is used on `/` (HomePage) to sync with scroll-spy `activeSection`.
 */
const NAV_LINKS = [
  { id: 'home', path: '/', label: 'Home' },
  { id: 'about', path: '/about', label: 'About' },
  { id: 'projects', path: '/projects', label: 'Projects' },
  { id: 'skills', path: '/skills', label: 'Skills' },
  { id: 'resume', path: '/resume', label: 'Resume' },
];

/**
 * Navbar
 * ------
 * Persistent top navigation bar rendered inside `MainLayout`.
 *
 * Active-link logic:
 * - On `/`, highlights the section currently visible in the viewport (`activeSection`).
 * - On standalone routes (`/about`, `/projects`, `/projects/:projectId`, etc.),
 *   highlights the link matching the current URL pathname.
 */
export function Navbar({ activeSection, theme, onToggleTheme }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const isDark = theme === 'dark';

  // Close the mobile navigation drawer when the user presses Escape
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Automatically close the mobile drawer whenever the route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  /**
   * Determines whether a nav item should render its active underline/badge.
   * Nested project URLs (`/projects/:projectId`) keep the `Projects` tab active.
   */
  const isItemActive = (item) => {
    if (pathname === '/') {
      return activeSection === item.id;
    }
    if (item.path === '/projects') {
      return pathname === '/projects' || pathname.startsWith('/projects/');
    }
    return pathname === item.path;
  };

  const isContactActive = pathname === '/contact' || (pathname === '/' && activeSection === 'contact');

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 bg-[#FAFAFA]/92 backdrop-blur-md transition-colors duration-200 dark:border-zinc-800 dark:bg-[#090B0A]/92">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand logo & wordmark linking back to the Home route (`/`) */}
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          className="group inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-100 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-600 dark:focus-visible:outline-emerald-400"
        >
          <img
            src={logoImg}
            alt={`${PROFILE.name} logo`}
            className="h-[35px] w-[35px] rounded-sm object-contain transition-transform duration-200 group-hover:scale-105"
          />
          <span>{PROFILE.name}</span>
        </Link>

        {/* Zone 2: Desktop route links with animated sliding emerald underline */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600 dark:text-zinc-400"
        >
          {NAV_LINKS.map((item) => {
            const isActive = isItemActive(item);
            return (
              <Link
                key={item.id}
                to={item.path}
                aria-current={isActive ? 'page' : undefined}
                className={`group relative py-1.5 whitespace-nowrap shrink-0 transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-600 dark:focus-visible:outline-emerald-400 ${
                  isActive
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                }`}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-0.5 origin-left rounded-full bg-emerald-700 transition-transform duration-300 ease-out dark:bg-emerald-400 ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Single-button Theme Toggle, Contact CTA & mobile menu toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          {onToggleTheme && (
            <button
              type="button"
              onClick={onToggleTheme}
              aria-pressed={isDark}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-800 transition-all duration-150 hover:border-emerald-600/40 hover:bg-zinc-100 hover:text-emerald-700 dark:border-zinc-800 dark:bg-[#111413] dark:text-zinc-200 dark:hover:border-emerald-500/40 dark:hover:bg-[#171B19] dark:hover:text-emerald-400 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:focus-visible:outline-emerald-400"
            >
              {isDark ? (
                <Sun className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4 text-emerald-700" aria-hidden="true" />
              )}
            </button>
          )}

          <Link
            to="/contact"
            aria-current={isContactActive ? 'page' : undefined}
            className="hidden md:inline-flex items-center justify-center rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-800 hover:shadow-md hover:shadow-emerald-950/15 active:translate-y-0 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400 dark:hover:shadow-emerald-500/20 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:focus-visible:outline-emerald-400"
          >
            Contact
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-panel"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-800 transition-all duration-150 hover:border-emerald-600/40 hover:bg-zinc-100 hover:text-emerald-700 dark:border-zinc-800 dark:bg-[#111413] dark:text-zinc-200 dark:hover:border-emerald-500/40 dark:hover:bg-[#171B19] dark:hover:text-emerald-400 md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:focus-visible:outline-emerald-400"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation-panel"
          aria-label="Mobile navigation"
          className="border-t border-zinc-200 bg-white px-4 py-4 dark:border-zinc-800 dark:bg-[#111413] md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const isActive = isItemActive(item);
              return (
                <Link
                  key={item.id}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center justify-between rounded-lg px-3 text-sm font-medium transition-all duration-150 ${
                    isActive
                      ? 'bg-zinc-100 text-zinc-900 dark:bg-[#171B19] dark:text-zinc-100'
                      : 'text-zinc-600 hover:translate-x-1 hover:bg-zinc-50 hover:text-emerald-700 dark:text-zinc-400 dark:hover:bg-[#171B19] dark:hover:text-emerald-400'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                      Current
                    </span>
                  )}
                </Link>
              );
            })}
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              aria-current={isContactActive ? 'page' : undefined}
              className="mt-2 flex min-h-[44px] items-center justify-center rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white transition-all duration-200 hover:bg-emerald-800 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400"
            >
              Contact
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}