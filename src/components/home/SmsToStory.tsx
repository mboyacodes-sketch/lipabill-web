"use client";

import { useEffect, useState } from "react";

type Entry = {
  sender: string;
  sms: string;
  label: string;
  meta: string;
  amount: string;
  dir: "in" | "out" | "pass";
  tone: string;
  glyph: string;
};

/** Illustrative only: names, codes and amounts are made up. */
const entries: Entry[] = [
  {
    sender: "MPESA",
    sms: "TK41XQ2B9R Confirmed. Ksh18,000.00 paid to KILIMANI HEIGHTS for account B4 on 1/11/26 at 9:02 AM.",
    label: "Rent",
    meta: "Paybill · M-Pesa",
    amount: "−18,000",
    dir: "out",
    tone: "#dfe7f2",
    glyph: "⌂",
  },
  {
    sender: "MPESA",
    sms: "TK58PL0C2M Confirmed. Ksh2,500.00 sent to MAMA WANJIRU 07•• ••• 214 on 3/11/26 at 6:40 PM.",
    label: "Family",
    meta: "Sent · M-Pesa",
    amount: "−2,500",
    dir: "out",
    tone: "#f6e7c6",
    glyph: "♥",
  },
  {
    sender: "MPESA",
    sms: "TK70RS9D4A Confirmed. You have received Ksh45,000.00 from ACME STUDIO LTD on 5/11/26 at 10:15 AM.",
    label: "Salary",
    meta: "Received · M-Pesa",
    amount: "+45,000",
    dir: "in",
    tone: "#dcefdc",
    glyph: "↓",
  },
  {
    sender: "AirtelMoney",
    sms: "Trans. ID AM6620193. You have sent KES 600.00 to OTIENO J. Your balance is hidden.",
    label: "Friends",
    meta: "Sent · Airtel Money",
    amount: "−600",
    dir: "out",
    tone: "#f4dcdc",
    glyph: "☺",
  },
  {
    sender: "MPESA",
    sms: "TK83HN7E1Q Confirmed. Ksh340.00 paid to CORNER DUKA till 55•••• on 9/11/26 at 7:48 AM.",
    label: "Groceries",
    meta: "Till · M-Pesa",
    amount: "−340",
    dir: "out",
    tone: "#e7e2f6",
    glyph: "◍",
  },
  {
    sender: "SGR",
    sms: "Madaraka Express booking confirmed. NBO → MSA, 14 Nov 08:00, Coach D12 Seat 24A. Ksh1,500.00",
    label: "Nairobi → Mombasa",
    meta: "Pass saved · opens offline",
    amount: "−1,500",
    dir: "pass",
    tone: "#dce6f2",
    glyph: "▤",
  },
];

const VISIBLE = 4;

export function SmsToStory() {
  const [step, setStep] = useState(VISIBLE - 1);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setStep((s) => s + 1), 2800);
    return () => window.clearInterval(id);
  }, []);

  const current = entries[step % entries.length];
  const rows = Array.from({ length: VISIBLE }, (_, i) => {
    const n = step - i;
    return { key: n, entry: entries[((n % entries.length) + entries.length) % entries.length] };
  });

  return (
    <div className="grid items-stretch gap-4 md:grid-cols-[minmax(0,0.9fr)_auto_minmax(0,1.1fr)]">
      {/* Inbox */}
      <div className="rounded-[1.5rem] bg-night p-5 text-white shadow-[0_30px_60px_-30px_rgba(11,21,36,0.7)]">
        <div className="flex items-center justify-between">
          <p className="eyebrow text-white/50">Messages</p>
          <span className="rounded-full bg-white/10 px-2.5 py-1 text-[0.65rem] font-medium text-white/70">
            already on your phone
          </span>
        </div>
        <div className="mt-5 flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-xs font-semibold">
            {current.sender.slice(0, 2)}
          </span>
          <div>
            <p className="text-sm font-semibold">{current.sender}</p>
            <p className="text-[0.7rem] text-white/50">Text message · now</p>
          </div>
        </div>
        <p
          key={step}
          className="sms-in mt-4 min-h-[7.5rem] rounded-2xl rounded-tl-md bg-white/[0.08] p-4 font-mono text-[0.78rem] leading-relaxed text-white/85"
        >
          {current.sms}
        </p>
        <p className="mt-4 text-xs leading-relaxed text-white/45">
          Only confirmations from the wallets and banks you switch on. No
          OTPs kept. Nothing sent anywhere.
        </p>
      </div>

      {/* Arrow */}
      <div className="flex items-center justify-center" aria-hidden>
        <div className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-accent text-night shadow-[0_10px_30px_-10px_rgba(224, 185, 85,0.9)] md:h-14 md:w-14">
          <span className="relative z-10 text-xl md:rotate-0 rotate-90">→</span>
        </div>
      </div>

      {/* Ledger */}
      <div className="relative rounded-[1.5rem] border border-rule bg-white p-5">
        <div className="flex items-center justify-between">
          <p className="eyebrow text-slate">Your story</p>
          <p className="text-[0.7rem] font-medium text-mute">November · this phone</p>
        </div>
        <ul className="mt-4 space-y-2.5" aria-live="off">
          {rows.map(({ key, entry }, i) => (
            <li
              key={key}
              className={`flex items-center gap-3 rounded-2xl border border-rule/70 bg-white px-3.5 py-3 ${
                i === 0 ? "row-in" : ""
              }`}
            >
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-base text-night"
                style={{ background: entry.tone }}
                aria-hidden
              >
                {entry.glyph}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-night">{entry.label}</p>
                <p className="truncate text-xs text-mute">{entry.meta}</p>
              </div>
              <p
                className={`shrink-0 text-sm font-semibold tabular-nums ${
                  entry.dir === "in"
                    ? "text-money-in"
                    : entry.dir === "pass"
                      ? "text-slate"
                      : "text-night"
                }`}
              >
                {entry.amount}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
