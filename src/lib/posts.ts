import rawPosts from "@/data/posts.json";
import { readingMinutes, sanitizeContent, stripHtml } from "@/lib/html";
import type { Post, PostSummary, WPPost } from "@/lib/types";

// Type-checks the JSON against the WordPress shape at compile time.
const wpPosts: WPPost[] = rawPosts;

/** Converts a raw WordPress post into the shape the UI uses. Runs once per post. */
function normalizePost(post: WPPost): Post {
  return {
    id: post.id,
    slug: post.slug,
    date: post.date,
    title: stripHtml(post.title.rendered),
    excerpt: stripHtml(post.excerpt.rendered),
    contentHtml: sanitizeContent(post.content.rendered),
    featuredImage: post.featured_image,
    categories: post.categories,
    readingMinutes: readingMinutes(post.content.rendered),
  };
}

// Newest first. ISO date strings sort correctly as plain strings.
const posts: Post[] = wpPosts.map(normalizePost).sort((a, b) => b.date.localeCompare(a.date));

export function getAllPosts(): Post[] {
  return posts;
}

export function getPostBySlug(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}

export function toSummary({ contentHtml, ...summary }: Post): PostSummary {
  void contentHtml; // left out on purpose: the list page doesn't need the full body
  return summary;
}

/** Posts that share a category come first, then the newest of the rest. */
export function getRelatedPosts(current: Post, limit = 3): PostSummary[] {
  const others = posts.filter((post) => post.slug !== current.slug);
  const sharesCategory = (post: Post) => post.categories.some((c) => current.categories.includes(c));

  return [...others.filter(sharesCategory), ...others.filter((post) => !sharesCategory(post))]
    .slice(0, limit)
    .map(toSummary);
}
