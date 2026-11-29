import sanitizeHtml from "sanitize-html";

const NAMED_ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
  ndash: "–",
  mdash: "—",
  hellip: "…",
  lsquo: "‘",
  rsquo: "’",
  ldquo: "“",
  rdquo: "”",
  laquo: "«",
  raquo: "»",
  copy: "©",
  reg: "®",
  trade: "™",
};

/**
 * Turns HTML entities into real characters.
 * WordPress encodes typography in titles, e.g. "&#8211;" becomes "–".
 * Handles decimal (&#8211;), hex (&#x2013;) and common named (&ndash;) entities.
 */
export function decodeEntities(input: string): string {
  return input.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, entity: string) => {
    if (entity.startsWith("#")) {
      const isHex = entity[1].toLowerCase() === "x";
      const codePoint = parseInt(entity.slice(isHex ? 2 : 1), isHex ? 16 : 10);
      const valid = Number.isInteger(codePoint) && codePoint > 0 && codePoint <= 0x10ffff;
      return valid ? String.fromCodePoint(codePoint) : match;
    }
    return NAMED_ENTITIES[entity.toLowerCase()] ?? match;
  });
}

/**
 * HTML to plain text, for titles, excerpts and <meta> tags.
 * Tags are removed first and entities decoded after, so encoded markup such as
 * "&lt;b&gt;" stays as text. React escapes it again when rendering.
 */
export function stripHtml(html: string): string {
  return decodeEntities(html.replace(/<[^>]*>/g, " "))
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Cleans WordPress post content before it goes into dangerouslySetInnerHTML.
 * Keeps normal article markup and removes scripts, inline event handlers and
 * javascript: URLs, in case the CMS ever holds content we didn't write.
 */
export function sanitizeContent(html: string): string {
  return sanitizeHtml(html, {
    allowedTags: [...sanitizeHtml.defaults.allowedTags, "img", "figure", "figcaption"],
    allowedAttributes: {
      ...sanitizeHtml.defaults.allowedAttributes,
      img: ["src", "alt", "width", "height", "loading"],
      a: ["href", "name", "target", "rel"],
    },
    allowedSchemes: ["http", "https", "mailto", "tel"],
    transformTags: {
      // External links open safely in a new tab.
      a: (tagName, attribs) => {
        const isExternal = /^https?:\/\//i.test(attribs.href ?? "");
        return {
          tagName,
          attribs: isExternal ? { ...attribs, target: "_blank", rel: "noopener noreferrer" } : attribs,
        };
      },
    },
  });
}

/** Approximate reading time at ~200 words per minute (at least 1 minute). */
export function readingMinutes(html: string): number {
  const words = stripHtml(html).split(" ").filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
