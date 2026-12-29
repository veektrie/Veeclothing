'use client';

import React, { useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { Search, X } from 'lucide-react';
import Button from '@/components/redesign/Button';
import Reveal from '@/components/redesign/Reveal';
import Section from '@/components/redesign/Section';
import { FaqAnswer, FaqItem, PageHeader } from '@/components/redesign/PageParts';
import { FAQ_DATA, FAQ_CATEGORIES, type FAQCategory } from '@/constants/faqData';

const WHATSAPP_QUESTION =
  'https://wa.me/2348103031020?text=Hello%20Vee%20Clothing%2C%20I%20have%20a%20question.';

const textButton =
  'min-h-[44px] rounded-vee px-2 text-sm font-semibold text-vee-navy underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-navy dark:text-vee-line';

const textLink =
  'font-semibold text-vee-navy underline underline-offset-4 hover:text-vee-navy-deep dark:text-vee-line dark:hover:text-white';

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState<FAQCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [openIds, setOpenIds] = useState<string[]>([FAQ_DATA[0].id]); // First open by default
  const resultsRef = useRef<HTMLDivElement>(null);

  const isFiltering = searchQuery.trim() !== '' || activeCategory !== 'all';

  const showEveryQuestion = () => {
    setSearchQuery('');
    setActiveCategory('all');
    // The button goes away once everything shows, so keep keyboard focus nearby.
    resultsRef.current?.focus({ preventScroll: true });
  };

  const toggleOpen = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Filter FAQs based on active category and live search query
  const filteredFaqs = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    return FAQ_DATA.filter((item) => {
      const matchesCategory =
        activeCategory === 'all' || item.category === activeCategory;

      if (!matchesCategory) return false;
      if (!query) return true;

      return (
        item.question.toLowerCase().includes(query) ||
        item.shortAnswer.toLowerCase().includes(query) ||
        item.detailedAnswer.some((d) => d.toLowerCase().includes(query)) ||
        item.keywords.some((k) => k.toLowerCase().includes(query))
      );
    });
  }, [activeCategory, searchQuery]);

  // Category counts
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: FAQ_DATA.length };
    FAQ_DATA.forEach((item) => {
      counts[item.category] = (counts[item.category] || 0) + 1;
    });
    return counts;
  }, []);

  return (
    <main className="min-h-screen overflow-x-hidden bg-white">
      <div className="pt-[clamp(104px,12vh,132px)]">
        <PageHeader
          crumb="FAQ"
          title="What do you want to know?"
          subline="Answers on corporate uniforms, bespoke commissions, fabrics and fittings across Nigeria."
        >
          <div className="max-w-xl">
            <label htmlFor="faq-search" className="sr-only">
              {`Search ${FAQ_DATA.length} answers`}
            </label>
            <div className="relative">
              <Search
                size={18}
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-vee-slate-500"
              />
              <input
                id="faq-search"
                type="text"
                placeholder={`Search ${FAQ_DATA.length} answers`}
                aria-describedby="faq-search-help"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="min-h-[48px] w-full rounded-vee border border-vee-line bg-white py-2 pl-10 pr-12 text-base text-vee-charcoal placeholder:text-vee-slate-600 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-vee-navy-deep"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-0 top-1/2 flex min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center rounded-vee text-vee-slate-600 hover:text-vee-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-navy dark:text-vee-line dark:hover:text-white"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              )}
            </div>
            <p id="faq-search-help" className="mt-3 text-sm leading-relaxed text-vee-line">
              Try one word, such as &quot;wedding&quot;, or ask us directly.
            </p>
          </div>
        </PageHeader>

        <div className="mx-auto grid w-full max-w-7xl gap-8 px-5 py-8 sm:px-8 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-12 lg:px-10 lg:py-12">
          {/* Category filter */}
          <fieldset className="min-w-0">
            <legend className="mb-3 text-sm font-semibold text-vee-charcoal dark:text-white">
              Category
            </legend>
            <div className="flex flex-wrap gap-2 lg:flex-col">
              {FAQ_CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`flex min-h-[44px] items-center justify-between gap-3 rounded-vee border px-3 text-left text-sm font-semibold motion-safe:transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-navy focus-visible:ring-offset-2 ${
                      isActive
                        ? 'border-vee-navy bg-vee-navy text-white'
                        : 'border-vee-line bg-white text-vee-slate-700 hover:border-vee-navy hover:text-vee-navy dark:text-vee-line'
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span className="font-normal">{categoryCounts[cat.id] || 0}</span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Results. Row hover and the reduced motion chevron are set here because the row is shared. */}
          <div
            ref={resultsRef}
            tabIndex={-1}
            className="min-w-0 focus:outline-none [&_h3_button:hover]:text-vee-navy motion-safe:[&_h3_button]:transition-colors motion-reduce:[&_h3_svg]:transition-none dark:[&_h3_button:hover]:text-vee-line"
          >
            <h2 className="sr-only">Questions and answers</h2>
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-vee-line-soft pb-2 dark:border-white/10">
              <p aria-live="polite" className="min-w-0 break-words text-sm font-semibold text-vee-charcoal">
                Showing {filteredFaqs.length} of {FAQ_DATA.length} questions
                {searchQuery.trim() ? ` for “${searchQuery.trim()}”` : ''}
              </p>
              <div className="-ml-2 flex flex-wrap gap-x-2 sm:ml-0">
                {isFiltering && (
                  <button type="button" onClick={showEveryQuestion} className={textButton}>
                    Show every question
                  </button>
                )}
                {filteredFaqs.length > 0 && (
                  <>
                    <button
                      type="button"
                      onClick={() => setOpenIds(filteredFaqs.map((f) => f.id))}
                      className={textButton}
                    >
                      Expand all
                    </button>
                    <button type="button" onClick={() => setOpenIds([])} className={textButton}>
                      Collapse all
                    </button>
                  </>
                )}
              </div>
            </div>

            {filteredFaqs.length === 0 ? (
              <div className="mt-6 rounded-vee border border-vee-line-soft bg-vee-cream px-6 py-12 text-center dark:border-white/10 dark:bg-white/5">
                <h3 className="text-xl font-bold text-vee-charcoal">No questions match that search</h3>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-vee-slate-700">
                  Try a shorter word, or ask us directly on WhatsApp below.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <Button onClick={() => setSearchQuery('')}>Clear search</Button>
                  {activeCategory !== 'all' && (
                    <Button
                      variant="outline"
                      onClick={() => setActiveCategory('all')}
                      className="dark:border-vee-line dark:text-white dark:hover:bg-white/10"
                    >
                      Search all categories
                    </Button>
                  )}
                </div>
              </div>
            ) : (
              filteredFaqs.map((faq) => (
                <Reveal key={faq.id}>
                  <FaqItem
                    id={faq.id}
                    question={faq.question}
                    context={activeCategory === 'all' ? faq.categoryLabel : undefined}
                    isOpen={openIds.includes(faq.id)}
                    onToggle={() => toggleOpen(faq.id)}
                  >
                    <FaqAnswer answer={faq.shortAnswer} points={faq.detailedAnswer} />
                    {faq.relatedLink && (
                      <Link
                        href={faq.relatedLink.href}
                        className={`mt-3 inline-flex min-h-[44px] items-center text-sm ${textLink}`}
                      >
                        {faq.relatedLink.label}
                      </Link>
                    )}
                  </FaqItem>
                </Reveal>
              ))
            )}
          </div>
        </div>

        {/* Help exit */}
        <Section
          tone="cream"
          heading="Can't find it? Ask a tailor"
          subline="Tell us what you are planning and a tailor will advise you."
        >
          <Reveal>
            <div className="flex flex-wrap gap-3">
              <Button href={WHATSAPP_QUESTION} external data-analytics-position="faq-help">
                Chat on WhatsApp
              </Button>
              <a
                href="tel:+2348103031020"
                className="inline-flex min-h-[44px] items-center justify-center rounded-vee border border-vee-navy px-6 py-3 text-sm font-semibold leading-none text-vee-navy hover:bg-vee-wash focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-navy focus-visible:ring-offset-2 motion-safe:transition-colors dark:border-vee-line dark:text-white dark:hover:bg-white/10"
              >
                Call +234 810 303 1020
              </a>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-vee-slate-700">
              You can also read about{' '}
              <Link href="/services/business" className={textLink}>
                business uniforms
              </Link>{' '}
              and{' '}
              <Link href="/services/individual" className={textLink}>
                individual commissions
              </Link>
              .
            </p>
          </Reveal>
        </Section>
      </div>
    </main>
  );
}
