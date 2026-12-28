import type { Couple } from "@/types";
import type { Labels } from "@/i18n/labels";
import { Reveal } from "@/components/shared";
import { Gallery } from "../Gallery";
import { carpet } from "./GroundStory";
import { Anim, Particles } from "../sections/Motion";
import { Band, Bow, GroundTitle, TEAK } from "./parts";
import { EveningSky } from "./GroundSections";

/**
 * Premium: a taste of Our Story and the gallery on the Home page, each with a button to its own page
 * (the pages themselves stay in the menu).
 */

function MoreButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-[#e3b04b]/70 bg-cover px-7 py-3 text-[15px] font-medium text-[#fff3dc] shadow-[0_12px_22px_-10px_rgb(40_14_6/0.8)] transition hover:brightness-110 [text-shadow:0_1px_3px_rgb(30_8_4/0.9)]"
      style={{ backgroundImage: TEAK }}
    >
      {label} <span aria-hidden="true">→</span>
    </button>
  );
}

/** One photo tied with the red bow on the woven carpet, a sentence, and the way to the whole story. */
export function StoryPreview({ couple, t, onOpen }: { couple: Couple; t: Labels; onOpen: () => void }) {
  const photo = [...(couple.story ?? [])].reverse().find((m) => m.image)?.image;
  return (
    <section className="overflow-hidden">
      <Band />
      <Reveal className="pb-16 pt-12 text-center">
        <GroundTitle enter="particles" className="!text-[36px]">{t.storyHeading}</GroundTitle>
        {photo && (
          <div className="relative mt-12">
            <div aria-hidden="true" className="absolute inset-x-0 top-1/2 h-[54%] -translate-y-1/2 shadow-[0_0_22px_rgb(60_20_10/0.4)]" style={carpet("bottom")} />
            <Anim kind="swing">
            <div className="relative mx-auto w-[78%] max-w-[430px] -rotate-[1.4deg]">
              <img src={photo} alt="" loading="lazy" className="aspect-[4/5] w-full rounded-[8px] border-[9px] border-[#fffaf0] object-cover object-[50%_40%] shadow-[0_24px_36px_-14px_rgb(50_16_6/0.75),0_0_0_1px_#d9bf93] sm:aspect-[4/3]" />
              <Bow className="absolute -top-[26px] left-1/2 w-[62px] -translate-x-1/2" />
            </div>
            </Anim>
          </div>
        )}
        <Particles>
        <p className="mx-auto mb-7 mt-9 max-w-md px-7 font-display text-[20px] italic leading-relaxed [[lang=my]_&]:text-[17px] [[lang=my]_&]:not-italic [[lang=zh]_&]:not-italic">{t.storyExcerpt}</p>
        </Particles>
        <Anim kind="zoom"><MoreButton label={t.storyMore} onClick={onOpen} /></Anim>
      </Reveal>
    </section>
  );
}

/** The photos on one long string of lights, to swipe through; a tap opens a photo large. */
export function GalleryPreview({ couple, t, onOpen }: { couple: Couple; t: Labels; onOpen: () => void }) {
  return (
    <EveningSky>
      <div className="pb-14 pt-12 text-center">
        <Reveal>
          <GroundTitle enter="particles">{t.galleryHeading}</GroundTitle>
        </Reveal>
        <Reveal className="mt-6">
          <Anim kind="right"><Gallery photos={(couple.gallery ?? []).slice(0, 8)} t={t} hung="strip" /></Anim>
        </Reveal>
        <div className="mt-6">
          <Anim kind="zoom"><MoreButton label={t.galleryMore} onClick={onOpen} /></Anim>
        </div>
      </div>
    </EveningSky>
  );
}
