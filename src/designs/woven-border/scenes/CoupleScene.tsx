import { LisuCouple, PompomGarland } from "@/motifs/lisu";
import type { Couple } from "@/types";
import { ArchGlow, WovenArch } from "./WovenArch";

/**
 * Classic hero: the drawn Lisu couple under a woven arch, with a pompom
 * garland swaying above. They rise in as the envelope opens (`shown`;
 * the animation is .ww-scene / .ww-couple in globals.css).
 *
 * Easy changes: the scene's width (w-[…]), where the arch sits (inset/top/bottom),
 * the number of pompoms (count), and the couple's padding (px/pt).
 */
export function CoupleScene({ couple, shown }: { couple: Couple; shown: boolean }) {
  return (
    <div className={`ww-scene relative mx-auto mt-5 w-[min(86%,360px)] md:w-[440px] ${shown ? "is-shown" : ""}`}>
      <WovenArch className="absolute inset-x-[5%] bottom-[3.5%] top-[7%]">
        <ArchGlow />
      </WovenArch>
      <div aria-hidden="true" className="ww-sway absolute inset-x-[2%] top-[3%]">
        <PompomGarland className="w-full" count={11} />
      </div>
      <div className="ww-couple relative px-[7%] pt-[16%]">
        <LisuCouple pose={couple.pose ?? "crossbow"} className="block h-auto w-full" title={`${couple.groom.name} & ${couple.bride.name}`} />
      </div>
    </div>
  );
}
