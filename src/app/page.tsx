import { Inter, Inter_Tight } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { FeatureSwitcher } from "@/components/home/FeatureSwitcher";
import { PromiseCarousel } from "@/components/home/PromiseCarousel";
import { JsonLd } from "@/components/JsonLd";
import { NotifyForm } from "@/components/NotifyForm";
import { legalPaths } from "@/lib/legal";
import {
  faqJsonLd,
  homeFaqs,
  playStore,
  site,
  softwareApplicationJsonLd,
} from "@/lib/site";

const display = Inter_Tight({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const navLinks = [
  { href: "#features", label: "Features" },
  { href: "#rails", label: "Countries" },
  { href: "#privacy", label: "Privacy" },
  { href: "#faq", label: "FAQ" },
] as const;

const walletMarks = ["M-Pesa", "Airtel Money", "MTN MoMo", "Equity", "KCB"];

const countries = [
  { code: "KE", name: "Kenya" },
  { code: "TZ", name: "Tanzania" },
  { code: "UG", name: "Uganda" },
  { code: "RW", name: "Rwanda" },
];

const bars = [
  { m: "Jun", h: 46 },
  { m: "Jul", h: 64 },
  { m: "Aug", h: 38 },
  { m: "Sep", h: 64 },
  { m: "Oct", h: 100, peak: "Ksh 7,890" },
  { m: "Nov", h: 46 },
];

const footerColumns = [
  {
    title: "Product",
    links: [
      { href: "/mpesa", label: "Payments" },
      { href: "/sgr", label: "Passes" },
      { href: "/socials", label: "Socials" },
      { href: "/#rails", label: "Countries" },
    ],
  },
  {
    title: "Help",
    links: [
      { href: legalPaths.support, label: "Support" },
      { href: "/#faq", label: "FAQ" },
      { href: legalPaths.delete, label: "Delete data" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: legalPaths.privacy, label: "Privacy Policy" },
      { href: legalPaths.terms, label: "Terms of Service" },
      { href: legalPaths.cookies, label: "Cookies" },
      { href: legalPaths.refunds, label: "Refunds" },
      { href: legalPaths.licenses, label: "Licenses" },
    ],
  },
];

export default function Home() {
  return (
    <main
      className={`${display.variable} ${body.className} flex-1 bg-white text-ink`}
    >
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [softwareApplicationJsonLd(), faqJsonLd()],
        }}
      />

      <Band className="bg-white pb-24">
        <HomeHeader />
        <Hero />
        <WalletRow />
        <Features />
      </Band>
      <Band className="bg-[#eaf1fd] py-24 sm:py-28">
        <MoveSection />
      </Band>
      <Band className="bg-bar py-24 text-white sm:py-28">
        <Countries />
      </Band>
      <Band className="bg-[#fff5e4] py-24 sm:py-28">
        <PrivacyPromise />
      </Band>
      <Band className="bg-white py-24 sm:py-28">
        <Faq />
        <GetTheApp />
      </Band>
      <Band className="bg-cloud">
        <Newsletter />
        <HomeFooter />
      </Band>
    </main>
  );
}

/** Full-bleed colour band; content stays in the 1440px column. */
function Band({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <div className="mx-auto w-full max-w-[90rem] px-5 sm:px-8 lg:px-10">
        {children}
      </div>
    </div>
  );
}

