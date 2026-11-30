import type { NextConfig } from "next";
import path from "path";

const baseSecurityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=()",
  },
];

/**
 * Legacy static pay-link page (/p, /p/index.html). The React /p/{token}
 * route gets a stricter per-request nonce CSP from src/proxy.ts.
 * frame-ancestors 'none' — React landing is not iframed; blocks clickjacking.
 */
const isProd = process.env.NODE_ENV === "production";

const paylinkCsp = [
  "default-src 'self'",
  "base-uri 'self'",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "img-src 'self' data:",
  "font-src 'self' https://fonts.gstatic.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  // React dev uses eval() for callstacks; production never does.
  isProd ? "script-src 'self' 'unsafe-inline'" : "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
  "connect-src 'self'",
  "form-action 'self'",
  // Production only: Safari applies this to http://localhost (and LAN IPs),
  // rewriting dev assets to https:// so /p/… loads unstyled with dead buttons.
  ...(isProd ? ["upgrade-insecure-requests"] : []),
].join("; ");

const nextConfig: NextConfig = {
  output: "standalone",
  turbopack: {
    root: path.join(__dirname),
  },
  async rewrites() {
    // `/p/{token}` is the Next.js React landing (OG + UI).
    // Keep `/p` → static index for empty path bookmarks only.
    return [{ source: "/p", destination: "/p/index.html" }];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: baseSecurityHeaders,
      },
      {
        source: "/p",
        headers: [{ key: "Content-Security-Policy", value: paylinkCsp }],
      },
      // `/p/{token}` (React) gets a per-request nonce CSP from src/proxy.ts.
      {
        source: "/p/index.html",
        headers: [{ key: "Content-Security-Policy", value: paylinkCsp }],
      },
      {
        source: "/p/paylink.js",
        headers: [{ key: "Content-Security-Policy", value: paylinkCsp }],
      },
      {
        source: "/.well-known/assetlinks.json",
        headers: [{ key: "Content-Type", value: "application/json" }],
      },
      {
        source: "/.well-known/apple-app-site-association",
        headers: [{ key: "Content-Type", value: "application/json" }],
      },
    ];
  },
};

export default nextConfig;
