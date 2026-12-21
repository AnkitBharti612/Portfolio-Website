import { Link } from 'react-router';
import { ArrowLeft } from 'lucide-react';

/**
 * NotFoundPage (`*` fallback route)
 * ---------------------------------
 * Rendered whenever the browser URL does not match any defined `<Route>`.
 * Provides a clear message and a client-side `<Link>` back to the home page.
 */
export function NotFoundPage() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8">
        <p className="font-mono text-sm font-medium text-emerald-700 dark:text-emerald-400">404</p>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-4xl [text-wrap:balance]">
          Page not found
        </h1>
        <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
          The route you requested doesn&apos;t exist on this portfolio. You can return to the main
          overview or jump straight to selected projects.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/projects"
            className="inline-flex min-h-[44px] items-center rounded-lg border border-zinc-300 bg-white px-5 py-2.5 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-[#111413] dark:text-zinc-100 dark:hover:border-emerald-500/50"
          >
            View Projects
          </Link>
        </div>
      </div>
    </section>
  );
}
