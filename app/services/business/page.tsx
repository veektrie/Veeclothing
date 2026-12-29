import Image from 'next/image';
import Button from '@/components/redesign/Button';
import Section from '@/components/redesign/Section';
import { FaqList, PageHeader, type FaqEntry } from '@/components/redesign/PageParts';
import ServicesEnquiryForm from '@/components/redesign/ServicesEnquiryForm';
import {
  FactTiles,
  LiftCard,
  Reveal,
  SeeEveryQuestion,
  TeamSizeSlider,
  type Fact,
} from '@/components/redesign/ServicesRestore';
import { whatsappUrl } from '@/components/redesign/servicesContact';

const FORM_ID = 'tell-us-about-your-team';

const WHATSAPP_CHAT = whatsappUrl('Hello, I would like to discuss clothing for my organisation.');
const WHATSAPP_PARTNER = whatsappUrl(
  'Hello, I would like to partner with Vee Clothing for my organisation.'
);

const services = [
  {
    title: 'Custom uniforms',
    line: 'Matched to your brand colours, batch after batch.',
    image: '/service_custom_uniforms.png',
    imageAlt: 'Custom corporate uniforms by Vee Clothing',
    specs: [
      'Pantone-matched fabric',
      'Embroidered logos',
      'Hard-wearing cloth that moves with you',
    ],
  },
  {
    title: 'Executive wear',
    line: 'Suits for the people who represent you in the room.',
    image: '/service_executive_wear.png',
    imageAlt: 'Executive tailoring by Vee Clothing',
    specs: ['Super 150s wool and silk', 'Hand-stitched canvas', 'Personal style consultations'],
  },
  {
    title: 'Business gifts',
    line: 'Monogrammed ties, pocket squares, shirts and cufflinks, boxed in navy.',
    image: '/service_business_gifts.png',
    imageAlt: 'Business gifts by Vee Clothing',
    specs: ['Curated gift sets', 'Branded packaging', 'Bulk orders'],
  },
  {
    title: 'Identity strategy',
    line: 'We look at how your people dress today, then plan what to change.',
    image: '/service_identity_strategy.png',
    imageAlt: 'Identity strategy for a corporate team',
    specs: ['Visual brand review', 'Wardrobe management', 'Ongoing styling support'],
  },
];

const industries = ['Banks and finance', 'Hospitality', 'Energy firms', 'Tech and media'];

const steps = [
  {
    title: 'Agree the design',
    line: 'We work through your colours, your culture and the jobs people do.',
  },
  {
    title: 'Check the sample',
    line: 'A finished garment arrives in 3 to 5 working days for you to wear, wash and approve.',
  },
  {
    title: 'Make and deliver',
    line: "10 to 15 working days after sign-off. Each garment is bagged with the person's name and branch.",
  },
];

const financeFacts: Fact[] = [
  { title: 'Payment', text: '70% when you approve the sample, 30% on delivery.' },
  { title: 'Paperwork', text: 'Proforma and VAT invoices, with a service agreement.' },
  { title: 'Yearly contracts', text: 'Quarterly billing can be agreed.' },
  {
    title: 'New joiners',
    text: 'We keep your patterns and colours on file, so you can order one uniform at a time.',
  },
];

const faqs: FaqEntry[] = [
  {
    id: 'business-faq-improve-uniform',
    question: 'We already have a uniform. Can you improve it?',
    answer:
      'Yes. Send us one. We check the seams, cloth and fit, then keep the look and improve how it wears.',
  },
  {
    id: 'business-faq-several-states',
    question: 'Our staff are in several states. How do you size them?',
    answer:
      'We send measuring instructions and sample sizes to each branch, then deliver nationwide.',
  },
  {
    id: 'business-faq-daily-fabrics',
    question: 'Which fabrics last in daily use?',
    answer:
      'Poly-wool twill for frontline teams, because it resists creases and handles frequent washing. Fine wool suits executives better.',
  },
  {
    id: 'business-faq-industry',
    question: 'Do you design for our industry?',
    answer:
      'We already work with banking, hospitality, energy and tech dress codes, and adapt the cut and cloth to each.',
  },
];

export default function BusinessServicesPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-white">
      <div className="pt-[clamp(104px,12vh,132px)]">
        <PageHeader
          crumb="Business"
          title="Your team, dressed like one"
          subline="Uniforms, executive wear and gifts for companies in Lagos, Abuja and across Nigeria."
        >
          <div className="flex flex-wrap gap-3">
            <Button href={`#${FORM_ID}`} variant="accent">
              Plan your order
            </Button>
            <Button
              href={WHATSAPP_CHAT}
              external
              variant="inverse"
              className="dark:border dark:border-vee-line dark:text-white"
              data-analytics-position="business-header"
            >
              Chat on WhatsApp
            </Button>
          </div>
        </PageHeader>

        <Section
          tone="cream"
          heading="How big is your team?"
          subline="Slide the tape to see how we would handle your order."
        >
          <TeamSizeSlider />
        </Section>

        <Section tone="white" heading="What we make for companies">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {services.map((service, i) => (
              <Reveal as="li" key={service.title} delay={i * 70}>
                <LiftCard className="overflow-hidden">
                  <div className="relative aspect-[4/3] bg-vee-wash dark:bg-white/5">
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="px-5 py-5">
                    <h3 className="text-lg font-bold text-vee-navy-deep">{service.title}</h3>
                    <p className="mt-2 text-base leading-relaxed text-vee-slate-700">
                      {service.line}
                    </p>
                    <ul className="mt-4 list-disc space-y-1.5 border-t border-vee-line-soft pl-5 pt-4 text-sm leading-relaxed text-vee-slate-700 dark:border-white/10 dark:text-vee-line">
                      {service.specs.map((spec) => (
                        <li key={spec}>{spec}</li>
                      ))}
                    </ul>
                  </div>
                </LiftCard>
              </Reveal>
            ))}
          </ul>
          <div className="mt-8">
            <Button href={WHATSAPP_PARTNER} external data-analytics-position="business-partner">
              Partner with us on WhatsApp
            </Button>
          </div>

          <h3 className="mt-10 text-xl font-bold text-vee-charcoal">Industries we serve</h3>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 border-y border-vee-line-soft py-2 dark:border-white/10 lg:grid-cols-4">
            {industries.map((industry) => (
              <li
                key={industry}
                className="py-3 text-base font-semibold text-vee-slate-700 dark:text-vee-line"
              >
                {industry}
              </li>
            ))}
          </ul>
        </Section>

        <Section tone="navy" heading="You approve a sample before we make the rest">
          <ol className="grid gap-8 lg:grid-cols-3 lg:gap-6">
            {steps.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 100}>
                <div className="flex items-center gap-4" aria-hidden="true">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-vee border border-vee-line text-base font-bold text-white">
                    {i + 1}
                  </span>
                  <span className="h-px flex-1 bg-white/30" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-white">{step.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-vee-line">{step.line}</p>
              </Reveal>
            ))}
          </ol>
        </Section>

        <Section tone="white" heading="For your finance team">
          <FactTiles facts={financeFacts} />
        </Section>

        <Section tone="wash" heading="Asked by HR and procurement">
          <FaqList entries={faqs} />
          <SeeEveryQuestion />
        </Section>

        <Section
          id={FORM_ID}
          tone="cream"
          className="scroll-mt-24"
          heading="Tell us about your team"
          subline="A real person replies within 24 hours."
        >
          <ServicesEnquiryForm kind="business" />
        </Section>
      </div>
    </main>
  );
}
