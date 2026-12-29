import type { ReactNode } from "react";

type Tone = "white" | "cream" | "wash" | "navy" | "charcoal";

const toneClasses: Record<Tone, string> = {
  white: "bg-white text-vee-charcoal",
  cream: "bg-vee-cream text-vee-charcoal",
  wash: "bg-vee-wash-soft text-vee-charcoal",
  navy: "bg-vee-navy-deep text-white",
  charcoal: "bg-vee-charcoal text-white",
};

type SectionProps = {
  tone?: Tone;
  /** Optional plain headline. No eyebrow text, per the design guide. */
  heading?: string;
  subline?: string;
  id?: string;
  className?: string;
  children: ReactNode;
};

/**
 * Redesign section shell: one idea, one call to action, balanced fill.
 * Dark tones are a single editorial break, not a repeating pattern.
 */
export default function Section({
  tone = "white",
  heading,
  subline,
  id,
  className = "",
  children,
}: SectionProps) {
  const dark = tone === "navy" || tone === "charcoal";
  return (
    <section id={id} className={`${toneClasses[tone]} ${className}`}>
      <div className="mx-auto w-full max-w-7xl px-5 py-10 sm:px-8 lg:px-10 lg:py-16">
        {heading ? (
          <div className="mb-8 max-w-2xl lg:mb-10">
            <h2 className="text-3xl font-bold leading-tight tracking-tight lg:text-4xl">
              {heading}
            </h2>
            {subline ? (
              <p
                className={`mt-3 text-base leading-relaxed ${
                  dark ? "text-vee-line" : "text-vee-slate-700"
                }`}
              >
                {subline}
              </p>
            ) : null}
          </div>
        ) : null}
        {children}
      </div>
    </section>
  );
}
