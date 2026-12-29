"use client";

/**
 * Vee redesign motion primitives. Shared by every redesign page.
 * Timing lives in app/globals.css under "Vee redesign motion primitives".
 *
 * Components (safe to use from server components):
 *   <Reveal delay={120}>...</Reveal>
 *     Rises in once when scrolled to. Server HTML is always visible. It is
 *     only hidden after mount, when it sits below the fold and motion is
 *     allowed, so nothing disappears if JavaScript fails.
 *   <Marquee speed={32} ariaLabel="Fabrics">...</Marquee>
 *     Seamless loop. Pauses on hover and keyboard focus. Under reduced
 *     motion it becomes a static wrapped row. The second copy is inert, so
 *     avoid links that visitors must be able to click at any moment.
 *
 * CSS classes (write them as plain strings):
 *   vee-rise        entrance on load, stagger with style={{ animationDelay }}
 *                   using .12s, .22s and .35s
 *   vee-pull        clip reveal on load
 *   vee-kenburns    slow image zoom, parent needs overflow hidden
 *   vee-hover-zoom  wrapper that zooms the img inside it on hover
 *   vee-press       buttons and links that scale down while pressed
 *
 * No class name constants are exported on purpose: a server component that
 * imports a string from a "use client" file receives a reference, not text.
 */

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

type RevealProps = {
  children: ReactNode;
  /** Delay in milliseconds, for staggering neighbours. */
  delay?: number;
  className?: string;
  as?: "div" | "li" | "section" | "article";
};

type RevealState = "static" | "hidden" | "shown";

const revealClasses: Record<RevealState, string> = {
  static: "",
  hidden: "vee-reveal-hidden",
  shown: "vee-rise",
};

export function Reveal({
  children,
  delay = 0,
  className = "",
  as = "div",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<RevealState>("static");

  useEffect(() => {
    const element = ref.current;
    if (!element || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (element.getBoundingClientRect().top < window.innerHeight) return;

    setState("hidden");
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      setState("shown");
      observer.disconnect();
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  // All allowed tags share the same props, so one tag type is enough here.
  const Tag = as as "div";
  return (
    <Tag
      ref={ref}
      className={`${className} ${revealClasses[state]}`.trim()}
      style={
        state === "shown" && delay > 0
          ? { animationDelay: `${delay}ms` }
          : undefined
      }
    >
      {children}
    </Tag>
  );
}

type MarqueeProps = {
  children: ReactNode;
  className?: string;
  /** Seconds for one full loop. */
  speed?: number;
  ariaLabel?: string;
};

export function Marquee({
  children,
  className = "",
  speed = 32,
  ariaLabel,
}: MarqueeProps) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={`vee-marquee ${className}`.trim()}
    >
      <div
        className="vee-marquee-track"
        style={{ "--vee-marquee-speed": `${speed}s` } as CSSProperties}
      >
        <div className="vee-marquee-group">{children}</div>
        <div className="vee-marquee-group" aria-hidden="true" inert>
          {children}
        </div>
      </div>
    </div>
  );
}
