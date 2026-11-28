#!/usr/bin/env node
/**
 * Asserts public/p/paylink.js decodes the same golden vectors as Kotlin PayLink.
 * Run: npm run verify:paylink
 * Vectors live in scripts/paylink/fixtures.json (not served publicly).
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const fixtures = JSON.parse(
  readFileSync(join(root, "scripts", "paylink", "fixtures.json"), "utf8")
);
const code = readFileSync(join(root, "public", "p", "paylink.js"), "utf8");

const sandbox = {
  module: { exports: {} },
  exports: {},
  console
};
sandbox.globalThis = sandbox;
vm.runInNewContext(code, sandbox, { filename: "paylink.js" });
const PayLinkWeb = sandbox.PayLinkWeb || sandbox.module.exports;

let failed = 0;
for (const row of fixtures.cases) {
  const parsed = PayLinkWeb.parse(row.token, fixtures.nowMillis);
  const ok =
    parsed &&
    parsed.kind === row.kind &&
    parsed.identifier === row.identifier &&
    (parsed.account || null) === (row.account || null) &&
    (parsed.amountShillings || null) === (row.amountShillings || null);
  if (!ok) {
    failed += 1;
    console.error("FAIL", row.token, "expected", row, "got", parsed);
  } else {
    console.log("ok", row.kind, row.identifier, row.amountShillings ?? "-");
  }
}

const bad = PayLinkWeb.parse("not-a-token", fixtures.nowMillis);
if (bad !== null) {
  failed += 1;
  console.error("FAIL expected null for garbage token");
}

// ── v4 (encrypted; server-decoded) ──────────────────────────────────────────
const v4 = await import(join(root, "src", "lib", "paylink-v4.ts"));
const { plainFor, seal } = await import(join(root, "scripts", "paylink", "v4-tool.mjs"));
const testKeys = v4.parseV4Keys(`${fixtures.v4.kid}:${fixtures.v4.privateKey}`);
const same = (got, row) =>
  got &&
  got.kind === row.kind &&
  got.identifier === row.identifier &&
  (got.account || null) === (row.account || null) &&
  (got.amountShillings || null) === (row.amountShillings || null);
const check = (label, cond) => {
  if (cond) console.log("ok", label);
  else {
    failed += 1;
    console.error("FAIL", label);
  }
};

for (const row of [...fixtures.v4.cases, ...fixtures.v4.fromApp]) {
  const token = PayLinkWeb.tokenFrom(`https://lipabill.app/p/${row.token}`);
  check(`v4 ${row.kind} ${row.identifier} ${row.amountShillings ?? "-"}${row.fromApp ? " (sealed by app)" : ""}`,
    token === row.token && same(v4.decodeV4(row.token, fixtures.nowMillis, testKeys), row));
  check(`v4 legacy parser ignores ${row.kind}`, PayLinkWeb.parse(row.token, fixtures.nowMillis) === null);
}

const rotating = fixtures.v4.cases.find((row) => row.rotating);
check("v4 rotating link expires after 2 days",
  v4.decodeV4(rotating.token, fixtures.nowMillis + 2 * 86_400_000, testKeys) === null);

const sample = fixtures.v4.cases[0].token;
const flipped = sample.slice(0, 60) + (sample[60] === "A" ? "B" : "A") + sample.slice(61);
check("v4 tampered token rejected", v4.decodeV4(flipped, fixtures.nowMillis, testKeys) === null);
check("v4 unknown key rejected", v4.decodeV4(sample, fixtures.nowMillis, new Map()) === null);
check("v4 env never trusts the public test key", (() => {
  const prev = process.env.PAYLINK_V4_KEYS;
  process.env.PAYLINK_V4_KEYS = `${fixtures.v4.kid}:${fixtures.v4.privateKey}`;
  const got = v4.decodeV4(sample, fixtures.nowMillis);
  process.env.PAYLINK_V4_KEYS = prev;
  return got === null;
})());
check("v4 fresh seal round-trips", same(
  v4.decodeV4(seal(fixtures.v4.publicKeyHex, fixtures.v4.kid,
    plainFor({ kind: "TILL", id: "123456", amount: 42 })), Date.now(), testKeys),
  { kind: "TILL", identifier: "123456", account: null, amountShillings: 42 }));

if (failed) {
  console.error(`\n${failed} fixture(s) failed`);
  process.exit(1);
}
console.log(`\n${fixtures.cases.length} legacy + ${fixtures.v4.cases.length + fixtures.v4.fromApp.length} v4 fixtures matched`);
