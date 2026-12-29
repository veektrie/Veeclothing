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

const WHATSAPP_COMMISSION =
  'https://wa.me/2348103031020?text=Hello%2C%20I%27d%20like%20to%20speak%20with%20a%20tailor%20about%20a%20commission.';

const services: Service[] = [
  {
    id: 'initial-chat',
    title: 'Initial Consultation',
    subtitle: 'Your commission begins with a conversation.',
    image: '/service_initial_chat.png',
    imageAlt: 'Initial consultation with a Vee Clothing tailor',
    items: [
      {
        name: 'Style discovery session',
        description:
          'Our master tailors take time to understand your personal style, wardrobe gaps, lifestyle and professional goals. What you share becomes the foundation of the garment.',
      },
      {
        name: '30-point measurement protocol',
        description:
          'Our 30-point measurement system goes well beyond standard sizing. We record posture, arm curvature and shoulder slope so the fit is anatomically precise.',
      },
      {
        name: 'Wardrobe strategy audit',
        description:
          'We review your current wardrobe and identify the gaps. Then we create a personal commission plan that builds a cohesive, versatile wardrobe for every occasion.',
      },
      {
        name: 'Style profile creation',
        description:
          'We document your style profile for future commissions, so each new garment is made consistently to your evolving taste, with no guesswork.',
      },
    ],
  },
  {
    id: 'fabric-curation',
    title: 'Fabric Curation',
    subtitle: 'Every good garment starts with its fabric.',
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
    title: 'Precision Fitting',
    subtitle: 'The garment is shaped to your body, not to a size chart.',
    image: '/service_precision_fitting.png',
    imageAlt: 'Fitting a bespoke garment on a client',
    items: [
      {
        name: 'Basted first fitting',
        description:
          'We build a preliminary canvas garment and fit it on your body. This lets our tailors assess the overall silhouette and make structural adjustments before the final cloth is cut.',
      },
      {
        name: 'Hand-padded canvas construction',
        description:
          'Unlike machine-made suits, our jackets have a hand-padded floating canvas, a layer of interfacing stitched to the chest piece by hand. The jacket moves and breathes with your body and improves with wear.',
      },
      {
        name: 'Silhouette shaping',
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
    title: 'Ready to Wear',
    subtitle: 'Your finished piece, and the care that comes after it.',
    image: '/service_ready_to_wear.png',
    imageAlt: 'A finished Vee Clothing commission ready to wear',
    items: [
      {
        name: 'Delivery or collection',
        description:
          'Your completed commission is presented in our signature navy garment box, wrapped in acid-free tissue. We schedule a private delivery or a studio collection appointment at your convenience.',
      },
      {
        name: '3-year maintenance programme',
        description:
          'Every commission includes complimentary maintenance for the first three years. We re-press, re-line and adjust your garments as your body and lifestyle change.',
      },
      {
        name: 'Priority commission status',
        description:
          'Returning clients receive priority scheduling, preferred fabric access, faster turnaround and exclusive invitations to new collection previews.',
      },
      {
        name: 'Style continuity record',
        description:
          'We keep a complete record of your measurements, fabric preferences and style specifications. You can order a new garment with a message, without repeating the consultation.',
      },
    ],
  },
];

const faqs = FAQ_DATA.filter((item) => item.category === 'bespoke').map((item) => ({
  id: item.id,
  question: item.question,
  answer: item.shortAnswer,
  points: item.detailedAnswer,
}));

export default function IndividualServicesPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-white">
      <div className="pt-[clamp(104px,12vh,132px)]">
        <PageHeader
          crumb="Individual commissions"
          title="Individual commissions"
          subline="Fully bespoke clothing, designed around you from the first consultation to the day you wear it."
        >
          <Button
            href={WHATSAPP_COMMISSION}
            external
            variant="accent"
            data-analytics-position="individual-header"
          >
            Talk to a tailor on WhatsApp
          </Button>
        </PageHeader>

        <Section
          tone="white"
          heading="What a commission includes"
          subline="Choose a stage to see exactly what we do at that point."
        >
          <ServiceTabs services={services} label="Stages of an individual commission" />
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

        <EditorialSection
          id="thesis"
          tone="cream"
          heading="Personal infrastructure, engineered for the individual"
        >
          <p>
            A suit is more than a garment. It is a calculated advantage. For the modern
            executive, clothing works as personal infrastructure: the boundary between the
            individual and the high-stakes environments they move through. When a leader
            enters a boardroom, the cut of the lapel, the structure of the shoulder and the
            break of the trouser communicate competence before a word is said.
          </p>
          <p>
            The Private Commission by Vee Clothing Company is for people who understand the
            psychology of presence. We do not manufacture clothes for occasions. We engineer
            tools for commanding authority. Treating a suit as a high-performance system
            removes friction from professional interactions and gives our clients immediate
            visual leverage.
          </p>
          <h3 className="pt-2 text-lg font-bold text-vee-navy-deep">
            The architecture of the silhouette
          </h3>
          <p>
            We treat tailoring as a precise structural science. During the measurement
            protocol we record shoulder pitch, spinal curvature and natural movement. We then
            draft a unique pattern block for every client and build the jacket on a
            hand-stitched floating canvas that breathes, moves and gradually moulds to the
            wearer.
          </p>
        </EditorialSection>

        <Section
          tone="white"
          heading="Questions about bespoke commissions"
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
          heading="Start with a conversation"
          subline="Tell us the piece you have in mind and a tailor will talk it through with you on WhatsApp."
          whatsappHref={WHATSAPP_COMMISSION}
          whatsappLabel="Message a tailor on WhatsApp"
          analyticsPosition="individual-final"
        />
      </div>
    </main>
  );
}
