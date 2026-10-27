import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Every photograph is served at quality 90 (Next.js rounds any requested quality to the nearest listed value).
    qualities: [90],
    // Vercel bills each transformation and caches its result: one format halves the variants kept.
    formats: ["image/webp"],
    // The source photographs are 2400px wide, so no larger width is ever generated.
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2400],
    // Each size is made once and reused for 31 days.
    minimumCacheTTL: 2678400,
  },
};

export default nextConfig;
