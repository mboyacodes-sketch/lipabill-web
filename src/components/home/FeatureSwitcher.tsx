"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type ReactNode } from "react";

type Item = {
  title: string;
  body: string;
  href: string;
  image: string;
  alt: string;
  kenyaOnly?: boolean;
  icon: ReactNode;
};

const iconProps = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

const items: Item[] = [
  {
    title: "Day by day",
    body: "Every day of the month at a glance: money in, money out, and bills due. Tap a day to see what moved.",
    href: "/mpesa",
    image: "/screenshots/insights-calendar.jpg",
    alt: "LipaBill Insights day by day calendar for November 2026",
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M3 10h18M8 3v4M16 3v4M8 14h2M14 14h2M8 17h2" />
      </svg>
    ),
  },
  {
    title: "Send and pay",
    body: "Send to a person or pay a till, paybill, or Pochi. You confirm, then it runs on this phone's SIM.",
    href: "/mpesa",
    image: "/screenshots/send-money.jpg",
    alt: "LipaBill Send money — pick M-Pesa or Airtel Money",
    kenyaOnly: true,
    icon: (
      <svg {...iconProps}>
        <path d="M7 7h13l-3-3M17 17H4l3 3" />
      </svg>
    ),
  },
  {
    title: "Insights",
    body: "A calendar of each day, what keeps costing you, and how this period compares with the last.",
    href: "/mpesa",
    image: "/screenshots/insights-overview.jpg",
    alt: "LipaBill Insights — coming up and compared with last period",
    icon: (
      <svg {...iconProps}>
        <rect x="6" y="3" width="12" height="18" rx="2" />
        <path d="M10 17v-4M14 17V9" />
      </svg>
    ),
  },
  {
    title: "Get paid with a QR",
    body: "Show a code for your phone, till, or paybill so someone can pay you. It opens without data.",
    href: "/#passes",
    image: "/passes/pass-receive-qr.jpg",
    alt: "LipaBill receive QR pass",
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <path d="M14 14h3v3h-3zM20 20h1M14 20h1" />
      </svg>
    ),
  },
  {
    title: "SGR and event passes",
    body: "The train or the night you already paid for. Open the QR at the gate, with a reminder before you go.",
    href: "/sgr",
    image: "/screenshots/sgr.jpg",
    alt: "LipaBill SGR Madaraka Express ticket",
    icon: (
      <svg {...iconProps}>
        <path d="M3 9a2 2 0 0 0 0 6v4h18v-4a2 2 0 0 1 0-6V5H3z" />
        <path d="M13 5v2M13 11v2M13 17v2" />
      </svg>
    ),
  },
  {
    title: "Share your socials",
    body: "Save your WhatsApp, Instagram, or TikTok handles. Friends scan one code and land on your page.",
    href: "/socials",
    image: "/screenshots/home-ledger.jpg",
    alt: "LipaBill home — M-Pesa card, send, pay, insights, and passes",
    icon: (
      <svg {...iconProps}>
        <circle cx="9" cy="8" r="4" />
        <path d="M2 21a7 7 0 0 1 14 0M19 8v6M16 11h6" />
      </svg>
    ),
  },
];

export function FeatureSwitcher() {
  const [active, setActive] = useState(0);
  const current = items[active];

  return (
    <div className="grid items-stretch gap-8 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)]">
      <ul className="flex flex-col justify-center gap-2">
        {items.map((item, i) => {
          const on = i === active;
          return (
            <li key={item.title}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-expanded={on}
                className={`flex w-full flex-col gap-2 rounded-[1.25rem] px-6 py-5 text-left transition-colors ${
                  on ? "bg-white shadow-[0_12px_30px_-22px_rgba(15,28,51,0.35)]" : "hover:bg-white/60"
                }`}
              >
                <span
                  className={`flex items-center gap-4 text-lg ${
                    on ? "font-semibold text-ink" : "text-ink-soft"
                  }`}
                >
                  {item.icon}
                  {item.title}
                </span>
                {on ? (
                  <span className="pl-10 text-[0.95rem] leading-relaxed text-ink-soft">
                    {item.body}{" "}
                    <Link href={item.href} className="font-medium text-blue hover:underline">
                      Read more
                    </Link>
                  </span>
                ) : null}
              </button>
            </li>
          );
        })}
      </ul>

      <div className="lb-grid-white relative flex min-h-[42rem] lg:min-h-[48rem] items-center justify-center overflow-hidden rounded-[2rem]">
        {current.kenyaOnly ? (
          <p className="absolute left-6 top-6 rounded-full bg-[#fff1d6] px-3 py-1.5 text-xs font-semibold text-[#7a4a00]">
            Kenya M-Pesa only
          </p>
        ) : null}
        <div className="w-[16rem] rotate-[-10deg] overflow-hidden rounded-[2.2rem] border-[0.55rem] border-[#111827] bg-[#111827] shadow-[0_40px_80px_-30px_rgba(15,28,51,0.6)] sm:w-[18rem] lg:w-[20rem]">
          <div className="relative aspect-[9/19.2]">
            <Image
              key={current.image}
              src={current.image}
              alt={current.alt}
              fill
              className="object-cover object-top"
              sizes="(min-width: 1024px) 20rem, 18rem"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
