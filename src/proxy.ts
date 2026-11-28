import { NextResponse, type NextRequest } from "next/server";

/**
 * Per-request nonce CSP for the React pay-link landing (`/p/{token}`).
 *
 * Replaces `script-src 'unsafe-inline'`: only scripts Next.js stamps with this
 * request's nonce (and what they load, via 'strict-dynamic') can run. The
 * legacy static page (`/p`, `/p/index.html`, `/p/paylink.js`) keeps the
 * header from next.config.ts because it relies on an inline script.
 */
export function proxy(request: NextRequest) {
  // Static files under /p/ (paylink.js, index.html) are not the React route.
  if (request.nextUrl.pathname.includes(".")) return NextResponse.next();

  const isProd = process.env.NODE_ENV === "production";
  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");

  const csp = [
    "default-src 'self'",
    "base-uri 'self'",
    "frame-ancestors 'none'",
    "object-src 'none'",
    "img-src 'self' data:",
    "font-src 'self'",
    // style="" attributes (card gradient) need inline styles; scripts do not.
    "style-src 'self' 'unsafe-inline'",
    // React dev uses eval() for callstacks; production never does.
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${isProd ? "" : " 'unsafe-eval'"}`,
    "connect-src 'self'",
    "form-action 'self'",
    // Production only: Safari applies this to http://localhost and LAN IPs.
    ...(isProd ? ["upgrade-insecure-requests"] : []),
  ].join("; ");

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("Content-Security-Policy", csp);

  const response = NextResponse.next({ request: { headers: requestHeaders } });
  response.headers.set("Content-Security-Policy", csp);
  return response;
}

export const config = {
  matcher: [
    {
      source: "/p/:token",
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" },
      ],
    },
  ],
};
