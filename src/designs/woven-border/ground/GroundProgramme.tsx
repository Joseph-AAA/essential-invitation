import type { Couple } from "@/types";
import type { Labels } from "@/i18n/labels";
import { formatTime } from "@/lib/date";
import { Reveal } from "@/components/shared";
import { Anim } from "../sections/Motion";
import { Band, Bow, Disc, GroundTitle, TEAK } from "./parts";

/** The wedding day on a teak board: a red ribbon runs down the times, with a silver disc at each. */
export function GroundProgramme({ couple, t }: { couple: Couple; t: Labels }) {
  if (!couple.events.length) return null;
  return (
    <section className="px-5 pb-16 pt-14 sm:px-12">
      <Reveal className="keep mx-auto max-w-[520px]">
        <div className="relative">
          <Bow className="absolute left-1/2 top-[-34px] z-10 w-[92px] -translate-x-1/2" />
          <div className="rounded-[14px] bg-cover p-3 shadow-[0_26px_44px_-20px_rgb(40_14_6/0.75),inset_0_0_0_1px_rgb(255_214_160/0.25)]" style={{ backgroundImage: TEAK }}>
            <div className="overflow-hidden rounded-[7px] bg-[rgb(52_20_8/0.34)] shadow-[inset_0_3px_12px_rgb(0_0_0/0.55),0_1px_0_rgb(255_214_160/0.25)]">
              <Band />
              <div className="px-5 pb-10 pt-[112px] text-[#fff0d6] [text-shadow:0_2px_3px_rgb(30_8_0/0.7)] sm:px-10">
                <GroundTitle enter="wipe">{t.programme}</GroundTitle>
                <ol className="relative mx-auto mt-9 w-fit max-w-full">
                  {/* the ribbon */}
                  <span aria-hidden="true" className="absolute bottom-2 left-[9px] top-2 w-[12px] bg-[linear-gradient(to_right,#7d0f1a,#d62a39_35%,#ee5663_50%,#c01f2e_65%,#7d0f1a)] shadow-[0_2px_5px_rgb(0_0_0/0.5)]" />
                  {couple.events.map((e, i) => (
                    <li key={e.title + e.time} className="relative py-4 pl-[50px]">
                      <Disc className="absolute left-0 top-1/2 h-[30px] w-[30px] -translate-y-1/2" />
                      <Anim kind="wipe" delay={0.25 + i * 0.12}>
                      <span className="block font-display text-[17px] font-semibold tracking-[0.06em] text-[#f6cd78]">{formatTime(e.time, couple.language)}</span>
                      <span className="mt-0.5 block font-display text-[23px] leading-tight">{e.title}</span>
                      </Anim>
                    </li>
                  ))}
                </ol>
              </div>
              <Band />
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
