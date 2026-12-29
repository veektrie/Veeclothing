"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  Check,
  ChevronDown,
  Heart,
  Menu,
  Moon,
  Search,
  ShoppingBag,
  Sun,
  X,
} from "lucide-react";
import { VEE_WHATSAPP_CHAT } from "@/lib/design-tokens";
import { useCartStore } from "@/store/useCartStore";
import { useCurrencyStore } from "@/store/useCurrencyStore";
import { useThemeStore } from "@/store/useThemeStore";
import { useWishlistStore } from "@/store/useWishlistStore";

const navLinks = [
  { label: "Shop", href: "/shop" },
  { label: "Blog", href: "/blog" },
  { label: "Individual", href: "/services/individual" },
  { label: "Business", href: "/services/business" },
  { label: "FAQ", href: "/faq" },
  { label: "About", href: "/about" },
];

// Naira first: prices are set and charged in naira.
const currencies = [
  { code: "NGN", symbol: "₦" },
  { code: "USD", symbol: "$" },
  { code: "GBP", symbol: "£" },
  { code: "EUR", symbol: "€" },
] as const;

type Panel = "menu" | "search" | "currency" | null;

const iconButton =
  "relative flex h-10 w-10 shrink-0 items-center justify-center rounded-vee text-white/80 transition-colors hover:text-white";

const currentUnderline =
  "underline decoration-vee-gold decoration-2 underline-offset-[7px]";

const menuRow = "flex min-h-[44px] items-center justify-between p-3";

function Count({ value }: { value: number }) {
  if (value < 1) return null;
  return (
    <span
      aria-hidden="true"
      className="absolute right-0 top-0 text-[11px] font-bold leading-none tabular-nums text-vee-gold"
    >
      {value}
    </span>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.122 1.532 5.854L.057 23.93a.5.5 0 00.613.613l6.076-1.475A11.95 11.95 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.013-1.38l-.36-.214-3.724.975.99-3.617-.235-.373A9.818 9.818 0 1112 21.818z" />
    </svg>
  );
}

/**
 * Sitewide header, rendered once by app/layout.tsx. Fixed overlay, so page
 * tops do not move. Only one of menu, search and currency is open at a time.
 */
