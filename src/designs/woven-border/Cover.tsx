"use client";

import type { Couple } from "@/types";
import type { Labels } from "@/i18n/labels";
import { Pompom } from "@/motifs/lisu";
import { SilverSeal } from "./Ornaments";
import { DEFAULT_SNOW, Snowfall } from "./scenes/Snowfall";

/** Snow on the cover: fewer, softer flakes than the mountain scenes. */
const COVER_SNOW = { ...DEFAULT_SNOW, count: 34, maxSize: 4.5 };

/** Offsets (in flap units) of the woven stripes that run along the flap's V edge, outermost first. */
const FLAP_STRIPES = [5, 8.5, 12, 15.5, 19, 22.5];

/**
 * The closed envelope on dark woven cloth. Tapping the silver seal opens the
 * flap, the letter rises, then the cover fades away (classes in globals.css:
 * .ww-cover.is-opening / .is-leaving).
 */
export function Cover({
  couple,
  t,
  phase,
  onOpen,
}: {
  couple: Couple;
  t: Labels;
  phase: "closed" | "opening" | "leaving";
  onOpen: () => void;
}) {
  const { groom, bride } = couple;
  return (
    <div
      className={`ww-cover woven fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden px-5 text-metal ${
        phase === "opening" ? "is-opening" : phase === "leaving" ? "is-opening is-leaving" : ""
      }`}
    >
      {/* gentle snow over the woven cloth */}
      <Snowfall height="100vh" snow={COVER_SNOW} seed={42} />
      <p className="ww-cover-text relative font-display text-[13px] uppercase tracking-[0.4em] text-metal/90">{t.youAreInvited}</p>
      <p className="ww-cover-text mt-3 font-display text-[clamp(30px,9vw,40px)] italic leading-tight text-paper">
        {groom.name} <span className="text-[var(--m-gold,#e3ac2e)]">&amp;</span> {bride.name}
      </p>

      <div className="relative mt-20 w-[min(88vw,420px)]" style={{ perspective: 1200 }}>
        <div className="ww-float relative aspect-[1.45/1] w-full">
          {/* back */}
          <div className="absolute inset-0 rounded-[5px] bg-paper-deep shadow-[0_30px_60px_-20px_rgb(0_0_0/0.8)]" />

          {/* letter, inside until the flap opens */}
          <div className="ww-letter absolute inset-x-[6%] top-[5%] bottom-[6%] z-10 flex flex-col items-center rounded-[3px] bg-[color-mix(in_srgb,var(--t-paper)_45%,white)] px-3 pt-[9%] text-center text-ink shadow-[0_2px_10px_rgb(0_0_0/0.25)]">
            <p className="font-display text-[clamp(9px,2.4vw,11px)] uppercase tracking-[0.3em] text-ink-soft">{t.weddingOf}</p>
            <p className="mt-1 font-display text-[clamp(22px,6.5vw,32px)] italic leading-tight">
              {groom.name} <span className="text-accent">&amp;</span> {bride.name}
            </p>
          </div>

          {/* front pocket */}
          <svg viewBox="0 0 300 207" preserveAspectRatio="none" className="absolute inset-0 z-20 h-full w-full">
            <path d="M0 207V0L150 104 300 0V207Z" fill="var(--t-paper)" />
            <path d="M0 0 150 104 300 0" fill="none" stroke="var(--t-metal-deep)" strokeWidth=".7" opacity=".7" />
            <path d="M0 207 150 150 300 207" fill="var(--t-paper-deep)" opacity=".55" />
            <path d="M0 207 150 150 300 207" fill="none" stroke="var(--t-metal-deep)" strokeWidth=".6" opacity=".6" />
          </svg>

          {/* flap: paper with woven stripes along its V edge */}
          <div className="ww-flap absolute inset-x-0 top-0 z-30 h-[62%] origin-top">
            <svg viewBox="0 0 300 128" preserveAspectRatio="none" className="h-full w-full overflow-visible drop-shadow-[0_6px_6px_rgb(0_0_0/0.25)]">
              <defs>
                <clipPath id="ww-flap-clip">
                  <path d="M0 0H300L156 122Q150 127 144 122Z" />
                </clipPath>
              </defs>
              <path d="M0 0H300L156 122Q150 127 144 122Z" fill="var(--t-paper)" />
              <g clipPath="url(#ww-flap-clip)" fill="none" strokeWidth="2.6">
                {FLAP_STRIPES.map((d, i) => (
                  <path key={d} d={`M${-2} ${-d * 1.28} L150 ${124 - d * 1.28} L302 ${-d * 1.28}`} stroke={`var(--t-stripe-${i + 1})`} />
                ))}
                <path d={`M-2 ${-26 * 1.28} L150 ${124 - 26 * 1.28} L302 ${-26 * 1.28}`} stroke="var(--t-night)" strokeWidth="1.2" />
              </g>
            </svg>
          </div>

          {/* silver seal button */}
          <button
            type="button"
            onClick={onOpen}
            disabled={phase !== "closed"}
            aria-label={t.openEnvelope}
            className="ww-seal absolute left-1/2 top-[57%] z-40 w-[27%] -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full transition-transform duration-300 hover:scale-105 active:scale-95"
          >
            <span aria-hidden="true" className="ww-seal-glow pointer-events-none absolute inset-[-18%] rounded-full" />
            {/* two pompoms hanging from the seal, like those on the Lisu headdress */}
            <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[80%] h-[75%] w-[80%] -translate-x-1/2">
              <svg viewBox="0 0 60 44" className="absolute inset-0 h-full w-full overflow-visible">
                <path d="M25 0Q23 16 13 30M35 0Q37 16 47 33" fill="none" stroke="var(--t-accent)" strokeWidth="1.6" />
              </svg>
              <Pompom className="absolute left-[4%] top-[54%] w-[32%]" />
              <Pompom color="#ffffff" className="absolute right-[2%] top-[60%] w-[32%]" />
            </span>
            <SilverSeal initials={[groom.name[0], bride.name[0]]} className="relative h-auto w-full drop-shadow-[0_4px_8px_rgb(0_0_0/0.45)]" />
          </button>
        </div>
      </div>

      <p className="ww-cover-text ww-hint mt-12 font-sans text-[13px] tracking-[0.12em] text-metal/80">{t.tapToOpen}</p>
    </div>
  );
}
