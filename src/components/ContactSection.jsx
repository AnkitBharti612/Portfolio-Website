import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

/**
 * ContactSection
 * --------------
 * Provides direct contact channels (clipboard email copy + external profiles)
 * alongside a client-validated inquiry form that composes a `mailto:` draft.
 * Rendered on `/` and as a standalone page at `/contact`.
 */
export function ContactSection() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    topic: 'Product Engineering Inquiry',
    message: '',
  });
  const [error, setError] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Copy email address to clipboard with a 2.5s confirmation badge
  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  // Validate required fields manually (using `noValidate` on <form> for custom accessible errors)
  const handleSubmit = (event) => {
    event.preventDefault();
    setError(null);

    if (!form.name.trim()) {
      setError('Please enter your name so I know who to reply to.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (form.message.trim().length < 10) {
      setError('Please include a brief note (at least 10 characters).');
      return;
    }

    setSubmitted(true);
  };

  const handleReset = () => {
    setForm({
      name: '',
      email: '',
      topic: 'Product Engineering Inquiry',
      message: '',
    });
    setError(null);
    setSubmitted(false);
  };

  return (
    <section
      id="contact"
      className="scroll-mt-16 border-t border-zinc-200 py-16 dark:border-zinc-800 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left column: direct channels */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-4xl [text-wrap:balance]">
              Get in Touch
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
              Interested in collaborating on a web platform, design system, or engineering role? Send a message or reach out directly.
            </p>

            <div className="mt-8 space-y-4 border-t border-zinc-200 pt-6 dark:border-zinc-800">
              <div>
                <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  Direct Email
                </div>
                <div className="mt-1.5 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-2 text-base font-semibold text-zinc-900 transition-colors hover:text-emerald-700 dark:text-zinc-100 dark:hover:text-emerald-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:focus-visible:outline-emerald-400"
                  >
                    <Mail
                      className="h-4 w-4 text-emerald-700 dark:text-emerald-400"
                      aria-hidden="true"
                    />
                    <span>{PROFILE.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-[#111413] dark:text-zinc-300 dark:hover:border-emerald-500/50 dark:hover:bg-[#171B19] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:focus-visible:outline-emerald-400"
                  >
                    {copiedEmail ? (
                      <>
                        <Check
                          className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400"
                          aria-hidden="true"
                        />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy
                          className="h-3.5 w-3.5 text-zinc-500 dark:text-zinc-400"
                          aria-hidden="true"
                        />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="pt-2">
                <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  Profiles
                </div>
                <div className="mt-2 flex items-center gap-6">
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1 text-sm font-medium text-zinc-700 transition-colors hover:text-emerald-700 dark:text-zinc-300 dark:hover:text-emerald-400 whitespace-nowrap shrink-0"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight
                      className="h-4 w-4 text-zinc-400 dark:text-zinc-500"
                      aria-hidden="true"
                    />
                  </a>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1 text-sm font-medium text-zinc-700 transition-colors hover:text-emerald-700 dark:text-zinc-300 dark:hover:text-emerald-400 whitespace-nowrap shrink-0"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight
                      className="h-4 w-4 text-zinc-400 dark:text-zinc-500"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right column: contact form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 transition-colors duration-150 dark:border-zinc-800 dark:bg-[#111413] sm:p-8">
              {submitted ? (
                <div className="py-6">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-400">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold text-zinc-900 dark:text-zinc-100">
                    Message Ready for {PROFILE.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    Thanks, {form.name}. Your note regarding{' '}
                    <span className="font-medium text-zinc-900 dark:text-zinc-100">
                      {form.topic}
                    </span>{' '}
                    has been recorded locally, and you can also open it directly in your mail client below.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                        `[${form.topic}] from ${form.name}`
                      )}&body=${encodeURIComponent(form.message)}`}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400 whitespace-nowrap shrink-0"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Open in Email App</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-[44px] items-center rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-[#171B19] dark:text-zinc-200 dark:hover:border-emerald-500/50 whitespace-nowrap shrink-0"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-zinc-800 dark:text-zinc-200"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Alex Morgan"
                        className="mt-1.5 block w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 dark:border-zinc-800 dark:bg-[#090B0A] dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-emerald-400 dark:focus:ring-emerald-400/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-zinc-800 dark:text-zinc-200"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="alex@company.com"
                        className="mt-1.5 block w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 dark:border-zinc-800 dark:bg-[#090B0A] dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-emerald-400 dark:focus:ring-emerald-400/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-sm font-medium text-zinc-800 dark:text-zinc-200"
                    >
                      Topic
                    </label>
                    {/* Customize the contact inquiry dropdown options below */}
                    <select
                      id="contact-topic"
                      value={form.topic}
                      onChange={(e) => setForm({ ...form, topic: e.target.value })}
                      className="mt-1.5 block w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 dark:border-zinc-800 dark:bg-[#090B0A] dark:text-zinc-100 dark:focus:border-emerald-400 dark:focus:ring-emerald-400/20"
                    >
                      <option value="Product Engineering Inquiry">Product Engineering Inquiry</option>
                      <option value="Full-Time Staff / Senior Role">
                        Full-Time Staff / Senior Role
                      </option>
                      <option value="Design System Advisory">Design System Advisory</option>
                      <option value="General Hello">General Hello</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-zinc-800 dark:text-zinc-200"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Share a brief overview of your team, timeline, or project goals..."
                      className="mt-1.5 block w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 dark:border-zinc-800 dark:bg-[#090B0A] dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-emerald-400 dark:focus:ring-emerald-400/20"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-sm font-medium text-red-600 dark:text-red-400">
                      {error}
                    </p>
                  )}

                  <div className="pt-1">
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-emerald-800 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:focus-visible:outline-emerald-400"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Send Message</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
