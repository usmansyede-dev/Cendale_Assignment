import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";

/** End-of-article prompt that sends readers to the contact form. */
export function ContactCta() {
  return (
    <aside className="relative overflow-hidden rounded-3xl bg-ink px-6 py-10 text-paper sm:px-12 sm:py-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full border-[40px] border-accent/30"
      />
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Need a hand?</p>
      <h2 className="mt-3 max-w-xl font-serif text-3xl leading-tight font-medium tracking-tight text-balance sm:text-4xl">
        Let our team handle the paperwork for you.
      </h2>
      <p className="mt-3 max-w-lg text-paper/70">
        Attestation, translation, visas and company documents. Tell us what you need and we&rsquo;ll reply within
        one working day.
      </p>
      <Link
        href="/contact"
        className="group mt-8 inline-flex items-center gap-2 rounded-full bg-paper px-5 py-3 text-sm font-semibold text-ink transition hover:bg-accent-soft"
      >
        Contact us
        <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
      </Link>
    </aside>
  );
}
