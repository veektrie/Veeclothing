import { client } from "@/lib/sanity";
import { groq } from "next-sanity";
import ShopClient from "./ShopClient";
import { Suspense } from "react";
import { correctProductDescriptions } from "@/lib/productCorrections";

// Fetch products and format the data to match what your UI expects
const shopQuery = groq`*[_type == "product"] | order(_createdAt desc) {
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

export const metadata = {
  title: "The Collection | Vee Clothing Company",
  description: "Browse the Vee Clothing Company collection. See the price, sizes and colours for each piece, and message us on WhatsApp about a commission.",
  alternates: {
    canonical: '/shop',
  },
};

export const revalidate = 60; // Optional: Revalidate cache every 60 seconds

export default async function ShopPage() {
  const products = correctProductDescriptions(await client.fetch(shopQuery));

  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center bg-vee-cream text-sm text-vee-slate-700">Loading the collection...</div>}>
      <ShopClient initialProducts={products} />
    </Suspense>
  );
}
