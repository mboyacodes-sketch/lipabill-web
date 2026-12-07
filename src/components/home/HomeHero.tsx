"use client";

import Image from "next/image";
import { PlayStoreButton } from "@/components/PlayStoreButton";
import { useEthiopiaLivePromo } from "@/lib/promo";
import { ethiopiaLiveHero, liveCountriesDot } from "@/lib/site";

export function HomeHero() {
  const ethiopia = useEthiopiaLivePromo();

  return (
    <section
      className={`relative overflow-hidden ${ethiopia ? "hero-bg-ethiopia" : "hero-bg"}`}
    >
      {ethiopia ? (
        <p
          aria-hidden
          className="pointer-events-none absolute -left-4 top-24 select-none font-semibold tracking-[-0.06em] text-[clamp(5rem,18vw,14rem)] leading-none text-night/[0.04] sm:left-0 sm:top-16"
        >
          ADDIS
        </p>
      ) : null}

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-10 sm:px-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-10 lg:pb-28 lg:pt-16">
        <div className="relative z-10">
          {ethiopia ? <EthiopiaCopy /> : <DefaultCopy />}
        </div>
        <HeroVisual ethiopia={ethiopia} />
      </div>
    </section>
  );
}

function EthiopiaCopy() {
  return (
    <>
      <p className="inline-flex items-center gap-2 rounded-full border border-night/10 bg-white/80 py-1.5 pl-1.5 pr-3.5 text-xs font-medium text-night/80 shadow-[0_10px_30px_-20px_rgba(15,28,51,0.45)]">
        <span className="rounded-full bg-accent px-2 py-0.5 text-[0.65rem] font-bold uppercase tracking-wider text-night">
          {ethiopiaLiveHero.badge}
        </span>
        {ethiopiaLiveHero.kicker}
      </p>

      <h1 className="mt-7 text-[clamp(3.4rem,1.4rem+7vw,7rem)] font-semibold leading-[0.9] tracking-[-0.05em]">
        <span className="serif accent-mark italic tracking-[-0.02em]">
          {ethiopiaLiveHero.headline}
        </span>
        <br />
        {ethiopiaLiveHero.headlineRest}
      </h1>

      <p className="mt-7 max-w-[34rem] text-lg leading-relaxed text-night/70 sm:text-xl">
        {ethiopiaLiveHero.support}
      </p>

      <div className="mt-9 flex flex-wrap items-center gap-4">
        <PlayStoreButton />
        <a href="#how" className="btn-ghost">
          See how it works
          <span aria-hidden>↓</span>
        </a>
      </div>

      <dl className="mt-12 grid max-w-lg grid-cols-3 divide-x divide-night/10 border-y border-night/10">
        {ethiopiaLiveHero.stats.map(([k, v]) => (
          <div key={k} className="px-3 py-4 first:pl-0 sm:px-4">
            <dt className="whitespace-nowrap text-[0.95rem] font-semibold tracking-tight sm:text-lg">
              {k}
            </dt>
            <dd className="mt-0.5 text-xs text-night/55">{v}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}

function DefaultCopy() {
  return (
    <>
      <p className="inline-flex items-center gap-2 rounded-full border border-night/10 bg-white/70 py-1.5 pl-1.5 pr-3.5 text-xs font-medium text-night/80">
        <span className="rounded-full bg-accent px-2 py-0.5 text-[0.65rem] font-bold uppercase tracking-wider text-night">
          Live
        </span>
        {liveCountriesDot()}
      </p>
      <h1 className="mt-7 text-[clamp(3rem,1.6rem+5.4vw,6.25rem)] font-semibold leading-[0.92] tracking-[-0.045em]">
        Your money
        <br />
        has a{" "}
        <span className="serif accent-mark italic tracking-[-0.02em]">
          story.
        </span>
      </h1>
      <p className="mt-7 max-w-[34rem] text-lg leading-relaxed text-night/70 sm:text-xl">
        LipaBill turns the M-Pesa, Airtel and bank texts already on your phone
        into one clear picture of where it went — then lets you send, pay, or
        show the ticket, even when data is weak.
      </p>
      <div className="mt-9 flex flex-wrap items-center gap-4">
        <PlayStoreButton />
        <a href="#how" className="btn-ghost">
          See how it works
          <span aria-hidden>↓</span>
        </a>
      </div>
      <dl className="mt-12 grid max-w-lg grid-cols-3 divide-x divide-night/10 border-y border-night/10">
        {(
          [
            ["Free", "on Google Play"],
            ["No sign-up", "nothing to create"],
            ["On-device", "ledger stays here"],
          ] as const
        ).map(([k, v]) => (
          <div key={k} className="px-3 py-4 first:pl-0 sm:px-4">
            <dt className="whitespace-nowrap text-[0.95rem] font-semibold tracking-tight sm:text-lg">
              {k}
            </dt>
            <dd className="mt-0.5 text-xs text-night/55">{v}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}

function HeroVisual({ ethiopia }: { ethiopia: boolean }) {
  return (
    <div className="relative mx-auto h-[34rem] w-full max-w-[34rem] sm:h-[40rem]">
      <div
        aria-hidden
        className={`absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full sm:h-[36rem] sm:w-[36rem] ${
          ethiopia
            ? "bg-[linear-gradient(150deg,#6b4e2e_0%,#c49a3c_38%,var(--night)_100%)]"
            : "bg-[linear-gradient(150deg,#4a6d80_0%,var(--teal)_45%,var(--night)_100%)]"
        }`}
      />
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full sm:h-[36rem] sm:w-[36rem]"
        style={{
          background:
            "repeating-radial-gradient(circle at center, transparent 0 46px, rgba(255,255,255,0.05) 46px 47px)",
        }}
      />

      <Phone
        src="/screenshots/insights-overview.jpg"
        alt=""
        className="absolute right-[2%] top-[14%] w-[11rem] rotate-[9deg] opacity-95 sm:w-[13rem]"
      />
      <Phone
        src="/screenshots/home-ledger.jpg"
        alt={
          ethiopia
            ? "LipaBill home screen with a telebirr-ready ledger"
            : "LipaBill home screen with an M-Pesa card, Send, Pay, Insights and Passes"
        }
        className="absolute left-1/2 top-1/2 w-[14.5rem] -translate-x-[58%] -translate-y-1/2 rotate-[-3deg] sm:w-[17rem]"
        priority
      />

      {ethiopia ? (
        <>
          <div
            className="note bob absolute left-[-2%] top-[6%] z-20 hidden w-[15rem] p-3.5 sm:block"
            style={{ ["--r" as string]: "-4deg" }}
          >
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0b6e4f] text-[0.55rem] font-bold text-white">
                TB
              </span>
              <p className="text-[0.7rem] font-semibold">telebirr · text</p>
            </div>
            <p className="mt-2 font-mono text-[0.68rem] leading-snug text-night/70">
              Confirmed. Br 2,400.00 sent to HANA T. on 7/12/26…
            </p>
          </div>

          <div
            className="note bob bob-2 absolute right-[-3%] top-[58%] z-20 w-[13.5rem] p-3"
            style={{ ["--r" as string]: "3deg" }}
          >
            <div className="flex items-center gap-3">
              <span
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f6e7c6] text-sm"
                aria-hidden
              >
                ♥
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold">Family</p>
                <p className="text-[0.7rem] text-night/55">Sorted automatically</p>
              </div>
              <p className="text-sm font-semibold tabular-nums">−2,400</p>
            </div>
          </div>

          <div
            className="note bob bob-3 absolute bottom-[3%] left-[2%] z-20 flex items-center gap-3 p-3 pr-4"
            style={{ ["--r" as string]: "-2deg" }}
          >
            <span
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-sm font-bold"
              aria-hidden
            >
              ▤
            </span>
            <div>
              <p className="text-sm font-semibold">ADD → LLI</p>
              <p className="text-[0.7rem] text-night/55">Pass opens offline</p>
            </div>
          </div>
        </>
      ) : (
        <>
          <div
            className="note bob absolute left-[-2%] top-[6%] z-20 hidden w-[15rem] p-3.5 sm:block"
            style={{ ["--r" as string]: "-4deg" }}
          >
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-night text-[0.55rem] font-bold text-white">
                MP
              </span>
              <p className="text-[0.7rem] font-semibold">MPESA · text</p>
            </div>
            <p className="mt-2 font-mono text-[0.68rem] leading-snug text-night/70">
              Confirmed. Ksh2,500.00 sent to MAMA W. on 3/11/26…
            </p>
          </div>

          <div
            className="note bob bob-2 absolute right-[-3%] top-[58%] z-20 w-[13.5rem] p-3"
            style={{ ["--r" as string]: "3deg" }}
          >
            <div className="flex items-center gap-3">
              <span
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f6e7c6] text-sm"
                aria-hidden
              >
                ♥
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold">Family</p>
                <p className="text-[0.7rem] text-night/55">Sorted automatically</p>
              </div>
              <p className="text-sm font-semibold tabular-nums">−2,500</p>
            </div>
          </div>

          <div
            className="note bob bob-3 absolute bottom-[3%] left-[2%] z-20 flex items-center gap-3 p-3 pr-4"
            style={{ ["--r" as string]: "-2deg" }}
          >
            <span
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-sm font-bold"
              aria-hidden
            >
              ▤
            </span>
            <div>
              <p className="text-sm font-semibold">NBO → MSA</p>
              <p className="text-[0.7rem] text-night/55">Pass opens offline</p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function Phone({
  src,
  alt,
  className = "",
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div
      className={`device ${className}`}
      aria-hidden={alt === "" ? true : undefined}
    >
      <div className="device-screen">
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          className="object-cover object-top"
          sizes="(min-width: 1024px) 18rem, 60vw"
        />
      </div>
    </div>
  );
}
