import Image from "next/image";
import Link from "next/link";
import { client } from "@/lib/sanity";
import { groq } from "next-sanity";
import { PortableText } from "@portabletext/react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Button from "@/components/redesign/Button";
import Reveal from "@/components/redesign/Reveal";
import Section from "@/components/redesign/Section";
import { PageHeader } from "@/components/redesign/PageParts";
import { VEE_WHATSAPP_CHAT } from "@/lib/design-tokens";

/*
 * Journal article. Every field comes from the Sanity post: title, category,
 * author, date and body. Nothing is invented here. If a field is empty in
 * Sanity, it does not render.
 */
const singleArticleQuery = groq`*[_type == "blog" && slug.current == $slug][0] {
  _id,
  title,
  category,
  publishedAt,
  "image": image.asset->url,
  author,
  "authorImage": authorImage.asset->url,
  content,
  "readTime": string(round(length(pt::text(content)) / 1000) + 1) + " min read"
}`;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await client.fetch(
    groq`*[_type == "blog" && slug.current == $slug][0] { title, "excerpt": array::join(string::split((pt::text(content)), "")[0..160], "") }`,
    { slug }
  );

  if (!article) return { title: "Article Not Found | Vee Clothing" };

  return {
    title: `${article.title} | The Journal | Vee Clothing`,
    description:
      article.excerpt ||
      `Read ${article.title} on the Vee Clothing Company journal.`,
    alternates: {
      canonical: `https://www.veeclothingcompany.com/blog/${slug}`,
    },
    openGraph: {
      title: `${article.title} | Vee Clothing`,
      description: article.excerpt,
      url: `https://www.veeclothingcompany.com/blog/${slug}`,
    },
  };
}

/** Fixed time zone, so the server prints the same date for every reader. */
function formatDate(dateString?: string | null) {
  if (!dateString) return "";
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "Africa/Lagos",
  });
}

export default async function JournalArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await client.fetch(singleArticleQuery, { slug });

  if (!article) {
    notFound();
  }

  const formattedDate = formatDate(article.publishedAt);
  const meta = [
    article.category,
    article.author ? `By ${article.author}` : null,
    formattedDate || null,
    article.readTime,
  ].filter(Boolean) as string[];

  const ptComponents = {
    block: {
      h1: ({ children }: any) => (
        <h2 className="mt-10 mb-4 text-2xl font-bold leading-tight tracking-tight text-vee-charcoal md:text-3xl">
          {children}
        </h2>
      ),
      h2: ({ children }: any) => (
        <h2 className="mt-10 mb-4 text-2xl font-bold leading-tight tracking-tight text-vee-charcoal md:text-3xl">
          {children}
        </h2>
      ),
      h3: ({ children }: any) => (
        <h3 className="mt-8 mb-3 text-xl font-bold leading-tight text-vee-charcoal md:text-2xl">
          {children}
        </h3>
      ),
      normal: ({ children }: any) => (
        <p className="mb-6 text-base leading-relaxed text-vee-slate-700 dark:text-vee-line md:text-lg">
          {children}
        </p>
      ),
      blockquote: ({ children }: any) => (
        <blockquote className="my-10 border-l-4 border-vee-navy pl-6 text-xl leading-relaxed text-vee-charcoal dark:text-white md:text-2xl">
          {children}
        </blockquote>
      ),
    },
    list: {
      bullet: ({ children }: any) => (
        <ul className="mb-6 list-disc space-y-2 pl-6 text-base text-vee-slate-700 dark:text-vee-line md:text-lg">
          {children}
        </ul>
      ),
      number: ({ children }: any) => (
        <ol className="mb-6 list-decimal space-y-2 pl-6 text-base text-vee-slate-700 dark:text-vee-line md:text-lg">
          {children}
        </ol>
      ),
    },
    marks: {
      strong: ({ children }: any) => (
        <strong className="font-bold text-vee-charcoal dark:text-white">
          {children}
        </strong>
      ),
      link: ({ value, children }: any) => (
        <a
          href={value?.href}
          target="_blank"
          rel="noreferrer"
          className="font-semibold text-vee-navy underline underline-offset-4 hover:text-vee-navy-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-navy dark:text-vee-line"
        >
          {children}
        </a>
      ),
    },
  };

  return (
    <main className="min-h-screen overflow-x-hidden bg-white">
      <div className="pt-[clamp(104px,12vh,132px)]">
        <PageHeader
          crumb="The Journal"
          title={article.title}
          subline={meta.join(" · ")}
        />

        <article className="mx-auto w-full max-w-3xl px-5 py-10 sm:px-8 lg:py-14">
          {article.image ? (
            <div className="relative mb-10 aspect-video w-full overflow-hidden rounded-vee bg-vee-wash dark:bg-white/5">
              <Image
                src={article.image}
                alt={article.title}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 800px) 100vw, 800px"
              />
            </div>
          ) : null}

          {article.content ? (
            <PortableText value={article.content} components={ptComponents} />
          ) : (
            <p className="text-base text-vee-slate-600 dark:text-vee-line">
              No content available for this article.
            </p>
          )}

          <div className="mt-14 border-t border-vee-line-soft pt-8 dark:border-white/10">
            <Link
              href="/blog"
              className="inline-flex min-h-[44px] items-center rounded-vee text-sm font-semibold text-vee-navy underline underline-offset-4 hover:text-vee-navy-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-navy dark:text-vee-line dark:hover:text-white"
            >
              Back to the journal
            </Link>
          </div>
        </article>

        <Section
          tone="cream"
          heading="Wear what you just read about"
          subline="Browse the pieces already in the shop."
        >
          <Reveal>
            <Button href="/shop">See the collection</Button>
          </Reveal>
        </Section>

        <section aria-labelledby="article-cta-heading" className="bg-vee-navy-deep text-white">
          <Reveal className="mx-auto w-full max-w-7xl px-5 py-12 sm:px-8 lg:px-10 lg:py-16">
            <h2
              id="article-cta-heading"
              className="max-w-2xl text-2xl font-bold leading-tight tracking-tight lg:text-3xl"
            >
              Have a piece in mind?
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-vee-line">
              Tell us what you would like made, for yourself or for your team.
              We reply on WhatsApp.
            </p>
            <div className="mt-6">
              <Button
                href={VEE_WHATSAPP_CHAT}
                external
                variant="inverse"
                data-analytics-position="journal-article"
              >
                Start a commission on WhatsApp
              </Button>
            </div>
          </Reveal>
        </section>
      </div>
    </main>
  );
}
