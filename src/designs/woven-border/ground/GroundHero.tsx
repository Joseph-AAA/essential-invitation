import type { Couple } from "@/types";
import { fill, type Labels } from "@/i18n/labels";
import { formatDate } from "@/lib/date";
import { hasPackage } from "@/lib/packages";
import { Reveal } from "@/components/shared";
import { CalendarCard } from "../sections/CalendarCard";
import { letters } from "../sections/TextFx";
import { Curtains } from "./Curtains";
import { HeroFilm } from "./HeroFilm";
import { Band, DiscRow, TEAK } from "./parts";

/**
 * Signature hero behind the Lisu doors: the couple's photo in a teak arch with silver discs, between
 * silk curtains, with Hkakabo Razi at sunset behind. The photo is `heroPhoto` in the couple's file;
 * without one, the names stand alone in front of the mountain.
 *
 * Easy changes: the photo's width (PHOTO_WIDTH), the hero's height (HEIGHT), the darkness behind the names.
 */
const PHOTO_WIDTH = "w-[min(62vw,34svh,300px)]";
const HEIGHT = "min-h-[max(640px,calc(100svh-66px))]";

/** Middles of the silver discs along the arch (the frame is 300 × 390). */
const DISCS = (() => {
  const out: [number, number][] = [];
  const r = 137;
  for (let i = 0; i <= 16; i++) {
    const a = Math.PI + (Math.PI * i) / 16;
    out.push([150 + r * Math.cos(a), 150 + r * Math.sin(a)]);
  }
  for (let k = 1; k <= 8; k++) for (const x of [13, 287]) out.push([x, 150 + k * 27]);
  for (let k = 1; k <= 9; k++) out.push([13 + k * 27.4, 377]);
  return out;
})();

function PhotoArch({ photo, film }: { photo: NonNullable<Couple["heroPhoto"]>; film?: string }) {
  return (
    <div className={`relative mx-auto aspect-[300/390] ${PHOTO_WIDTH} drop-shadow-[0_18px_26px_rgb(20_6_10/0.55)]`}>
      <div className="absolute inset-0 rounded-b-[10px] rounded-t-full bg-cover p-[8%]" style={{ backgroundImage: TEAK }}>
        <div className="relative h-full w-full overflow-hidden rounded-b-[3px] rounded-t-full border-2 border-[#a81f2b] shadow-[0_0_0_2px_#e3b04b]">
          <img src={photo.src} alt={photo.alt} className="h-full w-full object-cover" style={{ objectPosition: photo.focus ?? "50% 40%" }} />
          {film && <HeroFilm src={film} focus={photo.focus ?? "50% 40%"} />}
        </div>
      </div>
      <svg viewBox="0 0 300 390" aria-hidden="true" className="absolute inset-0 h-full w-full">
        {DISCS.map(([x, y], i) => (
          <image key={i} href="/ground/disc.webp" x={(x - 8.5).toFixed(1)} y={(y - 8.5).toFixed(1)} width="17" height="17" />
        ))}
      </svg>
    </div>
  );
}

export function GroundHero({ couple, t, shown }: { couple: Couple; t: Labels; shown: boolean }) {
  const { groom, bride } = couple;
  const groomName = letters(groom.name, 0.5);
  const amp = groomName.end + 0.05;
  const brideName = letters(bride.name, amp + 0.2);
  const after = brideName.end + 0.1;
  const at = (d: number) => ({ ["--d" as string]: `${d.toFixed(2)}s` });
  return (
    <>
      <section className={`fx-hero relative isolate flex flex-col overflow-hidden bg-[#4a2c48] ${HEIGHT} ${shown ? "fx-go" : ""}`}>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-cover bg-[50%_20%]" style={{ backgroundImage: "url(/ground/sunset.webp)" }} />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-[62%] bg-[radial-gradient(75%_60%_at_50%_62%,rgb(45_16_38/0.86),rgb(45_16_38/0.5)_55%,transparent)]" />
        <Curtains className="-z-10" />
        <div className="flex flex-1 flex-col items-center px-5 pb-[8.5rem] pt-[clamp(58px,10svh,84px)] text-center text-[#fff6e6]">
          {couple.heroPhoto && <PhotoArch photo={couple.heroPhoto} film={hasPackage(couple, "premium") ? couple.heroFilm : undefined} />}
          <p className="fx-rise mt-5 font-display text-[13px] uppercase tracking-[0.32em] [text-shadow:0_1px_8px_rgb(30_8_20/0.9)]" style={at(0.15)}>
            {t.weddingOf}
          </p>
          <h1 className="mt-1.5 max-w-full font-display text-[clamp(40px,12vw,62px)] font-medium italic leading-[1.02] [text-shadow:0_2px_14px_rgb(30_8_20/0.85)]">
            <span className="inline-block">{groomName.node}</span>{" "}
            <span className="fx-rise inline-block text-[0.72em] text-[#f3c766]" style={at(amp)}>
              &amp;
            </span>{" "}
            <span className="inline-block">{brideName.node}</span>
          </h1>
          <p className="fx-rise mt-2.5 font-display text-[18px] [text-shadow:0_1px_8px_rgb(30_8_20/0.9)]" style={at(after)}>
            {formatDate(couple.date, couple.language).long}
          </p>
        </div>
      </section>

      <section className="text-center">
        <Band />
        <div className="ww-col px-6 pb-14 pt-12 sm:px-12">
          <Reveal>
            <DiscRow />
            <p className="mt-6 font-display text-[17px] italic [[lang=my]_&]:not-italic [[lang=zh]_&]:not-italic text-ink-soft">{t.togetherWith}</p>
            <div className="mt-5 grid gap-5 sm:grid-cols-2 sm:gap-8">
              {[
                { p: groom, rel: t.sonOf },
                { p: bride, rel: t.daughterOf },
              ].map(({ p, rel }) => (
                <div key={p.fullName}>
                  <p className="font-display text-[23px] font-semibold leading-tight">{p.fullName}</p>
                  {p.parents && <p className="mt-1 text-[14px] text-ink-soft">{fill(rel, { parents: p.parents })}</p>}
                </div>
              ))}
            </div>
            <p className="mx-auto mt-6 max-w-sm font-display text-[19px] italic [[lang=my]_&]:not-italic [[lang=zh]_&]:not-italic leading-snug">{couple.invitationText || t.inviteYou}</p>
          </Reveal>
          <Reveal delay={0.1} className="mx-auto mt-9 max-w-md">
            <CalendarCard couple={couple} t={t} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
