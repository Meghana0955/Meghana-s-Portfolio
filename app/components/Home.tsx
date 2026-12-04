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
    <section id="home" className="relative overflow-hidden">
      {/* soft background blobs */}
      <div aria-hidden className="blob pointer-events-none absolute -left-32 top-24 h-96 w-96 rounded-full bg-lilac/70 blur-3xl" />
      <div aria-hidden className="blob pointer-events-none absolute -right-24 bottom-10 h-[28rem] w-[28rem] rounded-full bg-mist/80 blur-3xl [animation-delay:-6s]" />

      <div className="relative z-10 mx-auto flex min-h-dvh max-w-4xl flex-col items-center justify-center px-6 pb-16 pt-32 text-center sm:px-10">
        <p className="reveal glass mb-8 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-ink/70">
          <span className="h-2 w-2 rounded-full bg-emerald-500" style={{ animation: 'pulseDot 2.4s ease-in-out infinite' }} />
          Open to opportunities · Bengaluru, India
        </p>

        <h1 className="reveal font-serif text-[clamp(2.8rem,8vw,6.5rem)] font-medium leading-[1.02] tracking-tight text-ink">
          Hi, I&apos;m Meghana.
          <br />
          I design AI systems that <span className="italic text-coral">ship</span>.
        </h1>

        <p className="reveal mt-7 flex items-center justify-center gap-3 text-lg text-ink/70 sm:text-xl">
          <span className="h-px w-8 bg-coral" />
          <span key={roleIdx} className="role-in inline-block font-medium text-ink">
            {ROLES[roleIdx]}
          </span>
          <span className="h-px w-8 bg-coral" />
        </p>

        <p className="reveal mt-6 max-w-2xl text-base leading-relaxed text-ink/65 sm:text-lg">
          Final-year Computer Science (Data Science) student who turns requirements into working
          systems — integrating third-party APIs, building RAG applications and deploying them to
          production with Python and FastAPI.
        </p>

        <div className="reveal mt-9 flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={() => go('projects')}
            className="rounded-full bg-ink px-8 py-4 text-sm font-semibold text-paper transition-transform hover:-translate-y-1"
          >
            See my work
          </button>
          <a
            href="/Meghana_N.pdf"
            download
            className="glass rounded-full px-8 py-4 text-sm font-semibold text-ink transition-transform hover:-translate-y-1"
          >
            Download resume
          </a>
        </div>

        {/* Stats as glass pills */}
        <dl className="reveal mt-16 grid w-full max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="glass rounded-2xl px-4 py-5">
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-serif text-3xl text-ink">{s.value}</dd>
              <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.16em] text-ink/50">{s.label}</p>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
