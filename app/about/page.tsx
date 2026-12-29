import type { Metadata } from 'next';
import Link from 'next/link';
import Reveal from '@/components/redesign/Reveal';
import Section from '@/components/redesign/Section';
import {
  CtaBand,
  EditorialSection,
  FaqList,
  PageHeader,
  type FaqEntry,
} from '@/components/redesign/PageParts';
import { VEE_WHATSAPP_CHAT } from '@/lib/design-tokens';

export const metadata: Metadata = {
  title: 'About Vee Clothing Company | Lagos Bespoke Menswear Atelier',
  description:
    'Vee Clothing Company is a Lagos-based bespoke menswear atelier. We build garments for executives and organisations that value quality, fit, and long-term value.',
};

const serviceLink =
  'mt-auto inline-flex min-h-[44px] items-center self-start rounded-vee pt-3 text-sm font-semibold text-vee-navy underline underline-offset-4 hover:text-vee-navy-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-navy dark:text-vee-line dark:hover:text-white';

const cardClasses =
  'flex h-full flex-col rounded-vee border border-vee-line-soft bg-white px-5 py-6 text-base leading-relaxed text-vee-slate-700 hover:border-vee-navy motion-safe:transition-colors dark:border-white/10 dark:hover:border-vee-line sm:px-6';

const buildDetails = [
  {
    title: 'The wool',
    text: 'Mostly Super 150s and Super 180s wools from established mills, chosen for how they drape and how long they last.',
  },
  {
    title: 'For the heat',
    text: 'Breathable silk and wool blends and Egyptian cotton, selected for how they perform in Lagos conditions.',
  },
  {
    title: 'The structure',
    text: 'A floating canvas chest, hand-stitched rather than fused with heat adhesive. The jacket breathes and gradually shapes itself to you.',
  },
  {
    title: 'The finish',
    text: 'Buttonholes cut and sewn by hand, pick-stitched lapels, and sleeve buttons that work.',
  },
];

