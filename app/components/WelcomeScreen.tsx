'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

/** Plum intro: name fades up, a coral bar fills, then the screen irises shut. */
export default function WelcomeScreen({ onComplete }: { onComplete: () => void }) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const tagRef = useRef<HTMLParagraphElement>(null);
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
      gsap.set([nameRef.current, tagRef.current], { opacity: 0, y: 24 });
      gsap.set(barRef.current, { scaleX: 0 });
      gsap.set(overlayRef.current, { clipPath: 'circle(150% at 50% 50%)' });

      gsap.timeline({
        onComplete: () => {
          onComplete();
          gsap.to(overlayRef.current, {
            clipPath: 'circle(0% at 50% 50%)',
            duration: 0.9,
            ease: 'power3.inOut',
            onComplete: () => setVisible(false),
          });
        },
      })
        .to(nameRef.current, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, 0.1)
        .to(tagRef.current, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, 0.4)
        .to(barRef.current, { scaleX: 1, duration: 1.1, ease: 'power2.inOut' }, 0.5)
        .to({}, { duration: 0.2 });
    });

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[500] flex flex-col items-center justify-center bg-mist px-6 text-center select-none"
    >
      <h1
        ref={nameRef}
        className="font-serif text-[clamp(3rem,11vw,8rem)] leading-none tracking-tight text-ink"
      >
        Meghana <span className="italic text-ink/50">N</span>
      </h1>
      <p ref={tagRef} className="mt-5 text-sm tracking-[0.2em] text-ink/50 sm:text-base">
        Data Science · Machine Learning · AI
      </p>
      <span className="mt-10 block h-[3px] w-48 overflow-hidden rounded-full bg-ink/10">
        <span ref={barRef} className="block h-full w-full origin-left rounded-full bg-ink" />
      </span>
    </div>
  );
}
