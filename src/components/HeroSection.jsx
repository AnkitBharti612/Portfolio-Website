import { useState } from 'react';
import { Link } from 'react-router';
import { ArrowDownRight, Download, Code2 } from 'lucide-react';
import { HERO_METRICS, PROFILE } from '../data/portfolioData';
import { ThemeToggle } from './ThemeToggle';

/**
 * HeroSection
 * -----------
 * Top editorial introduction on the `/` Home route.
 * Includes primary CTAs ("View Projects", "Download Resume", and theme toggle),
 * the hero visual with a graceful fallback if the image fails to load,
 * and a 4-column metrics strip.
 */
export function HeroSection({ onNavigate, theme, onToggleTheme }) {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="home"
      className="scroll-mt-16 pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Two-column editorial split */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
                <span className="text-emerald-700 dark:text-emerald-400">{PROFILE.role}</span>
                <span aria-hidden="true" className="mx-2 text-zinc-400 dark:text-zinc-600">
                  ·
                </span>
                <span>{PROFILE.location}</span>
              </p>

              <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08] [text-wrap:balance]">
                {PROFILE.headline}
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg">
                {PROFILE.subheadline}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/projects"
                onClick={(e) => {
                  if (document.getElementById('projects')) {
                    e.preventDefault();
                    onNavigate('projects');
                  }
                }}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-emerald-800 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:focus-visible:outline-emerald-400"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              {/* Serves the static PDF stored in `public/Ankit_Bharti_Resume.pdf` */}
              <a
                href="./Ankit_Bharti_Resume.pdf?v=2"
                download="Ankit_Bharti_Resume.pdf"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-zinc-300 bg-white px-5 py-2.5 text-sm font-medium text-zinc-900 transition-colors duration-150 hover:border-zinc-400 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-[#111413] dark:text-zinc-100 dark:hover:border-emerald-500/50 dark:hover:bg-[#171B19] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:focus-visible:outline-emerald-400"
              >
                <Download
                  className="h-4 w-4 text-emerald-700 dark:text-emerald-400"
                  aria-hidden="true"
                />
                <span>Download Resume</span>
              </a>

              <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-[#111413] lg:aspect-auto lg:h-full lg:min-h-[380px]">
              {!imageError ? (
                <img
                  src={PROFILE.heroImage}
                  alt={PROFILE.heroImageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                // Graceful typographic fallback if the hero asset fails to load
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-zinc-100 via-zinc-50 to-emerald-50 p-8 text-center dark:from-[#111413] dark:via-[#0D100F] dark:to-emerald-950/30">
                  <Code2
                    className="h-10 w-10 text-emerald-700 dark:text-emerald-400"
                    aria-hidden="true"
                  />
                  <p className="mt-3 font-display text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                    {PROFILE.name}
                  </p>
                  <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{PROFILE.role}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-width 4-column key metrics strip below the hero split */}
        <div className="mt-12 grid grid-cols-2 gap-6 border-y border-zinc-200 py-7 dark:border-zinc-800 sm:grid-cols-4 sm:gap-8">
          {HERO_METRICS.map((metric) => (
            <div key={metric.label}>
              <div className="font-display text-2xl font-bold tracking-tight text-zinc-900 tabular-nums dark:text-emerald-400 sm:text-3xl">
                {metric.value}
              </div>
              <div className="mt-1 text-xs font-medium text-zinc-600 dark:text-zinc-400 sm:text-sm">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}