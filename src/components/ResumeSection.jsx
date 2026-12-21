import { useState } from 'react';
import { Check, Download } from 'lucide-react';
import { EDUCATION, EXPERIENCE } from '../data/portfolioData';
import { downloadResumePdf } from '../utils/resumeDownload';

/**
 * ResumeSection
 * -------------
 * Chronological work experience and education/credential timeline, paired with
 * a client-side PDF generator (`onDownloadResume`). Rendered on `/` and `/resume`.
 */
export function ResumeSection({ onDownloadResume = downloadResumePdf }) {
  // Tracks temporary "Downloaded" button feedback state (resets after 3s)
  const [downloaded, setDownloaded] = useState(false);

  const handleDownloadClick = () => {
    onDownloadResume();
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 3000);
  };

  return (
    <section
      id="resume"
      className="scroll-mt-16 border-t border-zinc-200 bg-white py-16 transition-colors duration-150 dark:border-zinc-800 dark:bg-[#0C0F0E] sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-4xl [text-wrap:balance]">
              Resume &amp; Experience
            </h2>
            {/* Change your resume subtitle / summary here */}
            <p className="mt-3 text-base text-zinc-600 dark:text-zinc-400">
              Building web platforms, design systems, and data-intensive products.
            </p>
          </div>

          <button
            type="button"
            onClick={handleDownloadClick}
            className="inline-flex min-h-[44px] w-fit items-center gap-2 rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-emerald-800 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:focus-visible:outline-emerald-400"
          >
            {downloaded ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>Resume Downloaded (PDF)</span>
              </>
            ) : (
              <>
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume (PDF)</span>
              </>
            )}
          </button>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Experience column */}
          <div className="lg:col-span-8">
            <h3 className="border-b border-zinc-200 pb-3 text-sm font-semibold text-zinc-900 dark:border-zinc-800 dark:text-zinc-100">
              Work Experience
            </h3>

            <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
              {EXPERIENCE.map((item) => (
                <div key={item.id} className="py-7 first:pt-6 last:pb-0">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <h4 className="font-display text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                      {item.role}
                    </h4>
                    <span className="font-mono text-xs font-medium text-emerald-700 tabular-nums dark:text-emerald-400 whitespace-nowrap shrink-0">
                      {item.period}
                    </span>
                  </div>

                  <p className="mt-1 text-sm font-medium text-zinc-600 dark:text-zinc-300">
                    <span>{item.organization}</span>
                    <span aria-hidden="true" className="mx-2 text-zinc-300 dark:text-zinc-700">
                      ·
                    </span>
                    <span className="text-zinc-500 dark:text-zinc-400">{item.location}</span>
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {item.description}
                  </p>

                  <ul className="mt-3 space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
                    {item.outcomes.map((outcome, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-emerald-700 dark:bg-emerald-400"
                        />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Education & Credentials column */}
          <div className="lg:col-span-4">
            <h3 className="border-b border-zinc-200 pb-3 text-sm font-semibold text-zinc-900 dark:border-zinc-800 dark:text-zinc-100">
              Education &amp; Credentials
            </h3>

            <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
              {EDUCATION.map((edu) => (
                <div key={edu.id} className="py-6 first:pt-6">
                  <div className="font-mono text-xs font-medium text-emerald-700 tabular-nums dark:text-emerald-400">
                    {edu.period}
                  </div>
                  <h4 className="mt-1.5 font-display text-base font-semibold text-zinc-900 dark:text-zinc-100">
                    {edu.degree}
                  </h4>
                  <div className="mt-0.5 text-sm font-medium text-zinc-700 dark:text-zinc-300">
                    {edu.institution}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {edu.details}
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
