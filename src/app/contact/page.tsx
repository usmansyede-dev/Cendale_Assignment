import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { CheckIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell us which documents you need attested, translated or cleared. We reply within one working day.",
  alternates: { canonical: "/contact" },
};

const PROMISES = [
  "A reply within one working day",
  "Attestation, translation, visas and business setup",
  "Clear pricing before any work starts",
];

export default function ContactPage() {
  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-5 pt-14 pb-24 sm:px-8 sm:pt-20 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
      <div className="lg:pt-6">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">Contact</p>
        <h1 className="mt-5 font-serif text-[2.6rem] leading-[1.05] font-medium tracking-tight text-balance sm:text-6xl">
          Tell us what you need <em className="text-accent">cleared</em>.
        </h1>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
          Send a short note about your documents and where they need to be used. A specialist will get back to you
          with the next steps.
        </p>

        <ul className="mt-10 space-y-4">
          {PROMISES.map((item) => (
            <li key={item} className="flex items-center gap-3 text-[15px]">
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                <CheckIcon className="size-3.5" />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>

      <ContactForm />
    </div>
  );
}
