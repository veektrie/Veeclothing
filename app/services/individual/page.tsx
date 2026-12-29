import Button from '@/components/redesign/Button';
import Section from '@/components/redesign/Section';
import {
  FaqList,
  PageHeader,
  ServiceTabs,
  type FaqEntry,
  type Service,
} from '@/components/redesign/PageParts';
import ServicesEnquiryForm from '@/components/redesign/ServicesEnquiryForm';
import {
  FactTiles,
  Reveal,
  SeeEveryQuestion,
  type Fact,
} from '@/components/redesign/ServicesRestore';
import { whatsappUrl } from '@/components/redesign/servicesContact';

const WHATSAPP_FITTING = whatsappUrl('Hello, I would like to book a fitting.');
const WHATSAPP_CHAT = whatsappUrl('Hello, I would like to speak with a tailor.');
const WHATSAPP_COMMISSION = whatsappUrl('Hello, I would like to start a commission.');
const WHATSAPP_WEDDING = whatsappUrl(
  'Hello, I am getting married and would like to plan my wedding fittings.'
);

const stages: Service[] = [
  {
    id: 'initial-chat',
    title: 'Consultation',
    subtitle: 'It starts with a chat',
    image: '/service_initial_chat.png',
    imageAlt: 'Initial consultation with a Vee Clothing tailor',
    items: [
      {
        name: 'Style discovery session',
        description:
          'Our master tailors take time to understand your personal style, wardrobe gaps, lifestyle and professional goals. What you share becomes the foundation of the garment.',
      },
      {
        name: '30-point measurement',
        description:
          'We take 30 measurements, which goes well beyond standard sizing. We record posture, arm curvature and shoulder slope so the garment fits the way you stand and move.',
      },
      {
        name: 'Wardrobe review',
        description:
          'We review your current wardrobe and identify the gaps. Then we plan the pieces that will work together for every occasion.',
      },
      {
        name: 'Style profile',
        description:
          'We write down your style preferences for future commissions, so each new garment is made to your taste, with no guesswork.',
      },
    ],
  },
  {
    id: 'fabric-curation',
    title: 'Fabric',
    subtitle: 'You pick the cloth',
    image: '/service_fabric_curation.png',
    imageAlt: 'Fabric selection for a bespoke commission',
    items: [
      {
        name: 'Fabric library',
        description:
          "Choose from premium textiles sourced from mills across Italy, England and West Africa. Every fabric in the library is checked beforehand for quality, weight and wearability in Nigeria's climate.",
      },
      {
        name: 'Scabal and Loro Piana wools',
        description:
          'We carry an extensive selection of Super 100s to Super 180s wools from houses like Scabal and Loro Piana. These suiting cloths are chosen for their drape, breathability and longevity.',
      },
      {
        name: 'Italian linen and silk blends',
        description:
          'For warm weather, choose from Italian linen, silk-cotton blends and tropical-weight wools. They are cool, breathable and structured, which suits the Nigerian climate.',
      },
      {
        name: 'Local heritage textiles',
        description:
          'Our collection includes premium Aso-Oke, Ankara and hand-woven heritage cloths. They are sourced directly from master weavers and made into contemporary silhouettes.',
      },
    ],
  },
  {
    id: 'precision-fitting',
    title: 'Fitting',
    subtitle: 'You try it before it is finished',
    image: '/service_precision_fitting.png',
    imageAlt: 'Fitting a bespoke garment on a client',
    items: [
      {
        name: 'Basted first fitting',
        description:
          'We build a preliminary canvas garment and fit it on your body. This lets our tailors check the overall shape and make structural adjustments before the final cloth is cut.',
      },
      {
        name: 'Hand-padded canvas construction',
        description:
          'Unlike machine-made suits, our jackets have a hand-padded floating canvas, a layer of interfacing stitched to the chest piece by hand. The jacket moves and breathes with your body and improves with wear.',
      },
      {
        name: 'Shaped to your posture',
        description:
          'We shape every garment to your posture, whether you carry one shoulder higher, have a sway back or hold your head forward. The result follows the natural line of your body.',
      },
      {
        name: 'Final finishing details',
        description:
          'Hand-sewn buttonholes, functioning sleeve buttons, a silk-thread finish on the lapels and monogrammed linings are among the details that complete the garment.',
      },
    ],
  },
  {
    id: 'ready-to-wear',
    title: 'Wear',
    subtitle: 'It arrives ready to wear',
    image: '/service_ready_to_wear.png',
    imageAlt: 'A finished Vee Clothing commission ready to wear',
    items: [
      {
        name: 'Delivery or collection',
        description:
          'Your finished piece comes in our signature navy garment box, wrapped in acid-free tissue. We schedule a private delivery or a studio collection appointment at your convenience.',
      },
      {
        name: '3-year maintenance',
        description:
          'Every commission includes free maintenance for the first three years. We re-press, re-line and adjust your garments as your body and lifestyle change.',
      },
      {
        name: 'Priority for returning clients',
        description:
          'Returning clients receive priority scheduling, preferred fabric access, faster turnaround and invitations to new collection previews.',
      },
      {
        name: 'Your details on file',
        description:
          'We keep a complete record of your measurements, fabric preferences and style details. You can order a new garment with a message, without repeating the consultation.',
      },
    ],
  },
];

