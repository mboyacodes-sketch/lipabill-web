import { NextResponse } from "next/server";
import { parsePayToken } from "@/lib/paylink-parse";

/**
 * POST /api/paylink/resolve  { "token": "<pay link token>" }
 *
 * Lets the app open v4 links (encrypted to this server's key). Returns the
 * payment target or 404. Stateless: tokens and results are never stored or
 * logged. Older v1–v3 tokens resolve too, so the app can use one path.
 */

const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 120;
const MAX_BODY = 512;

const hits = new Map<string, number[]>();

function clientIp(request: Request) {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
}

/** Per-instance speed bump (tokens can't be brute-forced without the key anyway). */
function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 10_000) hits.clear();
  return recent.length > MAX_HITS;
}

const noStore = { "Cache-Control": "no-store" };

function reply(body: object, status: number) {
  return NextResponse.json(body, { status, headers: noStore });
}

export async function POST(request: Request) {
  if (rateLimited(clientIp(request))) {
    return reply({ error: "rate_limited" }, 429);
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY) return reply({ error: "too_large" }, 413);

  let token: unknown;
  try {
    token = (JSON.parse(raw) as { token?: unknown }).token;
  } catch {
    return reply({ error: "bad_request" }, 400);
  }
  if (typeof token !== "string" || token.length > 200) {
    return reply({ error: "bad_request" }, 400);
  }

  const target = parsePayToken(token);
  if (!target) return reply({ error: "not_found" }, 404);

  return reply(
    {
      kind: target.kind,
      identifier: target.identifier,
      account: target.account,
      amountShillings: target.amountShillings,
    },
    200,
  );
}
