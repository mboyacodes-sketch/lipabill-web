import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { RailsStage } from "@/components/RailsStage";
import { SiteFooter } from "@/components/SiteChrome";
import { HomeClosingCta } from "@/components/home/HomeClosingCta";
import { HomeHero } from "@/components/home/HomeHero";
import { HomeNav } from "@/components/home/HomeNav";
import { SmsToStory } from "@/components/home/SmsToStory";
import { legalPaths } from "@/lib/legal";
import { regions } from "@/lib/rails";
import {
  faqJsonLd,
  homeFaqs,
  softwareApplicationJsonLd,
} from "@/lib/site";

const railNames = Array.from(
  new Set(regions.flatMap((region) => region.rails.map((rail) => rail.label)))
);

export default function Home() {
  return (
    <main className="flex-1 bg-canvas text-night">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [softwareApplicationJsonLd(), faqJsonLd()],
        }}
      />

      <HomeNav />

      <HomeHero />

      {/* ───────────── Wallet marquee ───────────── */}
      <section className="border-y border-night bg-night py-5 text-white" aria-label="Supported wallets and banks">
        <div className="marquee overflow-hidden">
          <div className="marquee-track">
            {[0, 1].map((copy) => (
              <ul
                key={copy}
                aria-hidden={copy === 1}
                className="flex shrink-0 items-center"
              >
                {railNames.map((name) => (
                  <li
                    key={name}
                    className="flex items-center whitespace-nowrap px-6 text-lg font-medium tracking-tight text-white/80"
                  >
                    {name}
                    <span className="ml-12 text-accent" aria-hidden>
                      ✦
                    </span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── How it works: SMS → story ───────────── */}
      <section id="how" className="bg-canvas scroll-mt-20 px-5 py-24 sm:px-8 sm:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="reveal grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] lg:items-end">
            <div>
              <p className="eyebrow text-slate">How it works</p>
              <h2 className="mt-4 text-[clamp(2.25rem,1.4rem+3.4vw,4.25rem)] font-semibold leading-[0.98] tracking-[-0.04em]">
                Texts in.
                <br />
                <span className="serif italic text-slate">A story</span> out.
              </h2>
            </div>
            <p className="max-w-xl text-lg leading-relaxed text-night/70 lg:justify-self-end">
              Every confirmation is rent, family, a till, a ticket. LipaBill
              reads the ones you allow and sorts them on this phone — no bank
              login, no cloud account, no spreadsheet.
            </p>
          </div>

          <div className="reveal mt-14">
            <SmsToStory />
          </div>

          <ol className="mt-16 grid gap-px overflow-hidden rounded-[1.5rem] border border-rule bg-rule sm:grid-cols-3">
            {[
              {
                n: "01",
                title: "See the story",
                body: "Where it went — rent, family, a till — across the wallets and banks you pick.",
              },
              {
                n: "02",
                title: "Do the next thing",
                body: "Send, pay a bill, till or Pochi, or share a QR so someone can pay you.",
              },
              {
                n: "03",
                title: "Keep what it became",
                body: "The SGR seat, the event stub — opens at the gate without data.",
              },
            ].map((step) => (
              <li key={step.n} className="bg-white p-7 sm:p-8">
                <p className="serif text-5xl italic text-slate/40">{step.n}</p>
                <h3 className="mt-6 text-lg font-semibold tracking-tight">{step.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-night/65">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────────── Features bento ───────────── */}
      <section id="features" className="scroll-mt-20 bg-canvas-deep px-5 py-24 sm:px-8 sm:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="reveal max-w-3xl">
            <p className="eyebrow text-slate">Features</p>
            <h2 className="mt-4 text-[clamp(2.25rem,1.4rem+3.4vw,4.25rem)] font-semibold leading-[0.98] tracking-[-0.04em]">
              Everything your money did.{" "}
              <span className="serif italic text-slate">In one place.</span>
            </h2>
          </div>

          <div className="mt-14 grid gap-4 md:grid-cols-6">
            {/* Insights */}
            <article className="tile reveal flex flex-col md:col-span-4 md:row-span-2 md:flex-row">
              <div className="flex flex-1 flex-col p-7 sm:p-9">
                <p className="eyebrow text-slate">Insights</p>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                  See what is shaping your money.
                </h3>
                <p className="mt-3 max-w-sm leading-relaxed text-night/65">
                  A day-by-day calendar of money in and out, bills coming up,
                  and how this month compares with the last.
                </p>
                <div className="mt-8 space-y-2.5 md:mt-auto">
                  {[
                    ["People", "Down 79%", true],
                    ["Transport", "Down 73%", true],
                    ["Essentials", "Up 17%", false],
                  ].map(([k, v, good]) => (
                    <div
                      key={k as string}
                      className="flex items-center justify-between rounded-xl bg-canvas px-4 py-2.5 text-sm"
                    >
                      <span className="font-medium">{k}</span>
                      <span className={`font-semibold ${good ? "text-money-in" : "text-money-out"}`}>
                        {v}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative flex min-h-[26rem] flex-1 items-center justify-center overflow-hidden bg-gradient-to-b from-[#e8eef6] to-[#d7e1ee] px-6 py-10">
                <Phone
                  src="/screenshots/insights-day.jpg"
                  alt="LipaBill Insights calendar showing daily money in and out for November"
                  className="w-[15rem] rotate-[2deg] sm:w-[16.5rem]"
                />
              </div>
            </article>

            {/* Send */}
            <article className="tile reveal md:col-span-2">
              <div className="p-7">
                <p className="eyebrow text-slate">Send &amp; pay</p>
                <h3 className="mt-3 text-xl font-semibold tracking-tight">
                  Confirm, then it moves.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-night/65">
                  Send to a person or pay a Paybill, till or Pochi on Kenya
                  M-Pesa — even on weak data.
                </p>
                <Link href="/mpesa" className="mt-4 inline-block text-sm font-semibold text-slate hover:underline">
                  Payments →
                </Link>
              </div>
              <div className="relative h-44 overflow-hidden px-7">
                <Phone
                  src="/screenshots/send-money.jpg"
                  alt="LipaBill send money sheet with M-Pesa and Airtel Money"
                  className="mx-auto w-[12rem]"
                />
              </div>
            </article>

            {/* Passes */}
            <article className="tile reveal md:col-span-2">
              <div className="p-7">
                <p className="eyebrow text-slate">Passes</p>
                <h3 className="mt-3 text-xl font-semibold tracking-tight">
                  The trip you already paid for.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-night/65">
                  SGR seats and event tickets sit with your history. Show the
                  QR at the gate without data.
                </p>
                <Link href="/sgr" className="mt-4 inline-block text-sm font-semibold text-slate hover:underline">
                  Passes →
                </Link>
              </div>
              <div className="px-5 pb-6">
                <Image
                  src="/passes/pass-sgr-ticket.jpg"
                  alt="SGR Madaraka Express pass, Nairobi to Mombasa"
                  width={790}
                  height={530}
                  className="w-full rotate-[-2deg] rounded-xl shadow-[0_20px_40px_-24px_rgba(11,21,36,0.5)]"
                  sizes="(min-width: 768px) 22rem, 90vw"
                />
              </div>
            </article>

            {/* Get paid */}
            <article className="tile tile-night reveal md:col-span-2">
              <div className="p-7">
                <p className="eyebrow text-accent">Get paid</p>
                <h3 className="mt-3 text-xl font-semibold tracking-tight">
                  A QR so someone can pay you.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">
                  Share a code or link for your phone, till or paybill. Repeat
                  a past payment in one tap.
                </p>
              </div>
              <div className="flex justify-center pb-8">
                <QrGlyph />
              </div>
            </article>

            {/* Socials */}
            <article className="tile reveal md:col-span-2">
              <div className="p-7">
                <p className="eyebrow text-slate">Socials</p>
                <h3 className="mt-3 text-xl font-semibold tracking-tight">
                  Share the handles you use.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-night/65">
                  WhatsApp, Instagram, TikTok and more — one code, and friends
                  land on your page.
                </p>
                <Link href="/socials" className="mt-4 inline-block text-sm font-semibold text-slate hover:underline">
                  Socials →
                </Link>
              </div>
              <div className="flex flex-wrap gap-2 px-7 pb-8">
                {["WhatsApp", "Instagram", "TikTok", "YouTube", "X", "Telegram", "LinkedIn"].map((s) => (
                  <span key={s} className="rounded-full border border-rule bg-canvas px-3 py-1.5 text-xs font-medium">
                    @{s.toLowerCase()}
                  </span>
                ))}
              </div>
            </article>

            {/* Offline */}
            <article className="tile reveal border-transparent bg-accent md:col-span-2">
              <div className="flex h-full flex-col p-7">
                <p className="eyebrow text-night/60">Weak data?</p>
                <p className="serif mt-auto pt-10 text-[2.6rem] italic leading-[1] tracking-tight">
                  Still works.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-night/70">
                  History, pay QR, socials and passes open from the phone.
                  Send and Pay run on this device too.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ───────────── Countries (interactive) ───────────── */}
      <RailsStage />

      {/* ───────────── Privacy statement ───────────── */}
      <section className="bg-canvas overflow-hidden px-5 py-24 sm:px-8 sm:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <div className="reveal">
            <p className="eyebrow text-slate">Private by design</p>
            <h2 className="mt-4 text-[clamp(2.4rem,1.3rem+4.4vw,5.25rem)] font-semibold leading-[0.95] tracking-[-0.045em]">
              Your ledger lives on{" "}
              <span className="serif italic text-slate">your</span> phone.
              <br />
              <span className="text-night/30">Not in our cloud.</span>
            </h2>
            <div className="mt-12 grid gap-6 sm:grid-cols-3">
              {[
                ["No account", "There is no LipaBill login that holds your money story."],
                ["Locked", "Fingerprint, face or phone PIN. Hide the balance until you tap."],
                ["Yours to delete", "Uninstall, and the history leaves with the app."],
              ].map(([t, b]) => (
                <div key={t} className="border-t-2 border-night pt-4">
                  <h3 className="font-semibold">{t}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-night/65">{b}</p>
                </div>
              ))}
            </div>
            <Link
              href={legalPaths.privacy}
              className="mt-10 inline-block text-sm font-semibold text-slate hover:underline"
            >
              Read the privacy policy →
            </Link>
          </div>
          <div className="reveal relative mx-auto w-full max-w-sm">
            <div aria-hidden className="absolute inset-x-[-10%] bottom-[-6%] top-[12%] rounded-[3rem] bg-night" />
            <div aria-hidden className="absolute -right-4 top-[6%] h-28 w-28 rounded-full bg-accent" />
            <Phone
              src="/screenshots/unlock.jpg"
              alt="LipaBill unlock screen: your payments, ready when you are"
              className="relative mx-auto w-[16rem] rotate-[3deg]"
              ratio="1080 / 1920"
            />
          </div>
        </div>
      </section>

      {/* ───────────── FAQ ───────────── */}
      <section id="faq" className="scroll-mt-20 border-t border-rule bg-canvas-deep px-5 py-24 sm:px-8 sm:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div>
            <p className="eyebrow text-slate">Questions</p>
            <h2 className="mt-4 text-[clamp(2.25rem,1.4rem+3.4vw,4rem)] font-semibold leading-[0.98] tracking-[-0.04em]">
              Straight <span className="serif italic text-slate">answers.</span>
            </h2>
            <p className="mt-5 max-w-sm leading-relaxed text-night/65">
              Something else?{" "}
              <Link href={legalPaths.support} className="font-semibold text-slate hover:underline">
                Visit support
              </Link>
              .
            </p>
          </div>
          <div className="divide-y divide-night/10 border-y border-night/10">
            {homeFaqs.map((item, i) => (
              <details key={item.question} className="faq group" open={i === 0}>
                <summary className="flex items-center justify-between gap-6 py-6 text-lg font-semibold tracking-tight">
                  {item.question}
                  <span
                    aria-hidden
                    className="faq-icon flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-night/15 text-xl font-normal group-open:bg-accent group-open:border-accent"
                  >
                    +
                  </span>
                </summary>
                <p className="max-w-2xl pb-7 pr-12 leading-relaxed text-night/70">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <HomeClosingCta />

      <SiteFooter showCta={false} />
    </main>
  );
}

function Phone({
  src,
  alt,
  className = "",
  priority = false,
  ratio,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  ratio?: string;
}) {
  return (
    <div className={`device ${className}`} aria-hidden={alt === "" ? true : undefined}>
      <div className="device-screen" style={ratio ? { aspectRatio: ratio } : undefined}>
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

function QrGlyph() {
  // Decorative QR-like pattern (not scannable).
  const cells = "1111111010111111100000101101000001101110100110101110110111010011010111011011101001101011101100000101011000001111111010101111111000000001100000000110101110011010110101001101110110010010110101101110100100011010011001011100111010000000011011010011111110101110101010000010011001000101011101011010111011101110110001001101011101010101101000001011100110010111111101011010011".split("");
  const size = 21;
  return (
    <div className="rounded-2xl bg-white p-3 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.6)]" aria-hidden>
      <div className="grid gap-0" style={{ gridTemplateColumns: `repeat(${size}, 0.4rem)` }}>
        {Array.from({ length: size * size }, (_, i) => (
          <span key={i} className={`h-[0.4rem] w-[0.4rem] ${cells[i % cells.length] === "1" ? "bg-night" : ""}`} />
        ))}
      </div>
    </div>
  );
}
