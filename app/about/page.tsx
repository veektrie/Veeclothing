import type { Metadata } from 'next';
import Link from 'next/link';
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

        <EditorialSection id="philosophy" heading="The philosophy">
          <p>
            Vee Clothing Company does not follow trends. It does not run seasonal collections
            and it does not offer end-of-year discounts. What it does, with care and without
            shortcuts, is build garments that last. Garments that fit the way they should, hold
            their shape over years, and look right in every serious room.
          </p>
          <p>
            The brand is based in Lagos, Nigeria, and was built on one clear idea: that the
            clothes a professional wears are not a running expense. They are an asset. Every
            piece made at Vee Clothing Company is built to be worn for a decade, not a season.
          </p>
          <p>
            The brand calls this approach <strong>Sartorial Engineering</strong>. Think of it
            like building something that needs to last. An architect does not guess at materials
            or skip structural checks. Neither does Vee Clothing Company. Every decision made at
            the start of the process, from the grade of the fabric to the construction of the
            chest piece, determines the quality of what a client carries with them for years.
          </p>
          <p>
            This is the opposite of fast fashion. Fast fashion is built to be replaced. Vee
            Clothing Company builds pieces that are meant to stay.
          </p>
        </EditorialSection>

        <EditorialSection id="founder" heading="The founder" tone="cream">
          <p>
            Vee Clothing Company was founded by{' '}
            <strong itemProp="founder">Adugbo Victory</strong>, a Blockchain Developer,
            Decentralised Application (DApp) Architect, and Growth Strategist based in Lagos.
          </p>
          <p>
            The background matters. Building secure digital infrastructure requires a specific
            mindset: no acceptable failures, no shortcuts at the foundation, and a clear
            understanding that every small decision affects the entire system. Adugbo Victory
            brought that same approach to clothing.
          </p>
          <p>
            A suit built with the wrong chest piece will not hold its shape. A jacket cut
            without a proper pattern block will never fit the way it should. Just as a poorly
            written smart contract will fail under pressure, a poorly built garment will not
            perform when it counts. The discipline is the same. Only the materials are
            different.
          </p>
          <p>
            The result is a brand that treats every garment as a system: something with
            interconnected parts, each one responsible for the performance of the whole.
          </p>
        </EditorialSection>

        <EditorialSection id="materials" heading="Materials and craftsmanship">
          <p>
            Vee Clothing Company selects its fabrics the way a fund manager selects assets:
            based on quality, performance, and long-term value.
          </p>
          <p>
            The suiting range is built primarily on{' '}
            <strong>Super 150s and Super 180s wools</strong>, sourced from globally recognised
            mills. These fabrics are chosen for their fine weave, natural drape, and ability to
            hold their structure through years of regular wear. For warmer commissions, the
            atelier works with breathable silk-wool blends and premium Egyptian cottons,
            selected based on weight, construction, and how the fabric performs in Lagos
            conditions.
          </p>
          <p>
            Construction standards are non-negotiable. Every jacket is built with a{' '}
            <strong>floating canvas chest</strong>, hand-stitched rather than fused with heat
            adhesive. This allows the garment to breathe, move, and gradually shape itself to
            the client over time. It is the difference between a jacket that looks good on the
            first wear and one that looks better on the fiftieth.
          </p>
          <p>
            All commissions are hand-finished. Lapels are pick-stitched. Buttonholes are cut and
            sewn by hand. Sleeve buttons function correctly. These are details that most people
            will not consciously notice. But people who know, will notice. And so will the
            client, every time they put the jacket on.
          </p>
        </EditorialSection>

        <Section tone="wash" heading="The two services">
          <div className="grid gap-4 lg:grid-cols-2 lg:gap-6">
            <div className="flex flex-col gap-4 rounded-vee border border-vee-line-soft bg-white px-5 py-6 text-base leading-relaxed text-vee-slate-700 dark:border-white/10 sm:px-6">
              <h3 className="text-xl font-bold text-vee-navy-deep">The Private Commission</h3>
              <p>
                The Private Commission is for individual executives, founders, and professionals
                who want clothing built specifically for them. The process starts with a private
                consultation to understand the client&apos;s context, style, and requirements. A
                full measurement session follows, from which a personal pattern block is
                drafted. That block belongs to the client and is held on file for all future
                commissions.
              </p>
              <p>
                The garment is then built, fitted a minimum of two times, and delivered only
                when it meets the standard. No shortcuts are taken because of timelines. The
                timeline adjusts.
              </p>
              <Link href="/services/individual" className={serviceLink}>
                See individual commissions
              </Link>
            </div>
            <div className="flex flex-col gap-4 rounded-vee border border-vee-line-soft bg-white px-5 py-6 text-base leading-relaxed text-vee-slate-700 dark:border-white/10 sm:px-6">
              <h3 className="text-xl font-bold text-vee-navy-deep">The Corporate Atelier</h3>
              <p>
                The Corporate Atelier serves organisations that need consistent, well-built
                uniform attire at scale. This includes financial institutions, hospitality
                groups, corporate offices, and public bodies.
              </p>
              <p>
                Vee Clothing Company does not treat this as a bulk order service. It treats it
                as a brand exercise. When a workforce presents with coherent, well-made,
                properly fitted attire, the organisation communicates something that a marketing
                budget cannot buy: an internal standard that is visible before anyone speaks.
              </p>
              <p>
                The Corporate Atelier handles everything from the initial design brief through
                pattern grading, production, and delivery. It operates as a full procurement
                partner, not just a supplier.
              </p>
              <Link href="/services/business" className={serviceLink}>
                See business services
              </Link>
            </div>
          </div>
        </Section>

        <EditorialSection id="discretion" heading="A private practice">
          <p>
            Vee Clothing Company takes on a limited number of commissions each month. This is
            not a marketing position. It is an operational boundary set to protect the quality
            of every piece that leaves the atelier. Every commission accepted means another
            cannot be. The limit exists because the standard requires it.
          </p>
          <p>
            All client relationships are governed by strict confidentiality. Client identities,
            commission details, and personal measurements are never shared, referenced, or used
            in marketing without written consent. Fittings are by appointment only, in spaces
            selected for the client&apos;s comfort and privacy.
          </p>
          <p>
            A number of Vee Clothing Company clients are public figures and senior executives.
            They choose this atelier in part because discretion is treated here as a
            professional standard, not a courtesy.
          </p>
        </EditorialSection>

        <EditorialSection id="lagos" heading="Why Lagos" tone="cream">
          <p>
            Lagos is not just where Vee Clothing Company operates. It is where the brand was
            tested and shaped.
          </p>
          <p>
            Lagos is one of the most commercially active cities in Africa. It is home to
            professionals who operate at the highest levels of finance, law, government, and
            business. The city is discerning. It rewards quality and exposes shortcuts quickly.
            Building a luxury atelier in Lagos means being held to that standard every day.
          </p>
          <p>
            Vee Clothing Company is a Lagos institution because Lagos does not accept
            approximations. Neither does the brand.
          </p>
        </EditorialSection>

        <Section tone="white" heading="Common questions">
          <FaqList entries={faqs} />
        </Section>

        <CtaBand
          heading="Commission a piece, or see the collection"
          subline="Tell us what you have in mind on WhatsApp, or browse the pieces already in the shop."
          whatsappHref={VEE_WHATSAPP_CHAT}
          whatsappLabel="Start a commission on WhatsApp"
          analyticsPosition="about-commission"
          secondary={{ href: '/shop', label: 'View pieces' }}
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
