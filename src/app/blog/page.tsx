import type { Metadata } from "next";
import { BlogExplorer } from "@/components/BlogExplorer";
import { getAllPosts, toSummary } from "@/lib/posts";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Journal",
  description: siteConfig.description,
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  // Server component: loads the data here and sends only summaries to the client-side search.
  const posts = getAllPosts().map(toSummary);

  return (
    <>
      <section className="mx-auto max-w-6xl px-5 pt-14 pb-10 sm:px-8 sm:pt-20 sm:pb-14">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">The Cendale Journal</p>
        <h1 className="mt-5 max-w-4xl font-serif text-[2.6rem] leading-[1.04] font-medium tracking-tight text-balance sm:text-6xl lg:text-7xl">
          Clear guides to documents, visas and <em className="text-accent">doing business</em> in the UAE.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
          Step-by-step advice from the team that handles attestation, translation and government approvals every
          day.
        </p>
      </section>

      <BlogExplorer posts={posts} />
    </>
  );
}
