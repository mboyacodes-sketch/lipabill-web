"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type ReactNode } from "react";

/** Shared chrome for `/p/…` and `/s/…` landings. */
export function LinkLandingShell({
  children,
  toast,
  brandCaption,
}: {
  children: ReactNode;
  toast: string | null;
  brandCaption: string;
}) {
  return (
    <main className="hero-bg relative flex min-h-[100dvh] justify-center px-4 pb-[max(28px,env(safe-area-inset-bottom))] pt-[max(20px,env(safe-area-inset-top))] text-night sm:px-5 sm:pt-12">
      <div className="relative z-10 flex w-full max-w-[420px] flex-col gap-5">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 no-underline"
            aria-label="LipaBill home"
          >
            <Image
              src="/brand/lipabill-logo.png"
              alt=""
              width={34}
              height={34}
              className="rounded-[10px]"
              priority
            />
            <span>
              <span className="block text-[0.95rem] font-semibold leading-tight tracking-tight">
                LipaBill
              </span>
              <span className="mt-0.5 block text-[0.7rem] font-medium text-night/55">
                {brandCaption}
              </span>
            </span>
          </Link>
        </div>

        {children}

        <p className="text-center text-[0.72rem] font-medium leading-snug text-night/50">
          Shared from the LipaBill app ·{" "}
          <Link href="/" className="font-semibold text-slate no-underline hover:underline">
            lipabill.app
          </Link>
        </p>
      </div>

      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-none fixed bottom-[max(24px,env(safe-area-inset-bottom))] left-1/2 z-20 -translate-x-1/2 rounded-full bg-night px-4 py-2 text-[0.75rem] font-semibold text-white shadow-lg transition-all duration-200 ${
          toast ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
        }`}
      >
        {toast || " "}
      </div>
    </main>
  );
}

export function LinkLandingPanel({ children }: { children: ReactNode }) {
  return (
    <section className="rounded-[28px] border border-rule bg-white px-5 pb-5 pt-5 shadow-[0_30px_60px_-36px_rgba(21,36,58,0.45)]">
      {children}
    </section>
  );
}

export function LinkLandingCopyRow({
  label,
  value,
  display,
  bordered = false,
  valueClassName = "",
  step,
  onCopy,
}: {
  label: string;
  value: string;
  display?: ReactNode;
  bordered?: boolean;
  valueClassName?: string;
  /** Optional step number shown in a bubble on the left. */
  step?: number;
  onCopy: (label: string, value: string) => boolean | void | Promise<boolean | void>;
}) {
  const [copied, setCopied] = useState(false);
  const shown = display ?? value;
  const ariaShown = typeof shown === "string" ? shown : value;

  async function handle() {
    const ok = await onCopy(label, value);
    if (ok === false) return;
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <button
      type="button"
      onClick={handle}
      className={`group flex w-full items-center gap-3 px-4 py-3.5 text-left transition-colors hover:bg-canvas active:bg-canvas-deep ${
        bordered ? "border-t border-rule" : ""
      }`}
      aria-label={`Copy ${label}: ${ariaShown}`}
    >
      {step != null ? (
        <span
          aria-hidden
          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold transition-colors ${
            copied ? "bg-money-in text-white" : "bg-canvas-deep text-slate"
          }`}
        >
          {copied ? "✓" : step}
        </span>
      ) : null}
      <span className="min-w-0 flex-1">
        <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.1em] text-night/50">
          {label}
        </span>
        <span className={`mt-0.5 block break-words ${valueClassName}`}>{shown}</span>
      </span>
      <span
        className={`shrink-0 rounded-full px-3 py-1 text-[0.68rem] font-semibold transition-colors ${
          copied
            ? "bg-money-in/10 text-money-in"
            : "bg-canvas-deep text-slate group-hover:bg-accent group-hover:text-night"
        }`}
      >
        {copied ? "Copied" : "Copy"}
      </span>
    </button>
  );
}
