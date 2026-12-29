import type { Metadata } from "next";
import Button from "@/components/redesign/Button";
import Footer from "@/components/redesign/Footer";
import Header from "@/components/redesign/Header";
import ProductCard from "@/components/redesign/ProductCard";
import Section from "@/components/redesign/Section";
import {
  SelectField,
  TextAreaField,
  TextField,
} from "@/components/redesign/FormField";
import { veeColors, VEE_WHATSAPP_CHAT } from "@/lib/design-tokens";

/**
 * Internal style page for the redesign (Tranche 1 acceptance check).
 * Not linked from anywhere and excluded from search. It renders the
 * tokens and shared components so Victory can review the system
 * before any live page adopts it.
 */
export const metadata: Metadata = {
  title: "Design system (internal)",
  robots: { index: false, follow: false },
};

const swatches = Object.entries(veeColors);

export default function DesignSystemPage() {
  return (
    <main className="bg-white font-inter text-vee-charcoal">
      <Header />

      <Section
        heading="Vee redesign design system"
        subline="Tranche 1. Tokens and shared components only. No live page has changed yet. Gold is the single accent, used rarely. Rounding is 6px. No pills, no eyebrow text, no gradients."
      >
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {swatches.map(([name, hex]) => (
            <div
              key={name}
              className="overflow-hidden rounded-vee border border-vee-line-soft"
            >
              <div className="h-16" style={{ backgroundColor: hex }} />
              <div className="px-3 py-2 text-sm">
                <p className="font-semibold">{name}</p>
                <p className="text-vee-slate-600">{hex}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="cream" heading="Buttons" subline="One primary action per section. The gold accent is for the single most important action on a page.">
        <div className="flex flex-wrap items-center gap-4">
          <Button href={VEE_WHATSAPP_CHAT} external>
            Start a commission
          </Button>
          <Button href="/shop" variant="accent">
            Shop ready pieces
          </Button>
          <Button href="/services/business" variant="outline">
            Business and uniforms
          </Button>
          <Button href="/faq" variant="ghost">
            Read the FAQ
          </Button>
        </div>
      </Section>

      <Section heading="Product card" subline="Photograph first, name, fit line, price. In the page tranches the price and image come from Sanity. Nothing is invented here.">
        <div className="grid max-w-3xl grid-cols-2 gap-4 lg:gap-6">
          <ProductCard
            name="Example piece"
            href="/shop"
            priceLabel="Price from Sanity"
            fitLine="Cut to your measurements"
          />
          <ProductCard
            name="Example ready piece"
            href="/shop"
            priceLabel="Price from Sanity"
            fitLine="Ready to wear, sizes in the shop"
          />
        </div>
      </Section>

      <Section tone="wash" heading="Form fields" subline="Labels always visible. Errors say what to fix. Forms must actually send before any page ships.">
        <form className="grid max-w-2xl gap-5 sm:grid-cols-2">
          <TextField label="Your name" name="name" autoComplete="name" placeholder="Full name" />
          <TextField
            label="WhatsApp number"
            name="whatsapp"
            type="tel"
            autoComplete="tel"
            placeholder="+234"
            hint="We reply on WhatsApp."
          />
          <SelectField label="What are you dressing for?" name="occasion" defaultValue="">
            <option value="" disabled>
              Choose one
            </option>
            <option value="wedding">Wedding</option>
            <option value="work">Work</option>
            <option value="event">Event</option>
            <option value="team">Team uniforms</option>
          </SelectField>
          <TextField
            label="Example error state"
            name="example-error"
            error="Enter a number we can reach on WhatsApp."
          />
          <div className="sm:col-span-2">
            <TextAreaField
              label="Tell us about the piece"
              name="details"
              placeholder="Suit, kaftan or agbada, colours you like, and when you need it."
            />
          </div>
          <div>
            <Button type="submit">Send enquiry</Button>
          </div>
        </form>
      </Section>

      <Section
        tone="navy"
        heading="Dark section"
        subline="One editorial break per page, not a repeating pattern. Text stays plain and specific."
      >
        <Button href={VEE_WHATSAPP_CHAT} external variant="inverse">
          Message us on WhatsApp
        </Button>
      </Section>

      <Footer />
    </main>
  );
}
