import { Outlet } from 'react-router';
import { Footer } from '../components/Footer';
import { Navbar } from '../components/Navbar';
import { WelcomeFireworks } from '../components/WelcomeFireworks';

/**
 * MainLayout
 * ----------
 * Shared shell rendered around every route via React Router's Layout Route pattern.
 *
 * How it works:
 * - `<Navbar />` stays mounted at the top across route transitions.
 * - `<WelcomeFireworks />` shows the welcome banner and fireworks animation on initial visit.
 * - `<Outlet />` is the placeholder where React Router injects whichever child
 *   `<Route>` currently matches the browser URL (Home, About, Projects, etc.).
 * - `<Footer />` stays anchored below the active page content.
 *
 * `activeSection` supports section-level highlighting when the
 * user is scrolling on the Home (`/`) page, while still allowing route-based
 * highlighting on standalone pages like `/about` or `/projects/:projectId`.
 */
export function MainLayout({ activeSection, theme, onToggleTheme }) {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAFA] text-zinc-900 transition-colors duration-150 dark:bg-[#090B0A] dark:text-zinc-100">
      <Navbar
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={onToggleTheme}
      />

      {/* Welcome message & fireworks animation on initial visit */}
      <WelcomeFireworks />

      {/* `flex-1` ensures short pages (e.g. 404 or single project view) push the footer to the bottom */}
      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}