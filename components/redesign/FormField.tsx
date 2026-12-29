import type {
  InputHTMLAttributes,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";

const fieldClasses =
  "w-full rounded-vee border border-vee-line bg-white px-4 py-3 text-base text-vee-charcoal placeholder:text-vee-slate-500 focus:border-vee-navy focus:outline-none focus:ring-2 focus:ring-vee-navy/30 aria-[invalid=true]:border-vee-danger";

type BaseProps = {
  label: string;
  hint?: string;
  error?: string;
};

function FieldShell({
  label,
  hint,
  error,
  htmlFor,
  children,
}: BaseProps & { htmlFor: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={htmlFor} className="text-sm font-semibold text-vee-charcoal">
        {label}
      </label>
      {children}
      {hint && !error ? (
        <p className="text-sm text-vee-slate-600">{hint}</p>
      ) : null}
      {error ? (
        <p role="alert" className="text-sm font-medium text-vee-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function TextField({
  label,
  hint,
  error,
  id,
  ...props
}: BaseProps & InputHTMLAttributes<HTMLInputElement>) {
  const fieldId = id ?? props.name ?? label.toLowerCase().replace(/\s+/g, "-");
  return (
    <FieldShell label={label} hint={hint} error={error} htmlFor={fieldId}>
      <input
        id={fieldId}
        aria-invalid={error ? true : undefined}
        className={fieldClasses}
        {...props}
      />
    </FieldShell>
  );
}

export function SelectField({
  label,
  hint,
  error,
  id,
  children,
  ...props
}: BaseProps & SelectHTMLAttributes<HTMLSelectElement>) {
  const fieldId = id ?? props.name ?? label.toLowerCase().replace(/\s+/g, "-");
  return (
    <FieldShell label={label} hint={hint} error={error} htmlFor={fieldId}>
      <select
        id={fieldId}
        aria-invalid={error ? true : undefined}
        className={fieldClasses}
        {...props}
      >
        {children}
      </select>
    </FieldShell>
  );
}

export function TextAreaField({
  label,
  hint,
  error,
  id,
  rows = 4,
  ...props
}: BaseProps & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const fieldId = id ?? props.name ?? label.toLowerCase().replace(/\s+/g, "-");
  return (
    <FieldShell label={label} hint={hint} error={error} htmlFor={fieldId}>
      <textarea
        id={fieldId}
        rows={rows}
        aria-invalid={error ? true : undefined}
        className={fieldClasses}
        {...props}
      />
    </FieldShell>
  );
}
