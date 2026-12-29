/**
 * Description corrections for product records whose Sanity copy is wrong
 * (audit 2.5, duplicate scan 29 Dec 2026: 90 products, 2 duplicate
 * descriptions, 1 empty). These use only the product name and colour, no
 * invented fabric or care facts. Fix the records in Sanity, then delete
 * the matching entry here. The override wins over Sanity until then.
 */
const CORRECTIONS: Record<string, string> = {
  // Carried the Emerald shirt description word for word.
  'sage-precision-tailored-shirt':
    'A sage green precision tailored shirt.',
  // Carried the black Textured Quarter-Zip Polo description.
  'steel-blue-executive-polo':
    'A steel blue executive polo.',
  // Empty description in Sanity.
  'graphite-wool-double-breasted-blazer':
    'A graphite wool double-breasted blazer.',
};

export function correctedDescription(
  slug: string | undefined | null,
  description: string | undefined | null,
): string | undefined {
  if (slug && CORRECTIONS[slug]) return CORRECTIONS[slug];
  return description ?? undefined;
}

/** Apply corrections to a fetched product list carrying slug + desc. */
export function correctProductDescriptions<T extends { slug?: string; desc?: string }>(
  products: T[],
): T[] {
  return products.map((p) => ({ ...p, desc: correctedDescription(p.slug, p.desc) }));
}
