'use client';

import React, { useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Search, X } from 'lucide-react';
import Button from '@/components/redesign/Button';
import Reveal from '@/components/redesign/Reveal';
import Section from '@/components/redesign/Section';
import { PageHeader } from '@/components/redesign/PageParts';
import { trackEvent } from '@/lib/analytics';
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

const WHATSAPP_UPDATES =
  'https://wa.me/2348103031020?text=Hello%20Vee%20Clothing%2C%20I%20would%20like%20to%20hear%20about%20new%20stories%20and%20pieces.';

const outlineOnDark = 'dark:border-vee-line dark:text-white dark:hover:bg-white/10';

const inputClasses =
  'min-h-[48px] w-full rounded-vee border border-vee-line bg-white py-2 text-base text-vee-charcoal placeholder:text-vee-slate-600 focus:outline-none focus:ring-2 focus:ring-vee-navy dark:border-white/20 dark:text-white dark:focus:ring-vee-line';

const cardClasses =
  'group overflow-hidden rounded-vee border border-vee-line-soft bg-white hover:border-vee-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-navy motion-safe:transition-colors dark:border-white/10 dark:hover:border-vee-line';

const cardTitle =
  'break-words font-bold leading-snug text-vee-charcoal group-hover:text-vee-navy motion-safe:transition-colors dark:group-hover:text-vee-line';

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

function ArticleImage({
  article,
  sizes,
  priority = false,
}: {
  article: Article;
  sizes: string;
  priority?: boolean;
}) {
  if (!article.imageUrl) {
    return (
      <div className="flex h-full items-center justify-center px-6 text-center text-sm text-vee-slate-600 dark:text-vee-line">
        The Journal
      </div>
    );
  }
  return (
    <Image
      src={article.imageUrl}
      alt={article.title}
      fill
      priority={priority}
      className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
      sizes={sizes}
    />
  );
}

function ArticleMeta({ article }: { article: Article }) {
  const date = formatDate(article.publishedAt);
  return (
    <div className="mt-auto flex flex-wrap gap-x-4 gap-y-1 pt-4 text-sm text-vee-slate-600 dark:text-vee-line">
      {article.category ? <span>{article.category}</span> : null}
      {date ? <time dateTime={article.publishedAt ?? undefined}>{date}</time> : null}
      {article.readTime ? <span>{article.readTime}</span> : null}
    </div>
  );
}

/** The newest article, shown large. */
function LatestStory({ article }: { article: Article }) {
  return (
    <section aria-labelledby="latest-story-heading" className="mb-12 lg:mb-16">
      <h2
        id="latest-story-heading"
        className="mb-5 text-2xl font-bold leading-tight tracking-tight text-vee-charcoal lg:text-3xl"
      >
        Latest story
      </h2>
      <article>
        <Link href={`/blog/${article.slug}`} className={`${cardClasses} grid lg:grid-cols-5`}>
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-vee-wash dark:bg-white/5 lg:col-span-3 lg:aspect-[16/10]">
            <ArticleImage article={article} priority sizes="(max-width: 1024px) 100vw, 740px" />
          </div>
          <div className="flex min-w-0 flex-col px-5 py-6 sm:px-6 lg:col-span-2 lg:p-8">
            <h3 className={`${cardTitle} text-2xl lg:text-3xl`}>{article.title}</h3>
            {article.excerpt ? (
              <p className="mt-3 text-base leading-relaxed text-vee-slate-700">{article.excerpt}</p>
            ) : null}
            <ArticleMeta article={article} />
          </div>
        </Link>
      </article>
    </section>
  );
}

function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="h-full">
      <Link href={`/blog/${article.slug}`} className={`${cardClasses} flex h-full flex-col`}>
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-vee-wash dark:bg-white/5">
          <ArticleImage
            article={article}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </div>
        <div className="flex flex-1 flex-col px-5 py-5">
          <h3 className={`${cardTitle} text-lg`}>{article.title}</h3>
          {article.excerpt ? (
            <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-vee-slate-700">
              {article.excerpt}
            </p>
          ) : null}
          <ArticleMeta article={article} />
        </div>
      </Link>
    </article>
  );
}

