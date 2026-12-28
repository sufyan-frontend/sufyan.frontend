import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  images: {
    // Project screenshots uploaded through the admin panel are committed to the
    // GitHub data repo and served from raw.githubusercontent.com. Screenshots
    // that predate the CMS still live in this app's public/ folder and need no
    // entry here.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "raw.githubusercontent.com",
        pathname: "/**",
      },
    ],
  },
  async headers() {
    return [
      {
        // Security headers on every route. The CSP is deliberately minimal
        // (frame-ancestors/base-uri/object-src only) so it hardens against
        // clickjacking, base-URI hijacking, and object injection WITHOUT a
        // script-src rule that would break the inline JSON-LD and Clarity tags.
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'" },
        ],
      },
      {
        source: "/sitemap.xml",
        headers: [
          { key: "Content-Type", value: "application/xml; charset=utf-8" },
          { key: "Cache-Control", value: "public, max-age=0, must-revalidate" },
        ],
      },
      {
        source: "/robots.txt",
        headers: [
          { key: "Content-Type", value: "text/plain; charset=utf-8" },
        ],
      },
    ];
  },
  async rewrites() {
    // Static app user guides in public/guides/<app>/index.html, opened from a QR code in the app.
    return [{ source: "/guides/cctv-wall-pro", destination: "/guides/cctv-wall-pro/index.html" }];
  },
  async redirects() {
    return [
      // DrawPad is sold on Amazon only; old links to its APK open its page.
      { source: "/apps/drawpad.apk", destination: "/apps/drawpad", permanent: true },
      // Older, thinner posts were superseded by newer versions and are noindexed.
      // 301 them to their replacements so links/crawlers don't dead-end.
      { source: "/blog/react-performance", destination: "/blog/react-performance-2026", permanent: true },
      { source: "/blog/nextjs-app-router-guide", destination: "/blog/nextjs-server-components-guide", permanent: true },
      // Screenshots moved out of space-named folders and were converted to WebP.
      // Keep old image URLs (search results, shared links) resolving.
      { source: "/porfolio%20image/:name.png", destination: "/images/projects/:name.webp", permanent: true },
      { source: "/practicewebsite/chabot.png", destination: "/images/practice/chatbot.webp", permanent: true },
      { source: "/practicewebsite/:name.png", destination: "/images/practice/:name.webp", permanent: true },
    ];
  },
};

export default nextConfig;
