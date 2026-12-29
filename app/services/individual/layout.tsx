import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Made for You, and Only You | Bespoke Tailoring in Lagos | Vee Clothing Company',
  description:
    'Bespoke suits, kaftans and agbada made around you in Lagos. Two fittings for your first piece, 10 working days or more, and 3-year maintenance after delivery.',
  keywords: [
    'bespoke suits Lagos',
    'custom tailoring Nigeria',
    'bespoke kaftan and agbada',
    'wedding suits Lagos',
    'executive menswear',
    'Adugbo Victory',
    'premium suits Lagos',
    'Vee Clothing Company bespoke',
  ],
  openGraph: {
    title: 'Made for You, and Only You | Vee Clothing Company',
    description:
      "From the first conversation to the day you wear it, one tailor's team builds the piece around you.",
    url: 'https://www.veeclothingcompany.com/services/individual',
    siteName: 'Vee Clothing Company',
    locale: 'en_NG',
    type: 'website',
  },
  alternates: {
    canonical: 'https://www.veeclothingcompany.com/services/individual',
  },
};

export default function IndividualLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
