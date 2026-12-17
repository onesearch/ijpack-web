import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Cloudflare Workers has no image optimizer wired up, so /_next/image would only pass the
    // original file through. Images are pre-converted to WebP in public/assets instead
    // (sources are kept in assets-src/), and served directly with cache headers (public/_headers).
    unoptimized: true,
  },
  // Keep a single public host so search engines don't see www as a duplicate site.
  redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.daelimijpack.com" }],
        destination: "https://daelimijpack.com/:path*",
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
