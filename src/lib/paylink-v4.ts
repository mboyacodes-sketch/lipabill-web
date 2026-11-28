/**
 * Pay link v4 — the destination is encrypted to LipaBill's server key, so the
 * phone/till/paybill can't be read from the URL, chat previews, or logs.
 *
 *   token     = base62( 0x04 | kid | ephPub(33) | ciphertext | tag(16) )
 *   plaintext = kind | id BCD(6) | day(2) | amount(3) | accLen | account
 *   okm       = HKDF-SHA256(ECDH(eph, server), salt = ephPub,
 *                           info = "LipaBill paylink v4" || serverPub(65)) → key(16) | nonce(12)
 *   AAD       = the 35 header bytes (version | kid | ephPub)
 *
 * The app seals with the public key (offline). Only this server can open.
 * Keep in lockstep with app/src/main/java/com/lipabill/app/pay/PayLinkV4.kt.
 *
 * Server-only (node:crypto). Private keys come from PAYLINK_V4_KEYS:
 *   "1:<base64url 32-byte P-256 private key>[,2:<…>]"
 */
import { createDecipheriv, createECDH, hkdfSync } from "node:crypto";
import type { PayLinkTarget } from "@/lib/paylink-parse";

export const V4_VERSION = 4;
const HEADER = 35;
const TAG = 16;
const PLAIN_MIN = 13;
const PLAIN_MAX = 25;
const INFO = Buffer.from("LipaBill paylink v4", "ascii");
const ALPHABET = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
const FIXED_DAY = 0xffff;
const DAY_MS = 86_400_000;
const DAY_EPOCH_MS = 1_704_067_200_000;
// tsconfig targets ES2017 — no BigInt literals.
const ZERO = BigInt(0);
const BASE = BigInt(62);

export type V4Keys = Map<number, Buffer>;

/** Key id of the public test key in scripts/paylink/fixtures.json. Never trusted from env. */
export const TEST_KID = 200;

let envKeys: V4Keys | null = null;

/** Parse "kid:base64url,kid:base64url". Bad entries are skipped. */
export function parseV4Keys(raw: string | undefined): V4Keys {
  const keys: V4Keys = new Map();
  for (const part of (raw ?? "").split(",")) {
    const [kidRaw, keyRaw] = part.trim().split(":");
    const kid = Number(kidRaw);
    if (!Number.isInteger(kid) || kid < 1 || kid > 255 || !keyRaw) continue;
    const key = Buffer.from(keyRaw, "base64url");
    if (key.length === 32) keys.set(kid, key);
  }
  return keys;
}

function keysFromEnv(): V4Keys {
  if (!envKeys) {
    envKeys = parseV4Keys(process.env.PAYLINK_V4_KEYS);
    // The test key is published in fixtures — anyone could read links sealed to it.
    envKeys.delete(TEST_KID);
  }
  return envKeys;
}

export function base62ToBytes(token: string): Buffer | null {
  let value = ZERO;
  for (const ch of token) {
    const idx = ALPHABET.indexOf(ch);
    if (idx < 0) return null;
    value = value * BASE + BigInt(idx);
  }
  let hex = value.toString(16);
  if (hex.length % 2) hex = `0${hex}`;
  return Buffer.from(hex, "hex");
}

export function bytesToBase62(bytes: Uint8Array): string {
  let value = BigInt(`0x${Buffer.from(bytes).toString("hex") || "0"}`);
  if (value === ZERO) return "0";
  let out = "";
  while (value > ZERO) {
    out = ALPHABET[Number(value % BASE)] + out;
    value /= BASE;
  }
  return out;
}

/** Cheap structural check — no key needed. */
export function looksLikeV4(token: string): boolean {
  const bytes = base62ToBytes(token);
  return (
    !!bytes &&
    bytes[0] === V4_VERSION &&
    bytes.length >= HEADER + PLAIN_MIN + TAG &&
    bytes.length <= HEADER + PLAIN_MAX + TAG
  );
}

export function deriveKeyNonce(secret: Buffer, ephPub: Buffer, serverPub: Buffer) {
  const okm = Buffer.from(
    hkdfSync("sha256", secret, ephPub, Buffer.concat([INFO, serverPub]), 28),
  );
  return { key: okm.subarray(0, 16), nonce: okm.subarray(16, 28) };
}

