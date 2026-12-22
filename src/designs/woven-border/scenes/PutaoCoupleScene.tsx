import { LisuCouple } from "@/motifs/lisu";
import type { Couple } from "@/types";
import { PutaoPainting } from "./PutaoPainting";

/**
 * Classic hero, "Hkakabo Razi" design (`paintedHero: true`): the painting of
 * Hkakabo Razi above a Lisu village fills the top of the card, and the drawn
 * couple stands on the meadow in front of it. Snow and mist come from
 * PutaoPainting. The couple rises in as the envelope opens (.ww-scene /
 * .ww-couple in globals.css).
 *
 * Easy changes:
 * - HEIGHT: the scene's height (phones / wider screens).
 * - COUPLE: the couple's width, and where their feet stand (from the bottom) on the
 *   wide painting and on the tall phone painting, whose meadow sits higher.
 */
const HEIGHT = "clamp(480px, 150vw, 600px)";
const COUPLE = { width: "min(62%, 330px)", feet: { wide: "9%", tall: "17%" } };

export function PutaoCoupleScene({ couple, label, shown }: { couple: Couple; label: string; shown: boolean }) {
  return (
    <div className={`ww-scene pz-couple-scene relative overflow-hidden ${shown ? "is-shown" : ""}`} style={{ height: HEIGHT }}>
      <PutaoPainting height={HEIGHT} veil={0} />
      <p className="relative pt-7 text-center font-display text-[13px] font-semibold uppercase tracking-[0.36em] text-ink [text-shadow:0_0_12px_rgb(255_255_255/0.9)]">{label}</p>
      <div className="ww-couple pz-couple absolute inset-x-0 mx-auto" style={{ width: COUPLE.width, ["--pz-feet-wide" as string]: COUPLE.feet.wide, ["--pz-feet-tall" as string]: COUPLE.feet.tall }}>
        {/* a soft shadow where they stand on the meadow */}
        <div aria-hidden="true" className="absolute inset-x-[8%] -bottom-[2%] h-[6%] rounded-[50%] bg-black/25 blur-md" />
        <LisuCouple pose={couple.pose ?? "arm-in-arm"} className="relative block h-auto w-full drop-shadow-[0_12px_14px_rgb(0_0_0/0.3)]" title={`${couple.groom.name} & ${couple.bride.name}`} />
      </div>
    </div>
  );
}