const facts: Fact[] = [
  { title: 'How long it takes', text: '10 working days or more.' },
  {
    title: 'In a hurry',
    text: '5 to 7 working days when the workshop has room, for an express fee.',
  },
  {
    title: 'Fittings',
    text: 'Two for your first piece. Often one after that, because we keep your pattern.',
  },
  {
    title: 'After delivery',
    lead: '3-year maintenance:',
    text: '3 years of free fit changes, repairs and pressing.',
  },
  {
    title: 'Outside Lagos',
    text: 'Our tailors travel to Abuja and Asaba. Abroad, we measure you by video call.',
  },
];

const comparison = [
  {
    label: 'Inside',
    vee: 'Horsehair canvas, stitched by hand',
    glued: 'Stiffener glued to the cloth',
  },
  { label: 'In the heat', vee: 'Breathes', glued: 'Traps heat' },
  { label: 'Over time', vee: 'Moulds to your body', glued: 'Can bubble and stiffen' },
];

const faqs: FaqEntry[] = [
  {
    id: 'individual-faq-what-you-make',
    question: 'What can you make for me?',
    answer:
      'Two- and three-piece suits, tuxedos, kaftans, agbada, safari jackets, overcoats, trousers and shirts.',
  },
  {
    id: 'individual-faq-own-fabric',
    question: 'Can I bring my own fabric?',
    answer:
      'Yes. We accept good quality cloth such as aso-oke, lace or imported wool once a tailor has checked it.',
  },
  {
    id: 'individual-faq-feel-fabric',
    question: 'Can I feel the fabric first?',
    answer:
      'Yes. Your tailor brings the fabric books to the consultation, so you can feel the weight and see how it hangs.',
  },
  {
    id: 'individual-faq-walk-in',
    question: 'Can I just walk in?',
    answer: 'No. Every consultation is by appointment. Book here or on WhatsApp.',
  },
];

const cell = 'px-4 py-4 align-top text-base leading-relaxed sm:px-6';

export default function IndividualServicesPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-white">
      <div className="pt-[clamp(104px,12vh,132px)]">
        <PageHeader
          crumb="Individual"
          title="Made for you, and only you"
          subline="From the first conversation to the day you wear it, one tailor's team builds the piece around you."
        >
          <div className="flex flex-wrap gap-3">
            <Button
              href={WHATSAPP_FITTING}
              external
              variant="accent"
              data-analytics-position="individual-header"
            >
              Book a fitting
            </Button>
            <Button
              href={WHATSAPP_CHAT}
              external
              variant="inverse"
              className="dark:border dark:border-vee-line dark:text-white"
              data-analytics-position="individual-header-chat"
            >
              Chat on WhatsApp
            </Button>
          </div>
        </PageHeader>

        <Section
          tone="white"
          heading="How a commission works"
          subline="Choose a stage to see exactly what we do at that point."
        >
          <ServiceTabs services={stages} label="Stages of a commission" />
          <div className="mt-8">
            <Button
              href={WHATSAPP_COMMISSION}
              external
              data-analytics-position="individual-commission"
            >
              Start your commission
            </Button>
          </div>
        </Section>

        <Section tone="cream" heading="Time, fittings and care">
          <FactTiles facts={facts} />
        </Section>

        <Section tone="white" heading="Stitched inside, never glued">
          <Reveal>
            <div
              role="region"
              aria-label="Jacket comparison table"
              tabIndex={0}
              className="overflow-x-auto rounded-vee border border-vee-line-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-navy dark:border-white/10 dark:focus-visible:ring-vee-line"
            >
              <table className="w-full min-w-[640px] table-fixed border-collapse text-left">
                <caption className="sr-only">
                  How a Vee jacket compares with a glued jacket
                </caption>
                <thead>
                  <tr className="bg-vee-navy-deep text-white">
                    <th scope="col" className={`w-1/4 font-semibold ${cell}`}>
                      Compare
                    </th>
                    <th scope="col" className={`font-semibold ${cell}`}>
                      A Vee jacket
                    </th>
                    <th scope="col" className={`font-semibold ${cell}`}>
                      A glued jacket
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-vee-line-soft dark:divide-white/10">
                  {comparison.map((row) => (
                    <tr key={row.label}>
                      <th
                        scope="row"
                        className={`font-semibold text-vee-charcoal dark:text-white ${cell}`}
                      >
                        {row.label}
                      </th>
                      <td
                        className={`bg-vee-wash-soft font-semibold text-vee-navy-deep dark:bg-white/5 dark:text-white ${cell}`}
                      >
                        {row.vee}
                      </td>
                      <td className={`text-vee-slate-700 dark:text-vee-line ${cell}`}>
                        {row.glued}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </Section>

        <Section
          tone="navy"
          heading="Getting married?"
          subline="We dress the groom for the traditional and the white wedding, and match groomsmen parties from 3 to more than 15."
        >
          <p className="max-w-2xl text-lg font-semibold leading-relaxed text-white">
            Book 6 to 8 weeks ahead so nobody rushes a fitting.
          </p>
          <div className="mt-6">
            <Button
              href={WHATSAPP_WEDDING}
              external
              variant="inverse"
              className="dark:border dark:border-vee-line dark:text-white"
              data-analytics-position="individual-wedding"
            >
              Plan your wedding fittings
            </Button>
          </div>
        </Section>

        <Section tone="white" heading="Asked before booking">
          <FaqList entries={faqs} />
          <SeeEveryQuestion />
        </Section>

        <Section
          tone="cream"
          heading="Start with a conversation"
          subline="Tell us what you need it for. We reply within 24 hours."
        >
          <ServicesEnquiryForm kind="individual" />
        </Section>
      </div>
    </main>
  );
}
