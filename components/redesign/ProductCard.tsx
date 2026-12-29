import Image from "next/image";
import Link from "next/link";

export type ProductCardProps = {
  name: string;
  href: string;
  /** Caller supplies the real Sanity price label. No price is invented here. */
  priceLabel: string;
  /** One plain fit line, for example "Cut to your measurements". */
  fitLine?: string;
  /** Optional plain tag label from Sanity, shown as a rectangle on the photo. */
  tag?: string;
  /** Optional real product description from Sanity. Nothing renders without it. */
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
  /** Optional quick view action. Fires the caller's handler only. */
  onQuickView?: () => void;
};

/**
 * Redesign product card. Photograph first, name, description, fit line, price.
 * Prices, tags, descriptions and images come from Sanity in the page tranches.
 */
export default function ProductCard({
  name,
  href,
  priceLabel,
  fitLine,
  tag,
  description,
  imageSrc,
  imageAlt,
  onQuickView,
}: ProductCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-vee border border-vee-line-soft bg-white transition duration-300 hover:-translate-y-1 hover:border-vee-line hover:shadow-[0_16px_40px_rgba(15,58,86,0.14)] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <Link href={href} className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-navy">
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-vee-wash">
          {imageSrc ? (
            <Image
              src={imageSrc}
              alt={imageAlt ?? name}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover transition duration-500 group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
          ) : (
            <div className="flex h-full items-center justify-center px-6 text-center text-sm text-vee-slate-600">
              Photograph to come
            </div>
          )}
          {tag ? (
            <span className="absolute left-3 top-3 rounded-vee bg-vee-navy-deep px-2 py-1 text-xs font-semibold text-white">
              {tag}
            </span>
          ) : null}
        </div>
      </Link>
      <div className="flex flex-1 flex-col gap-1 px-4 py-4">
        <h3 className="text-base font-semibold leading-snug text-vee-charcoal">
          <Link href={href} className="hover:text-vee-navy">
            {name}
          </Link>
        </h3>
        {description ? (
          <p className="line-clamp-2 text-sm leading-relaxed text-vee-slate-600">{description}</p>
        ) : null}
        {fitLine ? (
          <p className="text-sm leading-relaxed text-vee-slate-600">{fitLine}</p>
        ) : null}
        <div className="mt-auto flex items-center justify-between gap-3 pt-3">
          <p className="text-base font-bold text-vee-navy-deep">{priceLabel}</p>
          {onQuickView ? (
            <button
              type="button"
              onClick={onQuickView}
              className="min-h-[44px] rounded-vee px-3 text-sm font-semibold text-vee-navy underline-offset-4 transition hover:bg-vee-wash hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-navy"
            >
              Quick view
            </button>
          ) : null}
        </div>
      </div>
    </article>
  );
}
