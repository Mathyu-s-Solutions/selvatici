import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // `/` has no page of its own: the site lives under /it and /en.
  async redirects() {
    return [{ source: "/", destination: "/it", permanent: false }];
  },
  // Vercel added this one by itself.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [{ key: "Strict-Transport-Security", value: "max-age=63072000" }],
      },
      // The test address stays out of search engines.
      {
        source: "/:path*",
        has: [{ type: "host", value: ".*\\.workers\\.dev" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
    ];
  },
  images: {
    // Photography is imported statically, so only the output formats matter here.
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
