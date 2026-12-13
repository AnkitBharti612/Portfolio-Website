import { ArrowUp, Heart } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

/**
 * Footer
 * ------
 * Persistent site footer inside `MainLayout`.
 * Smoothly scrolls the active page back to top when "Back to top" is clicked.
 */
export function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-zinc-200 bg-white py-8 transition-colors duration-150 dark:border-zinc-800 dark:bg-[#0C0F0E]">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-4 px-4 text-sm text-zinc-500 dark:text-zinc-400 sm:grid-cols-3 sm:px-6 lg:px-8">
        {/* Left: Copyright & Location */}
        <div className="text-center sm:text-left">
          <span className="text-zinc-800 dark:text-zinc-200">© 2027    {PROFILE.name}</span>
          <span aria-hidden="true" className="mx-2 text-zinc-300 dark:text-zinc-700">
            ·
          </span>
          <span>{PROFILE.location}</span>
        </div>

        {/* Center: Mummy ❤️ Papa */}
        <div className="flex justify-center">
          <span className="inline-flex items-center gap-1.5 font-medium text-zinc-800 dark:text-zinc-200 whitespace-nowrap shrink-0">
            <span>I Love Mummy</span>
            <Heart
              className="h-4 w-4 fill-rose-500 text-rose-500"
              aria-hidden="true"
            />
            <span>Papa</span>
          </span>
        </div>

        {/* Right: Back to top */}
        <div className="flex justify-center sm:justify-end">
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