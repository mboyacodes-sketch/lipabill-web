"use client";

import { useCallback, useEffect, useState } from "react";
import {
  LinkLandingCopyRow,
  LinkLandingPanel,
  LinkLandingShell,
} from "@/components/LinkLandingShell";
import { trackPayLink } from "@/lib/paylink-analytics";
import { maskCode, maskPayIdentifier } from "@/lib/paylink-mask";
import type { PayLinkTarget } from "@/lib/paylink-parse";
import {
  copyText,
  openLipaBill,
  openMpesa,
  openPlayStore,
} from "@/lib/paylink-open";

type Props = {
  token: string;
  target: PayLinkTarget | null;
};

function viewModel(target: PayLinkTarget) {
  if (target.kind === "PHONE") {
    return {
      chip: "Send money",
      title: "Payment request",
      toLabel: "To phone",
      destLabel: "Phone number",
      destValue: target.identifier,
      destDisplay: maskPayIdentifier("PHONE", target.identifier),
      account: null as string | null,
      accountDisplay: null as string | null,
      finish: "In M-Pesa, choose Send Money and paste. Check the name M-Pesa shows, then enter your PIN there.",
    };
  }
  if (target.kind === "TILL") {
    return {
      chip: "Buy goods",
      title: "Pay this till",
      toLabel: "Till number",
      destLabel: "Till number",
      destValue: target.identifier,
      destDisplay: maskPayIdentifier("TILL", target.identifier),
      account: null,
      accountDisplay: null,
      finish: "In M-Pesa, choose Lipa na M-Pesa → Buy Goods and paste. Check the business name M-Pesa shows, then enter your PIN there.",
    };
  }
  return {
    chip: "Pay bill",
    title: "Pay this bill",
    toLabel: "Business number",
    destLabel: "Business number",
    destValue: target.identifier,
    destDisplay: maskPayIdentifier("PAYBILL", target.identifier),
    account: target.account,
    accountDisplay: target.account ? maskCode(target.account) : null,
    finish: "In M-Pesa, choose Lipa na M-Pesa → Pay Bill and paste each value. Check the business name M-Pesa shows, then enter your PIN there.",
  };
}