function HomeHeader() {
  return (
    <header className="flex items-center justify-between gap-4 py-6">
      <div className="flex items-center gap-10">
        <Link
          href="/"
          aria-label="LipaBill home"
          className="font-display flex items-center gap-2.5 text-[1.4rem] font-bold tracking-tight"
        >
          <Image
            src="/brand/lipabill-logo.png"
            alt=""
            width={36}
            height={36}
            className="h-9 w-9 rounded-full"
            priority
          />
          LipaBill
        </Link>
        <nav aria-label="Primary" className="hidden gap-8 text-[0.95rem] text-ink-soft md:flex">
          {navLinks.map((item) => (
            <a key={item.href} href={item.href} className="hover:text-ink">
              {item.label}
            </a>
          ))}
        </nav>
      </div>
      <div className="flex items-center gap-2">
        <a
          href={playStore.url}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-blue px-5 py-3 text-[0.95rem] font-medium text-white hover:bg-blue-deep sm:px-6"
        >
          Get the app
        </a>
        <Link
          href={legalPaths.support}
          className="hidden rounded-full bg-cloud px-6 py-3 text-[0.95rem] font-medium text-ink hover:bg-sky sm:inline-block"
        >
          Support
        </Link>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative pt-6 sm:pt-10">
      <div className="relative z-20 max-w-[50rem]">
        <h1 className="font-display text-[clamp(2.8rem,1.4rem+4.6vw,5.6rem)] font-bold leading-[0.98] tracking-[-0.045em]">
          See Your Money Clearly with LipaBill
        </h1>
        <p className="mt-6 max-w-[30rem] text-lg leading-relaxed text-ink-soft">
          One private ledger from the M-Pesa, Airtel Money, MTN MoMo, and bank
          texts you already get. In Kenya, send and pay from the same screen.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={playStore.url}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-blue px-8 py-4 font-medium text-white hover:bg-blue-deep"
          >
            Get it free
          </a>
          <a
            href="#privacy"
            className="rounded-full bg-cloud px-7 py-4 font-medium text-ink hover:bg-sky"
          >
            How it stays private
          </a>
        </div>
        <p className="mt-4 text-sm text-mute">
          Free on Google Play · Android 8+ · No account
        </p>
      </div>

      <div className="relative mt-12">
        <div className="lb-mesh relative h-[31rem] overflow-hidden rounded-[2rem] sm:h-[36rem]">
          <Chip className="left-[5%] top-[10%] hidden sm:flex">
            <span className="flex -space-x-2.5">
              {countries.map((c) => (
                <span
                  key={c.code}
                  className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-ink text-[0.7rem] font-bold text-white"
                >
                  {c.code}
                </span>
              ))}
            </span>
            <span className="font-display text-2xl font-semibold tracking-tight">
              4 countries
            </span>
          </Chip>

          <Chip className="left-[10%] top-[44%] hidden md:flex">
            <Dot className="bg-[#16a34a]">
              <Check />
            </Dot>
            Payment confirmed
          </Chip>

          <Chip className="bottom-[8%] right-[3%] z-30 hidden md:flex">
            <Dot className="bg-amber">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" aria-hidden>
                <path d="M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19.5h.01" />
              </svg>
            </Dot>
            Works without data
          </Chip>

          <p className="absolute right-[44%] top-[58%] z-20 hidden rounded-full bg-white px-5 py-2.5 font-display text-xl font-semibold shadow-[0_12px_30px_-16px_rgba(15,28,51,0.35)] lg:block">
            LipaBill
          </p>

          <p className="absolute bottom-3 left-4 z-20 rounded-full bg-white/80 px-3 py-1 text-xs text-ink">
            Illustrated sample, not a real account
          </p>

          {/* Below xl the phone sits inside the panel. */}
          <div className="absolute bottom-0 left-1/2 h-[28rem] w-[19rem] -translate-x-1/2 overflow-hidden sm:h-[33rem] sm:w-[22rem] xl:hidden">
            <Phone src="/screenshots/home-ledger.jpg" className="mx-auto w-[16.5rem] rotate-[8deg] translate-y-6 sm:w-[19rem]" priority />
          </div>
        </div>

        {/* From xl the phone rises out of the panel next to the headline. */}
        <div className="pointer-events-none absolute bottom-0 right-[3%] hidden h-[52rem] w-[32rem] overflow-hidden xl:block">
          <Phone src="/screenshots/home-ledger.jpg" className="mx-auto mt-10 w-[23rem] rotate-[12deg]" />
        </div>

        <Chip className="right-[31%] top-[-5rem] z-30 hidden xl:flex">
          <Dot className="bg-[#16a34a]">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
          </Dot>
          Encrypted on this phone
        </Chip>
      </div>
    </section>
  );
}