export default function Header() {
  const pathname = usePathname() ?? "";
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [systemDark, setSystemDark] = useState(false);
  const [panel, setPanel] = useState<Panel>(null);
  const [query, setQuery] = useState("");

  const rootRef = useRef<HTMLDivElement>(null);
  const currencyRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const searchButtonRef = useRef<HTMLButtonElement>(null);
  const currencyButtonRef = useRef<HTMLButtonElement>(null);

  const bagTotal = useCartStore((state) =>
    state.items.reduce((sum, item) => sum + item.quantity, 0)
  );
  const setBagOpen = useCartStore((state) => state.setIsOpen);
  const savedTotal = useWishlistStore((state) => state.items.length);
  const { currency, setCurrency, fetchRates } = useCurrencyStore();
  const { theme, setTheme } = useThemeStore();

  // Stored values live in localStorage, so wait for mount before using them.
  const bagCount = mounted ? bagTotal : 0;
  const savedCount = mounted ? savedTotal : 0;
  const activeCurrency =
    currencies.find((item) => mounted && item.code === currency) ??
    currencies[0];
  const isDark =
    mounted && (theme === "dark" || (theme === "system" && systemDark));

  useEffect(() => {
    setMounted(true);
    const scheme = window.matchMedia("(prefers-color-scheme: dark)");
    const onSchemeChange = () => setSystemDark(scheme.matches);
    onSchemeChange();
    scheme.addEventListener("change", onSchemeChange);
    return () => scheme.removeEventListener("change", onSchemeChange);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (currency !== "NGN") fetchRates();
  }, [currency, fetchRates]);

  useEffect(() => {
    setPanel(null);
  }, [pathname]);

  useEffect(() => {
    if (!panel) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setPanel(null);
      const trigger = {
        menu: menuButtonRef,
        search: searchButtonRef,
        currency: currencyButtonRef,
      }[panel];
      trigger.current?.focus();
    };
    const onPointerDown = (event: MouseEvent) => {
      // Search stays open until Escape, its close button or its toggle.
      if (panel === "search") return;
      const area = panel === "currency" ? currencyRef : rootRef;
      if (!area.current?.contains(event.target as Node)) setPanel(null);
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, [panel]);

  const toggle = (next: Exclude<Panel, null>) =>
    setPanel((open) => (open === next ? null : next));
  const close = () => setPanel(null);

  const isCurrent = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);
  const ariaCurrent = (href: string) =>
    pathname === href ? "page" : isCurrent(href) ? "true" : undefined;

  const toggleTheme = () => setTheme(isDark ? "light" : "dark");
  const themeLabel = isDark ? "Switch to light theme" : "Switch to dark theme";
  const ThemeIcon = isDark ? Sun : Moon;

  const savedLabel =
    savedCount > 0 ? `Saved pieces, ${savedCount}` : "Saved pieces";
  const bagLabel = bagCount > 0 ? `Open bag, ${bagCount}` : "Open bag";

  const submitSearch = (event: FormEvent) => {
    event.preventDefault();
    const term = query.trim();
    close();
    // Full navigation, as before, so the shop always reads the new search.
    window.location.href = term
      ? `/shop?search=${encodeURIComponent(term)}`
      : "/shop";
  };

  const savedLink = (
    <Link href="/saved" aria-label={savedLabel} className={iconButton}>
      <Heart size={20} aria-hidden="true" />
      <Count value={savedCount} />
    </Link>
  );

  return (
    <header
      className="vee-chrome pointer-events-none fixed inset-x-0 z-[1000] flex justify-center"
      style={{ top: "clamp(0.5rem, 3vw, 1.5rem)" }}
    >
      <div
        ref={rootRef}
        className="vee-rise pointer-events-auto relative w-[calc(100%-32px)] max-w-[1200px] lg:w-[calc(100%-40px)]"
      >
        <div
          className="grid h-[66px] grid-cols-[1fr_auto_1fr] items-center rounded-vee border border-white/10 px-3 py-3 transition-shadow duration-500 lg:px-8"
          style={{
            background: "rgba(20, 20, 22, 0.85)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            boxShadow: scrolled
              ? "0 10px 30px -10px rgba(0, 0, 0, 0.6)"
              : "0 4px 24px rgba(0, 0, 0, 0.15)",
          }}
        >
          <div className="flex items-center">
            <nav aria-label="Primary" className="hidden lg:block">
              <ul className="flex items-center gap-6 xl:gap-8">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={ariaCurrent(link.href)}
                      className={`block py-2.5 text-[13px] font-medium ${
                        isCurrent(link.href)
                          ? `text-white ${currentUnderline}`
                          : "text-white/80 underline-offset-[7px] hover:text-white hover:underline"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex items-center lg:hidden">
              <button
                ref={menuButtonRef}
                type="button"
                onClick={() => toggle("menu")}
                aria-label={panel === "menu" ? "Close menu" : "Open menu"}
                aria-expanded={panel === "menu"}
                aria-controls="vee-menu"
                className={iconButton}
              >
                {panel === "menu" ? (
                  <X size={20} aria-hidden="true" />
                ) : (
                  <Menu size={20} aria-hidden="true" />
                )}
              </button>
              {savedLink}
            </div>
          </div>

          <Link
            href="/"
            aria-label="Vee Clothing home"
            className="flex h-10 items-center"
          >
            <Image
              src="/VCC-white.png"
              alt="Vee Clothing Company"
              width={90}
              height={30}
              priority
              className="h-[33px] w-[70px] object-contain lg:h-[30px] lg:w-[90px]"
            />
          </Link>

          <div className="flex items-center justify-end lg:gap-1">
            <button
              ref={searchButtonRef}
              type="button"
              onClick={() => toggle("search")}
              aria-label={panel === "search" ? "Close search" : "Search"}
              aria-expanded={panel === "search"}
              aria-controls="vee-search"
              className={iconButton}
            >
              <Search size={20} aria-hidden="true" />
            </button>

            <div className="hidden lg:block">{savedLink}</div>

            <button
              type="button"
              onClick={() => {
                close();
                setBagOpen(true);
              }}
              aria-label={bagLabel}
              className={iconButton}
            >
              <ShoppingBag size={20} aria-hidden="true" />
              <Count value={bagCount} />
            </button>

            <div className="hidden items-center gap-1 lg:flex">
              <a
                href={VEE_WHATSAPP_CHAT}
                target="_blank"
                rel="noopener noreferrer"
                data-analytics-position="header"
                className={iconButton}
              >
                <WhatsAppIcon />
                <span className="sr-only">Chat on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={toggleTheme}
                aria-label={themeLabel}
                className={iconButton}
              >
                <ThemeIcon size={18} aria-hidden="true" />
              </button>

              <div
                ref={currencyRef}
                className="relative ml-2 border-l border-white/20 pl-3"
              >
                <button
                  ref={currencyButtonRef}
                  type="button"
                  onClick={() => toggle("currency")}
                  aria-label={`Currency, ${activeCurrency.code}`}
                  aria-expanded={panel === "currency"}
                  aria-controls="vee-currency"
                  className="flex h-10 items-center gap-1.5 whitespace-nowrap rounded-vee px-1 text-[11px] font-bold tracking-[0.1em] text-white/80 transition-colors hover:text-white"
                >
                  {activeCurrency.symbol} {activeCurrency.code}
                  <ChevronDown
                    size={12}
                    aria-hidden="true"
                    className={panel === "currency" ? "rotate-180" : ""}
                  />
                </button>

                {panel === "currency" ? (
                  <div
                    id="vee-currency"
                    role="group"
                    aria-label="Choose currency"
                    className="absolute right-0 top-full mt-5 w-36 rounded-vee border border-white/10 bg-[#141416] p-1 shadow-xl"
                  >
                    {currencies.map((item) => {
                      const selected = item.code === activeCurrency.code;
                      return (
                        <button
                          key={item.code}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => {
                            setCurrency(item.code);
                            close();
                            currencyButtonRef.current?.focus();
                          }}
                          className={`flex min-h-[40px] w-full items-center gap-3 rounded-vee px-3 text-[11px] font-bold tracking-[0.1em] transition-colors hover:bg-white/10 hover:text-white ${
                            selected ? "text-white" : "text-white/70"
                          }`}
                        >
                          <span className="w-4 text-center">{item.symbol}</span>
                          {item.code}
                          {selected ? (
                            <Check
                              size={14}
                              aria-hidden="true"
                              className="ml-auto text-vee-gold"
                            />
                          ) : null}
                        </button>
                      );
                    })}
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </div>

        {panel === "search" ? (
          <form
            id="vee-search"
            role="search"
            onSubmit={submitSearch}
            className="absolute inset-x-0 top-full mx-auto mt-3 flex max-w-[600px] items-center gap-3 rounded-vee border border-white/10 py-2 pl-4 pr-2 focus-within:border-vee-gold"
            style={{
              background: "rgba(20, 20, 22, 0.95)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
            }}
          >
            <Search
              size={18}
              aria-hidden="true"
              className="shrink-0 text-white/60"
            />
            <input
              type="text"
              autoFocus
              enterKeyHint="search"
              aria-label="Search products and style guides"
              placeholder="Search products, style guides..."
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="vee-chrome-search h-10 w-full min-w-0 bg-transparent text-base text-white outline-none lg:text-sm"
            />
            <button
              type="button"
              onClick={() => {
                close();
                searchButtonRef.current?.focus();
              }}
              aria-label="Close search"
              className={iconButton}
            >
              <X size={18} aria-hidden="true" />
            </button>
          </form>
        ) : null}

        {/* Arbitrary white, not bg-white: the sitewide dark mode rule
            repaints bg-white and would leave charcoal text on charcoal. */}
        {panel === "menu" ? (
          <div
            id="vee-menu"
            data-lenis-prevent
            className="absolute inset-x-0 top-full mt-2 max-h-[calc(100dvh-110px)] overflow-y-auto overscroll-contain rounded-vee bg-[#fff] p-3 text-vee-charcoal shadow-xl lg:hidden"
          >
            <nav aria-label="Menu" className="text-[17px] font-semibold">
              <ul>
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={close}
                      aria-current={ariaCurrent(link.href)}
                      className={`${menuRow} ${
                        isCurrent(link.href) ? currentUnderline : ""
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li className="mt-2 border-t border-vee-line-soft pt-2">
                  <Link
                    href="/saved"
                    onClick={close}
                    aria-label={savedLabel}
                    aria-current={ariaCurrent("/saved")}
                    className={`${menuRow} ${
                      isCurrent("/saved") ? currentUnderline : ""
                    }`}
                  >
                    Saved pieces
                    {savedCount > 0 ? (
                      <span className="tabular-nums text-vee-navy">
                        {savedCount}
                      </span>
                    ) : null}
                  </Link>
                </li>
                <li>
                  <a
                    href={VEE_WHATSAPP_CHAT}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-analytics-position="header"
                    onClick={close}
                    className={menuRow}
                  >
                    Chat on WhatsApp
                  </a>
                </li>
              </ul>
            </nav>

            <div className="mt-2 border-t border-vee-line-soft pt-4">
              <div
                role="group"
                aria-label="Choose currency"
                className="grid grid-cols-4 gap-2 px-3"
              >
                {currencies.map((item) => {
                  const selected = item.code === activeCurrency.code;
                  return (
                    <button
                      key={item.code}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setCurrency(item.code)}
                      className={`vee-press min-h-[44px] whitespace-nowrap rounded-vee border text-[13px] font-bold ${
                        selected
                          ? "border-vee-navy bg-vee-navy text-white"
                          : "border-vee-line text-vee-charcoal"
                      }`}
                    >
                      {item.symbol} {item.code}
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={toggleTheme}
                className={`${menuRow} mt-2 w-full text-[15px] font-semibold`}
              >
                {themeLabel}
                <ThemeIcon size={18} aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </header>
  );
}
