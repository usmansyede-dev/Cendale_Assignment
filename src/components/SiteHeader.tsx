import Link from "next/link";
import { NavLinks } from "@/components/NavLinks";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-paper/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link href="/blog" className="group flex items-baseline gap-2" aria-label="Cendale Journal, home">
          <span className="font-serif text-[1.6rem] leading-none font-semibold tracking-tight">
            Cendale<span className="text-accent">.</span>
          </span>
          <span className="hidden text-[11px] font-medium uppercase tracking-[0.22em] text-muted sm:inline">
            Journal
          </span>
        </Link>
        <NavLinks />
      </div>
    </header>
  );
}
