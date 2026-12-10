import { ABOUT_CONTENT, PROFILE } from '../data/portfolioData';

/**
 * AboutSection
 * ------------
 * Renders the biographical overview, quick metadata (`Location`, `Focus`, `Timezone`),
 * and the three core engineering principles. Used both on `/` and `/about`.
 */
export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-16 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: section heading and quick profile summary */}
          <div className="lg:col-span-4">
            <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-4xl [text-wrap:balance]">
              About
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              {PROFILE.availability}
            </p>
            <dl className="mt-6 space-y-3 border-t border-zinc-200 pt-5 text-sm dark:border-zinc-800">
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-zinc-500 dark:text-zinc-400">Location</dt>
                <dd className="font-medium text-zinc-900 dark:text-zinc-100">{PROFILE.location}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-zinc-500 dark:text-zinc-400">Focus</dt>
                {/* Change your personal focus/specialty text here */}
                <dd className="font-medium text-zinc-900 dark:text-zinc-100">
                  Design Systems &amp; Full-Stack
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-zinc-500 dark:text-zinc-400">Timezone</dt>
                <dd className="font-mono text-xs font-medium text-emerald-700 tabular-nums dark:text-emerald-400">
                  {PROFILE.timezone}
                </dd>
              </div>
            </dl>
          </div>

          {/* Right column: bio prose and engineering principles */}
          <div className="lg:col-span-8">
            <p className="font-display text-xl font-medium leading-snug text-zinc-900 dark:text-zinc-100 sm:text-2xl [text-wrap:balance]">
              {ABOUT_CONTENT.lead}
            </p>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
              {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-zinc-200 pt-8 dark:border-zinc-800 sm:grid-cols-3">
              {ABOUT_CONTENT.principles.map((principle) => (
                <div key={principle.number}>
                  <div className="font-mono text-xs font-medium text-emerald-700 tabular-nums dark:text-emerald-400">
                    {principle.number}
                  </div>
                  <h3 className="mt-2 font-display text-base font-semibold text-zinc-900 dark:text-zinc-100">
                    {principle.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {principle.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
