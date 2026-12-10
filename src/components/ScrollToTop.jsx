import { useEffect } from 'react';
import { useLocation } from 'react-router';

/**
 * ScrollToTop
 * -----------
 * In a Single Page Application (SPA), navigating between routes updates the DOM
 * without a full browser reload, so the window scroll position normally stays
 * wherever the user last scrolled.
 *
 * This helper listens to React Router's `location` changes:
 * - If the URL includes a hash (e.g. `/#projects`), it smoothly scrolls to that element.
 * - Otherwise, it resets the viewport back to the top of the new page.
 */
export function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace('#', '');
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}
