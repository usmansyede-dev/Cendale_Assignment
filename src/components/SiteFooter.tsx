import Link from "next/link";
import { siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          © {new Date().getFullYear()} {siteConfig.company}
        </p>
        <div className="flex gap-6">
          <Link href="/blog" className="transition hover:text-ink">
            Journal
          </Link>
          <Link href="/contact" className="transition hover:text-ink">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
