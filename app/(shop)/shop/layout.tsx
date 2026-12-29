import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'The Collection | Vee Clothing Company',
  description: 'Shop suits, kaftans, agbadas, shirts and essentials from Vee Clothing Company, or start a commission for a piece made to your measurements.',
  keywords: ['bespoke suits Lagos', 'buy kaftan Nigeria', 'corporate uniforms shop', 'executive menswear Lagos', 'agbada bespoke Nigeria'],
  alternates: {
    canonical: '/shop',
  },
};

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
