/** A field as the WordPress REST API returns it: `{ rendered: "<p>HTML</p>" }`. */
export interface WPRendered {
  rendered: string;
}

/** Raw post shape from posts.json (same as /wp-json/wp/v2/posts). */
export interface WPPost {
  id: number;
  slug: string;
  date: string;
  title: WPRendered;
  excerpt: WPRendered;
  content: WPRendered;
  featured_image: string | null;
  categories: string[];
}

/** Post after cleaning: plain-text title/excerpt, sanitized content HTML. */
export interface Post {
  id: number;
  slug: string;
  /** ISO date string from WordPress, e.g. "2024-05-12T10:00:00". */
  date: string;
  title: string;
  excerpt: string;
  contentHtml: string;
  featuredImage: string | null;
  categories: string[];
  readingMinutes: number;
}

/** What the list page needs. Leaves out the full content so the client bundle stays small. */
export type PostSummary = Omit<Post, "contentHtml">;
