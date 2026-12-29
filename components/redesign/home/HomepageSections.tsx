'use client';

import Image from 'next/image';
import Link from 'next/link';
import Button from '@/components/redesign/Button';
import ProductCard from '@/components/redesign/ProductCard';
import Section from '@/components/redesign/Section';
import { VEE_WHATSAPP_CHAT } from '@/lib/design-tokens';
import { useCurrencyStore } from '@/store/useCurrencyStore';

export type HomepageProduct = {
  _id: string;
  name: string;
  slug?: string;
  price?: number | null;
  cat?: string;
  desc?: string;
  src?: string;
};

const silhouettes = [
  { label: 'Suits', href: '/shop?category=bespoke', match: ['bespoke', 'suit', 'suits'], line: 'Boardroom and ceremony suits, cut to your measurements.' },
  { label: 'Kaftans and agbada', href: '/shop?category=kaftan', match: ['kaftan', 'kaftans', 'agbada'], line: 'Traditional pieces with a clean, modern finish.' },
  { label: 'Shirts and essentials', href: '/shop', match: ['shirt', 'shirts', 'polo', 'tee'], line: 'Ready pieces for workdays and weekends.' },
  { label: 'Business uniforms', href: '/services/business', match: ['corporate', 'uniform'], line: 'Executive wear and uniforms for your team.' },
];

const occasions = [
  { label: 'Wedding', href: '/services/individual', line: 'A suit, kaftan or agbada for the day, and pieces for your groomsmen.' },
  { label: 'Boardroom', href: '/shop?category=bespoke', line: 'Sharp suits and shirts that hold their shape through the day.' },
  { label: 'Owambe', href: '/shop?category=kaftan', line: 'Agbada and kaftans made for celebration, not costume.' },
  { label: 'Your team', href: '/services/business', line: 'Uniforms and executive wear with one consistent standard.' },
];

const steps = [
  { title: 'Talk to a tailor', line: 'Start on WhatsApp or send the form below. Tell us the occasion and the piece you have in mind.' },
  { title: 'Choose fabric and fit', line: 'Pick from fabrics shown to you, then we take your measurements and agree the details.' },
  { title: 'Fitting', line: 'Try the piece on and we adjust the fit before it is finished.' },
  { title: 'Wear it, we maintain it', line: 'Collect or receive your finished piece, covered by the 3-year maintenance programme.' },
];

function imageFor(products: HomepageProduct[], match: string[]) {
  return products.find((p) => p.src && match.some((m) => (p.cat || '').toLowerCase().includes(m)))?.src;
}

export default function HomepageSections({ products }: { products: HomepageProduct[] }) {
  const convert = useCurrencyStore((s) => s.convert);
  const featured = products.filter((p) => p.slug).slice(0, 8);

  return (
    <>
      <Section
        tone="cream"
        heading="Featured pieces"
        subline="Real pieces from the collection, with current prices. Open a piece to see sizes, colours and how to order."
      >
        {featured.length ? (
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
            {featured.map((p) => {
              const price = p.price ? convert(p.price) : null;
              return (
                <ProductCard
                  key={p._id}
                  name={p.name}
                  href={`/shop/product/${p.slug}`}
                  priceLabel={price ? `${price.symbol}${Math.round(price.value).toLocaleString()}` : 'Price on request'}
                  fitLine={p.cat ? p.cat.replace(/[-_]/g, ' ') : undefined}
                  imageSrc={p.src}
                  imageAlt={p.name}
                />
              );
            })}
          </div>
        ) : (
          <p className="text-base text-vee-slate-700">The collection is being updated. Message us and we will show you what is available.</p>
        )}
        <div className="mt-8">
          <Button href="/shop">Shop all pieces</Button>
        </div>
      </Section>

      <Section
        tone="white"
        heading="Shop by silhouette"
        subline="Start with the shape you wear most. Every route leads to real pieces or a commission conversation."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {silhouettes.map((item) => {
            const src = imageFor(products, item.match);
            return (
              <Link
                key={item.label}
                href={item.href}
                className="group overflow-hidden rounded-vee border border-vee-line-soft bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-navy"
              >
                <div className="relative aspect-[4/5] bg-vee-wash">
                  {src ? (
                    <Image src={src} alt={item.label} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover" />
                  ) : (
                    <div className="flex h-full items-center justify-center px-6 text-center text-sm text-vee-slate-600">Photograph to come</div>
                  )}
                </div>
                <div className="px-4 py-4">
                  <h3 className="text-lg font-bold text-vee-charcoal group-hover:text-vee-navy">{item.label}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-vee-slate-600">{item.line}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </Section>

      <Section
        tone="wash"
        heading="What are you dressing for?"
        subline="Pick the occasion. We will point you to the right piece, or make one for it."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {occasions.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="rounded-vee border border-vee-line-soft bg-white px-5 py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-navy"
            >
              <h3 className="text-lg font-bold text-vee-navy-deep">{item.label}</h3>
              <p className="mt-2 text-sm leading-relaxed text-vee-slate-700">{item.line}</p>
              <span className="mt-4 inline-block text-sm font-semibold text-vee-navy underline-offset-4">Start here</span>
            </Link>
          ))}
        </div>
      </Section>

      <Section
        tone="navy"
        heading="A commission, step by step"
        subline="No guesswork. You know what happens next before you commit."
      >
        <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {steps.map((step, i) => (
            <li key={step.title} className="rounded-vee border border-white/20 px-5 py-5">
              <p className="text-3xl font-bold text-vee-gold">{i + 1}</p>
              <h3 className="mt-3 text-lg font-bold text-white">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-vee-line">{step.line}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8">
          <Button href={VEE_WHATSAPP_CHAT} external variant="accent" data-analytics-position="homepage-commission">
            Start a commission on WhatsApp
          </Button>
        </div>
      </Section>

      <Section
        tone="white"
        heading="Dress the whole team"
        subline="Custom uniforms and executive wear for businesses that want one standard, every day."
      >
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div>
            <p className="text-base leading-relaxed text-vee-slate-700">
              Tell us the team size and the look you want. We agree fabric, colours and logo placement on a sample first, then produce to that standard.
            </p>
            <div className="mt-6">
              <Button href="/services/business">Plan team uniforms</Button>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-vee bg-vee-wash">
            {imageFor(products, ['corporate', 'uniform', 'bespoke', 'suit']) ? (
              <Image
                src={imageFor(products, ['corporate', 'uniform', 'bespoke', 'suit']) as string}
                alt="Executive tailoring by Vee Clothing"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center px-6 text-center text-sm text-vee-slate-600">Photograph to come</div>
            )}
          </div>
        </div>
      </Section>
    </>
  );
}
