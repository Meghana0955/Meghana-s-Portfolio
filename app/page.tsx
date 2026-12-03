'use client';

import { useState, useEffect } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import gsap from 'gsap';
import WelcomeScreen from './components/WelcomeScreen';
import Hero from './components/Home';
import About from './components/About';
import Projects from './components/Project';
import Recognition from './components/Recognition';
import Connect from './components/Connect';

gsap.registerPlugin(ScrollTrigger);

export default function Page() {
  const [welcomed, setWelcomed] = useState(false);
  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Stage every `.reveal` element hidden while the welcome screen is up.
  useEffect(() => {
    if (reduced()) return;
    gsap.set('.reveal', { opacity: 0, y: 32 });
  }, []);

  // After the welcome screen hands off, fade each element in as it scrolls into view.
  useEffect(() => {
    if (!welcomed || reduced()) return;
    const ctx = gsap.context(() => {
      ScrollTrigger.batch('.reveal', {
        start: 'top 92%',
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.09, overwrite: 'auto' }),
      });
    });
    const id = setTimeout(() => ScrollTrigger.refresh(), 300);
    return () => {
      clearTimeout(id);
      ctx.revert();
    };
  }, [welcomed]);

  return (
    <>
      <WelcomeScreen onComplete={() => setWelcomed(true)} />
      <main
        style={{
          opacity: welcomed ? 1 : 0,
          transition: 'opacity 0.5s ease',
          pointerEvents: welcomed ? 'auto' : 'none',
        }}
      >
        <Hero />
        <About />
        <Projects />
        <Recognition />
        <Connect />
      </main>
    </>
  );
}
