import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/redesign/motion";
import { VEE_WHATSAPP_CHAT } from "@/lib/design-tokens";

const columns = [
  {
    heading: "Shop",
    links: [
      { label: "All pieces", href: "/shop" },
      { label: "Saved pieces", href: "/saved" },
      { label: "Your bag", href: "/cart" },
      { label: "Client reviews", href: "/#testimonials" },
    ],
  },
  {
    heading: "Services",
    links: [
      { label: "For individuals", href: "/services/individual" },
      { label: "For business", href: "/services/business" },
      { label: "Book a fitting", href: "/#consultation" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About us", href: "/about" },
      { label: "Blog", href: "/blog" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  {
    heading: "Follow",
    links: [
      { label: "Instagram", href: "https://instagram.com/veeclothingcompany" },
      { label: "Facebook", href: "https://facebook.com/veeclothingcompany" },
      { label: "X", href: "https://twitter.com/veeclothing" },
    ],
  },
];

const paymentMarks = ["Visa", "Mastercard", "Paystack", "Bank transfer"];

const tapeNumbers = Array.from({ length: 20 }, (_, index) => index * 10);

const linkClasses =
  "inline-block py-[9px] text-[15px] text-white/[0.82] underline-offset-4 hover:text-white hover:underline";

const contactButton =
  "vee-press inline-flex min-h-[54px] items-center justify-center rounded-vee px-6 text-[15px] font-semibold";

/**
 * Sitewide footer, rendered once by app/layout.tsx. Text sits in div and
 * span elements because the sitewide dark mode rules recolour every p.
 */
export default function Footer() {
  return (
    <footer className="vee-chrome bg-vee-charcoal text-white">
      <div className="mx-auto w-full max-w-[1280px] px-5 pb-12 pt-12 sm:px-8 lg:px-10 lg:pt-16">
        <Reveal className="grid items-center gap-10 lg:grid-cols-[5fr_7fr] lg:gap-14">
          <div className="rounded-vee bg-vee-navy p-3">
            <div className="flex h-full flex-col justify-between gap-10 rounded-vee border-2 border-dashed border-vee-gold px-5 py-7 sm:p-9">
              <Image
                loading="eager"
                src="/VCC-white.png"
                alt="Vee Clothing Company"
                width={150}
                height={70}
                className="h-[70px] w-[150px] object-contain object-left"
              />
              <div className="text-2xl font-bold leading-tight tracking-tight lg:text-[28px]">
                Custom tailoring and business uniforms
              </div>
              <div className="mt-3 text-base text-white/[0.82]">
                Lagos, Nigeria. Since 2018.
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-[19px] font-semibold">Talk to a tailor</h2>
            {/* Sized so the number fits one line from 320px upwards. */}
            <a
              href="tel:+2348103031020"
              className="mt-2 inline-block whitespace-nowrap text-[clamp(28px,8vw,68px)] font-extrabold leading-tight tracking-[-0.03em] tabular-nums underline-offset-8 hover:underline lg:text-[clamp(48px,5.2vw,68px)]"
            >
              +234 810 303 1020
            </a>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={VEE_WHATSAPP_CHAT}
                target="_blank"
                rel="noopener noreferrer"
                data-analytics-position="footer"
                className={`${contactButton} bg-vee-gold text-vee-charcoal hover:bg-vee-cream`}
              >
                Chat on WhatsApp
              </a>
              <a
                href="mailto:veeclothingcompany@gmail.com"
                className={`${contactButton} border border-white/40 text-white hover:border-white`}
              >
                veeclothingcompany@gmail.com
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal className="mt-12 border-t border-white/[0.22] pt-10 lg:mt-16">
          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-x-6 gap-y-9 lg:grid-cols-4"
          >
            {columns.map((column) => (
              <div key={column.heading}>
                <h3 className="text-[17px] font-semibold">{column.heading}</h3>
                <ul className="mt-2">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      {link.href.startsWith("http") ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={linkClasses}
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link href={link.href} className={linkClasses}>
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </Reveal>

        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm text-white/[0.82]">
          <span>© {new Date().getFullYear()} Vee Clothing Company</span>
          <Link
            href="/terms-and-conditions"
            className="py-2 underline-offset-4 hover:text-white hover:underline"
          >
            Terms and conditions
          </Link>
          <div className="flex flex-wrap items-center gap-2 lg:ml-auto">
            <span className="mr-1">Pay with</span>
            {/* Arbitrary white, not bg-white: dark mode repaints bg-white. */}
            {paymentMarks.map((mark) => (
              <span
                key={mark}
                className="rounded-vee bg-[#fff] px-2.5 py-1 text-[13px] font-bold text-vee-charcoal"
              >
                {mark}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Tailor tape. The repeating gradients only draw hard-edged ticks:
          a tall one every 100px and a short one every 10px. */}
      <div
        aria-hidden="true"
        className="flex h-9 select-none overflow-hidden bg-vee-gold text-vee-charcoal"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, #1C1C1E 0 2px, transparent 2px 100px), repeating-linear-gradient(90deg, #1C1C1E 0 1px, transparent 1px 10px)",
          backgroundPosition: "left bottom",
          backgroundRepeat: "no-repeat",
          backgroundSize: "100% 22px, 100% 9px",
        }}
      >
        {tapeNumbers.map((number) => (
          <span
            key={number}
            className="w-[100px] shrink-0 pl-1.5 pt-1.5 text-[13px] font-bold leading-none tabular-nums"
          >
            {number}
          </span>
        ))}
      </div>
    </footer>
  );
}
