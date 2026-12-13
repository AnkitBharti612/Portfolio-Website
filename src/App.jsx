/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { Route, Routes, useLocation, useNavigate } from 'react-router';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeSection } from './components/ResumeSection';
import { ScrollToTop } from './components/ScrollToTop';
import { SkillsSection } from './components/SkillsSection';
import { MainLayout } from './layouts/MainLayout';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { downloadResumePdf } from './utils/resumeDownload';

const THEME_STORAGE_KEY = 'portfolio-theme';

/**
 * Maps section IDs to their canonical URL paths so programmatic navigation
 * helpers can resolve either `/#section` scrolling or full route transitions.
 */
const SECTION_ROUTES = {
  home: '/',
  about: '/about',
  projects: '/projects',
  skills: '/skills',
  resume: '/resume',
  contact: '/contact',
};

/**
 * Checks the user's browser/system color scheme preference.
 */
function getSystemTheme() {
  if (typeof window !== 'undefined' && window.matchMedia) {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  return 'light';
}

/**
 * Reads the persisted color theme from `localStorage` on initial load.
 * Falls back to the browser/system default theme if no manual preference is saved.
 */
function getInitialTheme() {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'light' || stored === 'dark') {
      return stored;
    }
  } catch {
    // Ignore storage read errors in restricted browsing contexts
  }
  return getSystemTheme();
}

/**
 * Root App Component
 * ------------------
 * Owns global UI state (dark/light theme and active Home scroll-spy section)
 * and declares the client-side route table using React Router.
 *
 * Personal Data Note:
 * To update your name, bio, email, links, projects, skills, or resume entries,
 * edit `src/data/portfolioData.js` (plus `<title>` in `index.html`).
 */
export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [theme, setTheme] = useState(getInitialTheme);
  const location = useLocation();
  const navigate = useNavigate();

  // Synchronize the `dark` class on `<html>` (used by Tailwind v4 `@custom-variant dark`)
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // Follow browser/OS theme changes automatically unless overridden by manual toggle
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const handleSystemThemeChange = (e) => {
      try {
        const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
        if (!stored) {
          setTheme(e.matches ? 'dark' : 'light');
        }
      } catch {
        setTheme(e.matches ? 'dark' : 'light');
      }
    };

    mediaQuery.addEventListener('change', handleSystemThemeChange);
    return () => mediaQuery.removeEventListener('change', handleSystemThemeChange);
  }, []);

  // Manual toggle saves explicit preference in `localStorage`
  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // Ignore storage write errors in restricted browsing contexts
      }
      return next;
    });
  }, []);

  /**
   * Navigates to a target section or route:
   * - On `/` when a matching section element exists, scrolls smoothly to it.
   * - Otherwise, transitions to the corresponding route path via `navigate()`.
   */
  const handleNavigate = useCallback(
    (sectionId) => {
      if (location.pathname === '/') {
        const target = document.getElementById(sectionId);
        if (target) {
          setActiveSection(sectionId);
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
      }

      const targetPath = SECTION_ROUTES[sectionId] ?? '/';
      navigate(targetPath);
    },
    [location.pathname, navigate]
  );

  return (
    <>
      {/* Resets scroll position on route transitions or scrolls to #hash targets */}
      <ScrollToTop />

      {/*
        Route Table
        -----------
        Uses a shared Layout Route (`MainLayout`) so `Navbar` and `Footer` remain
        persistent while the inner `<Outlet />` swaps based on the current URL:
        - `/`                     -> Full scrollable portfolio landing page
        - `/about`                -> Standalone About section view
        - `/projects`             -> Standalone Projects grid & filter view
        - `/projects/:projectId`  -> Dynamic case-study detail page per project
        - `/skills`               -> Standalone Technical Skills view
        - `/resume`               -> Standalone Resume & Experience view
        - `/contact`              -> Standalone Contact form & channels view
        - `*`                     -> 404 Not Found fallback for unknown URLs
      */}
      <Routes>
        <Route
          element={
            <MainLayout
              activeSection={activeSection}
              theme={theme}
              onToggleTheme={handleToggleTheme}
            />
          }
        >
          <Route
            index
            element={
              <HomePage
                onNavigate={handleNavigate}
                onActiveSectionChange={setActiveSection}
                onDownloadResume={downloadResumePdf}
                theme={theme}
                onToggleTheme={handleToggleTheme}
              />
            }
          />
          <Route path="about" element={<AboutSection />} />
          <Route path="projects" element={<ProjectsSection />} />
          <Route path="projects/:projectId" element={<ProjectDetailPage />} />
          <Route path="skills" element={<SkillsSection />} />
          <Route
            path="resume"
            element={<ResumeSection onDownloadResume={downloadResumePdf} />}
          />
          <Route path="contact" element={<ContactSection />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </>
  );
}