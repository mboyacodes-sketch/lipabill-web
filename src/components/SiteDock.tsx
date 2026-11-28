"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { CookieBanner } from "@/components/CookieBanner";
import { LiveBanner } from "@/components/LiveBanner";

/**
 * Shared links (`/p/…` pay links, `/s/…` social links) are opened by someone
 * mid-task — keep the Play promo and cookie bar off them so nothing covers
 * the payment details or buttons.
 */
function isLinkLanding(pathname: string | null) {
  return !!pathname && /^\/(p|s)(\/|$)/.test(pathname);
}

/** Play live card sits above the cookie bar so it is never covered. */
export function SiteDock() {
  const ref = useRef<HTMLDivElement>(null);
  const hidden = isLinkLanding(usePathname());

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const apply = () => {
      document.body.style.paddingBottom = el.offsetHeight
        ? `${el.offsetHeight}px`
        : "";
    };
    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(el);
    return () => {
      observer.disconnect();
      document.body.style.paddingBottom = "";
    };
  }, [hidden]);

  if (hidden) return null;

  return (
    <div
      ref={ref}
      className="pointer-events-none fixed inset-x-0 bottom-0 z-[100] flex flex-col"
    >
      <LiveBanner />
      <CookieBanner />
    </div>
  );
}
