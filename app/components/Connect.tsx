'use client';

import React, { useState } from 'react';
import { SITE } from '../data/site';

type FieldName = 'name' | 'email' | 'message';

const EMAIL = SITE.email;
const LINKS = [
  { label: 'Phone', handle: SITE.phone, href: SITE.phoneHref },
  { label: 'GitHub', handle: SITE.githubHandle, href: SITE.github },
  { label: 'LinkedIn', handle: SITE.linkedinHandle, href: SITE.linkedin },
  { label: 'Portfolio', handle: 'meghana-s-portfolio-seven.vercel.app', href: SITE.portfolio },
];

export default function Connect() {
  const [formData, setFormData] = useState<Record<FieldName, string>>({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<'success' | 'error' | null>(null);
  const [statusMessage, setStatusMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus(null);

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus('error');
      setStatusMessage('Please fill in all fields.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setStatus('error');
      setStatusMessage('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus('success');
        setStatusMessage("Thanks for reaching out — I'll get back to you soon.");
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
        setStatusMessage(data.message || 'Something went wrong. Please try again.');
      }
    } catch {
      setStatus('error');
      setStatusMessage('Network error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const input =
    'w-full rounded-2xl border-2 border-transparent bg-paper px-5 py-4 text-base text-ink outline-none transition-colors placeholder:text-ink/35 focus:border-coral disabled:opacity-50';

  return (
    <section id="contact" className="bg-blush">
      <div className="mx-auto max-w-6xl px-6 pb-10 pt-24 sm:px-10 lg:pt-32">
        <p className="reveal mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-coral">Contact</p>
        <h2 className="reveal max-w-3xl font-serif text-4xl leading-tight tracking-tight text-ink sm:text-5xl lg:text-7xl">
          Let&apos;s build something <span className="italic text-coral">together</span>.
        </h2>

        <div className="mt-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Links */}
          <div className="reveal space-y-4">
            <a
              href={`mailto:${EMAIL}`}
              className="lift block rounded-3xl bg-white p-7 text-ink"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink/45">Email</p>
              <p className="mt-3 font-serif text-xl sm:text-2xl lg:text-[1.6rem] [overflow-wrap:anywhere]">{EMAIL}</p>
            </a>
            {LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="lift flex items-center justify-between rounded-3xl bg-white p-6"
              >
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-ink/45">{l.label}</span>
                  <span className="mt-1 block font-serif text-xl text-ink">{l.handle}</span>
                </span>
                <span aria-hidden className="flex h-11 w-11 items-center justify-center rounded-full bg-coral text-white">↗</span>
              </a>
            ))}
            <p className="px-2 pt-2 text-sm text-ink/55">📍 {SITE.location}</p>
          </div>

          {/* Form */}
          <div className="reveal rounded-[2rem] bg-white p-7 shadow-[0_30px_60px_-35px_rgba(34,16,58,0.4)] sm:p-10">
            {status === 'success' ? (
              <div className="flex min-h-[22rem] flex-col items-start justify-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-2xl text-emerald-600">✓</div>
                <p className="font-serif text-3xl text-ink">Message sent.</p>
                <p className="text-ink/65">{statusMessage}</p>
                <button
                  onClick={() => setStatus(null)}
                  className="text-sm font-semibold text-coral underline underline-offset-4"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <p className="font-serif text-2xl text-ink">Send me a note</p>
                {status === 'error' && (
                  <div role="alert" className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-600">
                    {statusMessage}
                  </div>
                )}
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    aria-label="Your name"
                    placeholder="Your name"
                    value={formData.name}
                    disabled={isSubmitting}
                    onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                    className={input}
                  />
                  <input
                    aria-label="Email address"
                    type="email"
                    placeholder="Email address"
                    value={formData.email}
                    disabled={isSubmitting}
                    onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                    className={input}
                  />
                </div>
                <textarea
                  aria-label="Message"
                  rows={5}
                  placeholder="What's on your mind?"
                  value={formData.message}
                  disabled={isSubmitting}
                  onChange={(e) => setFormData((p) => ({ ...p, message: e.target.value }))}
                  className={`${input} resize-none`}
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full rounded-full bg-coral px-8 py-4 text-sm font-semibold text-white transition-transform hover:-translate-y-1 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                >
                  {isSubmitting ? 'Sending…' : 'Send message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <footer className="mx-auto mt-16 flex max-w-6xl flex-col items-center justify-between gap-2 border-t border-ink/10 px-6 py-8 text-sm text-ink/50 sm:flex-row sm:px-10">
        <p>© 2026 {SITE.name}</p>
        <p>Designed &amp; built by Meghana</p>
      </footer>
    </section>
  );
}
