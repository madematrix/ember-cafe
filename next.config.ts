import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Photos live in public/images. Next.js serves each one resized for the
    // screen as WebP (quick to make) and caches it for a year.
    formats: ["image/webp"],
    minimumCacheTTL: 31536000,
  },
};

export default nextConfig;
