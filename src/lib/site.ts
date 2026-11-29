function resolveSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return "http://localhost:3000";
}

export const siteConfig = {
  name: "Cendale Journal",
  company: "Cendale Documents Clearing Services FZCO",
  description:
    "Practical guides to document attestation, visas, translation and business setup in the UAE.",
  url: resolveSiteUrl(),
} as const;
