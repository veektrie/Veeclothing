'use client';

/**
 * Homepage below the hero, restored from Victory's redesign zip
 * (Main.dc.html, 29 Dec 2026) after the missing-features audit.
 * Hero and TrustBar are untouched and live in app/page.tsx above this.
 *
 * Restored here, in zip order: Featured Drop single product with
 * category chips, category door rail, "What are you dressing for?"
 * occasion tabs with "See all 90 pieces", "Cut from 30 measurements"
 * craft section with measurement diagram and tip tiles, "From first
 * chat to final fitting" steps, uniforms sector cards.
 * Testimonials, FAQ, booking form and blog teaser follow in page.tsx.
 *
 * Prices and photographs come from Sanity only. Nothing is invented:
 * the featured piece is the Noir Nehru blazer when Sanity returns it,
 * otherwise the first real piece. Motion (scroll reveal, hover,
 * tape marquee) is disabled under prefers-reduced-motion.
 * No pills, no eyebrow text, no gradients, 6px rounding, no em dashes.
 */

import { useEffect, useRef, useState, type ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Button from '@/components/redesign/Button';
import ProductCard from '@/components/redesign/ProductCard';
import { useCurrencyStore } from '@/store/useCurrencyStore';
import { useCartStore } from '@/store/useCartStore';

export type HomepageProduct = {
  _id: string;
  name: string;
  slug?: string;
  price?: number | null;
  cat?: string;
  desc?: string;
  src?: string;
  sizes?: string[];
};

/* ------------------------------------------------------------------ */
/* Motion: scroll reveal variants from the zip (up, left, right,      */
/* grow, wipe), gated on prefers-reduced-motion.                      */
/* ------------------------------------------------------------------ */

type RevealKind = 'up' | 'left' | 'right' | 'grow' | 'wipe';

const revealFrom: Record<RevealKind, string> = {
  up: 'translateY(48px)',
  left: 'translateX(-56px)',
  right: 'translateX(48px)',
  grow: 'translateY(40px) scale(0.96)',
  wipe: 'none',
};

function Reveal({
  kind = 'up',
  delay = 0,
  className = '',
  children,
}: {
  kind?: RevealKind;
  delay?: number;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setShown(true);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? 'none' : revealFrom[kind],
        clipPath:
          kind === 'wipe' ? (shown ? 'inset(0 0 0 0)' : 'inset(0 100% 0 0)') : undefined,
        transition: `opacity 800ms cubic-bezier(.2,0,0,1) ${delay}ms, transform 800ms cubic-bezier(.2,0,0,1) ${delay}ms, clip-path 1100ms cubic-bezier(.2,0,0,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

/** Gold tailor tape strip from the zip, numbers scrolling as a marquee. */
function TapeMarquee() {
  const numbers = Array.from({ length: 20 }, (_, i) => i * 10);
  const strip = (key: string) => (
    <div key={key} aria-hidden="true" className="flex flex-none">
      {numbers.map((n) => (
        <span
          key={n}
          className="flex w-[100px] flex-none items-start border-l-2 border-vee-charcoal pl-2 pt-3 text-[15px] font-semibold leading-none text-vee-charcoal"
        >
          {n}
        </span>
      ))}
    </div>
  );
  return (
    <div className="vee-tape overflow-hidden bg-vee-gold" aria-hidden="true">
      <div className="vee-tape-track flex w-max">
        {strip('a')}
        {strip('b')}
      </div>
      <style jsx>{`
        .vee-tape-track {
          height: 44px;
        }
        @media (prefers-reduced-motion: no-preference) {
          .vee-tape-track {
            animation: vee-tape-scroll 32s linear infinite;
          }
          .vee-tape:hover .vee-tape-track {
            animation-play-state: paused;
          }
        }
        @keyframes vee-tape-scroll {
          to {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Data helpers                                                        */
/* ------------------------------------------------------------------ */

const categoryLabels: Record<string, string> = {
  suits: 'Suits',
  bespoke: 'Bespoke Suits',
  kaftan: 'Kaftans',
  agbada: 'Agbada',
  hoodies: 'Hoodies',
  tees: 'Tees',
  polo: 'Polo',
  pants: 'Trousers',
  jacket: 'Jackets',
  shirts: 'Shirts',
  corporate: 'Corporate',
};

function matches(product: HomepageProduct, words: string[]) {
  const haystack = `${product.cat || ''} ${product.name}`.toLowerCase();
  return words.some((word) => haystack.includes(word));
}

function imageFor(products: HomepageProduct[], words: string[], used: Set<string>) {
  const found = products.find((p) => p.src && !used.has(p._id) && matches(p, words));
  if (found) used.add(found._id);
  return found;
}

function usePriceLabel() {
  const convert = useCurrencyStore((s) => s.convert);
  return (price?: number | null) => {
    if (!price) return 'Price on request';
    const converted = convert(price);
    return `${converted.symbol}${Math.round(converted.value).toLocaleString()}`;
  };
}

/* ------------------------------------------------------------------ */
/* Featured Drop + category chips                                      */
/* ------------------------------------------------------------------ */

const chips = [
  { label: 'Bespoke Suits', href: '/shop?category=bespoke' },
  { label: 'Kaftans', href: '/shop?category=kaftan' },
  { label: 'Corporate', href: '/services/business' },
  { label: 'Hoodies', href: '/shop?category=hoodies' },
  { label: 'All Pieces →', href: '/shop' },
];

function FeaturedDrop({ products }: { products: HomepageProduct[] }) {
  const priceLabel = usePriceLabel();
  const addItem = useCartStore((s) => s.addItem);
  const [added, setAdded] = useState(false);

  const featured =
    products.find((p) => p.slug && /nehru/i.test(p.name)) ||
    products.find((p) => p.slug && p.src && p.price) ||
    products.find((p) => p.slug);

  if (!featured) return null;

  const bespoke = matches(featured, ['bespoke', 'suit', 'kaftan', 'agbada']);
  const collection = featured.cat
    ? `${categoryLabels[featured.cat] || featured.cat} Collection`
    : 'The Collection';

  const quickAdd = () => {
    if (!featured.price || !featured.src) return;
    addItem({
      id: featured._id,
      name: featured.name,
      price: featured.price,
      image: featured.src,
      quantity: 1,
      size: 'Bespoke',
    });
    setAdded(true);
  };

  return (
    <section aria-label="Featured drop" className="bg-vee-charcoal text-white">
      <div className="mx-auto w-full max-w-7xl px-5 py-10 sm:px-8 lg:px-10 lg:py-16">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <Reveal kind="left">
            <div className="relative aspect-[4/3] overflow-hidden rounded-vee bg-vee-navy-deep lg:aspect-[5/4]">
              {featured.src ? (
                <Image
                  src={featured.src}
                  alt={featured.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 motion-safe:hover:scale-[1.035]"
                />
              ) : null}
              <span className="absolute left-4 top-4 rounded-vee bg-vee-gold px-3 py-2 text-xs font-extrabold uppercase tracking-widest text-vee-charcoal">
                Featured Drop
              </span>
            </div>
          </Reveal>
          <Reveal kind="right" delay={90}>
            <p className="text-sm font-bold uppercase tracking-widest text-vee-gold">{collection}</p>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight lg:text-5xl">
              {featured.name}
            </h2>
            <p className="mt-4 text-2xl font-extrabold text-vee-gold">{priceLabel(featured.price)}</p>
            <p className="mt-4 max-w-md text-base leading-relaxed text-vee-line">
              {bespoke
                ? 'Bespoke, cut for you. We take your measurements before we cut the cloth.'
                : 'Ready to wear, from the current collection.'}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              {bespoke && featured.price && featured.src ? (
                <button
                  type="button"
                  onClick={quickAdd}
                  className="min-h-[52px] rounded-vee bg-vee-navy px-7 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-vee-navy-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-gold motion-safe:active:scale-[0.97]"
                >
                  {added ? 'Added' : 'Quick Add'}
                </button>
              ) : (
                <Button href={`/shop/product/${featured.slug}`}>Choose size</Button>
              )}
              <Link
                href={`/shop/product/${featured.slug}`}
                className="inline-flex min-h-[52px] items-center rounded-vee border border-white/30 px-7 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-gold"
              >
                View this piece
              </Link>
            </div>
          </Reveal>
        </div>

        <nav aria-label="Collections" className="mt-10 flex flex-wrap gap-2">
          {chips.map((chip) => (
            <Link
              key={chip.label}
              href={chip.href}
              className="rounded-vee border border-white/25 bg-white/5 px-5 py-3 text-xs font-bold uppercase tracking-widest text-white transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-gold"
            >
              {chip.label}
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Category door rail                                                  */
/* ------------------------------------------------------------------ */

const doors = [
  { label: 'Kaftans', href: '/shop?category=kaftan', match: ['kaftan'] },
  { label: 'Suits', href: '/shop?category=bespoke', match: ['bespoke', 'suit'] },
  { label: 'Blazers', href: '/shop?search=blazer', match: ['blazer'] },
  { label: 'Jackets', href: '/shop?category=jacket', match: ['jacket'] },
  { label: 'Everyday', href: '/shop?category=tees', match: ['tee', 'polo', 'hoodie', 'shirt'] },
  { label: 'Uniforms', href: '/services/business', match: ['corporate', 'uniform', 'bespoke', 'suit'] },
];

function CategoryRail({ products }: { products: HomepageProduct[] }) {
  const used = new Set<string>();
  return (
    <section aria-label="Shop by category" className="bg-vee-cream">
      <div className="mx-auto w-full max-w-7xl px-5 py-10 sm:px-8 lg:px-10 lg:py-16">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-6 lg:gap-4">
          {doors.map((door, i) => {
            const product = imageFor(products, door.match, used);
            return (
              <Reveal key={door.label} kind="up" delay={i * 80}>
                <Link
                  href={door.href}
                  className="group relative block h-[250px] overflow-hidden rounded-vee bg-vee-navy-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-navy lg:h-[420px]"
                >
                  {product?.src ? (
                    <Image
                      src={product.src}
                      alt={`${door.label} by Vee Clothing`}
                      fill
                      sizes="(max-width: 1024px) 50vw, 17vw"
                      className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.035]"
                    />
                  ) : null}
                  <span className="absolute inset-x-0 bottom-0 bg-vee-charcoal/85 px-4 py-3 text-base font-bold text-white lg:text-lg">
                    {door.label}
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* What are you dressing for?                                          */
/* ------------------------------------------------------------------ */

const occasions = [
  {
    label: 'A wedding',
    note: 'For the groom, the groomsmen or the best-dressed guest.',
    match: ['agbada', 'kaftan', 'bespoke', 'suit', 'velvet'],
  },
  {
    label: 'The boardroom',
    note: 'Sharp suiting for meetings where the first impression counts.',
    match: ['bespoke', 'suit', 'blazer', 'shirt'],
  },
  {
    label: 'Native Friday',
    note: 'Kaftans, mandarin collars and rich colours that go from the office to the evening.',
    match: ['kaftan', 'agbada', 'mandarin', 'nehru'],
  },
  {
    label: 'The weekend',
    note: 'Ready-to-wear pieces for days off.',
    match: ['tee', 'polo', 'hoodie', 'jacket', 'sweatshirt'],
  },
];

function DressingFor({ products }: { products: HomepageProduct[] }) {
  const priceLabel = usePriceLabel();
  const [active, setActive] = useState(0);
  const occasion = occasions[active];

  const picked: HomepageProduct[] = [];
  for (const product of products) {
    if (picked.length >= 6) break;
    if (product.slug && matches(product, occasion.match)) picked.push(product);
  }
  for (const product of products) {
    if (picked.length >= 6) break;
    if (product.slug && !picked.includes(product)) picked.push(product);
  }

  const pieceCount = Math.min(products.length, 90);

  return (
    <section className="bg-white">
      <div className="mx-auto w-full max-w-7xl px-5 py-10 sm:px-8 lg:px-10 lg:py-16">
        <Reveal>
          <h2 className="max-w-[12ch] text-4xl font-extrabold leading-[1.04] tracking-tight text-vee-charcoal lg:text-6xl">
            What are you dressing for?
          </h2>
        </Reveal>

        <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Occasion">
          {occasions.map((item, i) => (
            <button
              key={item.label}
              type="button"
              role="tab"
              aria-selected={i === active}
              onClick={() => setActive(i)}
              className={`min-h-[48px] rounded-vee px-5 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-navy motion-safe:active:scale-[0.97] ${
                i === active
                  ? 'bg-vee-navy text-white'
                  : 'bg-[#E4EDF3] text-vee-navy hover:bg-vee-wash'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
        <p className="mt-4 text-base text-vee-slate-700">{occasion.note}</p>

        {picked.length ? (
          <div key={occasion.label} className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-3 lg:gap-6">
            {picked.map((product, i) => (
              <Reveal key={product._id} delay={i * 70}>
                <ProductCard
                  name={product.name}
                  href={`/shop/product/${product.slug}`}
                  priceLabel={priceLabel(product.price)}
                  fitLine={
                    matches(product, ['bespoke', 'suit', 'kaftan', 'agbada'])
                      ? 'Bespoke, cut for you'
                      : 'Ready to wear'
                  }
                  tag={undefined}
                  imageSrc={product.src}
                  imageAlt={product.name}
                />
              </Reveal>
            ))}
          </div>
        ) : (
          <p className="mt-8 text-base text-vee-slate-700">
            The collection is being updated. Message us and we will show you what is available.
          </p>
        )}

        <div className="mt-10">
          <Button href="/shop">See all {pieceCount} pieces</Button>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Cut from 30 measurements                                            */
/* ------------------------------------------------------------------ */

const measurementTips = [
  { label: 'Shoulder', tip: 'Where the sleeve begins, so the jacket hangs clean.' },
  { label: 'Chest', tip: 'Room to breathe and move, without loose cloth.' },
  { label: 'Waist', tip: 'The taper that gives the piece its shape.' },
  { label: 'Sleeve', tip: 'Ends where your shirt cuff should show.' },
  { label: 'Length', tip: 'Set against your height and how you stand.' },
];

function MeasurementDiagram() {
  const lines = [
    { label: 'Shoulder', y: 92, x1: 118, x2: 282 },
    { label: 'Chest', y: 168, x1: 104, x2: 296 },
    { label: 'Waist', y: 252, x1: 122, x2: 278 },
    { label: 'Sleeve', y: 330, x1: 40, x2: 96 },
    { label: 'Length', y: 392, x1: 118, x2: 282 },
  ];
  return (
    <svg
      viewBox="0 0 480 440"
      role="img"
      aria-label="Jacket measurement diagram showing shoulder, chest, waist, sleeve and length"
      className="mx-auto w-full max-w-[420px]"
    >
      {/* Jacket outline */}
      <path
        d="M150 40 L118 62 L78 96 L52 300 L96 312 L112 210 L112 400 L288 400 L288 210 L304 312 L348 300 L322 96 L282 62 L250 40 L200 150 Z"
        fill="none"
        stroke="#0F3A56"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M150 40 L200 150 L250 40" fill="none" stroke="#1A5276" strokeWidth="3" />
      <line x1="200" y1="150" x2="200" y2="400" stroke="#1A5276" strokeWidth="2" />
      <circle cx="200" cy="250" r="5" fill="#D4AF37" />
      <circle cx="200" cy="300" r="5" fill="#D4AF37" />
      {lines.map((line, i) => (
        <g key={line.label} className="vee-measure" style={{ animationDelay: `${i * 0.35}s` }}>
          <line
            x1={line.x1}
            y1={line.y}
            x2={line.x2}
            y2={line.y}
            stroke="#D4AF37"
            strokeWidth="2.5"
            strokeDasharray="7 6"
          />
          <text
            x={line.x2 + 10}
            y={line.y + 5}
            fontSize="17"
            fontWeight="700"
            fill="#1C1C1E"
          >
            {line.label}
          </text>
        </g>
      ))}
      <style jsx>{`
        @media (prefers-reduced-motion: no-preference) {
          .vee-measure {
            opacity: 0;
            animation: vee-measure-in 0.7s cubic-bezier(.2, 0, 0, 1) forwards;
          }
        }
        @keyframes vee-measure-in {
          from {
            opacity: 0;
            transform: translateX(-14px);
          }
          to {
            opacity: 1;
            transform: none;
          }
        }
      `}</style>
    </svg>
  );
}

function Craft() {
  return (
    <section className="bg-white">
      <TapeMarquee />
      <div className="mx-auto w-full max-w-7xl px-5 py-10 sm:px-8 lg:px-10 lg:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <Reveal kind="left">
            <h2 className="max-w-[11ch] text-4xl font-extrabold leading-[1.04] tracking-tight text-vee-charcoal lg:text-6xl">
              Cut from 30 measurements
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-vee-slate-700">
              We note how you stand, the slope of your shoulders and the turn of your arms. Then
              we draw a pattern that belongs only to you.
            </p>
            <div className="mt-7">
              <Button href="/services/individual">See how it works</Button>
            </div>
          </Reveal>
          <Reveal kind="grow" delay={90}>
            <div className="rounded-vee bg-vee-cream px-4 py-6">
              <MeasurementDiagram />
            </div>
          </Reveal>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5 lg:gap-4">
          {measurementTips.map((item, i) => (
            <Reveal key={item.label} delay={i * 70}>
              <div className="h-full rounded-vee border border-vee-line-soft bg-vee-wash-soft px-4 py-4">
                <p className="text-base font-extrabold text-vee-navy-deep">{item.label}</p>
                <p className="mt-1 text-sm leading-relaxed text-vee-slate-700">{item.tip}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* From first chat to final fitting                                    */
/* ------------------------------------------------------------------ */

const steps = [
  {
    title: 'Talk it through',
    line: 'Tell your tailor where you will wear it and how you like to look.',
  },
  {
    title: 'Choose the fabric',
    line: 'Handle the cloth, pick the colour and settle the details, from lapels to monogram.',
  },
  {
    title: 'Get fitted',
    line: 'We take 30 measurements, then adjust until it sits right on you.',
  },
];

function Steps() {
  return (
    <section className="bg-vee-wash-soft">
      <div className="mx-auto w-full max-w-7xl px-5 py-10 sm:px-8 lg:px-10 lg:py-16">
        <Reveal>
          <h2 className="max-w-[13ch] text-4xl font-extrabold leading-[1.04] tracking-tight text-vee-charcoal lg:text-6xl">
            From first chat to final fitting
          </h2>
        </Reveal>
        <ol className="mt-10 grid gap-4 md:grid-cols-3 lg:gap-6">
          {steps.map((step, i) => (
            <Reveal key={step.title} delay={i * 90}>
              <li className="h-full rounded-vee bg-white px-6 py-6">
                <p className="text-4xl font-extrabold text-vee-gold">{i + 1}</p>
                <h3 className="mt-3 text-2xl font-extrabold text-vee-charcoal">{step.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-vee-slate-700">{step.line}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Uniforms sector cards                                               */
/* ------------------------------------------------------------------ */

const sectors = [
  { label: 'Banks and finance', line: 'Custom suits for front office teams' },
  { label: 'Hospitality', line: 'Uniforms for hotels and resorts' },
  { label: 'Energy', line: 'Professional wear for oil and gas' },
  { label: 'Tech and media', line: 'Branded clothing for creative teams' },
];

function Uniforms({ products }: { products: HomepageProduct[] }) {
  const used = new Set<string>();
  const images = [
    imageFor(products, ['corporate', 'uniform'], used),
    imageFor(products, ['bespoke', 'suit'], used),
    imageFor(products, ['blazer', 'shirt'], used),
  ].filter(Boolean) as HomepageProduct[];
  for (const product of products) {
    if (images.length >= 3) break;
    if (product.src && !images.includes(product)) images.push(product);
  }

  return (
    <section className="bg-vee-navy-deep text-white">
      <div className="mx-auto w-full max-w-7xl px-5 py-10 sm:px-8 lg:px-10 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <Reveal kind="left">
              <h2 className="text-4xl font-extrabold leading-[1.04] tracking-tight lg:text-6xl">
                Uniforms your team will want to wear
              </h2>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-vee-line">
                Order from 5 pieces to more than 500, matched to your brand colours. Prices drop
                on orders over 50.
              </p>
            </Reveal>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {sectors.map((sector, i) => (
                <Reveal key={sector.label} kind="right" delay={i * 80}>
                  <div className="h-full rounded-vee border border-white/20 px-5 py-5 transition-colors hover:bg-white/5">
                    <h3 className="text-lg font-extrabold">{sector.label}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-vee-line">{sector.line}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <div className="mt-8">
              <Button href="/services/business" variant="accent">
                Plan a team order
              </Button>
            </div>
          </div>
          <Reveal kind="grow" delay={90}>
            <div className="grid h-full grid-cols-2 gap-3">
              {images[0]?.src ? (
                <div className="relative col-span-2 min-h-[260px] overflow-hidden rounded-vee bg-vee-navy">
                  <Image
                    src={images[0].src}
                    alt="Team uniforms by Vee Clothing"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 motion-safe:hover:scale-[1.035]"
                  />
                </div>
              ) : null}
              {images.slice(1).map((image) =>
                image.src ? (
                  <div
                    key={image._id}
                    className="relative min-h-[200px] overflow-hidden rounded-vee bg-vee-navy"
                  >
                    <Image
                      src={image.src}
                      alt={image.name}
                      fill
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 motion-safe:hover:scale-[1.035]"
                    />
                  </div>
                ) : null,
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

export default function HomepageSections({ products }: { products: HomepageProduct[] }) {
  return (
    <>
      <FeaturedDrop products={products} />
      <CategoryRail products={products} />
      <DressingFor products={products} />
      <Craft />
      <Steps />
      <Uniforms products={products} />
    </>
  );
}
