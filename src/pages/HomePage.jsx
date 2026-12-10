import { useEffect } from 'react';
import { AboutSection } from '../components/AboutSection';
import { ContactSection } from '../components/ContactSection';
import { HeroSection } from '../components/HeroSection';
import { ProjectsSection } from '../components/ProjectsSection';
import { ResumeSection } from '../components/ResumeSection';
import { SectionMarquee } from '../components/SectionMarquee';
import { SkillsSection } from '../components/SkillsSection';

// IDs of the sections rendered on the Home landing page, used for scroll-spy tracking
const SECTION_IDS = ['home', 'about', 'projects', 'skills', 'resume', 'contact'];

/**
 * HomePage (`/`)
 * --------------
 * Renders the complete editorial portfolio experience as a single scrollable page.
 * Each section can also be visited directly via its own standalone route
 * (`/about`, `/projects`, `/skills`, `/resume`, `/contact`).
 *
 * Scroll-spy behavior:
 * Uses `IntersectionObserver` to watch which section currently occupies the
 * middle band of the viewport and reports it back to `App` so the Navbar
 * highlights the corresponding link while the user scrolls.
 */
export function HomePage({
  onNavigate,
  onActiveSectionChange,
  onDownloadResume,
  theme,
  onToggleTheme,
}) {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the intersecting section with the largest visible ratio
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const id = visible[0].target.id;
          if (SECTION_IDS.includes(id)) {
            onActiveSectionChange(id);
          }
        }
      },
      {
        // Shrink the observation window vertically so the active section switches near center-screen
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    for (const id of SECTION_IDS) {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    }

    // Clean up observers when navigating away from the Home route
    return () => observer.disconnect();
  }, [onActiveSectionChange]);

  return (
    <>
      <HeroSection
        onNavigate={onNavigate}
        theme={theme}
        onToggleTheme={onToggleTheme}
      />
      <SectionMarquee />
      <AboutSection />
      <ProjectsSection />
      <SkillsSection />
      <ResumeSection onDownloadResume={onDownloadResume} />
      <ContactSection />
    </>
  );
}
