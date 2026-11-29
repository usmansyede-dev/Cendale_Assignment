/**
 * Contact form validation. The client and the API route both import this file,
 * so the two can never disagree about what valid input is.
 */

export interface ContactInput {
  name: string;
  email: string;
  message: string;
}

export type ContactField = keyof ContactInput;
export type ContactErrors = Partial<Record<ContactField, string>>;

export type ContactValidation =
  | { ok: true; data: ContactInput }
  | { ok: false; errors: ContactErrors };

/** Response body of POST /api/contact. */
export type ContactResponse =
  | { ok: true }
  | { ok: false; error: string; errors?: ContactErrors };

export const CONTACT_LIMITS = { name: 100, email: 254, message: 5000 } as const;

// Practical email check: something@something.tld, no spaces.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function readString(source: Record<string, unknown>, key: ContactField): string {
  const value = source[key];
  return typeof value === "string" ? value.trim() : "";
}

/** Accepts `unknown` because the API route can receive any JSON at all. */
export function validateContact(input: unknown): ContactValidation {
  const source = typeof input === "object" && input !== null ? (input as Record<string, unknown>) : {};

  const data: ContactInput = {
    name: readString(source, "name"),
    email: readString(source, "email"),
    message: readString(source, "message"),
  };

  const errors: ContactErrors = {};

  if (!data.name) errors.name = "Please enter your name.";
  else if (data.name.length > CONTACT_LIMITS.name) errors.name = `Name must be under ${CONTACT_LIMITS.name} characters.`;

  if (!data.email) errors.email = "Please enter your email address.";
  else if (data.email.length > CONTACT_LIMITS.email || !EMAIL_PATTERN.test(data.email))
    errors.email = "Please enter a valid email address, like name@company.com.";

  if (!data.message) errors.message = "Please tell us how we can help.";
  else if (data.message.length > CONTACT_LIMITS.message)
    errors.message = `Message must be under ${CONTACT_LIMITS.message} characters.`;

  return Object.keys(errors).length > 0 ? { ok: false, errors } : { ok: true, data };
}
