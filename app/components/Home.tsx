'use client';
import React, { useEffect, useState } from 'react';

const ROLES = ['Solution Design', 'RAG & LLM apps', 'API Integration', 'Computer Vision'];

const STATS = [
  { value: '9.17', label: 'CGPA' },
  { value: '3', label: 'Featured projects' },
  { value: '4', label: 'Hackathon honours' },
  { value: '3', label: 'Certifications' },
];

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setRoleIdx((i) => (i + 1) % ROLES.length), 2600);
    return () => clearInterval(id);
  }, []);

  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="home" className="relative overflow-hidden bg-paper">
      {/* soft background blobs */}
      <div aria-hidden className="blob pointer-events-none absolute -left-32 top-24 h-96 w-96 rounded-full bg-mist blur-2xl" />
      <div aria-hidden className="blob pointer-events-none absolute -right-24 bottom-0 h-[28rem] w-[28rem] rounded-full bg-blush blur-2xl [animation-delay:-6s]" />
      <div aria-hidden className="blob pointer-events-none absolute right-1/4 top-10 h-72 w-72 rounded-full bg-lilac blur-2xl [animation-delay:-3s]" />

      <div className="relative z-10 mx-auto grid min-h-dvh max-w-5xl items-center gap-14 px-6 pb-24 pt-32 sm:px-10 ">
        {/* ── Text ── */}
        <div>
          <p className="reveal mb-6 inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white px-4 py-2 text-sm font-medium text-ink/70 backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-emerald-500" style={{ animation: 'pulseDot 2.4s ease-in-out infinite' }} />
            Open to opportunities · Bengaluru, India
          </p>

          <h1 className="reveal font-serif text-[clamp(2.8rem,7.5vw,6rem)] font-medium leading-[1.02] tracking-tight text-ink">
            Hi, I&apos;m Meghana.
            <br />
            I design AI systems that{' '}
            <span className="italic text-coral">ship</span>.
          </h1>

          <p className="reveal mt-7 flex items-center gap-3 text-lg text-ink/70 sm:text-xl">
            <span className="h-px w-10 bg-coral" />
            <span key={roleIdx} className="role-in inline-block font-medium text-ink">
              {ROLES[roleIdx]}
            </span>
          </p>

          <p className="reveal mt-6 max-w-xl text-base leading-relaxed text-ink/65 sm:text-lg">
            Final-year Computer Science (Data Science) student who turns requirements into working
            systems — integrating third-party APIs, building RAG applications and deploying them to
            production with Python and FastAPI.</p>

          <div className="reveal mt-9 flex flex-wrap items-center gap-4">
            <button
              onClick={() => go('projects')}
              className="rounded-full bg-ink px-8 py-4 text-sm font-semibold text-paper transition-transform hover:-translate-y-1"
            >
              See my work
            </button>
            <a
              href="/Meghana_N.pdf"
              download
              className="rounded-full border-2 border-ink px-8 py-4 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-paper"
            >
              Download resume
            </a>
            <button
              onClick={() => go('contact')}
              className="px-2 py-4 text-sm font-semibold text-ink underline decoration-coral decoration-2 underline-offset-8 transition-colors hover:text-coral"
            >
              Say hello →
            </button>
          </div>
        </div>

      </div>

      {/* ── Stats strip ── */}
      <div className="reveal relative z-10 border-t border-ink/10 bg-white/70 backdrop-blur">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-y-6 px-6 py-8 sm:px-10 md:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-serif text-4xl text-ink">{s.value}</dd>
              <p className="mt-1 text-xs font-medium uppercase tracking-[0.18em] text-ink/50">{s.label}</p>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
