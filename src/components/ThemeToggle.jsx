import { Moon, Sun } from 'lucide-react';

/**
 * ThemeToggle
 * -----------
 * Accessible button that toggles between dark (`obsidian`) and light themes.
 * Uses `aria-pressed` so assistive tech knows the current toggle state.
 */
export function ThemeToggle({ theme, onToggle, compact = false }) {
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={isDark}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white text-zinc-800 transition-colors duration-150 hover:border-zinc-400 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-[#111413] dark:text-zinc-200 dark:hover:border-emerald-500/50 dark:hover:bg-[#171B19] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:focus-visible:outline-emerald-400 ${
        compact ? 'min-h-[36px] px-3 py-1.5 text-xs font-medium' : 'min-h-[44px] px-4 py-2.5 text-sm font-medium'
      }`}
    >
      {isDark ? (
        <>
          <Sun className="h-4 w-4 text-emerald-400" aria-hidden="true" />
          <span>Light Mode</span>
        </>
      ) : (
        <>
          <Moon className="h-4 w-4 text-emerald-700" aria-hidden="true" />
          <span>Dark Mode</span>
        </>
      )}
    </button>
  );
}
