"use client";

import { useCallback, useSyncExternalStore } from "react";
import { PlayStoreButton } from "@/components/PlayStoreButton";
import { useEthiopiaLivePromo } from "@/lib/promo";
import { ethiopiaLiveHero, launchLiveCopy } from "@/lib/site";

const DISMISS_KEY = "lipabill-live-notice-v4";
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

function subscribeDismiss(onStoreChange: () => void) {
  listeners.add(onStoreChange);
  return () => {
    listeners.delete(onStoreChange);
  };
}

function isOpen() {
  try {
    return window.localStorage.getItem(DISMISS_KEY) !== "1";
  } catch {
    return true;
  }
}

export function LiveBanner() {
  const open = useSyncExternalStore(subscribeDismiss, isOpen, () => false);
  const highlight = useEthiopiaLivePromo();

  const dismiss = useCallback(() => {
    try {
      window.localStorage.setItem(DISMISS_KEY, "1");
    } catch {
      /* private mode */
    }
    emit();
  }, []);

  if (!open) return null;

  if (highlight) {
    return (
      <div className="pointer-events-none p-4 pb-2">
        <div
          role="status"
          className="ethiopia-banner pointer-events-auto mx-auto flex max-w-2xl flex-col gap-4 overflow-hidden rounded-[1.75rem] px-5 py-5 text-white shadow-[0_28px_70px_-18px_rgba(15,28,51,0.6)] sm:max-w-3xl sm:flex-row sm:items-center sm:gap-6 sm:px-7 sm:py-6"
        >
          <div className="min-w-0 flex-1 text-center sm:text-left">
            <p className="text-[0.72rem] font-bold uppercase tracking-[0.2em] text-accent">
              {ethiopiaLiveHero.badge} · Ethiopia
            </p>
            <p className="mt-1.5 text-[1.35rem] font-semibold leading-snug tracking-tight sm:text-2xl">
              {ethiopiaLiveHero.bannerLine}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-white/85">
              {ethiopiaLiveHero.bannerDetail}
            </p>
          </div>
          <div className="flex shrink-0 flex-col items-center justify-center gap-3 sm:items-stretch">
            <PlayStoreButton tone="onDark" />
            <button
              type="button"
              onClick={dismiss}
              className="text-xs font-medium text-white/75 hover:text-white"
            >
              Dismiss
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pointer-events-none p-4 pb-2">
      <div
        role="status"
        className="pointer-events-auto mx-auto flex max-w-xl flex-col gap-3 overflow-hidden rounded-3xl bg-night px-5 ring-1 ring-white/10 py-4 text-white shadow-[0_24px_60px_-16px_rgba(15,28,51,0.55)] sm:max-w-2xl sm:flex-row sm:items-center sm:gap-5 sm:px-6 sm:py-5"
      >
        <div className="min-w-0 flex-1 text-center sm:text-left">
          <p className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-accent">
            {launchLiveCopy.badge} on Google Play
          </p>
          <p className="mt-1 text-lg font-semibold leading-snug tracking-tight sm:text-xl">
            {launchLiveCopy.line}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-white/85">
            {launchLiveCopy.detail}
          </p>
        </div>
        <div className="flex shrink-0 flex-col items-center justify-center gap-3 sm:items-stretch">
          <PlayStoreButton tone="onDark" />
          <button
            type="button"
            onClick={dismiss}
            className="text-xs font-medium text-white/75 hover:text-white"
          >
            Dismiss
          </button>
        </div>
      </div>
    </div>
  );
}
