'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

const GREETINGS = ['Hello', 'Namaste', 'ನಮಸ್ಕಾರ', 'Welcome'];

/**
 * Ink intro: greetings cycle (including Kannada for Bengaluru), the name rises
 * out of a mask while a counter runs to 100, then the whole screen slides up.
 */
export default function WelcomeScreen({ onComplete }: { onComplete: () => void }) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const greetRef = useRef<HTMLParagraphElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const roleRef = useRef<HTMLParagraphElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const t = setTimeout(() => {
        setVisible(false);
        onComplete();
      }, 300);
      return () => clearTimeout(t);
    }

    const ctx = gsap.context(() => {
      const greet = greetRef.current!;
      gsap.set(nameRef.current, { yPercent: 110 });
      gsap.set(roleRef.current, { opacity: 0, y: 16 });
      gsap.set(barRef.current, { scaleX: 0 });

      const tl = gsap.timeline({
        onComplete: () => {
          onComplete();
          gsap.to(overlayRef.current, {
            yPercent: -100,
            duration: 0.9,
            ease: 'power4.inOut',
            onComplete: () => setVisible(false),
          });
        },
      });

      // greetings, one after another
      GREETINGS.forEach((word, i) => {
        tl.call(() => {
          greet.textContent = word;
          greet.style.fontFamily = i === 2 ? 'var(--font-kannada), sans-serif' : '';
        }, [], i * 0.38)
          .fromTo(greet, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.22, ease: 'power2.out' }, i * 0.38);
      });

      const nameAt = GREETINGS.length * 0.38 - 0.1;
      tl.to(greet, { opacity: 0, duration: 0.2 }, nameAt)
        .to(nameRef.current, { yPercent: 0, duration: 0.9, ease: 'power4.out' }, nameAt + 0.1)
        .to(roleRef.current, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, nameAt + 0.5)
        .to(barRef.current, { scaleX: 1, duration: 1.4, ease: 'power2.inOut' }, 0)
        .to(
          { n: 0 },
          {
            n: 100,
            duration: 1.4,
            ease: 'power2.inOut',
            onUpdate() {
              if (countRef.current) countRef.current.textContent = String(Math.round(this.targets()[0].n)).padStart(3, '0');
            },
          },
          0,
        )
        .to({}, { duration: 0.35 });
    });

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[500] flex select-none flex-col justify-between bg-ink px-6 py-8 text-paper sm:px-12 sm:py-10"
    >
      <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-paper/50">
        <span>Portfolio</span>
        <span>Bengaluru · IN</span>
      </div>

      <div className="relative text-center">
        <p
          ref={greetRef}
          className="absolute inset-x-0 -top-14 font-serif text-2xl italic text-paper/70 sm:-top-16 sm:text-4xl"
        />
        <div className="overflow-hidden pb-3">
          <h1
            ref={nameRef}
            className="font-serif text-[clamp(3.2rem,12vw,9rem)] font-medium leading-[1.05] tracking-tight"
          >
            Meghana <span className="italic text-paper/45">N</span>
          </h1>
        </div>
        <p ref={roleRef} className="mt-2 text-xs uppercase tracking-[0.28em] text-paper/55 sm:text-sm">
          Solution design · RAG · Machine learning
        </p>
      </div>

      <div>
        <div className="mb-4 flex items-end justify-between">
          <span ref={countRef} className="font-serif text-5xl leading-none tabular-nums sm:text-7xl">
            000
          </span>
          <span className="text-xs uppercase tracking-[0.3em] text-paper/50">Loading</span>
        </div>
        <span className="block h-px w-full overflow-hidden bg-paper/15">
          <span ref={barRef} className="block h-full w-full origin-left bg-paper" />
        </span>
      </div>
    </div>
  );
}
