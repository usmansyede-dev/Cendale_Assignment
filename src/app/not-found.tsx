import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center px-5 py-24 text-center sm:py-32">
      <p className="font-serif text-[7rem] leading-none font-medium tracking-tighter text-accent/90 sm:text-[10rem]">
        404
      </p>
      <h1 className="mt-6 font-serif text-3xl font-medium tracking-tight text-balance sm:text-4xl">
        We couldn&rsquo;t find that page.
      </h1>
      <p className="mt-4 max-w-md text-lg text-muted">
        It may have moved during our move to the new site, or the link may be mistyped. The article you want is
        probably in the journal.
      </p>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/blog"
          className="group inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-paper transition hover:opacity-90"
        >
          Browse all articles
          <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center rounded-full border border-line px-6 py-3 text-sm font-semibold transition hover:border-accent/40 hover:text-accent"
        >
          Contact us
        </Link>
      </div>
    </section>
  );
}
