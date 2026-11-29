"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { AlertIcon, CheckIcon, SpinnerIcon } from "@/components/icons";
import {
  CONTACT_LIMITS,
  validateContact,
  type ContactErrors,
  type ContactField,
  type ContactInput,
  type ContactResponse,
} from "@/lib/contact";

type Status =
  | { state: "idle" }
  | { state: "submitting" }
  | { state: "success"; name: string }
  | { state: "error"; message: string };

const EMPTY_FORM: ContactInput = { name: "", email: "", message: "" };
const FIELD_ORDER: ContactField[] = ["name", "email", "message"];

export function ContactForm() {
  const [values, setValues] = useState<ContactInput>(EMPTY_FORM);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>({ state: "idle" });
  // After the first submit we check again on every keystroke, so errors clear as the user fixes them.
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const isSubmitting = status.state === "submitting";

  function updateField(field: ContactField, value: string) {
    const next = { ...values, [field]: value };
    setValues(next);
    if (hasSubmitted) {
      const result = validateContact(next);
      setErrors(result.ok ? {} : result.errors);
    }
  }

  function focusFirstError(fieldErrors: ContactErrors) {
    const first = FIELD_ORDER.find((field) => fieldErrors[field]);
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setHasSubmitted(true);

    // 1. Check on the client first, for instant feedback.
    const result = validateContact(values);
    if (!result.ok) {
      setErrors(result.errors);
      setStatus({ state: "idle" });
      focusFirstError(result.errors);
      return;
    }

    setErrors({});
    setStatus({ state: "submitting" });

    // 2. The server checks again. Never trust the client alone.
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(result.data),
      });
      const body = (await response.json().catch(() => null)) as ContactResponse | null;

      if (response.ok && body?.ok) {
        setStatus({ state: "success", name: result.data.name });
        setValues(EMPTY_FORM);
        setHasSubmitted(false);
        return;
      }

      if (body && !body.ok && body.errors) {
        setErrors(body.errors);
        focusFirstError(body.errors);
      }
      setStatus({
        state: "error",
        message: (body && !body.ok && body.error) || "We couldn't send your message. Please try again.",
      });
    } catch {
      // fetch only throws on network failure (offline, DNS, server down).
      setStatus({
        state: "error",
        message: "We couldn't reach the server. Check your connection and try again.",
      });
    }
  }

  if (status.state === "success") {
    return (
      <div role="status" className="flex flex-col items-start rounded-3xl border border-line bg-surface p-8 sm:p-10">
        <span className="flex size-12 items-center justify-center rounded-full bg-success-soft text-success">
          <CheckIcon className="size-6" />
        </span>
        <h2 className="mt-6 font-serif text-3xl font-medium tracking-tight">Message sent</h2>
        <p className="mt-2 max-w-md text-muted">
          Thanks, {status.name}. We&rsquo;ve received your message and will reply within one working day.
        </p>
        <button
          type="button"
          onClick={() => setStatus({ state: "idle" })}
          className="mt-8 rounded-full border border-line px-5 py-2.5 text-sm font-medium transition hover:border-accent/40 hover:text-accent"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      aria-busy={isSubmitting}
      className="rounded-3xl border border-line bg-surface p-6 shadow-[0_24px_60px_-40px_rgba(60,35,20,0.5)] sm:p-10"
    >
      <fieldset disabled={isSubmitting} className="space-y-6">
        <legend className="sr-only">Contact details</legend>

        <Field id="name" label="Full name" error={errors.name}>
          {(aria) => (
            <input
              {...aria}
              type="text"
              autoComplete="name"
              maxLength={CONTACT_LIMITS.name}
              value={values.name}
              onChange={(e) => updateField("name", e.target.value)}
              placeholder="Jane Doe"
              className={inputClass(Boolean(errors.name))}
            />
          )}
        </Field>

        <Field id="email" label="Email address" error={errors.email}>
          {(aria) => (
            <input
              {...aria}
              type="email"
              inputMode="email"
              autoComplete="email"
              maxLength={CONTACT_LIMITS.email}
              value={values.email}
              onChange={(e) => updateField("email", e.target.value)}
              placeholder="jane@company.com"
              className={inputClass(Boolean(errors.email))}
            />
          )}
        </Field>

        <Field id="message" label="How can we help?" error={errors.message}>
          {(aria) => (
            <textarea
              {...aria}
              rows={6}
              maxLength={CONTACT_LIMITS.message}
              value={values.message}
              onChange={(e) => updateField("message", e.target.value)}
              placeholder="Tell us which documents you need attested, translated or cleared…"
              className={inputClass(Boolean(errors.message), true)}
            />
          )}
        </Field>

        {status.state === "error" && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-2xl border border-danger/25 bg-danger-soft px-4 py-3.5 text-sm text-danger"
          >
            <AlertIcon className="mt-0.5 size-5 shrink-0" />
            <p>{status.message}</p>
          </div>
        )}

        <div className="flex flex-col-reverse gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted">All fields are required.</p>
          <button
            type="submit"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-accent px-7 text-sm font-semibold text-paper transition hover:bg-accent-strong disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting ? (
              <>
                <SpinnerIcon className="size-4" />
                Sending…
              </>
            ) : (
              "Send message"
            )}
          </button>
        </div>
      </fieldset>
    </form>
  );
}

interface FieldAria {
  id: string;
  name: string;
  required: true;
  "aria-invalid": boolean;
  "aria-describedby": string | undefined;
}

/** Label + control + error message, with the accessibility wiring done once. */
function Field({
  id,
  label,
  error,
  children,
}: {
  id: ContactField;
  label: string;
  error?: string;
  children: (aria: FieldAria) => ReactNode;
}) {
  const errorId = `${id}-error`;
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-ink">
        {label}
      </label>
      {children({
        id,
        name: id,
        required: true,
        "aria-invalid": Boolean(error),
        "aria-describedby": error ? errorId : undefined,
      })}
      {error && (
        <p id={errorId} className="mt-2 flex items-center gap-1.5 text-sm text-danger">
          <AlertIcon className="size-4 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

function inputClass(hasError: boolean, multiline = false): string {
  const base =
    "block w-full rounded-xl border bg-paper px-4 text-[15px] text-ink transition outline-none placeholder:text-muted/70 focus:ring-4 disabled:opacity-60";
  const height = multiline ? "min-h-36 resize-y py-3 leading-relaxed" : "h-12";
  return hasError
    ? `${base} ${height} border-danger/60 focus:border-danger focus:ring-danger/15`
    : `${base} ${height} border-line focus:border-accent/60 focus:ring-accent/15`;
}