export default function AboutPage() {
  return (
    <main
      itemScope
      itemType="https://schema.org/Organization"
      className="min-h-screen overflow-x-hidden bg-white"
    >
      <meta itemProp="name" content="Vee Clothing Company" />
      <div className="pt-[clamp(104px,12vh,132px)]">
        <PageHeader
          crumb="About"
          title="Not a fashion brand. A quality standard."
          subline="Vee Clothing Company is a Lagos-based bespoke menswear atelier. We build garments for executives and organisations that value quality, fit and long-term value."
        />

        <EditorialSection id="philosophy" heading="Built for ten years, not one season">
          <Reveal className="space-y-5">
            <p>
              We do not follow trends. We do not run seasonal collections, and we do not offer
              end-of-year discounts.
            </p>
            <p>
              We build garments that fit the way they should, hold their shape over years, and
              look right in every serious room.
            </p>
            <p>Every piece is built to be worn for a decade, not a season.</p>
          </Reveal>
        </EditorialSection>

        <EditorialSection id="founder" heading="Started by an engineer" tone="cream">
          <Reveal className="space-y-5">
            <p>
              Vee Clothing Company was founded by{' '}
              <strong itemProp="founder">Adugbo Victory</strong>, who builds blockchain software
              in Lagos.
            </p>
            <p>
              That work allows no shortcuts at the foundation, because every small decision
              affects the entire system. Adugbo Victory brought the same approach to clothing.
            </p>
            <p>
              A suit built with the wrong chest piece will not hold its shape. A jacket cut
              without a proper pattern block will never fit the way it should.
            </p>
          </Reveal>
        </EditorialSection>

        <Section tone="wash" heading="What you are paying for">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {buildDetails.map((detail, index) => (
              <Reveal key={detail.title} className="h-full" delay={index * 80}>
                <div className={cardClasses}>
                  <h3 className="text-xl font-bold text-vee-navy-deep">{detail.title}</h3>
                  <p className="mt-3">{detail.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        <EditorialSection
          id="limited-orders"
          heading="We take a limited number of orders each month"
        >
          <Reveal className="space-y-5">
            <p>
              The limit protects the quality of every piece that leaves the atelier. Every
              commission accepted means another cannot be.
            </p>
            <p>
              Each commission is fitted a minimum of two times and delivered only when it meets
              the standard. We do not take shortcuts because of timelines. The timeline adjusts.
            </p>
          </Reveal>
        </EditorialSection>

        <EditorialSection id="discretion" heading="Your details stay with us" tone="cream">
          <Reveal className="space-y-5">
            <p>
              Your identity, commission details and personal measurements are never shared,
              referenced, or used in marketing without your written consent.
            </p>
            <p>
              Fittings are private and by appointment only, in spaces selected for your comfort.
            </p>
          </Reveal>
        </EditorialSection>

        <Section tone="wash" heading="Who we make for">
          <div className="grid gap-4 lg:grid-cols-2 lg:gap-6">
            <Reveal className="h-full">
              <div className={cardClasses}>
                <h3 className="text-xl font-bold text-vee-navy-deep">You</h3>
                <p className="mt-3">
                  One piece, cut to your measurements. We draft a personal pattern block for you
                  and hold it on file for all future commissions.
                </p>
                <Link href="/services/individual" className={serviceLink}>
                  See individual commissions
                </Link>
              </div>
            </Reveal>
            <Reveal className="h-full" delay={80}>
              <div className={cardClasses}>
                <h3 className="text-xl font-bold text-vee-navy-deep">Your company</h3>
                <p className="mt-3">
                  Uniforms and executive wear that are consistent, well made and properly fitted.
                  We handle everything from the design brief through pattern grading, production
                  and delivery.
                </p>
                <Link href="/services/business" className={serviceLink}>
                  See business services
                </Link>
              </div>
            </Reveal>
          </div>
        </Section>

        <EditorialSection id="lagos" heading="Made in Lagos" tone="cream">
          <Reveal className="space-y-5">
            <p>
              Lagos is not just where Vee Clothing Company operates. It is where the brand was
              tested and shaped.
            </p>
            <p>
              The city is discerning. It rewards quality and exposes shortcuts quickly. Working
              here means being held to that standard every day.
            </p>
          </Reveal>
        </EditorialSection>

        <Section tone="white" heading="Common questions">
          {/* The shared accordion animates its chevron, so stop it for reduced motion here. */}
          <div className="motion-reduce:[&_h3_svg]:transition-none">
            <FaqList entries={faqs} />
          </div>
        </Section>

        <CtaBand
          heading="Commission a piece, or see the collection"
          subline="Tell us what you have in mind on WhatsApp, or browse the pieces already in the shop."
          whatsappHref={VEE_WHATSAPP_CHAT}
          whatsappLabel="Start a commission on WhatsApp"
          analyticsPosition="about-commission"
          secondary={{ href: '/shop', label: 'See the collection' }}
        />
      </div>
    </main>
  );
}

/* FAQ data */
const faqs: FaqEntry[] = [
  {
    id: 'about-what-is-vee',
    question: 'What is Vee Clothing Company?',
    answer:
      'Vee Clothing Company is a Lagos-based bespoke menswear atelier. The brand specialises in fully custom executive suiting, traditional attire, premium casualwear, and corporate uniform procurement for organisations. All garments are built to individual measurements using premium-grade materials and hand-finished construction methods.',
  },
  {
    id: 'about-founder',
    question: 'Who founded Vee Clothing Company?',
    answer:
      'Vee Clothing Company was founded by Adugbo Victory, a Blockchain Developer, DApp Architect, and Growth Strategist based in Lagos, Nigeria. The founder applies the same precision and structural thinking required for digital infrastructure to the construction of high-quality garments.',
  },
  {
    id: 'about-material-sources',
    question: 'Where does Vee Clothing Company source its materials?',
    answer:
      'The atelier sources fabrics globally, focusing on premium grades including Super 150s and Super 180s wools, breathable silk-wool blends, and Egyptian cottons. Every fabric is selected based on two things: how it looks immediately, and how well it performs over years of regular wear.',
  },
  {
    id: 'about-private-commission',
    question: 'What is the Private Commission process?',
    answer:
      "The process starts with a private consultation to understand the client's needs and style context. A full measurement session follows, and a personal pattern block is drafted for the client and stored for future orders. The garment is built, fitted a minimum of two times, and delivered once it meets the required standard.",
  },
  {
    id: 'about-corporate-uniforms',
    question: 'Does Vee Clothing Company make corporate uniforms?',
    answer:
      'Yes. The Corporate Atelier division handles full uniform design, pattern standardisation across body types, production, and delivery for corporations, institutions, and government bodies. The service is run as a brand and procurement partnership, not a standard order-and-deliver arrangement.',
  },
  {
    id: 'about-client-privacy',
    question: 'How does Vee Clothing Company handle client privacy?',
    answer:
      'All client information, including measurements, commission details, and identity, is treated as strictly confidential. No client details are used in marketing or shared with third parties without written consent. All fittings are by appointment only.',
  },
  {
    id: 'about-location',
    question: 'Where is Vee Clothing Company located?',
    answer:
      'Vee Clothing Company is headquartered in Lagos, Nigeria. Clients outside Lagos are accommodated by appointment. Initial enquiries can be made through the website contact form or via WhatsApp at +234 810 303 1020.',
  },
  {
    id: 'about-difference',
    question: 'What makes Vee Clothing Company different from other tailors in Nigeria?',
    answer:
      'The key difference is in the construction method and the material standard. Garments are built using floating canvas chests, hand-stitched finishes, and personal pattern blocks unique to each client. The atelier also caps the number of commissions it accepts each month to protect the quality of every piece it produces.',
  },
];
