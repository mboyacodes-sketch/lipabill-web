import Image from "next/image";
import Link from "next/link";
import { playStore } from "@/lib/site";

const navLinks = [
  { href: "/#how", label: "How it works" },
  { href: "/#features", label: "Features" },
  { href: "/#rails", label: "Countries" },
  { href: "/#faq", label: "FAQ" },
] as const;

export function HomeNav() {
  return (
    <header className="home-nav sticky top-0 z-50 border-b border-night/[0.07]">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-3.5 sm:px-8">
        <Link href="/" aria-label="LipaBill home" className="flex items-center gap-2.5 text-lg font-semibold tracking-tight">
          <Image src="/brand/lipabill-logo.png" alt="" width={34} height={34} className="h-[2.1rem] w-[2.1rem]" priority />
          LipaBill
        </Link>
        <nav aria-label="Primary" className="hidden items-center gap-8 text-sm font-medium text-night/70 md:flex">
          {navLinks.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-night">
              {item.label}
            </Link>
          ))}
        </nav>
        <a
          href={playStore.url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-night"
        >
          Get the app
          <span aria-hidden className="flex h-5 w-5 items-center justify-center rounded-full bg-accent text-[0.7rem] text-night">
            ↗
          </span>
        </a>
      </div>
    </header>
  );
}
