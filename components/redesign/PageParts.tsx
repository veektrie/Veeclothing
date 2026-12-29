'use client';

import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import Button from '@/components/redesign/Button';
import Section from '@/components/redesign/Section';

/*
 * Shared parts for the content pages: services, FAQ, about, journal and bag.
 * The dark: classes cover elements the global dark mode rules do not reach
 * (buttons, list items and tinted panels).
 */

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-navy dark:focus-visible:ring-vee-line';

/** Compact deep navy page header: breadcrumb, one H1, plain subline, one action. */
export function PageHeader({
  title,
  subline,
  crumb,
  titleItemProp,
  children,
}: {
  title: string;
  subline?: string;
  crumb: string;
  titleItemProp?: string;
  children?: ReactNode;
}) {
  return (
    <div className="bg-vee-navy-deep text-white">
      <div className="mx-auto w-full max-w-7xl px-5 py-6 sm:px-8 lg:px-10 lg:py-10">
        <nav aria-label="Breadcrumb" className="mb-2 flex items-center gap-2 text-sm">
          <Link
            href="/"
            className="inline-flex min-h-[44px] min-w-[44px] items-center rounded-vee text-vee-line underline-offset-4 hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Home
          </Link>
          <span aria-hidden="true" className="text-vee-line">/</span>
          <span aria-current="page" className="font-semibold">{crumb}</span>
        </nav>
        <h1
          itemProp={titleItemProp}
          className="max-w-3xl text-3xl font-bold leading-tight tracking-tight lg:text-4xl"
        >
          {title}
        </h1>
        {subline ? (
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-vee-line">{subline}</p>
        ) : null}
        {children ? <div className="mt-6">{children}</div> : null}
      </div>
    </div>
  );
}

/** Headline on the left, reading column on the right. Stacks on mobile. */
export function EditorialSection({
  id,
  heading,
  tone = 'white',
  children,
}: {
  id: string;
  heading: string;
  tone?: 'white' | 'cream';
  children: ReactNode;
}) {
  return (
    <section
      aria-labelledby={`${id}-heading`}
      className={tone === 'cream' ? 'bg-vee-cream' : 'bg-white'}
    >
      <div className="mx-auto grid w-full max-w-7xl gap-5 px-5 py-10 sm:px-8 lg:grid-cols-3 lg:gap-12 lg:px-10 lg:py-16">
        <h2
          id={`${id}-heading`}
          className="text-2xl font-bold leading-tight tracking-tight text-vee-charcoal lg:text-3xl"
        >
          {heading}
        </h2>
        <div className="max-w-3xl space-y-5 text-base leading-relaxed text-vee-slate-700 dark:text-vee-line lg:col-span-2">
          {children}
        </div>
      </div>
    </section>
  );
}

export type Service = {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  items: { name: string; description: string }[];
};

/**
 * Service tabs with arrow key support. Every panel stays in the page markup,
 * and each item shows its full detail without hover or a second tap.
 */
