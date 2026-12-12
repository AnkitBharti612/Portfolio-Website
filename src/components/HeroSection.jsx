import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { ArrowDownRight, ChevronLeft, ChevronRight, Code2, Download } from 'lucide-react';
import { HERO_METRICS, PROFILE } from '../data/portfolioData';

/**
 * HeroSection
 * -----------
 * Top editorial introduction on the `/` Home route.
 * Includes availability badge, primary CTAs ("View Projects" and "Download Resume"),
 * an auto-swapping one-by-one hero image slider with hover effects and manual controls,
 * and a 4-column metrics strip.
 */
export function HeroSection({ onNavigate }) {
  // Build slide list from PROFILE.heroImages (falls back to single PROFILE.heroImage)
  const slides =
    PROFILE.heroImages && PROFILE.heroImages.length > 0
      ? PROFILE.heroImages
      : [{ src: PROFILE.heroImage, alt: PROFILE.heroImageAlt }];

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [failedSlides, setFailedSlides] = useState({});

  // Auto-swap slides one by one every 3.5 seconds unless paused on hover
  useEffect(() => {
    if (slides.length <= 1 || isPaused) return undefined;

    const timer = window.setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3500);

    return () => window.clearInterval(timer);
  }, [slides.length, isPaused]);

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const markSlideFailed = (index) => {
    setFailedSlides((prev) => ({ ...prev, [index]: true }));
  };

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
              {/* Live Internship Availability Badge */}
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-600/25 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-950/40 dark:text-emerald-300">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600 dark:bg-emerald-400" />
                </span>
                <span>Open to SDE Internships · 2027</span>
              </div>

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
            </div>
          </div>

          <div className="lg:col-span-6">
            <div
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-600/40 hover:shadow-lg hover:shadow-emerald-950/10 dark:border-zinc-800 dark:bg-[#111413] dark:hover:border-emerald-500/50 dark:hover:shadow-emerald-950/30 lg:aspect-auto lg:h-full lg:min-h-[380px]"
            >
              {/* Horizontal sliding track that swaps images one by one */}
              <div
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                className="flex h-full w-full transition-transform duration-700 ease-out"
              >
                {slides.map((slide, index) => {
                  const hasFailed = Boolean(failedSlides[index]);

                  return (
                    <div
                      key={`${slide.src}-${index}`}
                      className="h-full w-full shrink-0 overflow-hidden"
                    >
                      {!hasFailed ? (
                        <img
                          src={slide.src}
                          alt={slide.alt || PROFILE.heroImageAlt}
                          referrerPolicy="no-referrer"
                          onError={() => markSlideFailed(index)}
                          className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      ) : (
                        // Graceful typographic fallback if a slide asset fails to load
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
                  );
                })}
              </div>

              {/* Subtle bottom gradient overlay on hover for crisp control contrast */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-20 bg-gradient-to-t from-zinc-950/50 via-zinc-950/15 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />

              {/* Previous / Next buttons & slide dots (shown when multiple slides exist) */}
              {slides.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrevSlide}
                    aria-label="Previous slide"
                    className="absolute left-3 top-1/2 z-20 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-zinc-950/65 text-white opacity-0 backdrop-blur-xs transition-all duration-200 hover:scale-105 hover:border-emerald-400/60 hover:bg-emerald-600 hover:text-zinc-950 group-hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-emerald-400"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={handleNextSlide}
                    aria-label="Next slide"
                    className="absolute right-3 top-1/2 z-20 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-zinc-950/65 text-white opacity-0 backdrop-blur-xs transition-all duration-200 hover:scale-105 hover:border-emerald-400/60 hover:bg-emerald-600 hover:text-zinc-950 group-hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-emerald-400"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  {/* Bottom slide indicator dots */}
                  <div
                    role="tablist"
                    aria-label="Hero slide navigation"
                    className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-white/15 bg-zinc-950/65 px-2.5 py-1.5 backdrop-blur-xs transition-transform duration-200 group-hover:scale-105"
                  >
                    {slides.map((_, index) => {
                      const isActive = index === currentSlide;
                      return (
                        <button
                          key={index}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          aria-label={`Go to slide ${index + 1}`}
                          onClick={() => setCurrentSlide(index)}
                          className={`h-1.5 rounded-full transition-all duration-200 ${
                            isActive
                              ? 'w-5 bg-emerald-400'
                              : 'w-1.5 bg-white/50 hover:bg-white/85'
                          }`}
                        />
                      );
                    })}
                  </div>
                </>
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