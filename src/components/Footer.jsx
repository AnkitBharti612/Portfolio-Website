import { Link } from 'react-router';
import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { ThemeToggle } from './ThemeToggle';

/**
 * Footer
 * ------
 * Persistent site footer inside `MainLayout`.
 * Uses `<Link>` for client-side route transitions to `/projects` and `/resume`,
 * and smoothly scrolls the active page back to top when "Back to top" is clicked.
 */
export function Footer({ theme, onToggleTheme }) {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-zinc-200 bg-white py-8 transition-colors duration-150 dark:border-zinc-800 dark:bg-[#0C0F0E]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 text-sm text-zinc-500 dark:text-zinc-400 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          {/* Update the copyright year here; name & location come from `PROFILE` in `src/data/portfolioData.js` */}
          <span className="text-zinc-800 dark:text-zinc-200">© 2026 {PROFILE.name}</span>
          <span aria-hidden="true" className="mx-2 text-zinc-300 dark:text-zinc-700">
            ·
          </span>
          <span>{PROFILE.location}</span>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <Link
            to="/projects"
            className="transition-colors hover:text-zinc-900 dark:hover:text-emerald-400 whitespace-nowrap shrink-0"
          >
            Projects
          </Link>
          <Link
            to="/resume"
            className="transition-colors hover:text-zinc-900 dark:hover:text-emerald-400 whitespace-nowrap shrink-0"
          >
            Resume
          </Link>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} compact />
          <button
            type="button"
            onClick={handleScrollToTop}
            className="inline-flex items-center gap-1 font-medium text-zinc-700 transition-colors hover:text-zinc-900 dark:text-zinc-200 dark:hover:text-emerald-400 whitespace-nowrap shrink-0"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
