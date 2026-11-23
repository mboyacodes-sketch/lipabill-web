"use client";

import { useState } from "react";

const promises = [
  "Your history is built from the confirmation texts on this phone and stays encrypted here. There is no LipaBill account that holds your money story.",
  "We never sell your data, never use your history for ads, never store your M-Pesa PIN, and never upload your SMS or ledger.",
  "Unlock with fingerprint, face, or your phone PIN. Hide the balance until you tap. Uninstall, and that history leaves with the app.",
];

export function PromiseCarousel() {
  const [i, setI] = useState(0);
  const step = (d: number) =>
    setI((n) => (n + d + promises.length) % promises.length);

  return (
    <div>
      <p
        aria-live="polite"
        className="min-h-[8.5rem] max-w-lg text-xl leading-relaxed text-ink-soft"
      >
        “{promises[i]}”
      </p>
      <div className="mt-6 flex items-center gap-3">
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="Previous promise"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-ink hover:bg-sky"
        >
          <Arrow flip />
        </button>
        <button
          type="button"
          onClick={() => step(1)}
          aria-label="Next promise"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-ink hover:bg-sky"
        >
          <Arrow />
        </button>
        <span className="ml-2 text-sm tabular-nums text-ink-soft">
          {i + 1} / {promises.length}
        </span>
      </div>
    </div>
  );
}

function Arrow({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={flip ? "rotate-180" : undefined}
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
