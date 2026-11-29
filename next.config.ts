import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // picsum.photos answers with a redirect to its CDN host, so both are allowed.
    remotePatterns: [
      { protocol: "https", hostname: "picsum.photos" },
      { protocol: "https", hostname: "fastly.picsum.photos" },
    ],
  },

  async redirects() {
    return [
      // Old WordPress permalinks: /2024/05/how-to-attest-documents-in-dubai
      // `permanent: true` makes Next.js answer with 308 (the method-preserving
      // version of 301), so search engines move the ranking to the new URL.
      {
        source: "/:year(\\d{4})/:month(\\d{2})/:slug",
        destination: "/blog/:slug",
        permanent: true,
      },
      // The blog is the whole site for now.
      {
        source: "/",
        destination: "/blog",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
