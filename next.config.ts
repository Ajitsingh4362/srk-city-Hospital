import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Photos uploaded from the admin panel live in Supabase Storage
  images: { minimumCacheTTL: 2678400, remotePatterns: [{ protocol: "https", hostname: "*.supabase.co", pathname: "/storage/v1/object/public/**" }] },
  // Browsers keep the site's own pictures for a day instead of re-checking them on every page
  async headers() {
    return [{ source: "/images/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }] }];
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