function dayIndex(nowMillis: number) {
  const day = Math.floor((nowMillis - DAY_EPOCH_MS) / DAY_MS);
  return Math.min(Math.max(day, 0), FIXED_DAY - 1);
}

function readBcd(bytes: Buffer, start: number, count: number): string | null {
  let out = "";
  for (let i = 0; i < count; i++) {
    const b = bytes[start + i];
    const hi = b >> 4;
    const lo = b & 0x0f;
    if (hi > 9 || lo > 9) return null;
    out += `${hi}${lo}`;
  }
  return out;
}

/** Same rules as paylink.js canonicalPhone. */
function canonicalPhone(digits: string): string | null {
  let local: string | null = null;
  if (digits.startsWith("254") && digits.length === 12) local = `0${digits.slice(3)}`;
  else if (digits.length === 10 && digits[0] === "0") local = digits;
  if (!local || (local[1] !== "1" && local[1] !== "7")) return null;
  return local;
}

function canonicalMerchant(digits: string): string | null {
  const clean = digits.replace(/^0+/, "");
  return clean.length >= 5 && clean.length <= 12 ? clean : null;
}

function canonicalAccount(raw: string): string | null {
  return /^[A-Za-z0-9]{1,12}$/.test(raw) ? raw : null;
}

/** Decode the decrypted v4 body into a target (same validation as v3). */
export function targetFromPlain(plain: Buffer, nowMillis: number): PayLinkTarget | null {
  if (plain.length < PLAIN_MIN || plain.length > PLAIN_MAX) return null;
  const kind = plain[0];
  const id = readBcd(plain, 1, 6);
  if (!id) return null;
  const day = (plain[7] << 8) | plain[8];
  if (day !== FIXED_DAY) {
    const today = dayIndex(nowMillis);
    if (day !== today && day !== today - 1) return null;
  }
  const amount = (plain[9] << 16) | (plain[10] << 8) | plain[11];
  const accLen = plain[12];
  if (plain.length !== PLAIN_MIN + accLen) return null;
  const amountShillings = amount > 0 ? amount : null;

  if (kind === 0 && accLen === 0) {
    const phone = canonicalPhone(id);
    return phone ? { kind: "PHONE", identifier: phone, account: null, amountShillings } : null;
  }
  if (kind === 1 && accLen === 0) {
    const till = canonicalMerchant(id);
    return till ? { kind: "TILL", identifier: till, account: null, amountShillings } : null;
  }
  if (kind === 2) {
    const business = canonicalMerchant(id);
    const account = canonicalAccount(plain.subarray(13).toString("ascii"));
    return business && account
      ? { kind: "PAYBILL", identifier: business, account, amountShillings }
      : null;
  }
  return null;
}

/** Open a v4 token. Returns null for anything not a valid, current v4 link. */
export function decodeV4(
  token: string,
  nowMillis: number = Date.now(),
  keys: V4Keys = keysFromEnv(),
): PayLinkTarget | null {
  if (!looksLikeV4(token)) return null;
  const bytes = base62ToBytes(token)!;
  const privateKey = keys.get(bytes[1]);
  if (!privateKey) return null;

  const header = bytes.subarray(0, HEADER);
  const ephPub = bytes.subarray(2, HEADER);
  const sealed = bytes.subarray(HEADER, bytes.length - TAG);
  const tag = bytes.subarray(bytes.length - TAG);

  try {
    const ecdh = createECDH("prime256v1");
    ecdh.setPrivateKey(privateKey);
    const secret = ecdh.computeSecret(ephPub);
    const { key, nonce } = deriveKeyNonce(secret, ephPub, ecdh.getPublicKey());
    const decipher = createDecipheriv("aes-128-gcm", key, nonce, { authTagLength: TAG });
    decipher.setAAD(header);
    decipher.setAuthTag(tag);
    const plain = Buffer.concat([decipher.update(sealed), decipher.final()]);
    return targetFromPlain(plain, nowMillis);
  } catch {
    // Bad point, wrong key, or tampered ciphertext.
    return null;
  }
}
