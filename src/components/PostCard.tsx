import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";
import { PostImage } from "@/components/PostImage";
import { PostMeta } from "@/components/PostMeta";
import type { PostSummary } from "@/lib/types";

interface PostCardProps {
  post: PostSummary;
  /** h2 on the blog list, h3 inside a section that already has an h2. */
  headingLevel?: "h2" | "h3";
  /** Load the image eagerly for cards visible on first paint. */
  priority?: boolean;
}

/**
 * Reusable post card. The whole card is clickable through one link: the title's
 * ::after covers the card. Screen readers hear one link (the title), not three.
 */
export function PostCard({ post, headingLevel: Heading = "h2", priority = false }: PostCardProps) {
  const href = `/blog/${post.slug}`;
  const category = post.categories[0];

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-[0_18px_40px_-24px_rgba(60,35,20,0.45)] has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-accent has-[a:focus-visible]:ring-offset-2 has-[a:focus-visible]:ring-offset-paper">
      <PostImage
        src={post.featuredImage}
        alt=""
        label={category}
        priority={priority}
        sizes="(min-width: 1024px) 384px, (min-width: 640px) 50vw, 100vw"
      />

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <PostMeta date={post.date} category={category} />

        <Heading className="mt-3 font-serif text-[1.375rem] leading-snug font-medium tracking-tight text-ink text-balance">
          <Link href={href} className="after:absolute after:inset-0 focus-visible:outline-none">
            {post.title}
          </Link>
        </Heading>

        <p className="mt-2.5 line-clamp-3 text-[15px] leading-relaxed text-muted">{post.excerpt}</p>

        <div className="mt-auto flex items-center justify-between pt-6 text-sm">
          <span className="text-muted">{post.readingMinutes} min read</span>
          <span className="inline-flex items-center gap-1.5 font-medium text-accent">
            Read article
            <ArrowRightIcon className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </article>
  );
}
