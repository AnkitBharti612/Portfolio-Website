import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { ArrowUpRight, FolderGit2, Layers, X } from 'lucide-react';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/portfolioData';

/**
 * ProjectsSection
 * ---------------
 * Renders both on `/` (inside `HomePage`) and on `/projects` (as a standalone route).
 *
 * Features:
 * - Category tab filtering (`All`, `Full-Stack`, `Frontend`, `Developer Tools`).
 * - Bento grid layout where the first card spans 2 columns when viewing `All`.
 * - Quick-preview lightbox modal when clicking a project thumbnail.
 * - Direct `<Link>` navigation to `/projects/:projectId` for full case studies.
 */
export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProject, setActiveProject] = useState(null);
  // Tracks any project image URLs that fail to load so a fallback card renders cleanly
  const [failedImages, setFailedImages] = useState({});

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  // Allow dismissing the quick-preview modal with the Escape key
  useEffect(() => {
    if (!activeProject) return;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeProject]);

  const markImageFailed = (id) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="projects"
      className="scroll-mt-16 border-t border-zinc-200 bg-white py-16 transition-colors duration-150 dark:border-zinc-800 dark:bg-[#0C0F0E] sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-4xl [text-wrap:balance]">
              Selected Projects
            </h2>
            <p className="mt-3 text-base text-zinc-600 dark:text-zinc-400">
              Production web applications, component libraries, and creative browser tools built end to end.
            </p>
          </div>

          {/* Interactive category filter controls */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex w-fit flex-wrap items-center gap-1 rounded-lg border border-zinc-200 bg-zinc-100 p-1 dark:border-zinc-800 dark:bg-[#111413]"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:focus-visible:outline-emerald-400 ${
                    isSelected
                      ? 'bg-white text-zinc-900 shadow-xs dark:bg-emerald-500 dark:text-zinc-950'
                      : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project cards grid: 3-column bento layout when viewing All (2 + 1 + 1 + 1 + 1 = 6 grid slots) */}
        {filteredProjects.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-zinc-200 bg-[#FAFAFA] p-10 text-center dark:border-zinc-800 dark:bg-[#111413]">
            <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              No projects found in the &ldquo;{selectedCategory}&rdquo; category.
            </p>
          </div>
        ) : (
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => {
            const isFeaturedSpan = selectedCategory === 'All' && index === 0;
            const hasFailed = Boolean(failedImages[project.id]);

            return (
              <article
                key={project.id}
                className={`group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-[#FAFAFA] transition-colors duration-150 hover:border-zinc-300 dark:border-zinc-800 dark:bg-[#111413] dark:hover:border-emerald-500/40 ${
                  isFeaturedSpan ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                {/* Clicking the preview thumbnail opens the quick-inspection modal */}
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  aria-label={`Preview ${project.title} details`}
                  className={`relative w-full overflow-hidden border-b border-zinc-200 bg-zinc-100 text-left dark:border-zinc-800 dark:bg-[#171B19] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-emerald-600 dark:focus-visible:outline-emerald-400 ${
                    isFeaturedSpan ? 'aspect-[16/9] sm:aspect-[2/1]' : 'aspect-[4/3]'
                  }`}
                >
                  {!hasFailed ? (
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => markImageFailed(project.id)}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-zinc-100 to-zinc-200 p-6 text-center dark:from-[#111413] dark:to-emerald-950/30">
                      <Layers
                        className="h-8 w-8 text-emerald-700 dark:text-emerald-400"
                        aria-hidden="true"
                      />
                      <span className="mt-2 font-display text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                        {project.title}
                      </span>
                    </div>
                  )}
                </button>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      <span>{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{project.year}</span>
                    </div>

                    {/* Project title links directly to the dynamic `/projects/:projectId` route */}
                    <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
                      <Link
                        to={`/projects/${project.id}`}
                        className="text-left transition-colors hover:text-emerald-700 dark:hover:text-emerald-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:focus-visible:outline-emerald-400"
                      >
                        {project.title}
                      </Link>
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {project.shortDescription}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-zinc-200/80 pt-4 dark:border-zinc-800">
                    {/* Unboxed inline tech stack with typographic separators */}
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      {project.techStack.join(' · ')}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-4">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[36px] items-center gap-1.5 text-sm font-medium text-zinc-700 transition-colors hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-zinc-100 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:focus-visible:outline-emerald-400"
                        >
                          <FolderGit2
                            className="h-4 w-4 text-zinc-500 dark:text-zinc-400"
                            aria-hidden="true"
                          />
                          <span>GitHub</span>
                        </a>

                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[36px] items-center gap-1 text-sm font-medium text-emerald-700 transition-colors hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-300 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:focus-visible:outline-emerald-400"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      </div>

                      {/* Route link to the dedicated `/projects/:projectId` case study page */}
                      <Link
                        to={`/projects/${project.id}`}
                        className="inline-flex min-h-[36px] items-center text-xs font-medium text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:focus-visible:outline-emerald-400"
                      >
                        Case Notes
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        )}
      </div>

      {/* Lightbox / Quick-Preview Modal (triggered when clicking a project image) */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/80 p-4 backdrop-blur-xs"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-zinc-200 bg-white shadow-xl dark:border-zinc-800 dark:bg-[#111413]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-4 dark:border-zinc-800">
              <div className="flex items-center gap-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                <span>{activeProject.category}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{activeProject.year}</span>
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-[#171B19] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:focus-visible:outline-emerald-400"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="aspect-[16/9] w-full overflow-hidden border-b border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-[#171B19]">
              {!failedImages[activeProject.id] ? (
                <img
                  src={activeProject.image}
                  alt={activeProject.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => markImageFailed(activeProject.id)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-zinc-100 dark:bg-[#171B19]">
                  <Layers
                    className="h-10 w-10 text-emerald-700 dark:text-emerald-400"
                    aria-hidden="true"
                  />
                </div>
              )}
            </div>

            <div className="p-6 sm:p-8">
              <h3
                id="project-modal-title"
                className="font-display text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100"
              >
                {activeProject.title}
              </h3>

              <p className="mt-3 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                {activeProject.fullDescription}
              </p>

              <div className="mt-6 border-t border-zinc-200 pt-5 dark:border-zinc-800">
                <h4 className="text-xs font-semibold tracking-wide text-zinc-500 dark:text-zinc-400">
                  Architecture &amp; Engineering Highlights
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm text-zinc-700 dark:text-zinc-300">
                  {activeProject.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-0.5 font-mono text-xs text-emerald-700 tabular-nums dark:text-emerald-400">
                        0{idx + 1}.
                      </span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200 pt-5 dark:border-zinc-800">
                <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  {activeProject.techStack.join(' · ')}
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    to={`/projects/${activeProject.id}`}
                    onClick={() => setActiveProject(null)}
                    className="inline-flex min-h-[40px] items-center rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-[#171B19] dark:text-zinc-100 dark:hover:border-emerald-500/50 whitespace-nowrap shrink-0"
                  >
                    Full Case Study
                  </Link>
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-[#171B19] dark:text-zinc-100 dark:hover:border-emerald-500/50 whitespace-nowrap shrink-0"
                  >
                    <FolderGit2
                      className="h-4 w-4 text-zinc-600 dark:text-zinc-400"
                      aria-hidden="true"
                    />
                    <span>View Source</span>
                  </a>
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400 whitespace-nowrap shrink-0"
                  >
                    <span>Open Live Demo</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
