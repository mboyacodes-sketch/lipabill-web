import type { Metadata } from "next";
import Link from "next/link";
import { HomeNav } from "@/components/home/HomeNav";
import { NotFoundReceipt } from "@/components/NotFoundReceipt";
import { SiteFooter } from "@/components/SiteChrome";
import { legalPaths } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

const shortcuts = [
  { href: "/mpesa", label: "Payments", note: "Send, pay, repeat" },
  { href: "/sgr", label: "Passes", note: "SGR & event tickets" },
  { href: "/socials", label: "Socials", note: "Share your handles" },
  { href: legalPaths.support, label: "Support", note: "Questions & contact" },
] as const;

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col bg-canvas text-night">
      <HomeNav />

      <section className="hero-bg flex-1 overflow-hidden px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-night/10 bg-white/70 py-1.5 pl-1.5 pr-3.5 text-xs font-medium text-night/75">
              <span className="rounded-full bg-accent px-2 py-0.5 text-[0.65rem] font-bold uppercase tracking-wider">
                Error 404
              </span>
              Transaction didn’t go through
            </p>
            <h1 className="mt-7 text-[clamp(2.8rem,1.6rem+4.6vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.045em]">
              This page
              <br />
              <span className="serif accent-mark italic tracking-[-0.02em]">bounced.</span>
            </h1>
            <p className="mt-7 max-w-md text-lg leading-relaxed text-night/70">
              The link may be old, mistyped, or the page has moved. Don’t
              worry. Like a failed payment, nothing left your account.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link href="/" className="btn-night">
                Back to home
                <span aria-hidden className="flex h-5 w-5 items-center justify-center rounded-full bg-accent text-[0.7rem] text-night">
                  ←
                </span>
              </Link>
              <Link href={legalPaths.support} className="btn-ghost">
                Report a broken link
              </Link>
            </div>

            <ul className="mt-14 grid max-w-lg grid-cols-2 gap-px overflow-hidden rounded-2xl border border-rule bg-rule">
              {shortcuts.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group flex h-full items-center justify-between gap-3 bg-white px-4 py-3.5 transition-colors hover:bg-canvas-deep"
                  >
                    <span>
                      <span className="block text-sm font-semibold">{item.label}</span>
                      <span className="block text-xs text-night/55">{item.note}</span>
                    </span>
                    <span aria-hidden className="text-night/35 transition-transform group-hover:translate-x-0.5 group-hover:text-night">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <NotFoundReceipt />
        </div>
      </section>

      <SiteFooter showCta={false} />
    </main>
  );
}
