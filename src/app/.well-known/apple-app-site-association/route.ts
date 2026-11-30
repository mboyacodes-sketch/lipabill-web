/**
 * Apple App Site Association for Universal Links.
 * Served at /.well-known/apple-app-site-association (no file extension).
 *
 * Set APPLE_TEAM_ID on the host (10-character Team ID). Falls back to the
 * personal Xcode team used for local simulator builds — replace before
 * production / TestFlight with the App Store Connect team.
 */
const TEAM_ID = (process.env.APPLE_TEAM_ID ?? "B3C7QZVC87").trim();
const BUNDLE_ID = process.env.APPLE_BUNDLE_ID ?? "app.lipabill.ios";

const AASA = {
  applinks: {
    apps: [] as string[],
    details: [
      {
        appIDs: [`${TEAM_ID}.${BUNDLE_ID}`],
        components: [
          {
            "/": "/p/*",
            comment:
              "Pay links open into LipaBill for review before the user pays in their wallet app.",
          },
          {
            "/": "/s/*",
            comment: "Social / receive profile links.",
          },
        ],
      },
    ],
  },
};

/** Exact Content-Type application/json — no charset. Apple CDN caches this. */
export function GET() {
  return new Response(`${JSON.stringify(AASA, null, 2)}\n`, {
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "public, max-age=300",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
