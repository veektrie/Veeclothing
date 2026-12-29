"use client";

import Link from "next/link";
import { useCartStore } from "@/store/useCartStore";
import { useWishlistStore } from "@/store/useWishlistStore";
import { VEE_WHATSAPP_CHAT } from "@/lib/design-tokens";

const navLinks = [
  { label: "Shop", href: "/shop" },
  { label: "Individual", href: "/services/individual" },
  { label: "Business", href: "/services/business" },
  { label: "Journal", href: "/blog" },
  { label: "FAQ", href: "/faq" },
];

/**
 * Redesign header with saved and bag counts from the existing stores.
 * Not wired into the live layout in Tranche 1. Page tranches adopt it
 * one page at a time after Victory approves each screenshot.
 */
export default function Header() {
  const bagCount = useCartStore((state) =>
    state.items.reduce((sum, item) => sum + item.quantity, 0)
  );
  const savedCount = useWishlistStore((state) => state.items.length);

  return (
    <header className="border-b border-vee-line-soft bg-white text-vee-charcoal">
      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center gap-x-8 gap-y-3 px-5 py-4 sm:px-8 lg:px-10">
        <Link
          href="/"
          className="text-lg font-bold tracking-tight text-vee-navy-deep"
        >
          Vee Clothing Company
        </Link>
        <nav aria-label="Primary" className="order-3 w-full lg:order-none lg:w-auto">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-vee-navy">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-5 text-sm font-medium">
          <Link href="/saved" className="hover:text-vee-navy">
            Saved{savedCount > 0 ? ` (${savedCount})` : ""}
          </Link>
          <Link href="/cart" className="hover:text-vee-navy">
            Bag{bagCount > 0 ? ` (${bagCount})` : ""}
          </Link>
          <a
            href={VEE_WHATSAPP_CHAT}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-[44px] items-center rounded-vee bg-vee-navy px-5 py-3 font-semibold text-white hover:bg-vee-navy-deep sm:inline-flex"
          >
            Start a commission
          </a>
        </div>
      </div>
    </header>
  );
}
