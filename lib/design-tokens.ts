/**
 * Vee Clothing redesign design tokens (Tranche 1).
 *
 * Source: the redesign mockups supplied by Victory on 29 Dec 2026.
 * Colours match the live brand. Gold is the single accent and is used
 * rarely. Existing Tailwind colour names are left untouched in this
 * tranche so no live page changes; redesign work uses the `vee-`
 * prefixed utilities that mirror these values in tailwind.config.ts.
 *
 * Font direction is still open (mockups use Inter only, the live site
 * uses Playfair Display headlines). Nothing here changes live fonts.
 */
export const veeColors = {
  navy: "#1A5276",
  navyDeep: "#0F3A56",
  charcoal: "#1C1C1E",
  gold: "#D4AF37",
  goldDeep: "#B08A1E",
  slate900: "#17202C",
  slate700: "#434C58",
  slate600: "#55606E",
  slate500: "#7D8896",
  line: "#C9D3DB",
  lineSoft: "#D5DDE4",
  wash: "#E9EEF2",
  washSoft: "#F1F5F8",
  cream: "#FAF8F5",
  white: "#FFFFFF",
  danger: "#A3261B",
} as const;

/** 6px rounding everywhere, per the locked design guide. */
export const veeRadius = "6px";

/** Spacing scale (px). Section rhythm uses 64 desktop, 40 mobile. */
export const veeSpacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 40,
  section: 64,
  sectionMobile: 40,
} as const;

/** Type scale (px). One idea per section, headline first. */
export const veeType = {
  display: 48,
  h1: 40,
  h2: 32,
  h3: 22,
  body: 16,
  small: 14,
  caption: 12,
} as const;

/** Existing site WhatsApp chat number. Chat links only, never catalogue. */
export const VEE_WHATSAPP_CHAT =
  "https://wa.me/2348103031020?text=Hello%20Vee%20Clothing%2C%20I%20would%20like%20to%20start%20a%20commission.";
