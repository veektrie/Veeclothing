'use client';

/**
 * Enquiry form for the services pages. Sends to the same Web3Forms inbox
 * as the homepage contact form. The success panel shows only when the
 * service confirms the message; any other outcome shows an error with the
 * details ready to send on WhatsApp instead.
 */

import { useEffect, useRef, useState, type FormEvent } from 'react';
import Button from '@/components/redesign/Button';
import { SelectField, TextAreaField, TextField } from '@/components/redesign/FormField';
import {
  WEB3FORMS_ACCESS_KEY,
  WEB3FORMS_ENDPOINT,
  whatsappUrl,
} from '@/components/redesign/servicesContact';

type Kind = 'individual' | 'business';
type Status = 'idle' | 'sending' | 'sent' | 'failed';

const emptyValues = {
  name: '',
  organisation: '',
  phone: '',
  email: '',
  choice: '',
  message: '',
};
type Values = typeof emptyValues;
type FieldName = keyof Values;
type Errors = Partial<Record<FieldName, string>>;

const FIELD_ORDER: FieldName[] = ['name', 'organisation', 'phone', 'email', 'choice', 'message'];

const forms = {
  individual: {
    choiceLabel: 'What do you need it for?',
    choices: ['Suit', 'Kaftan or agbada', 'Wedding', 'Something else'],
    submitLabel: 'Send message',
    greeting: 'Hello, I would like to talk about an individual commission.',
    subject: (v: Values) => `New individual commission enquiry from ${v.name.trim()}`,
  },
  business: {
    choiceLabel: 'Team size',
    choices: [
      'Small team 5 to 20',
      'Medium team 20 to 100',
      'Large team 100 or more',
      'Business gifts',
      'Style advice',
    ],
    submitLabel: 'Send your details',
    greeting: 'Hello, I would like to talk about clothing for my team.',
    subject: (v: Values) => `New business enquiry from ${v.organisation.trim()}`,
  },
} as const;

const outlineOnDark = 'dark:border-vee-line dark:text-white dark:hover:bg-white/10';

function validate(kind: Kind, v: Values): Errors {
  const errors: Errors = {};
  const phone = v.phone.trim();
  const email = v.email.trim();
  if (!v.name.trim()) errors.name = 'Enter your full name.';
  if (kind === 'business' && !v.organisation.trim()) {
    errors.organisation = 'Enter the name of your organisation.';
  }
  if (!phone && !email) {
    errors.phone = 'Enter a phone number or an email address so we can reply.';
  } else {
    if (phone && phone.replace(/\D/g, '').length < 10) {
      errors.phone = 'Enter a phone number with at least 10 digits.';
    }
    if (email && !/^\S+@\S+\.\S+$/.test(email)) {
      errors.email = 'Enter a full email address, such as name@email.com.';
    }
  }
  if (!v.message.trim()) errors.message = 'Tell us a little about what you need.';
  return errors;
}

