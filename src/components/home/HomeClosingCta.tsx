"use client";

import { NotifyForm } from "@/components/NotifyForm";
import { PlayStoreButton } from "@/components/PlayStoreButton";
import { useEthiopiaLivePromo } from "@/lib/promo";
import { liveCountriesPhrase } from "@/lib/site";

export function HomeClosingCta() {
  const ethiopia = useEthiopiaLivePromo();

  return (
    <section className="bg-canvas px-5 py-20 sm:px-8 sm:py-24">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-night px-7 py-16 text-white sm:px-14 sm:py-20">
        <div
          aria-hidden
          className={`absolute -right-24 -top-24 h-[28rem] w-[28rem] rounded-full ${
            ethiopia
              ? "bg-[radial-gradient(circle,rgba(243,213,140,0.45),transparent_65%)]"
              : "bg-[radial-gradient(circle,rgba(242,212,138,0.35),transparent_65%)]"
          }`}
        />
        <div className="relative grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-end">
          <div>
            {ethiopia ? (
              <>
                <p className="text-[0.72rem] font-bold uppercase tracking-[0.2em] text-accent">
                  Now live · Ethiopia
                </p>
                <h2 className="mt-4 text-[clamp(2.6rem,1.4rem+5vw,5.5rem)] font-semibold leading-[0.92] tracking-[-0.045em]">
                  Addis, your money has a{" "}
                  <span className="serif italic text-accent">story.</span>
                </h2>
                <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/65">
                  Free on Google Play. telebirr, M-Pesa, CBE and the banks you
                  already use — one ledger on this phone.
                </p>
              </>
            ) : (
              <>
                <h2 className="text-[clamp(2.6rem,1.4rem+5vw,5.5rem)] font-semibold leading-[0.92] tracking-[-0.045em]">
                  See where it{" "}
                  <span className="serif italic text-accent">went.</span>
                  <br />
                  Then move.
                </h2>
                <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/65">
                  Free on Google Play for Android in {liveCountriesPhrase()}.
                  Send and Pay run on Kenya M-Pesa.
                </p>
              </>
            )}
            <div className="mt-9">
              <PlayStoreButton tone="onDark" />
            </div>
          </div>
          <div
            id="notify"
            className="scroll-mt-24 rounded-[1.5rem] bg-white p-6 text-night"
          >
            <p className="font-semibold">Product notes, now and then</p>
            <p className="mt-1 text-sm text-night/60">
              New countries and features. No spam.
            </p>
            <NotifyForm className="mt-5" />
          </div>
        </div>
      </div>
    </section>
  );
}