export function PayLinkLanding({ token, target }: Props) {
  const [toast, setToast] = useState<string | null>(null);
  const kind = target?.kind ?? "invalid";

  useEffect(() => {
    trackPayLink("paylink_view", { kind });
  }, [kind]);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 1600);
  }, []);

  const onCopyValue = useCallback(
    async (label: string, value: string) => {
      try {
        await copyText(value);
        trackPayLink("paylink_copy", {
          kind,
          field: label.toLowerCase(),
        });
        showToast(`Copied ${label.toLowerCase()}`);
        return true;
      } catch {
        showToast("Couldn’t copy");
        return false;
      }
    },
    [kind, showToast],
  );

  if (!target) {
    return (
      <LinkLandingShell toast={toast} brandCaption="Payment link">
        <section className="receipt relative">
          <div className="relative bg-white px-6 pb-9 pt-9 text-center">
            <span
              aria-hidden
              className="absolute right-5 top-7 rotate-[12deg] rounded-md border-2 border-money-out/70 px-2 py-0.5 text-[0.7rem] font-bold uppercase tracking-[0.2em] text-money-out/80"
            >
              Void
            </span>
            <p className="eyebrow text-night/45">Payment link</p>
            <h1 className="mt-5 text-[1.6rem] font-semibold leading-tight tracking-[-0.03em]">
              This link isn’t{" "}
              <span className="serif accent-mark italic">valid</span> anymore
            </h1>
            <p className="mx-auto mt-3 max-w-[18rem] text-sm leading-relaxed text-night/65">
              It may have expired or been copied wrong. Ask the sender for a
              fresh one, or enter the details in M-Pesa yourself.
            </p>
            <div className="mt-6 rounded-2xl bg-canvas px-4 py-3 text-left">
              <p className="flex items-center gap-2 text-sm font-semibold">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-money-in text-[0.65rem] text-white" aria-hidden>
                  ✓
                </span>
                Nothing was charged
              </p>
              <p className="mt-0.5 pl-7 text-xs text-night/55">
                No money moves until you confirm in M-Pesa.
              </p>
            </div>
            <div className="mt-6 flex flex-col gap-2">
              <PrimaryButton
                onClick={() => {
                  trackPayLink("paylink_open_mpesa", { kind: "invalid" });
                  openMpesa();
                }}
              >
                Open M-Pesa
              </PrimaryButton>
              <button
                type="button"
                onClick={() => {
                  trackPayLink("paylink_open_store", { kind: "invalid" });
                  openPlayStore();
                }}
                className="flex min-h-11 items-center justify-center rounded-2xl px-4 text-sm font-semibold text-slate hover:bg-canvas"
              >
                Get LipaBill
              </button>
            </div>
          </div>
        </section>
      </LinkLandingShell>
    );
  }

  const vm = viewModel(target);
  const amount = target.amountShillings;
  let step = 0;

  return (
    <LinkLandingShell toast={toast} brandCaption="Payment link">
      {/* Request card — mirrors the wallet card in the app */}
      <section
        className="relative overflow-hidden rounded-[28px] px-6 pb-6 pt-5 text-white shadow-[0_34px_60px_-30px_rgba(21,36,58,0.75)]"
        style={{
          background:
            "radial-gradient(120% 90% at 100% 0%, rgba(243,213,140,0.22), transparent 55%), linear-gradient(150deg, #4a6d80 0%, var(--teal) 40%, var(--night) 100%)",
        }}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full border border-white/10"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-6 -top-6 h-28 w-28 rounded-full border border-white/10"
        />
        <div className="relative flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-2.5 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-white/85 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
            {vm.chip}
          </span>
          <span className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-white/55">
            M-Pesa · Kenya
          </span>
        </div>

        <h1 className="relative mt-6 text-sm font-medium text-white/70">{vm.title}</h1>
        {amount != null ? (
          <p className="relative mt-1 flex items-baseline gap-2 tabular-nums">
            <span className="text-lg font-semibold text-white/60">KES</span>
            <span className="text-[clamp(2.6rem,2rem+3vw,3.2rem)] font-semibold leading-none tracking-[-0.04em]">
              {amount.toLocaleString("en-KE")}
            </span>
          </p>
        ) : (
          <p className="relative mt-1">
            <span className="serif text-[2.6rem] italic leading-none">Any amount</span>
            <span className="mt-1.5 block text-xs text-white/60">
              You choose how much in M-Pesa.
            </span>
          </p>
        )}

        <div className="relative mt-6 flex items-end justify-between gap-4 border-t border-white/15 pt-4">
          <div className="min-w-0">
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-white/50">
              {vm.toLabel}
            </p>
            <p className="mt-1 truncate text-lg font-semibold tracking-wide tabular-nums">
              {vm.destDisplay}
            </p>
          </div>
          {vm.accountDisplay ? (
            <div className="min-w-0 text-right">
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-white/50">
                Account
              </p>
              <p className="mt-1 truncate text-lg font-semibold tracking-wide">
                {vm.accountDisplay}
              </p>
            </div>
          ) : null}
        </div>
      </section>

      {/* How to pay */}
      <LinkLandingPanel>
        <div className="flex items-baseline justify-between px-1">
          <h2 className="text-base font-semibold tracking-tight">How to pay</h2>
          <p className="text-[0.7rem] font-medium text-night/50">Tap to copy</p>
        </div>

        <div className="mt-3 overflow-hidden rounded-[20px] border border-rule">
          <LinkLandingCopyRow
            step={++step}
            label={vm.destLabel}
            value={vm.destValue}
            display={vm.destDisplay}
            valueClassName="text-[1.15rem] font-semibold tracking-wide tabular-nums text-night"
            onCopy={onCopyValue}
          />
          {vm.account && vm.accountDisplay ? (
            <LinkLandingCopyRow
              step={++step}
              label="Account"
              value={vm.account}
              display={vm.accountDisplay}
              bordered
              valueClassName="text-[1.05rem] font-semibold tracking-wide text-night"
              onCopy={onCopyValue}
            />
          ) : null}
          {amount != null ? (
            <LinkLandingCopyRow
              step={++step}
              label="Amount"
              value={String(amount)}
              display={
                <span className="flex items-baseline gap-1.5">
                  <span className="text-xs font-semibold text-night/50">KES</span>
                  <span className="text-[1.15rem] font-semibold tracking-tight tabular-nums text-night">
                    {amount.toLocaleString("en-KE")}
                  </span>
                </span>
              }
              bordered
              onCopy={onCopyValue}
            />
          ) : null}
          <div className="flex items-start gap-3 border-t border-rule bg-canvas px-4 py-3.5">
            <span
              aria-hidden
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-night text-xs font-semibold text-white"
            >
              {++step}
            </span>
            <p className="pt-1 text-[0.8rem] leading-snug text-night/70">{vm.finish}</p>
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-2">
          <PrimaryButton
            onClick={() => {
              trackPayLink("paylink_open_mpesa", { kind });
              openMpesa();
            }}
          >
            Open M-Pesa
          </PrimaryButton>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                trackPayLink("paylink_open_app", { kind });
                openLipaBill(token);
              }}
              className="flex min-h-11 items-center justify-center rounded-2xl border border-rule px-3 text-[0.8rem] font-semibold text-night hover:bg-canvas"
            >
              Open in LipaBill
            </button>
            <button
              type="button"
              onClick={() => {
                trackPayLink("paylink_open_store", { kind });
                openPlayStore();
              }}
              className="flex min-h-11 items-center justify-center rounded-2xl border border-rule px-3 text-[0.8rem] font-semibold text-night hover:bg-canvas"
            >
              Get LipaBill
            </button>
          </div>
        </div>

        <div className="mt-4 flex items-start gap-2.5 rounded-2xl bg-canvas px-3.5 py-3">
          <ShieldGlyph />
          <p className="text-[0.72rem] leading-snug text-night/65">
            <span className="font-semibold text-night">
              Only pay people you know.
            </span>{" "}
            Anyone can make a payment link, and LipaBill doesn’t check who
            sent this one. Before you enter your PIN, make sure the name
            M-Pesa shows is who you expect. This page never asks for your PIN.
          </p>
        </div>
      </LinkLandingPanel>

      <p className="hidden rounded-2xl border border-dashed border-night/15 px-4 py-3 text-center text-xs text-night/55 sm:block">
        On a computer? Open this link on the phone you pay with.
      </p>
    </LinkLandingShell>
  );
}

function PrimaryButton({
  children,
  onClick,
}: {
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex min-h-12 items-center justify-center gap-2.5 rounded-2xl bg-night px-4 text-[0.95rem] font-semibold tracking-tight text-white shadow-[0_14px_28px_-16px_rgba(21,36,58,0.9)] transition-colors hover:bg-slate"
    >
      {children}
      <span
        aria-hidden
        className="flex h-6 w-6 items-center justify-center rounded-full bg-accent text-[0.75rem] text-night"
      >
        ↗
      </span>
    </button>
  );
}

function ShieldGlyph() {
  return (
    <svg
      viewBox="0 0 20 20"
      className="mt-0.5 h-4 w-4 shrink-0 text-money-in"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden
    >
      <path d="M10 2.5 4 5v4.5c0 3.8 2.6 6.6 6 8 3.4-1.4 6-4.2 6-8V5l-6-2.5Z" />
      <path d="m7.3 10 1.9 1.9 3.6-3.8" />
    </svg>
  );
}