/** Success shows only when the subscribe endpoint confirms the address was saved. */
function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const subscribe = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'loading') return;
    setStatus('loading');
    setMessage('');

    let failure = 'We could not add your email just now. Please try again.';
    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim() }),
      });

      if (response.ok) {
        trackEvent('generate_lead', { method: 'newsletter' });
        setStatus('success');
        setMessage('You are on the list. Look out for our next email.');
        setEmail('');
        return;
      }

      const data: { error?: unknown } | null = await response.json().catch(() => null);
      if (typeof data?.error === 'string' && data.error) failure = data.error;
    } catch {
      // Network failure: keep the plain message.
    }
    setStatus('error');
    setMessage(failure);
  };

  return (
    <div className="max-w-xl">
      {status !== 'success' && (
        <form onSubmit={subscribe}>
          <label
            htmlFor="journal-email"
            className="mb-2 block text-sm font-semibold text-vee-charcoal dark:text-white"
          >
            Email address
          </label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              id="journal-email"
              type="email"
              name="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              aria-describedby="journal-email-status"
              className={`${inputClasses} min-w-0 px-4 sm:flex-1`}
            />
            <Button type="submit" disabled={status === 'loading'} className="min-h-[48px] shrink-0">
              {status === 'loading' ? 'Subscribing' : 'Subscribe'}
            </Button>
          </div>
        </form>
      )}

      <div id="journal-email-status" role="status" aria-live="polite">
        {message ? (
          <p
            className={`text-base font-semibold ${
              status === 'error'
                ? 'mt-4 text-vee-danger dark:text-white'
                : 'text-vee-charcoal dark:text-white'
            }`}
          >
            {message}
          </p>
        ) : null}
      </div>

      {status === 'error' && (
        <a
          href={WHATSAPP_UPDATES}
          target="_blank"
          rel="noopener noreferrer"
          data-analytics-position="journal-newsletter-fallback"
          className="mt-1 inline-flex min-h-[44px] items-center rounded-vee text-sm font-semibold text-vee-navy underline underline-offset-4 hover:text-vee-navy-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-navy dark:text-vee-line dark:hover:text-white"
        >
          Message us on WhatsApp instead
        </a>
      )}
    </div>
  );
}

