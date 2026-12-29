'use client';

/**
 * Parts for the individual and business services pages, restored from
 * the redesign zip: scroll reveal, fact tiles, the team size tape
 * slider and the "See every question" link.
 *
 * Motion is off under prefers-reduced-motion. Content is visible by
 * default and is only hidden after mount, so nothing is lost if
 * scripts or the observer fail.
 */

import { useEffect, useRef, useState, type ReactNode } from 'react';
import Link from 'next/link';
import Button from '@/components/redesign/Button';
import { whatsappUrl } from '@/components/redesign/servicesContact';

const cardClasses =
  'rounded-vee border border-vee-line-soft bg-white transition-[transform,box-shadow] duration-300 hover:shadow-lg motion-safe:hover:-translate-y-1 motion-reduce:transition-none dark:border-white/10';

/** Fades content up as it scrolls into view. */
export function Reveal({
  as: Tag = 'div',
  delay = 0,
  className = '',
  children,
}: {
  as?: 'div' | 'li';
  delay?: number;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // Never hide something the visitor can already see or has scrolled past.
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          setHidden(false);
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -6% 0px' }
    );
    observer.observe(el);
    setHidden(true);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={(node: HTMLElement | null) => {
        ref.current = node;
      }}
      style={{ transitionDelay: hidden ? undefined : `${delay}ms` }}
      className={`transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none print:opacity-100 ${
        hidden ? 'motion-safe:translate-y-6 motion-safe:opacity-0' : ''
      } ${className}`}
    >
      {children}
    </Tag>
  );
}