export default function ServicesEnquiryForm({ kind }: { kind: Kind }) {
  const form = forms[kind];
  const [values, setValues] = useState<Values>(emptyValues);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');
  const sentHeading = useRef<HTMLHeadingElement>(null);

  // The form is replaced on success, so move focus to the confirmation.
  useEffect(() => {
    if (status === 'sent') sentHeading.current?.focus();
  }, [status]);

  const fieldId = (name: FieldName) => `${kind}-enquiry-${name}`;

  /** Props every field shares, with the error linked for screen readers. */
  const field = (name: FieldName) => ({
    id: fieldId(name),
    name,
    value: values[name],
    error: errors[name],
    'aria-describedby': errors[name] ? `${fieldId(name)}-error` : undefined,
    onChange: (event: { target: { value: string } }) => {
      const { value } = event.target;
      setValues((prev) => ({ ...prev, [name]: value }));
      // Phone and email share one rule, so editing either clears both.
      const cleared: Errors =
        name === 'phone' || name === 'email'
          ? { phone: undefined, email: undefined }
          : { [name]: undefined };
      setErrors((prev) => ({ ...prev, ...cleared }));
    },
  });

  const summary = [
    form.greeting,
    ...(
      [
        ['Name', values.name],
        ['Organisation', values.organisation],
        ['Phone', values.phone],
        ['Email', values.email],
        [form.choiceLabel.replace('?', ''), values.choice],
        ['Message', values.message],
      ] as const
    )
      .filter(([, value]) => value.trim())
      .map(([label, value]) => `${label}: ${value.trim()}`),
  ].join('\n');

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'sending') return;

    const found = validate(kind, values);
    setErrors(found);
    const firstInvalid = FIELD_ORDER.find((name) => found[name]);
    if (firstInvalid) {
      setStatus('idle');
      document.getElementById(fieldId(firstInvalid))?.focus();
      return;
    }

    const botcheck = new FormData(event.currentTarget).has('botcheck');
    setStatus('sending');

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        signal: controller.signal,
        // Empty fields are undefined, so they are left out of the message.
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: form.subject(values),
          from_name: values.name.trim(),
          botcheck,
          serviceType: kind,
          name: values.name.trim(),
          organisation: values.organisation.trim() || undefined,
          phone: values.phone.trim() || undefined,
          email: values.email.trim() || undefined,
          [kind === 'business' ? 'scale' : 'occasion']: values.choice || undefined,
          message: values.message.trim(),
        }),
      });
      const result = await response.json();
      if (result?.success === true) {
        setValues(emptyValues);
        setStatus('sent');
      } else {
        setStatus('failed');
      }
    } catch {
      setStatus('failed');
    } finally {
      window.clearTimeout(timeout);
    }
  };

  const panel =
    'max-w-3xl rounded-vee border border-vee-line-soft bg-white px-5 py-7 dark:border-white/10 sm:px-8';

  if (status === 'sent') {
    return (
      <div className={panel}>
        <h3
          ref={sentHeading}
          tabIndex={-1}
          className="text-2xl font-bold text-vee-charcoal focus:outline-none"
        >
          Your message is sent
        </h3>
        <p className="mt-3 text-base leading-relaxed text-vee-slate-700">
          Thank you. We reply within 24 hours. If you would rather talk now, chat with us on
          WhatsApp.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button
            href={whatsappUrl(form.greeting)}
            external
            data-analytics-position={`${kind}-form-success`}
          >
            Chat on WhatsApp
          </Button>
          <Button variant="outline" className={outlineOnDark} onClick={() => setStatus('idle')}>
            Send another message
          </Button>
        </div>
      </div>
    );
  }

  const sending = status === 'sending';

  return (
    <form onSubmit={submit} noValidate aria-busy={sending} className={`grid gap-5 ${panel}`}>
      <div className={kind === 'business' ? 'grid gap-5 sm:grid-cols-2' : 'grid gap-5'}>
        <TextField label="Full name" autoComplete="name" aria-required {...field('name')} />
        {kind === 'business' ? (
          <TextField
            label="Organisation"
            autoComplete="organization"
            aria-required
            {...field('organisation')}
          />
        ) : null}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          label="Phone"
          type="tel"
          autoComplete="tel"
          hint="Give us a phone number, an email address or both."
          {...field('phone')}
        />
        <TextField label="Email" type="email" autoComplete="email" {...field('email')} />
      </div>

      <SelectField label={form.choiceLabel} {...field('choice')}>
        <option value="">Choose one (optional)</option>
        {form.choices.map((choice) => (
          <option key={choice} value={choice}>
            {choice}
          </option>
        ))}
      </SelectField>

      <TextAreaField label="Message" rows={5} aria-required {...field('message')} />

      {/* FormField shows each error but gives it no id, so the fields point here. */}
      {FIELD_ORDER.map((name) =>
        errors[name] ? (
          <span key={name} id={`${fieldId(name)}-error`} hidden>
            {errors[name]}
          </span>
        ) : null
      )}

      {/* Web3Forms honeypot. People never see it, bots tick it. */}
      <input
        type="checkbox"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      {status === 'failed' ? (
        <div role="alert" className="rounded-vee border border-vee-danger px-5 py-5">
          <h3 className="text-base font-bold text-vee-danger dark:text-white">
            We could not confirm that your message was sent
          </h3>
          <p className="mt-2 text-base leading-relaxed text-vee-slate-700">
            Your details are still in the form. Try again, or send them to us on WhatsApp.
          </p>
          <div className="mt-4">
            <Button
              href={whatsappUrl(summary)}
              external
              variant="outline"
              className={outlineOnDark}
              data-analytics-position={`${kind}-form-error`}
            >
              Send these details on WhatsApp
            </Button>
          </div>
        </div>
      ) : null}

      <div className="flex flex-wrap gap-3">
        <Button type="submit" disabled={sending}>
          {sending ? 'Sending...' : form.submitLabel}
        </Button>
        <Button
          href={whatsappUrl(form.greeting)}
          external
          variant="outline"
          className={outlineOnDark}
          data-analytics-position={`${kind}-form`}
        >
          Chat on WhatsApp
        </Button>
      </div>
    </form>
  );
}
