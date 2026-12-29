'use client';

import Link from 'next/link';
import Button from '@/components/redesign/Button';
import Section from '@/components/redesign/Section';
import {
  CtaBand,
  EditorialSection,
  FaqList,
  PageHeader,
  ServiceTabs,
  type Service,
} from '@/components/redesign/PageParts';
import { FAQ_DATA } from '@/constants/faqData';

const WHATSAPP_BUSINESS =
  'https://wa.me/2348103031020?text=Hello%2C%20I%27d%20like%20to%20discuss%20corporate%20clothing%20for%20my%20organisation.';

const services: Service[] = [
  {
    id: 'custom-uniforms',
    title: 'Custom Uniforms',
    subtitle: 'Your brand, worn with authority.',
    image: '/service_custom_uniforms.png',
    imageAlt: 'Custom corporate uniforms by Vee Clothing',
    items: [
      {
        name: 'Brand colour matching',
        description:
          'We work from your brand guidelines to match your corporate colours in fabric. With Pantone-referenced dyeing and pre-approved samples, every uniform batch is consistent, from the first delivery to the hundredth.',
      },
      {
        name: 'Precision logo embroidery',
        description:
          'Your corporate identity is added to every garment through high-density, precision-registered embroidery. We handle simple wordmarks and complex crests, and keep the detail sharp at any size.',
      },
      {
        name: 'Hard-wearing performance fabrics',
        description:
          'Corporate uniforms are worn daily. We source durable poly-wool blends, moisture-wicking weaves and crease-resistant twills that keep their appearance through intense professional use.',
      },
      {
        name: 'Designed for movement',
        description:
          'Uniforms must look sharp and allow full freedom of movement. We build in articulated seams, stretch panels and a functional cut so your team can work comfortably all day.',
      },
    ],
  },
  {
    id: 'executive-wear',
    title: 'Executive Wear',
    subtitle: 'Tailoring for the people who represent the organisation.',
    image: '/service_executive_wear.png',
    imageAlt: 'Executive tailoring by Vee Clothing',
    items: [
      {
        name: 'Premium S150s wool and silk',
        description:
          'For executive commissions we source Super 150s and above from the mills of Scabal, Holland & Sherry and Loro Piana. These fabrics are chosen for their drape, silken hand feel and natural sheen.',
      },
      {
        name: 'Hand-basted canvas construction',
        description:
          'Every executive jacket has a full floating canvas, a layer of hand-padded horsehair and linen stitched directly to the chest piece. It gives the jacket a three-dimensional shape that conforms to the body over time, unlike fused mass-market suits.',
      },
      {
        name: 'Bespoke style consultations',
        description:
          'Our senior consultants work one-on-one with executives to build a strategic wardrobe. The plan accounts for meeting schedules, travel demands and how you want to be seen in the room.',
      },
      {
        name: 'Corporate wardrobe management',
        description:
          'For senior leaders, we offer a discreet wardrobe management service. We track your garment inventory, schedule maintenance rotations and commission replacements before they are needed.',
      },
    ],
  },
  {
    id: 'business-gifts',
    title: 'Business Gifts',
    subtitle: 'Personalised gifts for clients, boards and partners.',
    image: '/service_business_gifts.png',
    imageAlt: 'Business gifts by Vee Clothing',
    items: [
      {
        name: 'Luxury monogramming',
        description:
          "Every piece we create as a gift can carry the recipient's initials, name or a bespoke message, hand-embroidered in contrasting silk thread. It turns a garment into a lasting keepsake.",
      },
      {
        name: 'Curated gift collections',
        description:
          'We offer pre-designed corporate collections: pocket squares with bespoke packaging, silk ties with monogrammed boxes, and custom cufflinks paired with dress shirts. Each comes in tiered price points for different relationship levels.',
      },
      {
        name: 'Bespoke packaging design',
        description:
          'Our signature navy gift boxes, custom tissue and branded ribbon show the quality of the gift before the recipient sees the garment.',
      },
      {
        name: 'Bulk corporate orders',
        description:
          'For end-of-year gifts, board gifts or client appreciation campaigns, we manage large personalised orders with consistent quality across every unit. We handle logistics, quality control and timely delivery to multiple addresses.',
      },
    ],
  },
  {
    id: 'identity-strategy',
    title: 'Identity Strategy',
    subtitle: 'Align how your organisation looks with what it stands for.',
    image: '/service_identity_strategy.png',
    imageAlt: 'Identity strategy for a corporate team',
    items: [
      {
        name: 'Visual brand audits',
        description:
          "We review your organisation's current staff appearance against your brand values and market positioning, then identify misalignments, inconsistencies and opportunities to improve.",
      },
      {
        name: 'Wardrobe management systems',
        description:
          'We design and implement a wardrobe management system for your organisation, with dress codes, seasonal guidelines and grooming standards that align your workforce with your brand identity.',
      },
      {
        name: 'Heritage-modern integration',
        description:
          'We help Nigerian organisations honour their cultural heritage while presenting themselves globally. Authentic Nigerian textiles and design elements are worked into modern corporate silhouettes.',
      },
      {
        name: 'Ongoing brand styling retainer',
        description:
          'For organisations that want continuous guidance, we offer a quarterly styling retainer. It includes seasonal uniform refresh consultations, executive wardrobe reviews and priority access to our bespoke service at agreed rates.',
      },
    ],
  },
];

