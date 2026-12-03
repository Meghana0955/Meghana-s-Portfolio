'use client';

import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const navItems = [
  { name: 'About', id: 'about' },
  { name: 'Projects', id: 'projects' },
  { name: 'Recognition', id: 'recognition' },
  { name: 'Contact', id: 'contact' },
];
const SECTION_IDS = ['home', ...navItems.map((i) => i.id)];

/** Floating pill navigation, centred at the top of the page. */
export default function Header() {
  const [active, setActive] = useState('home');
  const [open, setOpen] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(barRef.current, { y: -30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', delay: 0.2 });
  }, []);

  useEffect(() => {
    const observers = SECTION_IDS.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const o = new IntersectionObserver(
        (entries) => entries.forEach((e) => e.isIntersecting && setActive(id)),
        { rootMargin: '-40% 0px -55% 0px' },
      );
      o.observe(el);
      return o;
    });
    return () => observers.forEach((o) => o?.disconnect());
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setOpen(false);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-4 z-[200] flex justify-center px-4">
        <div
          ref={barRef}
          style={{ opacity: 0 }}
          className="flex w-full max-w-3xl items-center justify-between rounded-full border border-ink/10 bg-paper/80 py-2 pl-5 pr-2 shadow-[0_10px_40px_-18px_rgba(34,16,58,0.45)] backdrop-blur-xl"
        >
          <button
            onClick={() => go('home')}
            aria-label="Back to top"
            className="font-serif text-xl italic tracking-tight text-ink transition-colors hover:text-coral"
          >
            meghana<span className="text-coral">.</span>
          </button>

          <nav className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => go(item.id)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  active === item.id ? 'bg-mist text-ink' : 'text-ink/55 hover:text-ink'
                }`}
              >
                {item.name}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="/Meghana_N.pdf"
              download
              className="hidden rounded-full bg-ink px-5 py-2 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 sm:inline-block"
            >
              Resume
            </a>
            <button
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-mist text-ink md:hidden"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeWidth={1.8} strokeLinecap="round" d={open ? 'M18 6L6 18M6 6l12 12' : 'M4 8h16M4 16h16'} />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-[195] flex flex-col items-center justify-center gap-4 bg-paper md:hidden">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => go(item.id)}
              className={`font-serif text-5xl ${active === item.id ? 'italic text-ink/50' : 'text-ink'}`}
            >
              {item.name}
            </button>
          ))}
          <a href="/Meghana_N.pdf" download className="mt-6 rounded-full bg-ink px-8 py-3 font-semibold text-white">
            Download resume
          </a>
        </div>
      )}
    </>
  );
}
