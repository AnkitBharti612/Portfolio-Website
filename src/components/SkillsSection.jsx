import { SKILL_GROUPS } from '../data/portfolioData';

/**
 * SkillsSection
 * -------------
 * Displays grouped technical capabilities (`Languages`, `Web & Backend`,
 * `Databases`, `Core & Tools`) in a balanced 2-column grid.
 * Rendered on `/` and as a standalone page at `/skills`.
 */
export function SkillsSection() {
  return (
    <section
      id="skills"
      className="scroll-mt-16 border-t border-zinc-200 py-16 dark:border-zinc-800 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-4xl [text-wrap:balance]">
            Technical Skills
          </h2>
          <p className="mt-3 text-base text-zinc-600 dark:text-zinc-400">
            Core technologies and engineering practices applied daily across production systems.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.id}
              className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-6 transition-colors duration-150 dark:border-zinc-800 dark:bg-[#111413]"
            >
              <h3 className="font-display text-lg font-semibold text-zinc-900 dark:text-emerald-400">
                {group.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {group.summary}
              </p>

              <ul className="mt-6 divide-y divide-zinc-200/80 border-t border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
                {group.items.map((skill) => (
                  <li key={skill.name} className="py-3.5 first:pt-4 last:pb-0">
                    <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                      {skill.name}
                    </div>
                    <div className="mt-0.5 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                      {skill.context}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
