import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactCta } from "@/components/ContactCta";
import { ArrowLeftIcon } from "@/components/icons";
import { PostCard } from "@/components/PostCard";
import { PostImage } from "@/components/PostImage";
import { PostMeta } from "@/components/PostMeta";
import { parseWpDate } from "@/lib/format";
import { getAllPosts, getPostBySlug, getRelatedPosts } from "@/lib/posts";
import { siteConfig } from "@/lib/site";

type PageProps = { params: Promise<{ slug: string }> };

/** Builds every post as static HTML at build time. */
export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Article not found" };

  const url = `/blog/${post.slug}`;
  const images = post.featuredImage ? [{ url: post.featuredImage, width: 800, height: 450, alt: post.title }] : [];

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.excerpt,
      publishedTime: parseWpDate(post.date).toISOString(),
      section: post.categories[0],
      images,
    },
    twitter: {
      card: post.featuredImage ? "summary_large_image" : "summary",
      title: post.title,
      description: post.excerpt,
    },
  };
}

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound(); // renders app/not-found.tsx with a real 404 status

  const related = getRelatedPosts(post);

  // Article structured data, which search engines can show as a rich result.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: parseWpDate(post.date).toISOString(),
    image: post.featuredImage ?? undefined,
    articleSection: post.categories,
    mainEntityOfPage: `${siteConfig.url}/blog/${post.slug}`,
    publisher: { "@type": "Organization", name: siteConfig.company },
  };

  return (
    <>
      <script
        type="application/ld+json"
        // Escape "<" so content can never close the script tag early.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <article>
        <header className="mx-auto max-w-3xl px-5 pt-10 sm:px-8 sm:pt-16">
          <Link
            href="/blog"
            className="group inline-flex items-center gap-2 text-sm font-medium text-muted transition hover:text-ink"
          >
            <ArrowLeftIcon className="size-4 transition-transform group-hover:-translate-x-0.5" />
            All articles
          </Link>

          <PostMeta
            className="mt-10"
            date={post.date}
            category={post.categories.join(", ")}
            readingMinutes={post.readingMinutes}
          />

          <h1 className="mt-5 font-serif text-4xl leading-[1.08] font-medium tracking-tight text-balance sm:text-5xl lg:text-6xl">
            {post.title}
          </h1>

          <p className="mt-6 text-xl leading-relaxed text-pretty text-muted">{post.excerpt}</p>
        </header>

        <div className="mx-auto mt-10 max-w-5xl px-5 sm:mt-14 sm:px-8">
          <PostImage
            src={post.featuredImage}
            alt={post.title}
            label={post.categories[0]}
            priority
            sizes="(min-width: 1024px) 960px, 100vw"
            className="rounded-2xl sm:rounded-3xl"
          />
        </div>

        {/* Sanitized in lib/posts.ts (sanitizeContent) before it gets here. */}
        <div
          className="wp-content mx-auto max-w-[68ch] px-5 py-12 sm:px-0 sm:py-16"
          dangerouslySetInnerHTML={{ __html: post.contentHtml }}
        />
      </article>

      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <ContactCta />
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
          <div className="flex items-end justify-between gap-4 border-b border-line pb-5">
            <h2 id="related-heading" className="font-serif text-3xl font-medium tracking-tight">
              Keep reading
            </h2>
            <Link href="/blog" className="text-sm font-medium text-accent hover:text-accent-strong">
              View all
            </Link>
          </div>
          <ul className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {related.map((item) => (
              <li key={item.id}>
                <PostCard post={item} headingLevel="h3" />
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