const reasons = [
  {
    title: 'Custom uniforms',
    line: 'Precision-matched corporate colours and authoritative branding for your workforce.',
  },
  {
    title: 'Executive presence',
    line: 'Hand-finished suiting for the boardroom.',
  },
  {
    title: 'Identity strategy',
    line: "We align your organisation's appearance with your brand values and market positioning.",
  },
  {
    title: 'Business gifts',
    line: 'Luxury monograms and bespoke packaging for the people you work with.',
  },
];

const industries = [
  { name: 'Banks and finance', line: 'Custom suits for top banking institutions.' },
  { name: 'Hospitality', line: 'Stylish uniforms for hotels and luxury resorts.' },
  { name: 'Energy firms', line: 'Professional attire for oil and gas leaders.' },
  { name: 'Tech and media', line: 'Brand-aligned clothing for creative teams.' },
];

const phases = [
  {
    title: 'Phase 1: Brand architecture alignment',
    line: 'We consult with stakeholders to align garments with corporate colours, culture and environmental demands.',
  },
  {
    title: 'Phase 2: Master prototyping',
    line: 'We create the initial physical samples for board-level approval and testing.',
  },
  {
    title: 'Phase 3: Fleet deployment and maintenance',
    line: 'We scale production, fit the workforce and set up ongoing procurement so new hires are easy to accommodate.',
  },
];

const faqs = FAQ_DATA.filter((item) => item.category === 'corporate').map((item) => ({
  id: item.id,
  question: item.question,
  answer: item.shortAnswer,
  points: item.detailedAnswer,
}));

export default function BusinessServicesPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-white">
      <div className="pt-[clamp(104px,12vh,132px)]">
        <PageHeader
          crumb="Business services"
          title="Business services"
          subline="Corporate uniforms, executive wear, gifts and identity strategy for organisations that want one consistent standard."
        >
          <Button
            href={WHATSAPP_BUSINESS}
            external
            variant="accent"
            data-analytics-position="business-header"
          >
            Partner with us on WhatsApp
          </Button>
        </PageHeader>

        <Section
          tone="white"
          heading="What we do for organisations"
          subline="Choose a service to see what it covers."
        >
          <ServiceTabs services={services} label="Business services" />
          <div className="mt-8">
            <Button href={WHATSAPP_BUSINESS} external data-analytics-position="business-partner">
              Partner with us
            </Button>
          </div>
        </Section>

        <EditorialSection
          id="corporate-atelier"
          tone="cream"
          heading="The Corporate Atelier: visual identity as an asset"
        >
          <p>
            A company&apos;s workforce is its most visible and frequent point of contact. It is
            an active brand asset. The Corporate Atelier moves organisations from standard
            uniforms to cohesive, high-end corporate wardrobes, so your team presents a visual
            standard that matches the ambition of your enterprise.
          </p>
          <h3 className="pt-2 text-lg font-bold text-vee-navy-deep">Institutional ROI</h3>
          <p>
            Leading organisations invest in the Atelier because the returns are immediate and
            structural. A unified corporate wardrobe removes decision fatigue for staff,
            standardises excellence across departments and builds confidence in the workforce.
            Most importantly, it projects authority to clients and stakeholders before a word
            is spoken in a meeting or on the showroom floor.
          </p>
          <h3 className="pt-2 text-lg font-bold text-vee-navy-deep">Systemic scalability</h3>
          <p>
            Drawing on our founder&apos;s background in tech infrastructure, we apply
            science-based scaling to corporate wear. The method is the same for a boardroom of
            10 executives or a frontline staff of 500. Structural integrity, material quality
            and brand alignment stay consistent across the entire workforce.
          </p>
        </EditorialSection>

        <Section
          tone="navy"
          heading="How a rollout works"
          subline="Our procurement deployment protocol runs in three phases."
        >
          <ol className="grid gap-4 lg:grid-cols-3 lg:gap-6">
            {phases.map((phase) => (
              <li key={phase.title} className="rounded-vee border border-white/20 px-5 py-5">
                <h3 className="text-lg font-bold text-white">{phase.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-vee-line">{phase.line}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section
          id="why-brand"
          tone="white"
          heading="Why Vee Clothing is the right choice for your brand"
        >
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {reasons.map((reason) => (
              <li
                key={reason.title}
                className="rounded-vee border border-vee-line-soft bg-white px-5 py-5 dark:border-white/10"
              >
                <h3 className="text-lg font-bold text-vee-navy-deep">{reason.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-vee-slate-700">{reason.line}</p>
              </li>
            ))}
          </ul>
          <h3 className="mt-10 text-xl font-bold text-vee-charcoal">Industries we serve</h3>
          <ul className="mt-4 grid gap-x-6 border-t border-vee-line-soft dark:border-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((industry) => (
              <li key={industry.name} className="py-4">
                <h4 className="text-base font-semibold text-vee-charcoal">{industry.name}</h4>
                <p className="mt-1 text-sm leading-relaxed text-vee-slate-700">{industry.line}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section
          tone="wash"
          heading="Questions about corporate orders"
          subline="Open a question to read the answer."
        >
          <FaqList entries={faqs} />
          <Link
            href="/faq"
            className="mt-4 inline-flex min-h-[44px] items-center rounded-vee text-sm font-semibold text-vee-navy underline underline-offset-4 hover:text-vee-navy-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-navy dark:text-vee-line dark:hover:text-white"
          >
            View all {FAQ_DATA.length} questions
          </Link>
        </Section>

        <CtaBand
          heading="Dress your organisation"
          subline="Tell us about your team on WhatsApp and we will talk through what it needs."
          whatsappHref={WHATSAPP_BUSINESS}
          whatsappLabel="Discuss your team on WhatsApp"
          analyticsPosition="business-final"
        />
      </div>
    </main>
  );
}
