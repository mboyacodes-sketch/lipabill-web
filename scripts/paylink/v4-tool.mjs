#!/usr/bin/env node
/**
 * Pay link v4 tooling.
 *
 *   node scripts/paylink/v4-tool.mjs keygen [kid]
 *     New P-256 server key. Prints:
 *       - PAYLINK_V4_KEYS entry  → Vercel env (secret; never commit)
 *       - app public key (hex)   → app build.gradle.kts PAYLINK_V4_PUBLIC_KEY
 *
 *   node scripts/paylink/v4-tool.mjs seal <publicKeyHex> <kid> <kind> <id> [amount] [account] [day]
 *     Node twin of the app's PayLinkV4.seal — used for fixtures and manual tests.
 *     kind: PHONE | TILL | PAYBILL   day: omitted = fixed (never rotates)
 */
import { createCipheriv, createECDH, hkdfSync } from "node:crypto";

const ALPHABET = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
const INFO = Buffer.from("LipaBill paylink v4", "ascii");
const KINDS = { PHONE: 0, TILL: 1, PAYBILL: 2 };

function toBase62(bytes) {
  let value = BigInt(`0x${Buffer.from(bytes).toString("hex")}`);
  let out = "";
  while (value > 0n) {
    out = ALPHABET[Number(value % 62n)] + out;
    value /= 62n;
  }
  return out;
}

function bcd(digits) {
  const out = Buffer.alloc(6);
  for (let i = 0; i < 6; i++) out[i] = (Number(digits[2 * i]) << 4) | Number(digits[2 * i + 1]);
  return out;
}

export function plainFor({ kind, id, amount = 0, account = "", day = 0xffff }) {
  const idDigits =
    kind === "PHONE" ? `254${id.replace(/\D/g, "").slice(-9)}` : id.padStart(12, "0");
  const acc = Buffer.from(account, "ascii");
  return Buffer.concat([
    Buffer.from([KINDS[kind]]),
    bcd(idDigits),
    Buffer.from([day >> 8, day & 0xff, (amount >> 16) & 0xff, (amount >> 8) & 0xff, amount & 0xff, acc.length]),
    acc,
  ]);
}

export function seal(serverPubHex, kid, plain) {
  const serverPub = Buffer.from(serverPubHex, "hex");
  const eph = createECDH("prime256v1");
  eph.generateKeys();
  const ephPub = eph.getPublicKey(null, "compressed");
  const secret = eph.computeSecret(serverPub);
  const okm = Buffer.from(hkdfSync("sha256", secret, ephPub, Buffer.concat([INFO, serverPub]), 28));
  const header = Buffer.concat([Buffer.from([4, kid]), ephPub]);
  const cipher = createCipheriv("aes-128-gcm", okm.subarray(0, 16), okm.subarray(16), { authTagLength: 16 });
  cipher.setAAD(header);
  const body = Buffer.concat([cipher.update(plain), cipher.final()]);
  return toBase62(Buffer.concat([header, body, cipher.getAuthTag()]));
}

export function keygen() {
  const ecdh = createECDH("prime256v1");
  ecdh.generateKeys();
  return {
    privateKey: ecdh.getPrivateKey().toString("base64url"),
    publicKeyHex: ecdh.getPublicKey(null, "uncompressed").toString("hex"),
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const [cmd, ...args] = process.argv.slice(2);
  if (cmd === "keygen") {
    const kid = Number(args[0] ?? 1);
    let k = keygen();
    // Private key must be exactly 32 bytes.
    while (Buffer.from(k.privateKey, "base64url").length !== 32) k = keygen();
    console.log(`Key id: ${kid}\n`);
    console.log("Vercel env (secret — do not commit):");
    console.log(`  PAYLINK_V4_KEYS=${kid}:${k.privateKey}\n`);
    console.log("App build.gradle.kts (public — safe to commit):");
    console.log(`  PAYLINK_V4_KID = ${kid}`);
    console.log(`  PAYLINK_V4_PUBLIC_KEY = "${k.publicKeyHex}"`);
  } else if (cmd === "seal") {
    const [pub, kid, kind, id, amount, account, day] = args;
    if (!pub || !kid || !KINDS.hasOwnProperty(kind ?? "") || !id) {
      console.error("usage: seal <publicKeyHex> <kid> <PHONE|TILL|PAYBILL> <id> [amount] [account] [day]");
      process.exit(2);
    }
    const plain = plainFor({
      kind,
      id,
      amount: Number(amount ?? 0),
      account: account && account !== "-" ? account : "",
      day: day ? Number(day) : 0xffff,
    });
    console.log(seal(pub, Number(kid), plain));
  } else {
    console.error("usage: v4-tool.mjs keygen [kid] | seal …");
    process.exit(2);
  }
}
