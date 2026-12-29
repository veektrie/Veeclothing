/**
 * Fit classification derived only from the Sanity sizes array.
 *
 * Sanity size values are S, M, L, XL, XXL, Bespoke and Bulk Sizing
 * (sanity/schemaTypes/product.ts). A piece is Made to Measure when its
 * sizes include Bespoke, Ready to Wear when its sizes include a standard
 * size, and both when both are present. A piece with no sizes, or Bulk
 * Sizing only, is in neither group and shows under Any only. Category is
 * never used to guess a fit, so no piece is classified by invention.
 */

export type FitKind = "any" | "made" | "ready";

export interface FitProfile {
  /** Sizes include Bespoke: can be made to measure. */
  made: boolean;
  /** Sizes include a standard size: can be bought ready to wear. */
  ready: boolean;
  /** Sizes include Bulk Sizing. */
  bulk: boolean;
  /** Bespoke is offered and no standard size is: no size to choose. */
  bespokeOnly: boolean;
  /** No standard size at all (bespoke only, bulk only, or both). */
  noStandardSize: boolean;
  /** Plain fit line for cards, empty when the data says nothing. */
  fitLine: string;
}

const BESPOKE = "bespoke";
const BULK = "bulk sizing";

export function getFitProfile(sizes?: string[] | null): FitProfile {
  const values = (sizes ?? [])
    .map((s) => String(s ?? "").trim().toLowerCase())
    .filter(Boolean);
  const made = values.includes(BESPOKE);
  const bulk = values.includes(BULK);
  const ready = values.some((s) => s !== BESPOKE && s !== BULK);
  const bespokeOnly = values.length > 0 && made && !ready;
  const noStandardSize = values.length > 0 && !ready;
  const fitLine =
    made && ready
      ? "Made to measure or ready to wear"
      : made
        ? "Bespoke, cut for you"
        : ready
          ? "Ready to wear"
          : bulk
            ? "Bulk sizing"
            : "";
  return { made, ready, bulk, bespokeOnly, noStandardSize, fitLine };
}

export function matchesFit(sizes: string[] | null | undefined, fit: FitKind): boolean {
  if (fit === "any") return true;
  const profile = getFitProfile(sizes);
  return fit === "made" ? profile.made : profile.ready;
}
