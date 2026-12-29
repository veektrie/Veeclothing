'use client';

/**
 * Homepage blog teaser restored from Victory's redesign zip
 * (Main.dc.html): "From the blog", "Read all stories", three named
 * stories with category and read time. Titles, categories, images
 * and read times come from Sanity. No pills, no gradients, 6px
 * rounding, hover lift disabled under prefers-reduced-motion.
 */

import Link from 'next/link';
import Image from 'next/image';

interface Article {
  _id: string;
  title: string;
  slug: string;
  category: string;
  author?: string;
  publishedAt: string;
  imageUrl?: string;
  excerpt: string;
  readTime: string;
}

const Journal = ({ articles }: { articles: Article[] }) => {
  const stories = articles.slice(0, 3);

  return (
    <section id="journal" className="bg-vee-cream">
      <div className="mx-auto w-full max-w-7xl px-5 py-10 sm:px-8 lg:px-10 lg:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-4xl font-extrabold leading-[1.04] tracking-tight text-vee-charcoal lg:text-6xl">
            From the blog
          </h2>
          <Link
            href="/blog"
            className="inline-flex min-h-[48px] items-center rounded-vee border border-vee-navy px-6 text-sm font-bold text-vee-navy transition-colors hover:bg-vee-wash focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-navy"
          >
            Read all stories
          </Link>
        </div>

        {stories.length ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {stories.map((article) => (
              <article
                key={article._id}
                className="group overflow-hidden rounded-vee border border-vee-line-soft bg-white transition-transform duration-300 motion-safe:hover:-translate-y-1"
              >
                <Link
                  href={`/blog/${article.slug}`}
                  className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-navy"
                >
                  <div className="relative h-[220px] bg-vee-wash">
                    {article.imageUrl ? (
                      <Image
                        src={article.imageUrl}
                        alt={article.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.035]"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center px-6 text-center text-sm text-vee-slate-600">
                        Photograph to come
                      </div>
                    )}
                  </div>
                  <div className="px-5 py-5">
                    <p className="text-sm font-semibold text-vee-navy">
                      {article.category || 'Journal'}, {article.readTime}
                    </p>
                    <h3 className="mt-2 text-[23px] font-bold leading-tight text-vee-charcoal group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">
                      {article.title}
                    </h3>
                    {article.excerpt ? (
                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-vee-slate-600">
                        {article.excerpt}
                      </p>
                    ) : null}
                  </div>
                </Link>
              </article>
            ))}
          </div>
        ) : (
          <p className="mt-10 text-base text-vee-slate-700">
            New stories are on the way. Read the latest on the blog.
          </p>
        )}
      </div>
    </section>
  );
};

export default Journal;
