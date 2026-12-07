"use client";

import { useSyncExternalStore } from "react";
import { ethiopiaLiveHero, isTimedPromoActive } from "@/lib/site";

function subscribe(onStoreChange: () => void) {
  const id = window.setInterval(onStoreChange, 60_000);
  return () => window.clearInterval(id);
}

function ethiopiaLive(): boolean {
  return isTimedPromoActive(ethiopiaLiveHero);
}

/** True while the Ethiopia launch week promo is active. */
export function useEthiopiaLivePromo(): boolean {
  return useSyncExternalStore(subscribe, ethiopiaLive, ethiopiaLive);
}