function WalletRow() {
  return (
    <section aria-label="Supported wallets" className="py-20 text-center">
      <p className="font-display text-2xl font-medium tracking-tight">
        Reads the texts you already get from
      </p>
      <p className="font-display mt-10 flex flex-wrap items-center justify-center gap-x-14 gap-y-5 text-[1.9rem] font-bold tracking-tight text-[#8a96aa]">
        {walletMarks.map((m) => (
          <span key={m}>{m}</span>
        ))}
      </p>
      <p className="mt-6 text-sm text-mute">
        Plus T-Kash, Equitel, Co-op, NCBA, Absa, Stanbic, and more banks
      </p>
    </section>
  );
}

function Features() {
  return (
    <section id="features" className="scroll-mt-8">
      <h2 className="font-display mx-auto max-w-[46rem] text-center text-[clamp(2.4rem,1.4rem+3.4vw,4rem)] font-bold leading-[1.05] tracking-[-0.04em]">
        Know Where Your <span className="text-blue">Money</span>{" "}
        <span className="text-journey">Goes</span> with LipaBill
      </h2>

      <div className="mt-14 grid gap-5 lg:grid-cols-2">
        <article className="lb-grid flex flex-col overflow-hidden rounded-[1.75rem] px-8 pt-10 sm:px-12">
          <h3 className="font-display max-w-md text-[1.9rem] font-semibold leading-[1.15] tracking-tight">
            Track every wallet without typing a thing
          </h3>
          <p className="mt-4 max-w-md leading-relaxed text-ink-soft">
            Each confirmation text becomes a line in your ledger, from the
            wallets and banks you pick.
          </p>
          <div className="mt-12 flex items-end justify-center gap-6 pb-10">
            <div className="flex flex-col gap-4">
              <IconBubble>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="1.8" aria-hidden>
                  <ellipse cx="12" cy="7" rx="8" ry="3" />
                  <path d="M4 7v5c0 1.7 3.6 3 8 3s8-1.3 8-3V7" />
                </svg>
              </IconBubble>
              <IconBubble>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="1.8" aria-hidden>
                  <path d="M6 3h12v18l-3-2-3 2-3-2-3 2z" />
                  <path d="M9 8h6M9 12h6" />
                </svg>
              </IconBubble>
            </div>
            <div className="w-full max-w-[19rem] rounded-[1.5rem] bg-white p-6 shadow-[0_20px_50px_-30px_rgba(15,28,51,0.35)]">
              <div className="flex items-start justify-between">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#4caf7a] text-white">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                    <rect x="3" y="6" width="18" height="13" rx="2" />
                    <path d="M16 12h2M3 9h18" />
                  </svg>
                </span>
                <span className="rounded-full bg-white px-4 py-2 text-sm font-medium shadow-[0_6px_20px_-10px_rgba(15,28,51,0.4)]">
                  <span className="text-amber-ink">+</span> Add wallet
                </span>
              </div>
              <p className="font-display mt-5 text-[2rem] font-bold tracking-tight">
                Ksh 24,180
              </p>
              <p className="mt-1 text-ink-soft">3 of 19 on this ledger</p>
            </div>
          </div>
        </article>

        <article className="lb-grid flex flex-col overflow-hidden rounded-[1.75rem] px-8 pt-10 sm:px-12">
          <h3 className="font-display max-w-md text-[1.9rem] font-semibold leading-[1.15] tracking-tight">
            Insights that show what keeps costing you
          </h3>
          <p className="mt-4 max-w-md leading-relaxed text-ink-soft">
            Charts from the history already on your phone. Compare this
            month with the last, day by day.
          </p>
          <div className="relative mt-12 pb-10">
            <div className="absolute left-0 top-0 rounded-2xl bg-white px-5 py-4 shadow-[0_12px_30px_-20px_rgba(15,28,51,0.4)]">
              <p className="text-sm text-mute">Spent this month</p>
              <p className="font-display mt-1 text-2xl font-bold tracking-tight">Ksh 13,245</p>
            </div>
            <div aria-hidden className="ml-auto flex h-[13rem] max-w-[22rem] items-end gap-3 pt-6">
              {bars.map((b) => (
                <div key={b.m} className="flex flex-1 flex-col items-center gap-2">
                  {b.peak ? (
                    <span className="text-sm font-semibold">{b.peak}</span>
                  ) : null}
                  <div
                    className={`w-full rounded-t-lg ${b.peak ? "bg-amber" : "bg-blue"}`}
                    style={{ height: `${b.h * 1.3}px` }}
                  />
                  <span className="text-sm text-ink-soft">{b.m}</span>
                </div>
              ))}
            </div>
          </div>
        </article>

        <article
          id="privacy"
          className="lb-grid relative flex scroll-mt-8 flex-col gap-10 overflow-hidden rounded-[1.75rem] px-8 py-12 sm:px-12 lg:col-span-2 lg:flex-row lg:items-center"
        >
          <div className="lg:max-w-[30rem]">
            <p className="inline-block rounded-full bg-[#fff1d6] px-3 py-1.5 text-xs font-semibold text-[#7a4a00]">
              Send and Pay: Kenya M-Pesa
            </p>
            <h3 className="font-display mt-5 text-[1.9rem] font-semibold leading-[1.15] tracking-tight">
              Confirm every payment, and keep every record on your phone
            </h3>
            <p className="mt-4 leading-relaxed text-ink-soft">
              You confirm the amount and who gets paid, then it runs on this
              phone&apos;s SIM. Your history stays encrypted here, under your
              fingerprint, face, or PIN.
            </p>
            <Link
              href="/mpesa"
              className="mt-8 inline-block rounded-full bg-ink px-8 py-4 font-medium text-white hover:bg-bar"
            >
              Learn more
            </Link>
          </div>

          <div className="relative mx-auto hidden h-[17rem] w-[20rem] shrink-0 md:block lg:ml-auto lg:mr-0" aria-hidden>
            <span className="absolute left-[11.5rem] top-[3rem] h-[8rem] w-px bg-[#cfd6e2]" />
            <span className="absolute left-[4rem] top-[8rem] h-px w-[14rem] bg-[#cfd6e2]" />
            <span className="absolute left-[7rem] top-[8rem] h-[6.5rem] w-px bg-[#cfd6e2]" />
            <IconBubble className="absolute left-[9.5rem] top-0 h-[4.5rem] w-[4.5rem]">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#6d4ed8" strokeWidth="1.8" aria-hidden>
                <path d="M3 21h18M5 18V10M9.5 18V10M14.5 18V10M19 18V10M2 10l10-6 10 6z" />
              </svg>
            </IconBubble>
            <p className="absolute left-0 top-[6.4rem] flex items-center gap-2.5 rounded-full bg-white px-4 py-2.5 text-[0.95rem] font-medium shadow-[0_10px_24px_-14px_rgba(15,28,51,0.4)]">
              <Dot className="h-6 w-6 bg-[#16a34a]">
                <Check size={12} />
              </Dot>
              Payment confirmed
            </p>
            <span className="absolute left-[15.5rem] top-[9.3rem] flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-[0_10px_24px_-14px_rgba(15,28,51,0.4)]">
              <Image src="/brand/lipabill-logo.png" alt="" width={44} height={44} className="h-11 w-11 rounded-full" />
            </span>
            <span className="absolute left-[5rem] top-[12.6rem] flex h-14 w-14 items-center justify-center rounded-xl bg-white shadow-[0_10px_24px_-14px_rgba(15,28,51,0.4)]">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="#f59e0b" aria-hidden>
                <path d="M12 2 4 5v7c0 5 3.5 8.5 8 10 4.5-1.5 8-5 8-10V5z" />
              </svg>
            </span>
          </div>

          <div className="w-full max-w-[20rem] shrink-0 rounded-[1.5rem] bg-white p-7 shadow-[0_20px_50px_-30px_rgba(15,28,51,0.35)] max-lg:mx-auto">
            <p className="inline-flex items-center gap-2 rounded-full bg-cloud px-4 py-2 font-medium">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-ink text-[0.6rem] font-bold text-white">
                KE
              </span>
              Kenya shilling
            </p>
            <p className="mt-10 flex items-center gap-2 text-lg text-ink-soft">
              Your balance
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </p>
            <p className="font-display mt-2 text-[2.4rem] font-bold tracking-tight">
              Ksh 24,180
            </p>
            <p className="mt-10 text-sm text-mute">M-Pesa line</p>
            <p className="mt-1 font-medium">07•• ••• 512</p>
          </div>
        </article>
      </div>
    </section>
  );
}

