import { client } from "@/lib/sanity";
import { groq } from "next-sanity";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductClient from "./ProductClient";
import { correctedDescription, correctProductDescriptions } from "@/lib/productCorrections";
import { Metadata } from 'next';

export const revalidate = 60;

// ─── Helpers (server-side) ────────────────────────────────────────────────────

function categoryToMaterial(cat: string): string {
  const map: Record<string, string> = {
    bespoke:   'Super 120s Italian Wool',
    suits:     'Premium Woven Fabric',
    corporate: 'Premium Woven Fabric',
    kaftan:    'Heritage Silk-Cotton Blend',
    agbada:    'Hand-Embroidered Damask',
    hoodies:   'Heavyweight French Terry',
    tees:      'Supima Cotton Piqué',
    polo:      'Mercerised Cotton Piqué',
    pants:     'Stretch Worsted Wool',
    jacket:    'Structured Twill Weave',
    shirts:    'Egyptian Cotton Poplin',
  };
  return map[(cat ?? '').toLowerCase()] ?? 'Artisan-Crafted Fabric';
}

function getComplementaryCategories(cat: string): string[] {
  const c = (cat || '').toLowerCase();
  if (c === 'suits') return ['shirts', 'pants'];
  if (c === 'shirts') return ['suits', 'pants'];
  if (c === 'pants') return ['shirts', 'suits', 'polo', 'tees'];
  if (c === 'hoodies') return ['tees', 'pants'];
  if (c === 'kaftan' || c === 'agbada') return ['bespoke']; 
  if (c === 'jacket') return ['shirts', 'pants', 'tees'];
  return ['pants', 'shirts']; // fallback
}

// ─── Metadata ────────────────────────────────────────────────────────────────

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = await client.fetch(
    groq`*[_type == "product" && slug.current == $slug][0] { name, description }`,
    { slug }
  );

  if (!product) return { title: "Product Not Found | Vee Clothing" };
  product.description = correctedDescription(slug, product.description);

  return {
    title: `${product.name} | Bespoke Tailoring | Vee Clothing`,
    description: product.description || `Handcrafted ${product.name} from Vee Clothing Company. Premium bespoke tailoring in Lagos.`,
    alternates: { canonical: `/shop/product/${slug}` },
    openGraph: {
      title: `${product.name} | Vee Clothing`,
      description: product.description,
    },
  };
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const product = await client.fetch(
    groq`*[_type == "product" && slug.current == $slug][0] {
      _id,
      name,
      price,
      "slug": slug.current,
      "src": image.asset->url,
      tag,
      "cat": category,
      "desc": description,
      "gallery": gallery[].asset->url,
      longDesc,
      features[]{ title, desc },
      colors[]{ name, hex },
      sizes,
      soldOutSizes,
      reviews[]{ reviewerName, rating, body, isVerifiedPurchase }
    }`,
    { slug }
  );

  if (!product) {
    notFound();
  }
  // Audit 2.5: corrected copy wins over the Sanity record until it is fixed there.
  product.desc = correctedDescription(slug, product.desc);
  if (product.longDesc && product.desc && correctedDescription(slug, undefined) === product.desc) {
    product.longDesc = product.desc;
  }

  const relatedProducts = correctProductDescriptions(await client.fetch(
    groq`*[_type == "product" && category == $category && _id != $currentId][0...4] {
      _id,
      name,
      price,
      tag,
      "desc": description,
      "slug": slug.current,
      "src": image.asset->url
    }`,
    { category: product.cat || null, currentId: product._id }
  ));

  const compCats = getComplementaryCategories(product.cat);
  const complementaryProducts = correctProductDescriptions(await client.fetch(
    groq`*[_type == "product" && category in $compCats && _id != $currentId][0...4] {
      _id,
      name,
      price,
      tag,
      "desc": description,
      "slug": slug.current,
      "src": image.asset->url
    }`,
    { compCats, currentId: product._id }
  ));

  // Calculate aggregate rating if reviews exist
  const reviews = product.reviews || [];
  const reviewCount = reviews.length;
  const averageRating = reviewCount > 0 
    ? reviews.reduce((sum: number, r: any) => sum + r.rating, 0) / reviewCount 
    : 0;

  // ── JSON-LD built server-side — no client-side script injection ────────────
  const productJsonLd: any = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.longDesc || product.desc || `Handcrafted ${product.name} from Vee Clothing Company.`,
    image: product.src ? [product.src] : [],
    brand: { '@type': 'Brand', name: 'Vee Clothing Company' },
    material: categoryToMaterial(product.cat),
    offers: {
      '@type': 'Offer',
      priceCurrency: 'NGN',
      price: product.price,
      availability: 'https://schema.org/InStock',
      seller: { '@type': 'Organization', name: 'Vee Clothing Company' },
      url: `https://www.veeclothingcompany.com/shop/product/${slug}`,
    },
    ...(product.sizes?.length > 0 && {
      hasVariant: product.sizes.map((s: string) => ({
        '@type': 'ProductModel',
        name: `${product.name} — Size ${s}`,
        size: s,
      })),
    }),
  };

  if (reviewCount > 0) {
    productJsonLd.aggregateRating = {
      '@type': 'AggregateRating',
      ratingValue: averageRating.toFixed(1),
      reviewCount: reviewCount,
    };
    productJsonLd.review = reviews.map((r: any) => ({
      '@type': 'Review',
      reviewRating: {
        '@type': 'Rating',
        ratingValue: r.rating,
      },
      author: {
        '@type': 'Person',
        name: r.reviewerName,
      },
      reviewBody: r.body,
    }));
  }

  return (
    <main>
      {/* Lowercase <script> for JSON-LD — static data, not executable JS */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <ProductClient 
        product={product} 
        relatedProducts={relatedProducts} 
        complementaryProducts={complementaryProducts} 
      />
    </main>
  );
}