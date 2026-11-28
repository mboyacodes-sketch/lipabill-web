"use client";

import { usePathname } from "next/navigation";

/** Short, stable reference derived from the path — looks like a transaction code. */
function refFor(path: string) {
  let h = 2166136261;
  for (let i = 0; i < path.length; i++) {
    h ^= path.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return `LB404${(h >>> 0).toString(36).toUpperCase().padStart(7, "0").slice(0, 5)}`;
}

export function NotFoundReceipt() {
  const path = usePathname() || "/";
  const ref = refFor(path);

  const rows: [string, React.ReactNode][] = [
    ["Reference", <span key="r" className="font-mono tracking-wide">{ref}</span>],
    ["Recipient", <span key="p" className="break-all font-mono">{path}</span>],
    ["Reason", "Page not found or moved"],
    ["Fee", "Ksh 0.00"],
  ];

  return (
    <div className="receipt relative mx-auto w-full max-w-sm rotate-[1.5deg]">
      <div className="bg-white px-7 pb-9 pt-8 shadow-[0_40px_80px_-40px_rgba(21,36,58,0.55)]">
        <div className="flex items-center justify-between">
          <p className="eyebrow text-night/45">LipaBill · receipt</p>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-money-out/10 px-2.5 py-1 text-[0.7rem] font-semibold text-money-out">
            <span className="h-1.5 w-1.5 rounded-full bg-money-out" aria-hidden />
            Failed
          </span>
        </div>

        <p className="mt-7 text-xs font-medium text-night/50">Amount</p>
        <p className="mt-1 text-[2.6rem] font-semibold leading-none tracking-[-0.04em] text-night tabular-nums">
          <span className="mr-1.5 text-xl font-medium text-night/45">Ksh</span>0.00
        </p>

        <dl className="mt-7 space-y-3 border-t border-dashed border-night/15 pt-6 text-sm">
          {rows.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-6">
              <dt className="shrink-0 text-night/50">{k}</dt>
              <dd className="min-w-0 text-right font-medium text-night">{v}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 flex items-center gap-3 rounded-2xl bg-canvas px-4 py-3.5">
          <span
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-money-in text-sm text-white"
            aria-hidden
          >
            ✓
          </span>
          <div>
            <p className="text-sm font-semibold text-night">Balance unchanged</p>
            <p className="text-xs text-night/55">No money moved. Nothing to reverse.</p>
          </div>
        </div>

        <div
          aria-hidden
          className="mt-7 h-10 w-full opacity-80"
          style={{
            background:
              "repeating-linear-gradient(90deg, var(--night) 0 2px, transparent 2px 4px, var(--night) 4px 5px, transparent 5px 9px, var(--night) 9px 12px, transparent 12px 14px)",
          }}
        />
      </div>
    </div>
  );
}
