import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { ArrowLeft, ArrowRight, ArrowUpRight, FolderGit2, Layers } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

/**
 * ProjectDetailPage (`/projects/:projectId`)
 * ------------------------------------------
 * Dynamic route page that displays a full case-study view for a single project.
 *
 * How dynamic routing works here:
 * - React Router extracts `:projectId` from the URL via `useParams()`.
 * - We look up the matching project object in `PROJECTS`.
 * - If no project matches (for example `/projects/unknown-slug`), we render a
 *   helpful fallback state instead of crashing.
 */
export function ProjectDetailPage() {
  const { projectId } = useParams();
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [projectId]);

  const projectIndex = PROJECTS.findIndex((item) => item.id === projectId);
  const project = projectIndex >= 0 ? PROJECTS[projectIndex] : null;

  // Handle invalid or mistyped project slugs gracefully
  if (!project) {
    return (
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            Project Not Found
          </p>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-4xl">
            We couldn&apos;t locate that case study.
          </h1>
          <p className="mt-4 text-base text-zinc-600 dark:text-zinc-400">
            No project matched the identifier <code className="font-mono text-sm">{projectId}</code>.
            Explore the full project index below.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <Link
              to="/projects"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Browse All Projects</span>
            </Link>
          </div>
        </div>
      </section>
    );
  }

  // Compute adjacent projects for sequential case-study browsing
  const prevProject = projectIndex > 0 ? PROJECTS[projectIndex - 1] : null;
  const nextProject = projectIndex < PROJECTS.length - 1 ? PROJECTS[projectIndex + 1] : null;

  return (
    <article className="py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Back navigation link using React Router's `<Link>` for instant client-side transition */}
        <Link
          to="/projects"
          className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-zinc-600 transition-colors hover:text-emerald-700 dark:text-zinc-400 dark:hover:text-emerald-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:focus-visible:outline-emerald-400"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Projects</span>
        </Link>

        {/* Project metadata and headline */}
        <header className="mt-6">
          <div className="flex items-center gap-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{project.year}</span>
          </div>

          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-4xl lg:text-5xl [text-wrap:balance]">
            {project.title}
          </h1>

          <p className="mt-4 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
            {project.shortDescription}
          </p>
        </header>

        {/* Hero preview visual */}
        <div className="mt-8 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-[#111413]">
          {!imageError ? (
            <img
              src={project.image}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-zinc-100 p-8 dark:bg-[#171B19]">
              <Layers className="h-10 w-10 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
              <span className="mt-2 font-display text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                {project.title}
              </span>
            </div>
          )}
        </div>

        {/* Full technical overview & highlights */}
        <div className="mt-10 rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#111413] sm:p-8">
          <h2 className="font-display text-xl font-semibold text-zinc-900 dark:text-zinc-100">
            System Overview
          </h2>
          <p className="mt-3 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            {project.fullDescription}
          </p>

          <div className="mt-8 border-t border-zinc-200 pt-6 dark:border-zinc-800">
            <h3 className="text-xs font-semibold tracking-wide text-zinc-500 uppercase dark:text-zinc-400">
              Architecture &amp; Engineering Highlights
            </h3>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
              {project.highlights.map((highlight, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="mt-0.5 font-mono text-xs text-emerald-700 tabular-nums dark:text-emerald-400">
                    0{idx + 1}.
                  </span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200 pt-6 dark:border-zinc-800">
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
              {project.techStack.join(' · ')}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-[#171B19] dark:text-zinc-100 dark:hover:border-emerald-500/50 whitespace-nowrap shrink-0"
              >
                <FolderGit2 className="h-4 w-4 text-zinc-600 dark:text-zinc-400" aria-hidden="true" />
                <span>View Source</span>
              </a>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400 whitespace-nowrap shrink-0"
              >
                <span>Open Live Demo</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Previous / Next case-study navigation */}
        <nav
          aria-label="Adjacent projects"
          className="mt-10 grid grid-cols-1 gap-4 border-t border-zinc-200 pt-8 dark:border-zinc-800 sm:grid-cols-2"
        >
          <div>
            {prevProject && (
              <Link
                to={`/projects/${prevProject.id}`}
                onClick={() => setImageError(false)}
                className="group flex flex-col rounded-xl border border-zinc-200 bg-white p-4 transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-[#111413] dark:hover:border-emerald-500/40"
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Previous Project</span>
                </span>
                <span className="mt-1 font-display text-base font-semibold text-zinc-900 transition-colors group-hover:text-emerald-700 dark:text-zinc-100 dark:group-hover:text-emerald-400">
                  {prevProject.title}
                </span>
              </Link>
            )}
          </div>

          <div>
            {nextProject && (
              <Link
                to={`/projects/${nextProject.id}`}
                onClick={() => setImageError(false)}
                className="group flex flex-col items-end rounded-xl border border-zinc-200 bg-white p-4 text-right transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-[#111413] dark:hover:border-emerald-500/40"
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  <span>Next Project</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="mt-1 font-display text-base font-semibold text-zinc-900 transition-colors group-hover:text-emerald-700 dark:text-zinc-100 dark:group-hover:text-emerald-400">
                  {nextProject.title}
                </span>
              </Link>
            )}
          </div>
        </nav>
      </div>
    </article>
  );
}
