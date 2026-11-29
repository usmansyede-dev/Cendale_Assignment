import type { MetadataRoute } from "next";
import { parseWpDate } from "@/lib/format";
import { getAllPosts } from "@/lib/posts";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;

  return [
    { url: `${base}/blog`, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/contact`, changeFrequency: "yearly", priority: 0.5 },
    ...getAllPosts().map((post) => ({
      url: `${base}/blog/${post.slug}`,
      lastModified: parseWpDate(post.date),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