export function ServiceTabs({ services, label }: { services: Service[]; label: string }) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const last = services.length - 1;
    let next: number;
    if (event.key === 'ArrowRight') next = active === last ? 0 : active + 1;
    else if (event.key === 'ArrowLeft') next = active === 0 ? last : active - 1;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = last;
    else return;
    event.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label={label} className="grid grid-cols-2 gap-2 lg:grid-cols-4 lg:gap-3">
        {services.map((service, i) => {
          const selected = i === active;
          return (
            <button
              key={service.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${service.id}-tab`}
              aria-selected={selected}
              aria-expanded={selected}
              aria-controls={`${service.id}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={onKeyDown}
              className={`min-h-[52px] rounded-vee border px-3 py-3 text-sm font-semibold leading-snug transition-colors focus-visible:ring-offset-2 ${focusRing} ${
                selected
                  ? 'border-vee-navy bg-vee-navy text-white'
                  : 'border-vee-line bg-white text-vee-slate-700 hover:border-vee-navy hover:text-vee-navy dark:text-vee-line'
              }`}
            >
              {service.title}
            </button>
          );
        })}
      </div>

      {services.map((service, i) => (
        <div
          key={service.id}
          role="tabpanel"
          id={`${service.id}-panel`}
          aria-labelledby={`${service.id}-tab`}
          tabIndex={0}
          hidden={i !== active}
          className={`mt-8 rounded-vee ${focusRing}`}
        >
          <div className="grid gap-8 lg:grid-cols-5 lg:gap-12">
            <div className="relative aspect-[4/3] self-start overflow-hidden rounded-vee bg-vee-wash dark:bg-white/5 lg:col-span-2 lg:aspect-[4/5]">
              <Image
                src={service.image}
                alt={service.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            <div className="lg:col-span-3">
              <h3 className="text-2xl font-bold leading-tight tracking-tight text-vee-charcoal">
                {service.title}
              </h3>
              <p className="mt-2 text-base leading-relaxed text-vee-slate-700">{service.subtitle}</p>
              <ul className="mt-6 divide-y divide-vee-line-soft border-y border-vee-line-soft dark:divide-white/10 dark:border-white/10">
                {service.items.map((item) => (
                  <li key={item.name} className="py-5">
                    <h4 className="text-base font-bold text-vee-navy-deep">{item.name}</h4>
                    <p className="mt-1 text-sm leading-relaxed text-vee-slate-700">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/** One accordion row. The answer stays in the markup while it is closed. */
export function FaqItem({
  id,
  question,
  context,
  isOpen,
  onToggle,
  microdata = false,
  children,
}: {
  id: string;
  question: string;
  /** Optional plain line under the question, for example its category. */
  context?: string;
  isOpen: boolean;
  onToggle: () => void;
  /** Adds schema.org Question markup. The parent must be an FAQPage scope. */
  microdata?: boolean;
  children: ReactNode;
}) {
  const questionProps = microdata
    ? { itemScope: true, itemProp: 'mainEntity', itemType: 'https://schema.org/Question' }
    : {};
  const answerProps = microdata
    ? { itemScope: true, itemProp: 'acceptedAnswer', itemType: 'https://schema.org/Answer' }
    : {};

  return (
    <div
      id={id}
      {...questionProps}
      className="scroll-mt-32 border-b border-vee-line-soft dark:border-white/10"
    >
      <h3 className="text-base font-semibold leading-snug text-vee-charcoal lg:text-lg">
        <button
          type="button"
          id={`${id}-question`}
          aria-expanded={isOpen}
          aria-controls={`${id}-answer`}
          onClick={onToggle}
          className={`flex min-h-[56px] w-full items-center justify-between gap-4 rounded-vee py-4 text-left ${focusRing}`}
        >
          <span className="min-w-0">
            <span itemProp={microdata ? 'name' : undefined} className="block">{question}</span>
            {context ? (
              <span className="mt-1 block text-sm font-normal text-vee-slate-600 dark:text-vee-line">
                {context}
              </span>
            ) : null}
          </span>
          <ChevronDown
            size={20}
            aria-hidden="true"
            className={`shrink-0 text-vee-navy transition-transform dark:text-vee-line ${isOpen ? 'rotate-180' : ''}`}
          />
        </button>
      </h3>
      <div
        id={`${id}-answer`}
        role="region"
        aria-labelledby={`${id}-question`}
        hidden={!isOpen}
        {...answerProps}
      >
        <div className="max-w-3xl pb-6">{children}</div>
      </div>
    </div>
  );
}

/** Direct answer first, then the supporting points when there are any. */
export function FaqAnswer({
  answer,
  points = [],
  microdata = false,
}: {
  answer: string;
  points?: string[];
  microdata?: boolean;
}) {
  return (
    <>
      <p
        itemProp={microdata ? 'text' : undefined}
        className="text-base leading-relaxed text-vee-slate-700"
      >
        {answer}
      </p>
      {points.length > 0 ? (
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-vee-slate-600 dark:text-vee-line">
          {points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      ) : null}
    </>
  );
}

export type FaqEntry = { id: string; question: string; answer: string; points?: string[] };

/** Accordion list with FAQPage markup. The first answer starts open. */
export function FaqList({ entries }: { entries: FaqEntry[] }) {
  const [openIds, setOpenIds] = useState<string[]>(entries[0] ? [entries[0].id] : []);

  return (
    <div
      itemScope
      itemType="https://schema.org/FAQPage"
      className="border-t border-vee-line-soft dark:border-white/10"
    >
      {entries.map((entry) => (
        <FaqItem
          key={entry.id}
          id={entry.id}
          question={entry.question}
          isOpen={openIds.includes(entry.id)}
          onToggle={() =>
            setOpenIds((prev) =>
              prev.includes(entry.id) ? prev.filter((id) => id !== entry.id) : [...prev, entry.id]
            )
          }
          microdata
        >
          <FaqAnswer answer={entry.answer} points={entry.points} microdata />
        </FaqItem>
      ))}
    </div>
  );
}

/** Closing band: one WhatsApp action, with an optional quiet second route. */
export function CtaBand({
  heading,
  subline,
  whatsappHref,
  whatsappLabel,
  analyticsPosition,
  secondary,
}: {
  heading: string;
  subline: string;
  whatsappHref: string;
  whatsappLabel: string;
  analyticsPosition: string;
  secondary?: { href: string; label: string };
}) {
  return (
    <Section tone="cream" heading={heading} subline={subline}>
      <div className="flex flex-wrap gap-3">
        <Button href={whatsappHref} external data-analytics-position={analyticsPosition}>
          {whatsappLabel}
        </Button>
        {secondary ? (
          <Button
            href={secondary.href}
            variant="outline"
            className="dark:border-vee-line dark:text-white dark:hover:bg-white/10"
          >
            {secondary.label}
          </Button>
        ) : null}
      </div>
    </Section>
  );
}
