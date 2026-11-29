const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

/**
 * WordPress dates like "2024-05-12T10:00:00" have no timezone. JavaScript would
 * read them in the local timezone, so the server and the browser could show
 * different days. We read them as UTC so every environment gives the same result.
 */
export function parseWpDate(iso: string): Date {
  const hasTimezone = /(?:Z|[+-]\d{2}:?\d{2})$/i.test(iso);
  return new Date(hasTimezone ? iso : `${iso}Z`);
}

/** "2024-05-12T10:00:00" to "12 May 2024". */
export function formatDate(iso: string): string {
  return dateFormatter.format(parseWpDate(iso));
}
