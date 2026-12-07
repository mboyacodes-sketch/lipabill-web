import { playStore, site } from "@/lib/site";

/** Public legal facts. Do not invent a company number, PIN, or street address here. */
export const legal = {
  updatedIso: "2026-12-07",
  updatedLabel: "7 December 2026",
  tradingName: "LipaBill",
  product: "LipaBill Android app, iOS app, and lipabill.app",
  country: "Kenya",
  countryCode: "KE",
  email: site.email,
  packageId: "com.lipabill.app",
  iosBundleId: "app.lipabill.ios",
  playUrl: playStore.url,
  governingLaw: "the laws of Kenya",
  odpc: "https://www.odpc.go.ke/",
  cookieName: "lb_consent",
  cookieMaxAgeDays: 180,
} as const;

export const legalPaths = {
  privacy: "/privacy",
  terms: "/terms",
  cookies: "/cookies",
  refunds: "/refunds",
  licenses: "/licenses",
  delete: "/delete",
  support: "/support",
} as const;

export const thirdPartyMarks = [
  "Safaricom",
  "M-Pesa",
  "Airtel",
  "Airtel Money",
  "KCB",
  "Equity",
  "MTN",
  "telebirr",
  "Ethio telecom",
  "CBE",
  "Awash Bank",
  "Dashen Bank",
  "Bank of Abyssinia",
  "Google Play",
  "Madaraka Express",
  "SGR",
  "WhatsApp",
  "Facebook",
  "Instagram",
  "TikTok",
  "YouTube",
  "X",
  "Telegram",
  "LinkedIn",
  "Threads",
] as const;
