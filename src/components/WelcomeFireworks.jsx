import { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { Sparkles, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

/**
 * WelcomeFireworks
 * ----------------
 * Triggers a celebratory fireworks/confetti burst and displays a sleek
 * welcome banner when the visitor lands on the portfolio.
 */
export function WelcomeFireworks() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Only show once per browser tab session so route changes don't re-trigger it
    const alreadyShown = sessionStorage.getItem('welcome_fireworks_shown');
    if (alreadyShown) return;

    sessionStorage.setItem('welcome_fireworks_shown', 'true');
    setVisible(true);

    // Firework burst colors matching your portfolio's emerald theme
    const colors = ['#10B981', '#34D399', '#FBBF24', '#38BDF8', '#F43F5E'];

    // Center burst
    confetti({
      particleCount: 80,
      spread: 75,
      origin: { y: 0.6 },
      colors,
    });

    // Left & Right side bursts slightly after
    const sideTimer = window.setTimeout(() => {
      confetti({
        particleCount: 50,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.65 },
        colors,
      });
      confetti({
        particleCount: 50,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.65 },
        colors,
      });
    }, 300);

    // Auto-hide welcome banner after 4.5 seconds
    const hideTimer = window.setTimeout(() => {
      setVisible(false);
    }, 4500);

    return () => {
      window.clearTimeout(sideTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-20 left-1/2 z-50 w-[92%] max-w-md -translate-x-1/2 animate-[fadeInDown_0.4s_ease-out]"
    >
      <div className="flex items-center justify-between gap-3 rounded-2xl border border-emerald-500/40 bg-white/95 px-4 py-3.5 shadow-xl shadow-emerald-950/15 backdrop-blur-md dark:border-emerald-500/40 dark:bg-[#111413]/95 dark:shadow-emerald-950/50">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
            <Sparkles className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="font-display text-sm font-bold text-zinc-900 dark:text-zinc-100">
              Welcome to {PROFILE.name}&apos;s Portfolio! 🎉
            </p>
            <p className="text-xs text-zinc-600 dark:text-zinc-400">
              Thanks for visiting — explore my projects &amp; work below.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setVisible(false)}
          aria-label="Close welcome message"
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}