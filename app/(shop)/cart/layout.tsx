import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Your Bag | Vee Clothing Company',
  alternates: { canonical: 'https://www.veeclothingcompany.com/cart' },
  robots: { index: false },
};

export default function CartLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