/** White card that lifts on hover, used for tiles and service cards. */
export function LiftCard({
  className = '',
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return <div className={`h-full ${cardClasses} ${className}`}>{children}</div>;
}

export type Fact = {
  title: string;
  /** Short bold label before the text. */
  lead?: string;
  text: string;
};

/** Plain fact tiles. Five tiles sit as two over three on wide screens. */
export function FactTiles({ facts }: { facts: Fact[] }) {
  const five = facts.length === 5;
  return (
    <ul
      className={`grid gap-4 sm:grid-cols-2 lg:gap-6 ${five ? 'lg:grid-cols-6' : 'lg:grid-cols-4'}`}
    >
      {facts.map((fact, i) => (
        <Reveal
          as="li"
          key={fact.title}
          delay={i * 70}
          className={
            five
              ? `${i === 4 ? 'sm:col-span-2' : ''} ${i < 2 ? 'lg:col-span-3' : 'lg:col-span-2'}`
              : ''
          }
        >
          <LiftCard className="px-5 py-5 lg:px-6 lg:py-6">
            <h3 className="text-lg font-bold text-vee-navy-deep">{fact.title}</h3>
            <p className="mt-2 text-base leading-relaxed text-vee-slate-700">
              {fact.lead ? (
                <strong className="font-semibold text-vee-charcoal dark:text-white">
                  {fact.lead}{' '}
                </strong>
              ) : null}
              {fact.text}
            </p>
          </LiftCard>
        </Reveal>
      ))}
    </ul>
  );
}

export function SeeEveryQuestion() {
  return (
    <Link
      href="/faq"
      className="mt-4 inline-flex min-h-[44px] items-center rounded-vee text-sm font-semibold text-vee-navy underline underline-offset-4 hover:text-vee-navy-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-navy dark:text-vee-line dark:hover:text-white dark:focus-visible:ring-vee-line"
    >
      See every question
    </Link>
  );
}

/* ------------------------------------------------------------------ */
/* Team size tape slider                                               */
/* ------------------------------------------------------------------ */

/** Slider position (0 to 100) to team size (5 to 500), as in the zip. */
function teamSize(pos: number) {
  const raw =
    pos <= 50 ? 5 + pos * 0.9 : pos <= 75 ? 50 + (pos - 50) * 6 : 200 + (pos - 75) * 12;
  return raw > 50 ? Math.round(raw / 10) * 10 : Math.round(raw);
}

function handling(n: number) {
  return [
    {
      title: 'Price',
      text:
        n >= 250
          ? 'Our best rate, for 250 pieces or more.'
          : n >= 100
            ? 'The second price drop. The next one is at 250 pieces.'
            : n >= 50
              ? 'The first price drop. The next one is at 100 pieces.'
              : 'Standard rate. The price drops at 50 pieces.',
    },
    {
      title: 'Fittings',
      text:
        n >= 20
          ? 'We come to your office in Lagos or Abuja, about 10 minutes a person.'
          : 'By appointment. We come to your office from 20 people.',
    },
    { title: 'Sample', text: '3 to 5 working days.' },
    { title: 'Delivery', text: '10 to 15 working days after you approve the sample.' },
  ];
}

const TICKS = Array.from({ length: 41 }, (_, i) => i);

const rangeClasses = [
  'block h-11 w-full cursor-pointer appearance-none rounded-vee bg-transparent',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-navy focus-visible:ring-offset-2 dark:focus-visible:ring-vee-line',
  '[&::-webkit-slider-runnable-track]:h-2 [&::-webkit-slider-runnable-track]:rounded-vee [&::-webkit-slider-runnable-track]:bg-vee-line',
  '[&::-webkit-slider-thumb]:-mt-[18px] [&::-webkit-slider-thumb]:h-11 [&::-webkit-slider-thumb]:w-7 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-vee [&::-webkit-slider-thumb]:bg-vee-navy',
  '[&::-moz-range-track]:h-2 [&::-moz-range-track]:rounded-vee [&::-moz-range-track]:bg-vee-line',
  '[&::-moz-range-thumb]:h-11 [&::-moz-range-thumb]:w-7 [&::-moz-range-thumb]:rounded-vee [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-vee-navy',
  'dark:[&::-webkit-slider-runnable-track]:bg-vee-slate-600 dark:[&::-webkit-slider-thumb]:bg-vee-line',
  'dark:[&::-moz-range-track]:bg-vee-slate-600 dark:[&::-moz-range-thumb]:bg-vee-line',
].join(' ');

export function TeamSizeSlider() {
  const [pos, setPos] = useState(40);
  const n = teamSize(pos);

  return (
    <div>
      <div className="rounded-vee border border-vee-line-soft bg-white px-5 py-6 dark:border-white/10 sm:px-8 lg:py-8">
        <p className="text-4xl font-bold leading-none tracking-tight text-vee-navy-deep dark:text-white lg:text-6xl">
          {n} people
        </p>

        <label
          htmlFor="team-size-tape"
          className="mt-6 block text-sm font-semibold text-vee-charcoal"
        >
          Number of people in your team
        </label>

        {/* Ticks are inset by half the 28px thumb so they line up with its centre. */}
        <div aria-hidden="true" className="mt-4 flex h-7 items-end justify-between px-[13px]">
          {TICKS.map((i) => (
            <div
              key={i}
              className={`w-0.5 ${i % 10 === 0 ? 'h-7' : i % 5 === 0 ? 'h-5' : 'h-3'} ${
                i * 2.5 <= pos
                  ? 'bg-vee-navy dark:bg-vee-line'
                  : 'bg-vee-line dark:bg-vee-slate-600'
              }`}
            />
          ))}
        </div>
        <input
          id="team-size-tape"
          type="range"
          min={0}
          max={100}
          step={1}
          value={pos}
          onChange={(event) => setPos(Number(event.target.value))}
          aria-valuetext={`${n} people`}
          className={rangeClasses}
        />
        <div
          aria-hidden="true"
          className="mt-1 flex justify-between text-sm font-semibold text-vee-slate-700 dark:text-vee-line"
        >
          <span>5</span>
          <span>500</span>
        </div>
      </div>

      <ul aria-live="polite" className="mt-4 grid gap-4 sm:grid-cols-2 lg:mt-6 lg:grid-cols-4 lg:gap-6">
        {handling(n).map((tile) => (
          <li key={tile.title}>
            <LiftCard className="px-5 py-5">
              <h3 className="text-lg font-bold text-vee-navy-deep">{tile.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-vee-slate-700">{tile.text}</p>
            </LiftCard>
          </li>
        ))}
      </ul>

      <div className="mt-8">
        <Button
          href={whatsappUrl(`Hello, I would like a quote for uniforms for ${n} people.`)}
          external
          data-analytics-position="business-quote-slider"
        >
          Ask for a quote on WhatsApp
        </Button>
      </div>
    </div>
  );
}
