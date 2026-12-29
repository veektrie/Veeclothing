import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Company Uniforms, Executive Wear and Gifts | Vee Clothing Company',
  description:
    'Uniforms, executive wear and gifts for companies in Lagos, Abuja and across Nigeria. You approve a finished sample before we make the rest.',
  keywords: [
    'corporate uniforms Lagos',
    'company uniforms Nigeria',
    'B2B uniform procurement',
    'corporate uniform manufacturing Nigeria',
    'executive wear Lagos',
    'corporate gifts Nigeria',
    'Vee Clothing Company B2B',
  ],
  openGraph: {
    title: 'Your Team, Dressed Like One | Vee Clothing Company',
    description:
      'Uniforms, executive wear and gifts for companies in Lagos, Abuja and across Nigeria.',
    url: 'https://www.veeclothingcompany.com/services/business',
    siteName: 'Vee Clothing Company',
    locale: 'en_NG',
    type: 'website',
  },
  alternates: {
    canonical: 'https://www.veeclothingcompany.com/services/business',
  },
};

export default function BusinessLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
