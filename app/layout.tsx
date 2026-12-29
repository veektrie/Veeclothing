import Header from "@/components/redesign/Header";
import Footer from "@/components/redesign/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import GSAPInitializer from "@/components/GSAPInitializer";
import CartDrawer from "@/components/CartDrawer";
import QuickViewModal from "@/components/QuickViewModal";
import CustomCursor from "@/components/CustomCursor";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import ExitIntentPopup from "@/components/ExitIntentPopup";
import AnalyticsEvents from "@/components/AnalyticsEvents";
import { Inter } from 'next/font/google';
import "./globals.css";
import type { Metadata } from 'next';
import Script from 'next/script';
import { Toaster } from "react-hot-toast";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.veeclothingcompany.com"),
  title: "Bespoke Mens Tailor",
  description:
    "Vee Clothing Company — High-quality custom tailoring and business uniforms in Lagos. We make custom suits, African menswear, and corporate clothes with expert care.",
  keywords: [
    "bespoke tailoring Lagos",
    "custom tailored suits Nigeria",
    "corporate uniforms Lagos",
    "luxury menswear Africa",
    "premium bespoke menswear Nigeria",
    "executive wardrobe Lagos",
    "artisan tailoring Africa",
    "corporate branding apparel Nigeria",
    "corporate branding",
  ],
  alternates: {
    canonical: "https://www.veeclothingcompany.com",
  },
  openGraph: {
    title: "Vee Clothing Company | Bespoke Tailoring & Corporate Uniforms Lagos",
    description:
      "High-quality custom tailoring and business uniforms from Lagos, Nigeria. World-class quality with local style.",
    url: "https://www.veeclothingcompany.com",
    siteName: "Vee Clothing Company",
    locale: "en_NG",
    type: "website",
    images: [
      {
        url: "/kaftan07.jpeg",
        width: 1200,
        height: 630,
        alt: "Vee Clothing Company",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  twitter: {
    card: 'summary_large_image',
    title: "Vee Clothing Company | Bespoke Tailoring & Corporate Uniforms Lagos",
    description: "High-quality custom tailoring and business uniforms from Lagos, Nigeria. World-class quality with local style.",
    images: ['/kaftan07.jpeg'],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/VCC-black.png",
  },
  manifest: "/manifest.json",
};

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#1A5276',
};


import ThemeProvider from "@/components/ThemeProvider";

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={inter.variable}>
      <head>
        {/* Anti-FOUC: Apply theme class before first paint */}
        <script dangerouslySetInnerHTML={{
          __html: `
            try {
              var stored = JSON.parse(localStorage.getItem('theme-storage') || '{}');
              var theme = stored.state && stored.state.theme;
              if (!theme || theme === 'system') {
                theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
              }
              document.documentElement.classList.add(theme);
            } catch(e) {}
          `
        }} />
        {/* — SAB LocalBusiness Schema: Tailor (No Physical Address, Area Served) — */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": ["Tailor", "Organization"],
            "name": "Vee Clothing Company",
            "url": "https://www.veeclothingcompany.com",
            "logo": "https://www.veeclothingcompany.com/VCC-white.png",
            "description": "Premium bespoke tailoring house and corporate uniform engineering firm serving Lagos, Abuja, and Asaba.",
            "telephone": "+2348103031020",
            "priceRange": "₦₦₦",
            "areaServed": [
              { "@type": "City", "name": "Lagos", "sameAs": "https://en.wikipedia.org/wiki/Lagos" },
              { "@type": "City", "name": "Abuja", "sameAs": "https://en.wikipedia.org/wiki/Abuja" },
              { "@type": "City", "name": "Asaba", "sameAs": "https://en.wikipedia.org/wiki/Asaba,_Delta" }
            ],
            "hasOfferCatalog": {
              "@type": "OfferCatalog",
              "name": "Tailoring Services",
              "itemListElement": [
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Bespoke Suit Tailoring" } },
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Corporate Uniform Engineering" } },
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Traditional Native Wear (Agbada, Kaftan)" } }
              ]
            },
            "contactPoint": { "@type": "ContactPoint", "telephone": "+2348103031020", "contactType": "Customer Service", "availableLanguage": "English" },
            "sameAs": [
              "https://instagram.com/veeclothingcompany",
              "https://facebook.com/veeclothingcompany",
              "https://wa.me/2348103031020"
            ]
          })
        }} />

        {/* — Service Schema: Corporate Branding (B2B) — */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "serviceType": "Corporate Uniform Engineering",
            "name": "Corporate Identity & Uniform Engineering",
            "description": "Precision-branded corporate uniforms, executive wardrobe curation, and branded gifting solutions for organisations across Nigeria. Minimum order: 5 units. Up to 500+ units. On-site fittings available in Lagos and Abuja.",
            "provider": { "@type": "Organization", "name": "Vee Clothing Company", "url": "https://www.veeclothingcompany.com" },
            "areaServed": { "@type": "Place", "name": "Nigeria" },
            "audience": { "@type": "BusinessAudience", "name": "Corporate clients, HR departments, and brand managers" },
            "offers": { "@type": "Offer", "priceCurrency": "NGN", "availability": "https://schema.org/InStock", "priceRange": "₦₦₦" },
            "url": "https://www.veeclothingcompany.com/#corporate"
          })
        }} />

        {/* — Service Schema: Bespoke Tailoring (B2C) — */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "serviceType": "Bespoke Tailoring",
            "name": "Bespoke Tailoring — The Private Commission",
            "description": "Made-to-measure bespoke suits, kaftans, and agbada for discerning individuals in Lagos and across Nigeria. Private consultation, minimum two fittings, premium global and local fabrics. Turnaround: minimum 10 working days.",
            "provider": { "@type": "Organization", "name": "Vee Clothing Company", "url": "https://www.veeclothingcompany.com" },
            "areaServed": [{ "@type": "Place", "name": "Lagos, Nigeria" }, { "@type": "Place", "name": "Abuja, Nigeria" }],
            "audience": { "@type": "Audience", "name": "Individual clients, executives, and high-net-worth individuals" },
            "offers": { "@type": "Offer", "priceCurrency": "NGN", "availability": "https://schema.org/InStock", "priceRange": "₦₦₦₦" },
            "url": "https://www.veeclothingcompany.com/#bespoke"
          })
        }} />

        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-BJ0RRN35YS"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-BJ0RRN35YS');
          `}
        </Script>
        {/* Clarity tracking code for https://www.veeclothingcompany.com/ */}
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i+"?ref=bwt";
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "yfjetohz4s");
          `}
        </Script>
      </head>
      <body className="relative bg-white dark:bg-charcoal text-[#1C1C1E] dark:text-off-white transition-colors duration-500">
        <ThemeProvider>
          <AnalyticsEvents />
          <GSAPInitializer />
          <SmoothScroll>
          <Toaster
            position="bottom-center"
            toastOptions={{
              style: {
                background: '#1A5276',
                color: '#fff',
                border: '1px solid rgba(255,255,255,0.1)',
                fontSize: '11px',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                fontFamily: 'Inter, sans-serif',
                fontWeight: 700,
                borderRadius: '12px',
                padding: '16px 24px',
              },
            }}
          />
          <Header />
          <CustomCursor />
          <CartDrawer />
          <QuickViewModal />
          {children}
          <Footer />
          <WhatsAppFloat />
        </SmoothScroll>
        <ExitIntentPopup />
        </ThemeProvider>
      </body>
    </html>
  );
}
