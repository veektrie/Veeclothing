import { client } from "@/lib/sanity";
import { correctProductDescriptions } from "@/lib/productCorrections";
import { groq } from "next-sanity";

import Hero, { type FeaturedProduct } from '../components/landingPages/Hero';


import HomepageSections, { type HomepageProduct } from '@/components/redesign/home/HomepageSections';
import BookingForm from '@/components/redesign/home/BookingForm';
import SocialProofRibbon from '@/components/landingPages/SocialProofRibbon';
import Journal from '@/components/landingPages/Journal';
import FAQSection from '@/components/landingPages/FAQ';
import TrustBar from '@/components/TrustBar';

const latestArticlesQuery = groq`*[_type == "blog"] | order(publishedAt desc)[0...3] {
  _id,
  title,
  "slug": slug.current,
  category,
  author,
  publishedAt,
  "imageUrl": image.asset->url,
  "excerpt": array::join(string::split((pt::text(content)), "")[0..160], "") + "...",
  "readTime": string(round(length(pt::text(content)) / 1000) + 1) + " min read"
}`;

const shopPreviewQuery = groq`*[_type == "product"] | order(_createdAt desc)[0...90] {
  _id,
  name,
  "slug": slug.current,
  price,
  tag,
  "cat": category,
  "desc": description,
  "src": image.asset->url,
  sizes,
  colors[]{name, hex}
}`;


export default async function Home() {
  const articles = await client.fetch(latestArticlesQuery);
  const products = correctProductDescriptions(await client.fetch(shopPreviewQuery));

  return (
    <main className="overflow-hidden">
      <Hero featuredProduct={products[0] as FeaturedProduct} />

      {/* Trust bar kept exactly as live, immediately under the hero.
          Victory direction 29 Dec 2026: keep the trust bar. The redesign
          mockups did not cover it properly, so it is not replaced by a
          new trusted-by strip and its brands, logos and marquee stay. */}
      <TrustBar />

      {/* Homepage below the hero, restored from the redesign zip
          (Main.dc.html) 29 Dec 2026: Featured Drop, category rail,
          occasion tabs, craft measurements, steps, uniforms.
          Hero and trust bar untouched. The generic newsletter block
          that was not in the zip is removed from the homepage. */}
      <HomepageSections products={products as HomepageProduct[]} />

      <SocialProofRibbon />

      <FAQSection />

      <BookingForm />

      <Journal articles={articles} />
    </main>
  );
}