export default function JournalClient({ articles = [] }: { articles: Article[] }) {
  const [page, setPage] = useState(1);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const listRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  // Categories and counts come from the published articles only.
  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    articles.forEach((a) => {
      if (a.category) counts.set(a.category, (counts.get(a.category) ?? 0) + 1);
    });
    return Array.from(counts.entries()).map(([name, count]) => ({ name, count }));
  }, [articles]);

  const query = searchQuery.trim().toLowerCase();
  const isFiltering = query !== '' || activeCategory !== 'all';

  const matches = useMemo(
    () =>
      articles.filter((a) => {
        if (activeCategory !== 'all' && a.category !== activeCategory) return false;
        if (!query) return true;
        return [a.title, a.excerpt, a.category].some((text) => text?.toLowerCase().includes(query));
      }),
    [articles, activeCategory, query]
  );

  // Articles arrive newest first, so the default view leads with the first one.
  const latest = isFiltering ? undefined : articles[0];
  const listed = latest ? articles.slice(1) : matches;
  const totalPages = Math.ceil(listed.length / ARTICLES_PER_PAGE);
  const start = (page - 1) * ARTICLES_PER_PAGE;
  const current = listed.slice(start, start + ARTICLES_PER_PAGE);

  const changeCategory = (category: string) => {
    setActiveCategory(category);
    setPage(1);
  };

  const changeSearch = (value: string) => {
    setSearchQuery(value);
    setPage(1);
  };

  const showEveryStory = () => {
    setSearchQuery('');
    setActiveCategory('all');
    setPage(1);
    // The button goes away with the empty state, so keep keyboard focus nearby.
    searchRef.current?.focus();
  };

  const changePage = (next: number) => {
    setPage(next);
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    listRef.current?.scrollIntoView({ block: 'start', behavior: reduceMotion ? 'instant' : 'auto' });
  };

  const filters = [{ value: 'all', label: 'All stories', count: articles.length }].concat(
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

        <div className="mx-auto w-full max-w-7xl px-5 py-8 sm:px-8 lg:px-10 lg:py-12">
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
              <div role="search" className="mb-5 max-w-xl">
                <label
                  htmlFor="journal-search"
                  className="mb-2 block text-sm font-semibold text-vee-charcoal dark:text-white"
                >
                  Search stories
                </label>
                <div className="relative">
                  <Search
                    size={18}
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-vee-slate-500"
                  />
                  <input
                    ref={searchRef}
                    id="journal-search"
                    type="text"
                    autoComplete="off"
                    value={searchQuery}
                    onChange={(event) => changeSearch(event.target.value)}
                    className={`${inputClasses} pl-10 pr-12`}
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => {
                        changeSearch('');
                        searchRef.current?.focus();
                      }}
                      aria-label="Clear search"
                      className="absolute right-0 top-1/2 flex min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center rounded-vee text-vee-slate-600 hover:text-vee-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-navy dark:text-vee-line dark:hover:text-white"
                    >
                      <X size={18} aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>

              {categories.length > 1 && (
                <div role="group" aria-label="Filter stories by category" className="mb-10 flex flex-wrap gap-2">
                  {filters.map((filter) => {
                    const isActive = activeCategory === filter.value;
                    return (
                      <button
                        key={filter.value}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => changeCategory(filter.value)}
                        className={`inline-flex min-h-[44px] items-center gap-2 rounded-vee border px-4 text-left text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-navy focus-visible:ring-offset-2 motion-safe:transition-colors ${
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

              {latest ? <LatestStory article={latest} /> : null}

              <div ref={listRef} className="scroll-mt-28">
                {listed.length > 0 && (
                  <h2 className="text-2xl font-bold leading-tight tracking-tight text-vee-charcoal lg:text-3xl">
                    {isFiltering ? 'Matching stories' : 'Older stories'}
                  </h2>
                )}
                <p
                  aria-live="polite"
                  className="mb-6 mt-2 break-words text-sm font-semibold text-vee-slate-700"
                >
                  {isFiltering || listed.length > 0
                    ? `${listed.length} ${listed.length === 1 ? 'story' : 'stories'}`
                    : ''}
                  {query ? ` for "${searchQuery.trim()}"` : ''}
                  {totalPages > 1 ? `, page ${page} of ${totalPages}` : ''}
                </p>

                {isFiltering && listed.length === 0 ? (
                  <div className="rounded-vee border border-vee-line-soft bg-vee-cream px-6 py-14 text-center dark:border-white/10 dark:bg-white/5">
                    <h2 className="text-xl font-bold text-vee-charcoal">No stories match that</h2>
                    <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-vee-slate-700">
                      You can also view the pieces in the shop or talk to us about a commission.
                    </p>
                    <div className="mt-8 flex flex-wrap justify-center gap-3">
                      <Button onClick={showEveryStory}>Show every story</Button>
                      <Button href="/shop" variant="outline" className={outlineOnDark}>
                        View pieces
                      </Button>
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
                  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {current.map((article, index) => (
                      <Reveal key={article._id} className="h-full min-w-0" delay={(index % 3) * 80}>
                        <ArticleCard article={article} />
                      </Reveal>
                    ))}
                  </div>
                )}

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
              </div>
            </>
          )}
        </div>

        {articles.length > 0 && (
          <Section
            tone="cream"
            heading="Wear what you just read about"
            subline="Browse the pieces already in the shop."
          >
            <Reveal>
              <Button href="/shop">See the collection</Button>
            </Reveal>
          </Section>
        )}

        <Section
          tone="wash"
          heading="New stories and pieces, by email"
          subline="Hear first when a new piece or story arrives."
        >
          <Reveal>
            <NewsletterForm />
          </Reveal>
        </Section>
      </div>
    </main>
  );
}
