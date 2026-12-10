// Edit these labels to customize the scrolling specialty ribbon below the Hero section
const RIBBON_ITEMS = [
  'Selected Works',
  'Interface Architecture',
  'Full-Stack Systems',
  'Accessible Design Tokens',
  'Open Source Tooling',
];

/**
 * SectionMarquee
 * --------------
 * Decorative horizontal marquee ribbon separating the Hero and About sections.
 * Marked `aria-hidden="true"` so screen readers skip the repeated decorative labels.
 */
export function SectionMarquee() {
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-y border-zinc-200 bg-white py-3.5 transition-colors duration-150 dark:border-zinc-800 dark:bg-[#111413]"
    >
      <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap text-xs font-medium tracking-wide text-zinc-500 dark:text-zinc-400">
        {[...RIBBON_ITEMS, ...RIBBON_ITEMS, ...RIBBON_ITEMS, ...RIBBON_ITEMS].map(
          (item, index) => (
            <span key={`${item}-${index}`} className="flex items-center gap-8">
              <span>{item}</span>
              <span className="text-emerald-700/50 dark:text-emerald-400/60">·</span>
            </span>
          )
        )}
      </div>
    </div>
  );
}
