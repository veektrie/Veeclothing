import Link from "next/link";
import { VEE_WHATSAPP_CHAT } from "@/lib/design-tokens";

const columns = [
  {
    heading: "Shop",
    links: [
      { label: "All pieces", href: "/shop" },
      { label: "Saved pieces", href: "/saved" },
      { label: "Your bag", href: "/cart" },
    ],
  },
  {
    heading: "Services",
    links: [
      { label: "Individual commissions", href: "/services/individual" },
      { label: "Business and uniforms", href: "/services/business" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Journal", href: "/blog" },
      { label: "FAQ", href: "/faq" },
      { label: "Terms and conditions", href: "/terms-and-conditions" },
    ],
  },
];

/**
 * Redesign footer. Plain copy, WhatsApp chat as the contact action.
 * No social handles, payment marks or claims until Victory confirms
 * them from the redesign claims list. Not wired into the live layout
 * in Tranche 1.
 */
export default function Footer() {
  return (
    <footer className="bg-vee-charcoal text-white">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 py-12 sm:px-8 lg:grid-cols-5 lg:px-10 lg:py-16">
        <div className="lg:col-span-2">
          <p className="text-lg font-bold tracking-tight">Vee Clothing Company</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-vee-line">
            Suits, kaftans and agbada cut to your measurements, ready pieces
            in the shop, and uniforms for teams.
          </p>
          <a
            href={VEE_WHATSAPP_CHAT}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex min-h-[44px] items-center rounded-vee bg-vee-gold px-5 py-3 text-sm font-semibold text-vee-charcoal hover:bg-vee-gold-deep hover:text-white"
          >
            Message us on WhatsApp
          </a>
        </div>
        {columns.map((column) => (
          <nav key={column.heading} aria-label={column.heading}>
            <h3 className="text-sm font-bold uppercase tracking-wide text-vee-gold">
              {column.heading}
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-vee-line hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto w-full max-w-7xl px-5 py-5 text-sm text-vee-slate-500 sm:px-8 lg:px-10">
          Vee Clothing Company. Prices in the shop are shown in naira first.
        </div>
      </div>
    </footer>
  );
}
