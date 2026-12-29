'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Milliseconds to wait before the content eases in. */
  delay?: number;
};

/**
 * Eases content in the first time it is scrolled to.
 *
 * The content is visible in the server markup. It is only hidden once the
 * browser confirms that motion is welcome, that it can observe scrolling, and
 * that the element is still below the screen. Without JavaScript, or with
 * reduced motion, nothing is ever hidden.
 */
export default function Reveal({ children, className = '', delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<'static' | 'hidden' | 'shown'>('static');

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // Already on or above the screen: leave it alone so nothing flickers.
    if (element.getBoundingClientRect().top < window.innerHeight) return;

    setPhase('hidden');

    // Visibility wins over motion: show anyway after a few seconds, even if
    // the observer never fires (smooth-scroll libraries can starve it).
    const fallback = window.setTimeout(() => setPhase('shown'), 3000);
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          window.clearTimeout(fallback);
          setPhase('shown');
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px 12% 0px' }
    );
    observer.observe(element);

    return () => {
      window.clearTimeout(fallback);
      observer.disconnect();
    };
  }, []);

  const motion =
    phase === 'hidden'
      ? 'motion-safe:translate-y-4 motion-safe:opacity-0 print:!translate-y-0 print:!opacity-100'
      : phase === 'shown'
        ? 'motion-safe:transition motion-safe:duration-500 motion-safe:ease-out'
        : '';

  return (
    <div
      ref={ref}
      className={`${className} ${motion}`}
      style={phase === 'shown' && delay > 0 ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
