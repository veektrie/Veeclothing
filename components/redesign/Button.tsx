import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "accent" | "outline" | "ghost" | "inverse";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-vee-navy text-white hover:bg-vee-navy-deep focus-visible:ring-vee-navy",
  accent:
    "bg-vee-gold text-vee-charcoal hover:bg-vee-gold-deep hover:text-white focus-visible:ring-vee-gold-deep",
  outline:
    "border border-vee-navy bg-transparent text-vee-navy hover:bg-vee-wash focus-visible:ring-vee-navy",
  ghost:
    "bg-transparent text-vee-navy underline-offset-4 hover:underline focus-visible:ring-vee-navy",
  inverse:
    "bg-white text-vee-navy-deep hover:bg-vee-wash focus-visible:ring-white",
};

const baseClasses =
  "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-vee px-6 py-3 text-sm font-semibold leading-none transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";

type CommonProps = {
  variant?: Variant;
  className?: string;
  children: ReactNode;
};

type LinkProps = CommonProps & {
  href: string;
  external?: boolean;
  onClick?: never;
  'data-analytics-position'?: string;
};

type NativeButtonProps = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & {
    href?: never;
    external?: never;
  };

/**
 * Redesign button. One primary action per section. Gold (accent) is
 * reserved for the single most important action on a page.
 * External links open in a new tab; the sitewide whatsapp_click
 * listener in AnalyticsEvents picks up WhatsApp hrefs automatically.
 */
export default function Button(props: LinkProps | NativeButtonProps) {
  const { variant = "primary", className = "", children } = props;
  const classes = `${baseClasses} ${variantClasses[variant]} ${className}`;

  if ("href" in props && props.href) {
    if (props.external) {
      return (
        <a
          href={props.href}
          target="_blank"
          rel="noopener noreferrer"
          data-analytics-position={props['data-analytics-position']}
          className={classes}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={props.href} className={classes}>
        {children}
      </Link>
    );
  }

  const { variant: _variant, ...buttonProps } = props as NativeButtonProps;
  return (
    <button type="button" {...buttonProps} className={classes}>
      {children}
    </button>
  );
}
