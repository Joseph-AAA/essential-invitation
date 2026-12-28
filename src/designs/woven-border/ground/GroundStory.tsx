import type { Couple } from "@/types";
import { fill, type Labels } from "@/i18n/labels";
import { localNum } from "@/lib/date";
import { Reveal } from "@/components/shared";
import { Anim, Blink, Particles, type AnimKind } from "../sections/Motion";
import { Band, Bow, Disc, GroundTitle } from "./parts";

/** The red woven carpet: gold, navy and white stripes along both edges, and a fine weave. */
/** `across`: the way the stripes follow each other ("right" for a carpet running down the page, "bottom" for one lying across it). */
export const carpet = (across: "right" | "bottom") => ({
  backgroundImage:
    `repeating-linear-gradient(to ${across === "right" ? "bottom" : "right"}, rgb(0 0 0 / 0.13) 0 1px, transparent 1px 4px), linear-gradient(to ${across}, #d9a640 0 3%, #28345f 3% 9%, #f3e6cc 9% 11%, #b3202d 11% 17%, #d9a640 17% 19%, #a51b28 19% 45%, #d9a640 45% 47%, #c22a37 47% 53%, #d9a640 53% 55%, #a51b28 55% 81%, #d9a640 81% 83%, #b3202d 83% 89%, #f3e6cc 89% 91%, #28345f 91% 97%, #d9a640 97%)`,
});

/** Premium: how each card comes in, in turn. */
const CARDS: AnimKind[] = ["left", "flip", "zoom", "right", "swing", "focus"];

/** "Our Story": the red carpet runs down the page, with a card for each milestone on alternating sides. */
export function GroundStory({ couple, t }: { couple: Couple; t: Labels }) {
  const story = couple.story ?? [];
  return (
    <section className="overflow-hidden">
      <Band />
      <div className="px-5 pb-16 pt-12 sm:px-10">
        <Reveal className="text-center">
          <p className="mb-3 font-display text-[13px] uppercase tracking-[0.28em] text-ink-soft"><Blink>{fill(t.storyJourneyOf, { names: `${couple.groom.name} & ${couple.bride.name}` })}</Blink></p>
          <GroundTitle enter="blink" className="!text-[40px]">{t.storyHeading}</GroundTitle>
        </Reveal>

        <div className="relative mx-auto mt-10 max-w-[680px] pb-12 pt-8">
          <div aria-hidden="true" className="absolute inset-y-0 left-1/2 w-[38%] max-w-[190px] -translate-x-1/2 shadow-[0_0_22px_rgb(60_20_10/0.4)]" style={carpet("right")}>
            {/* the fringe at both ends */}
            {["-top-[10px]", "-bottom-[10px]"].map((edge) => (
              <span key={edge} className={`absolute inset-x-0 h-[10px] bg-[repeating-linear-gradient(to_right,#efe0c2_0_2px,transparent_2px_5px)] ${edge}`} />
            ))}
          </div>
          <ol className="relative space-y-9">
            {story.map((m, i) => (
              <li key={m.title + i} className={`flex ${i % 2 ? "justify-end" : "justify-start"}`}>
                <Reveal className="w-[84%] sm:w-[62%]">
                  <Anim kind={CARDS[i % CARDS.length]} delay={i ? 0 : 0.7}>
                  <article className="relative rounded-[10px] border border-[#d9bf93] bg-[#fffaf0] p-3 pb-6 text-center text-[#33201a] shadow-[0_18px_32px_-14px_rgb(50_16_6/0.6)]">
                    <Disc className="absolute left-1/2 top-[-14px] z-10 h-7 w-7 -translate-x-1/2" />
                    {m.image && <img src={m.image} alt="" loading="lazy" className="aspect-[4/3] w-full rounded-[6px] object-cover object-[50%_38%]" />}
                    <div className="px-3 pt-4">
                      {m.date && <p className="font-display text-[16px] font-semibold tracking-[0.16em] text-[#a51b28]">{localNum(m.date, couple.language)}</p>}
                      <h3 className="mt-0.5 font-display text-[26px] italic [[lang=my]_&]:not-italic [[lang=zh]_&]:not-italic leading-snug">{m.title}</h3>
                      <p className="mt-2 text-[15.5px] leading-relaxed text-[#6b544a]">{m.text}</p>
                    </div>
                  </article>
                  </Anim>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        <Reveal className="mt-10 text-center">
          <Bow className="mx-auto w-[64px]" />
          <Particles>
          <p className="mx-auto mt-4 max-w-sm font-display text-[20px] italic [[lang=my]_&]:not-italic [[lang=zh]_&]:not-italic leading-snug">{t.storyClosing}</p>
          </Particles>
        </Reveal>
      </div>
    </section>
  );
}
