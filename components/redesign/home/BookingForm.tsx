'use client';

/**
 * "Book a fitting" booking form restored from Victory's redesign zip
 * (Main.dc.html): Select service Corporate/Individual, Full name,
 * Phone number, Email address, Organisation (optional), Scale bands,
 * Your message, zip validation wording and success state.
 *
 * Destination is real: there is no verified form backend, so sending
 * opens a WhatsApp chat with the request filled in (chat only, never
 * catalogue). The success state says so plainly instead of claiming
 * the request was received before the visitor presses send in
 * WhatsApp. A blocked popup shows the honest error state with a
 * direct WhatsApp link. No pills, no gradients, 6px rounding.
 */

import { useState, type FormEvent } from 'react';

const WHATSAPP_NUMBER = '2348103031020';

const scales = [
  'Personal Wardrobe',
  'Small Team (5–20)',
  'Medium Team (20–100)',
  'Large Team (100+)',
  'Business Gifts',
  'Style Advice',
];

const inputClasses =
  'min-h-[52px] w-full rounded-vee border border-vee-slate-500 bg-white px-4 py-3 text-base text-vee-charcoal placeholder:text-vee-slate-500 focus:border-vee-navy focus:outline-none focus:ring-2 focus:ring-vee-navy/30';

function Field({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid content-start gap-1.5">
      <label htmlFor={id} className="font-semibold text-vee-charcoal">
        {label}
      </label>
      {children}
    </div>
  );
}

export default function BookingForm() {
  const [service, setService] = useState<'Corporate' | 'Individual'>('Corporate');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [org, setOrg] = useState('');
  const [scale, setScale] = useState('');
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');
  const [sent, setSent] = useState(false);

  const first = name.trim().split(' ')[0];

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const problem = !name.trim()
      ? 'Enter your full name.'
      : phone.replace(/\D/g, '').length < 10
        ? 'Enter a phone number with at least 10 digits.'
        : !/^\S+@\S+\.\S+$/.test(email.trim())
          ? 'Enter your email address, such as name@email.com.'
          : '';
    if (problem) {
      setErr(problem);
      setSent(false);
      return;
    }

    const lines = [
      'Hello Vee Clothing, I would like to book a fitting.',
      `Service: ${service}`,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Email: ${email.trim()}`,
    ];
    if (org.trim()) lines.push(`Organisation: ${org.trim()}`);
    if (scale) lines.push(`Scale: ${scale}`);
    if (msg.trim()) lines.push(`Message: ${msg.trim()}`);

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
    const opened = window.open(url, '_blank', 'noopener,noreferrer');
    if (!opened) {
      setErr(
        'Your browser blocked the WhatsApp window, so nothing was sent. Allow popups for this site and try again, or message us on WhatsApp directly.',
      );
      setSent(false);
      return;
    }
    setErr('');
    setSent(true);
  };

  const again = () => {
    setSent(false);
    setName('');
    setPhone('');
    setEmail('');
    setOrg('');
    setScale('');
    setMsg('');
    setErr('');
  };

  return (
    <section id="fitting" className="bg-white">
      <div className="mx-auto w-full max-w-7xl px-5 py-10 sm:px-8 lg:px-10 lg:py-16">
        <h2 className="text-center text-4xl font-extrabold leading-[1.04] tracking-tight text-vee-charcoal lg:text-6xl">
          Book a fitting
        </h2>

        <div className="mx-auto mt-10 max-w-3xl rounded-vee border border-vee-line-soft bg-vee-cream px-5 py-7 sm:px-8">
          {sent ? (
            <div className="py-6 text-center" role="status">
              <h3 className="text-3xl font-extrabold text-vee-charcoal">Thanks, {first}.</h3>
              <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-vee-slate-700">
                Your request is ready in WhatsApp. Press send there and we will reply within 24
                hours.
              </p>
              <button
                type="button"
                onClick={again}
                className="mt-7 min-h-[52px] rounded-vee border border-vee-navy px-7 text-sm font-bold text-vee-navy transition-colors hover:bg-vee-wash focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-navy"
              >
                Send another request
              </button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="grid gap-5">
              <fieldset>
                <legend className="font-semibold text-vee-charcoal">Select service</legend>
                <div className="mt-2 flex flex-wrap gap-2">
                  {(['Corporate', 'Individual'] as const).map((label) => (
                    <button
                      key={label}
                      type="button"
                      aria-pressed={service === label}
                      onClick={() => setService(label)}
                      className={`min-h-[48px] rounded-vee px-6 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-navy motion-safe:active:scale-[0.97] ${
                        service === label
                          ? 'bg-vee-navy text-white'
                          : 'bg-[#E4EDF3] text-vee-navy hover:bg-vee-wash'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </fieldset>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="booking-name" label="Full name">
                  <input
                    id="booking-name"
                    autoComplete="name"
                    placeholder="Full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={inputClasses}
                  />
                </Field>
                <Field id="booking-phone" label="Phone number">
                  <input
                    id="booking-phone"
                    autoComplete="tel"
                    inputMode="tel"
                    placeholder="+234..."
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className={inputClasses}
                  />
                </Field>
              </div>

              <Field id="booking-email" label="Email address">
                <input
                  id="booking-email"
                  type="email"
                  autoComplete="email"
                  placeholder="name@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={inputClasses}
                />
              </Field>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="booking-org" label="Organisation (optional)">
                  <input
                    id="booking-org"
                    autoComplete="organization"
                    placeholder="Company name"
                    value={org}
                    onChange={(e) => setOrg(e.target.value)}
                    className={inputClasses}
                  />
                </Field>
                <Field id="booking-scale" label="Scale">
                  <select
                    id="booking-scale"
                    value={scale}
                    onChange={(e) => setScale(e.target.value)}
                    className={inputClasses}
                  >
                    <option value="">Select size…</option>
                    {scales.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>

              <Field id="booking-message" label="Your message">
                <textarea
                  id="booking-message"
                  rows={5}
                  placeholder="Tell us what you need..."
                  value={msg}
                  onChange={(e) => setMsg(e.target.value)}
                  className={inputClasses}
                />
              </Field>

              {err ? (
                <p role="alert" className="font-semibold leading-relaxed text-vee-danger">
                  {err}{' '}
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello Vee Clothing, I would like to book a fitting.')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-analytics-position="homepage-booking-error"
                    className="font-bold text-vee-navy underline underline-offset-4"
                  >
                    Chat on WhatsApp
                  </a>
                </p>
              ) : null}

              <button
                type="submit"
                className="min-h-[54px] rounded-vee bg-vee-navy text-base font-bold text-white transition-colors hover:bg-vee-navy-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-gold motion-safe:active:scale-[0.98]"
              >
                Send message
              </button>
              <p className="text-center text-sm text-vee-slate-600">
                Sending opens WhatsApp chat with your details filled in. We reply within 24 hours.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