function MoveSection() {
  return (
    <section id="passes" className="scroll-mt-8">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <h2 className="font-display max-w-[38rem] text-[clamp(2.4rem,1.4rem+3.4vw,4rem)] font-bold leading-[1.05] tracking-[-0.04em]">
          Do More With Your <span className="text-blue">Money</span>{" "}
          <span className="text-amber-ink">with</span> LipaBill
        </h2>
        <a
          href={playStore.url}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-blue px-8 py-4 font-medium text-white hover:bg-blue-deep"
        >
          Get it free
        </a>
      </div>
      <FeatureSwitcher />
    </section>
  );
}

function Countries() {
  return (
    <section id="rails" className="scroll-mt-8">
      <h2 className="font-display text-[clamp(2rem,1.3rem+2.4vw,3rem)] font-bold leading-[1.05] tracking-[-0.035em]">
        Four Countries, One Ledger
      </h2>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#c9d6ee]">
        Tracking is live in all four. Send and Pay run on Kenya M-Pesa only
        for now.
      </p>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { name: "Kenya", meta: "KES · Nairobi", send: true },
          { name: "Tanzania", meta: "TSh · Dar es Salaam", send: false },
          { name: "Uganda", meta: "UGX · Kampala", send: false },
          { name: "Rwanda", meta: "RWF · Kigali", send: false },
        ].map((c) => (
          <div key={c.name} className="rounded-[1.5rem] border border-white/10 bg-white/[0.06] p-7">
            <p className="text-sm font-medium text-[#9fb3d4]">{c.meta}</p>
            <p className="font-display mt-2 text-[1.75rem] font-bold tracking-tight">{c.name}</p>
            <p className="mt-4 flex flex-wrap gap-2 text-sm font-medium">
              <span className="rounded-full bg-white/10 px-3 py-1.5">Track</span>
              {c.send ? (
                <span className="rounded-full bg-blue px-3 py-1.5 text-white">Send and Pay</span>
              ) : null}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function PrivacyPromise() {
  return (
    <section className="grid items-center gap-12 lg:grid-cols-2">
      <div>
        <h2 className="font-display text-[clamp(2.4rem,1.4rem+3vw,3.6rem)] font-bold leading-[1.05] tracking-[-0.04em]">
          Your Money Story Stays on Your Phone
        </h2>
        <div className="mt-10">
          <PromiseCarousel />
        </div>
      </div>
      <div className="relative mx-auto h-[40rem] w-full max-w-[36rem] overflow-hidden rounded-[1.75rem] bg-[#e9eef6] shadow-[0_30px_60px_-40px_rgba(122,74,0,0.45)]">
        <Image
          src="/screenshots/lock.jpg"
          alt="LipaBill lock screen — unlock with fingerprint, face, or your phone PIN"
          fill
          className="object-cover object-[50%_25%]"
          sizes="(min-width: 1024px) 34rem, 100vw"
        />
        <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-white px-6 py-5">
          <p className="font-semibold">Fingerprint, face, or phone PIN</p>
          <p className="mt-1 text-ink-soft">No LipaBill account. Nothing in the cloud.</p>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="grid scroll-mt-8 gap-10 lg:grid-cols-[1fr_2fr]">
      <h2 className="font-display text-[clamp(2rem,1.3rem+2.4vw,3rem)] font-bold leading-[1.05] tracking-[-0.035em]">
        Straight Answers
      </h2>
      <div className="flex flex-col gap-3">
        {homeFaqs.map((item, i) => (
          <details key={item.question} open={i === 0} className="group rounded-[1.25rem] bg-cloud px-6 py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
              {item.question}
              <span aria-hidden className="text-2xl font-normal text-mute transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="mt-3 leading-relaxed text-ink-soft">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function GetTheApp() {
  return (
    <section className="pt-28">
      <div className="lb-mesh flex flex-col items-center rounded-[1.75rem] px-6 py-24 text-center">
        <Image
          src="/brand/lipabill-logo.png"
          alt=""
          width={80}
          height={80}
          className="h-20 w-20 rounded-full shadow-[0_12px_30px_-14px_rgba(15,28,51,0.5)]"
        />
        <h2 className="font-display mt-6 text-[clamp(2.2rem,1.4rem+2.8vw,3.6rem)] font-bold leading-[1.05] tracking-[-0.04em]">
          Get the LipaBill Mobile App
        </h2>
        <p className="mt-4 max-w-md text-lg leading-relaxed">
          Free on Google Play for Android 8 and up, in Kenya, Tanzania,
          Uganda, and Rwanda.
        </p>
        <a
          href={playStore.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 rounded-full bg-white px-10 py-4 font-medium shadow-[0_12px_30px_-16px_rgba(15,28,51,0.45)] hover:bg-sky-soft"
        >
          Download app
        </a>
      </div>
    </section>
  );
}

function Newsletter() {
  return (
    <section className="grid gap-10 py-24 lg:grid-cols-2 lg:items-end">
      <div>
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-amber text-white">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden>
            <path d="M3 10l9-6 9 6v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z" />
            <path d="m3 10 9 6 9-6" />
          </svg>
        </span>
        <h2 className="font-display mt-6 max-w-sm text-[clamp(2.2rem,1.4rem+2.6vw,3.4rem)] font-bold leading-[1.05] tracking-[-0.04em]">
          Keep Up with the Latest
        </h2>
        <p className="mt-4 text-ink-soft">
          Occasional product notes. We never sell your address.
        </p>
      </div>
      <div>
        <p className="mb-4 font-semibold">Stay up to date</p>
        <NotifyForm pill />
      </div>
    </section>
  );
}

function HomeFooter() {
  return (
    <footer className="border-t border-line pb-10 pt-14">
      <div className="flex flex-col gap-12 lg:flex-row lg:justify-between">
        <div className="max-w-xs">
          <p className="font-display flex items-center gap-3 text-[1.8rem] font-bold tracking-tight">
            <Image src="/brand/lipabill-logo.png" alt="" width={44} height={44} className="h-11 w-11 rounded-full" />
            LipaBill
          </p>
          <p className="mt-4 text-sm leading-relaxed text-ink-soft">
            A local-first money tracker for East Africa. Made in Kenya.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 sm:gap-20">
          {footerColumns.map((col) => (
            <div key={col.title}>
              <p className="font-semibold">{col.title}</p>
              <ul className="mt-4 space-y-3 text-[0.95rem] text-ink-soft">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="hover:text-ink">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-14 text-xs leading-relaxed text-mute">
        <p>
          LipaBill is a Kenya product. Not a bank, not an e-money issuer, and
          not a Central Bank of Kenya authorised payment service provider. Not
          affiliated with Safaricom, M-Pesa, Airtel, KCB, Kenya Railways, or
          Google. Contact{" "}
          <a className="text-blue hover:underline" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          .
        </p>
        <p className="mt-2">© {new Date().getFullYear()} LipaBill.</p>
      </div>
    </footer>
  );
}

function Phone({
  src,
  className = "",
  priority = false,
}: {
  src: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div
      className={`overflow-hidden rounded-[2.6rem] border-[0.6rem] border-[#111827] bg-[#111827] shadow-[0_40px_80px_-30px_rgba(15,28,51,0.6)] ${className}`}
    >
      <div className="relative aspect-[9/19.2]">
        <Image
          src={src}
          alt="LipaBill home — M-Pesa card, send, pay, insights, and passes"
          fill
          priority={priority}
          className="object-cover object-top"
          sizes="(min-width: 1280px) 23rem, 19rem"
        />
      </div>
    </div>
  );
}

function Chip({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <p
      className={`absolute z-20 m-0 items-center gap-3 rounded-full bg-white py-3 pl-3 pr-6 text-lg font-medium shadow-[0_12px_30px_-16px_rgba(15,28,51,0.35)] ${className}`}
    >
      {children}
    </p>
  );
}

function Dot({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${className}`}>
      {children}
    </span>
  );
}

function Check({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function IconBubble({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={`flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-[0_10px_24px_-14px_rgba(15,28,51,0.4)] ${className}`}
    >
      {children}
    </span>
  );
}
