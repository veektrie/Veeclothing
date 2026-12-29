'use client';

import React, { useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Button from '@/components/redesign/Button';
import { PageHeader } from '@/components/redesign/PageParts';
import { VEE_WHATSAPP_CHAT } from '@/lib/design-tokens';

type Article = {
  _id: string;
  title: string;
  slug: string;
  category?: string | null;
  publishedAt?: string | null;
  imageUrl?: string | null;
  excerpt?: string | null;
  readTime?: string | null;
};

const ARTICLES_PER_PAGE = 6;

const outlineOnDark = 'dark:border-vee-line dark:text-white dark:hover:bg-white/10';

/** Fixed time zone, so the server and the browser print the same date. */
function formatDate(dateString?: string | null) {
  if (!dateString) return '';
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'Africa/Lagos',
  });
}

export default function JournalClient({ articles = [] }: { articles: Article[] }) {
  const [page, setPage] = useState(1);
  const [activeCategory, setActiveCategory] = useState('all');
  const listRef = useRef<HTMLDivElement>(null);

  // Categories and counts come from the published articles only.
  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    articles.forEach((a) => {
      if (a.category) counts.set(a.category, (counts.get(a.category) ?? 0) + 1);
    });
    return Array.from(counts.entries()).map(([name, count]) => ({ name, count }));
  }, [articles]);

  const filtered =
    activeCategory === 'all' ? articles : articles.filter((a) => a.category === activeCategory);
  const totalPages = Math.ceil(filtered.length / ARTICLES_PER_PAGE);
  const start = (page - 1) * ARTICLES_PER_PAGE;
  const current = filtered.slice(start, start + ARTICLES_PER_PAGE);

  const changeCategory = (category: string) => {
    setActiveCategory(category);
    setPage(1);
  };

  const changePage = (next: number) => {
    setPage(next);
    listRef.current?.scrollIntoView({ block: 'start' });
  };

  const filters = [{ value: 'all', label: 'All articles', count: articles.length }].concat(
    categories.map((c) => ({ value: c.name, label: c.name, count: c.count }))
  );

  return (
    <main className="min-h-screen overflow-x-hidden bg-white">
      <div className="pt-[clamp(104px,12vh,132px)]">
        <PageHeader
          crumb="The Journal"
          title="Thoughts on craft, style and identity"
          subline="Long-form perspectives on bespoke tailoring, corporate branding and the heritage of African menswear."
        />

        <div
          ref={listRef}
          className="mx-auto w-full max-w-7xl scroll-mt-28 px-5 py-8 sm:px-8 lg:px-10 lg:py-12"
        >
          {articles.length === 0 ? (
            <div className="rounded-vee border border-vee-line-soft bg-vee-cream px-6 py-14 text-center dark:border-white/10 dark:bg-white/5">
              <h2 className="text-xl font-bold text-vee-charcoal">No articles to show yet</h2>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-vee-slate-700">
                In the meantime, you can view the pieces in the shop or talk to us about a
                commission.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Button href="/shop">View pieces</Button>
                <Button
                  href={VEE_WHATSAPP_CHAT}
                  external
                  variant="outline"
                  className={outlineOnDark}
                  data-analytics-position="journal-empty"
                >
                  Start a commission on WhatsApp
                </Button>
              </div>
            </div>
          ) : (
            <>
              {categories.length > 1 && (
                <div role="group" aria-label="Filter articles by category" className="mb-6 flex flex-wrap gap-2">
                  {filters.map((filter) => {
                    const isActive = activeCategory === filter.value;
                    return (
                      <button
                        key={filter.value}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => changeCategory(filter.value)}
                        className={`inline-flex min-h-[44px] items-center gap-2 rounded-vee border px-4 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-navy focus-visible:ring-offset-2 ${
                          isActive
                            ? 'border-vee-navy bg-vee-navy text-white'
                            : 'border-vee-line bg-white text-vee-slate-700 hover:border-vee-navy hover:text-vee-navy dark:text-vee-line'
                        }`}
                      >
                        {filter.label}
                        <span className="font-normal">{filter.count}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              <p aria-live="polite" className="mb-6 text-sm font-semibold text-vee-charcoal">
                {filtered.length} article{filtered.length !== 1 ? 's' : ''}
                {totalPages > 1 ? `, page ${page} of ${totalPages}` : ''}
              </p>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {current.map((a) => {
                  const date = formatDate(a.publishedAt);
                  return (
                    <article key={a._id}>
                      <Link
                        href={`/blog/${a.slug}`}
                        className="group flex h-full flex-col overflow-hidden rounded-vee border border-vee-line-soft bg-white transition-colors hover:border-vee-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-navy dark:border-white/10 dark:hover:border-vee-line"
                      >
                        <div className="relative aspect-[4/3] w-full bg-vee-wash dark:bg-white/5">
                          {a.imageUrl ? (
                            <Image
                              src={a.imageUrl}
                              alt={a.title}
                              fill
                              className="object-cover"
                              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            />
                          ) : (
                            <div className="flex h-full items-center justify-center px-6 text-center text-sm text-vee-slate-600 dark:text-vee-line">
                              The Journal
                            </div>
                          )}
                        </div>
                        <div className="flex flex-1 flex-col px-5 py-5">
                          <h2 className="text-lg font-bold leading-snug text-vee-charcoal group-hover:text-vee-navy">
                            {a.title}
                          </h2>
                          {a.excerpt ? (
                            <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-vee-slate-700">
                              {a.excerpt}
                            </p>
                          ) : null}
                          <div className="mt-auto flex flex-wrap gap-x-4 gap-y-1 pt-4 text-sm text-vee-slate-600 dark:text-vee-line">
                            {a.category ? <span>{a.category}</span> : null}
                            {date ? <time dateTime={a.publishedAt ?? undefined}>{date}</time> : null}
                            {a.readTime ? <span>{a.readTime}</span> : null}
                          </div>
                        </div>
                      </Link>
                    </article>
                  );
                })}
              </div>

              {totalPages > 1 && (
                <nav aria-label="Journal pages" className="mt-10 flex items-center justify-center gap-4">
                  <Button
                    variant="outline"
                    className={outlineOnDark}
                    disabled={page === 1}
                    onClick={() => changePage(page - 1)}
                  >
                    Previous
                  </Button>
                  <span className="text-sm font-semibold text-vee-slate-700 dark:text-vee-line">
                    {page} of {totalPages}
                  </span>
                  <Button
                    variant="outline"
                    className={outlineOnDark}
                    disabled={page === totalPages}
                    onClick={() => changePage(page + 1)}
                  >
                    Next
                  </Button>
                </nav>
              )}
            </>
          )}
        </div>
      </div>
    </main>
  );
}
