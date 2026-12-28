"use client";

import { useContext, type ReactNode } from "react";
import type { Couple } from "@/types";
import { fill, type Labels } from "@/i18n/labels";
import { formatDate } from "@/lib/date";
import { googleMapsEmbedUrl, googleMapsUrl, wazeUrl, whatsappLink } from "@/lib/links";
import { PinIcon, Reveal, StudioCredit } from "@/components/shared";
import { Gallery } from "../Gallery";
import { RsvpForm } from "../RsvpForm";
import { Anim, Blink, MotionOn, Particles, useSeen } from "../sections/Motion";
import { Band, Bow, Disc, DiscRow, GroundTitle, TEAK } from "./parts";

/* The smaller "wedding ground" sections: verse, gallery, dress code, venue, RSVP and the ending. */

export function GroundVerse({ verse }: { verse: NonNullable<Couple["verse"]> }) {
  return (
    <section className="px-8 pb-16 text-center">
      <Reveal className="mx-auto max-w-md">
        <DiscRow />
        <Anim kind="focus">
        <p className="mt-6 font-display text-[21px] italic [[lang=my]_&]:not-italic [[lang=zh]_&]:not-italic leading-relaxed">“{verse.text}”</p>
        <p className="mt-3 text-[13px] uppercase tracking-[0.2em] text-ink-soft">{verse.reference}</p>
        </Anim>
      </Reveal>
    </section>
  );
}

/** The evening sky behind the photos. */
export function EveningSky({ children }: { children: ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden bg-[var(--wg-dusk)] text-[#fff1d8]">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-cover bg-[50%_30%] opacity-50" style={{ backgroundImage: "var(--wg-sky)" }} />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[image:var(--wg-shade)]" />
      <Band />
      {children}
    </section>
  );
}

/** Photos hanging from strings of lights in the evening. */
export function GroundGallery({ couple, t }: { couple: Couple; t: Labels }) {
  return (
    <EveningSky>
      <div className="pb-16 pt-12">
        <Reveal>
          <GroundTitle enter="blink">{t.galleryHeading}</GroundTitle>
        </Reveal>
        <Reveal className="mx-auto mt-6 max-w-[860px]">
          <Gallery photos={couple.gallery ?? []} placeholders={couple.galleryPlaceholders} t={t} hung />
        </Reveal>
      </div>
    </EveningSky>
  );
}

/** A piece of folded cloth in one colour, with a woven band around it. */
function Cloth({ hex }: { hex: string }) {
  const shade = (n: number, to = "black") => `color-mix(in srgb, ${hex} ${100 - n}%, ${to})`;
  return (
    <div aria-hidden="true" className="relative mx-auto aspect-[1/0.86] w-full max-w-[136px]">
      {[2, 1, 0].map((i) => (
        <span
          key={i}
          className="absolute inset-x-0 h-[70%] rounded-[8px_8px_16px_16px]"
          style={{
            top: `${i * 13}%`,
            left: `${i * 1.5}%`,
            right: `${i * 1.5}%`,
            background: `linear-gradient(to bottom, ${shade(4, "white")}, ${shade(0)} 72%, ${shade(20)} 90%, ${shade(38)})`,
            boxShadow: i === 2 ? "0 14px 20px -10px rgb(40 14 6 / 0.6)" : "0 3px 4px rgb(0 0 0 / 0.28)",
          }}
        />
      ))}
      {/* soft folds on the top layer */}
      <span className="absolute inset-x-0 top-0 h-[70%] rounded-[8px_8px_16px_16px] bg-[linear-gradient(100deg,transparent_12%,rgb(255_255_255/0.28)_22%,transparent_34%,rgb(0_0_0/0.1)_52%,transparent_64%,rgb(255_255_255/0.18)_80%,transparent)]" />
      <span className="absolute inset-x-0 top-[38%] h-[17%] bg-[length:auto_100%] bg-repeat-x shadow-[0_1px_3px_rgb(0_0_0/0.4)]" style={{ backgroundImage: "url(/ground/band.webp)" }} />
    </div>
  );
}

export function GroundDress({ couple, t }: { couple: Couple; t: Labels }) {
  const dress = couple.dressCode;
  if (!dress?.colours.length) return null;
  return (
    <section className="px-6 pb-16 pt-2 text-center sm:px-12">
      <Reveal>
        <GroundTitle enter="particles">{t.dressCodeHeading}</GroundTitle>
        <Particles>
        <p className="mx-auto mt-5 max-w-sm font-display text-[19px] leading-snug text-ink-soft">{dress.text || t.dressCodeMessage}</p>
        </Particles>
        <ul className="mx-auto mt-8 grid max-w-[620px] grid-cols-2 gap-x-7 gap-y-8 sm:grid-cols-4">
          {dress.colours.map((c, i) => (
            <li key={c.hex + c.name}>
              <Anim kind="flip" delay={i * 0.12}><Cloth hex={c.hex} /></Anim>
              <Particles delay={0.2 + i * 0.12}><span className="mt-3 block font-display text-[18px]">{c.name}</span></Particles>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

export function GroundVenue({ couple, t, wazeIcon }: { couple: Couple; t: Labels; wazeIcon: ReactNode }) {
  const { venue } = couple;
  const button = "inline-flex items-center gap-2 rounded-full border border-[#e3b987]/50 bg-cover px-6 py-3 text-[14.5px] text-[#fff0d6] shadow-[0_10px_20px_-10px_rgb(40_14_6/0.8)] transition hover:brightness-125";
  return (
    <section className="bg-paper-deep/60">
      <Band />
      <Reveal className="ww-col px-5 pb-16 pt-12 sm:px-12">
        <GroundTitle enter="particles">{t.venueHeading}</GroundTitle>
        <Particles>
        <address className="mt-6 text-center font-display text-[18px] not-italic leading-snug">
          <span className="block text-[22px] font-semibold">{venue.name}</span>
          {venue.address.map((l) => (
            <span key={l} className="block text-ink-soft">
              {l}
            </span>
          ))}
        </address>
        </Particles>
        <Anim kind="zoom">
        <div className="relative mt-7 rounded-[12px] bg-cover p-[26px] shadow-[0_24px_40px_-18px_rgb(40_14_6/0.75),inset_0_0_0_1px_rgb(255_214_160/0.25)]" style={{ backgroundImage: TEAK }}>
          {/* silver discs around the frame */}
          {["top-[5px]", "bottom-[5px]"].map((edge) => (
            <div key={edge} aria-hidden="true" className={`absolute inset-x-[6px] flex justify-between ${edge}`}>
              {Array.from({ length: 11 }, (_, i) => (
                <Disc key={i} className="h-4 w-4" />
              ))}
            </div>
          ))}
          {["left-[6px]", "right-[6px]"].map((edge) => (
            <div key={edge} aria-hidden="true" className={`absolute inset-y-[34px] flex flex-col justify-between ${edge}`}>
              {Array.from({ length: 8 }, (_, i) => (
                <Disc key={i} className="h-4 w-4" />
              ))}
            </div>
          ))}
          <iframe
            src={googleMapsEmbedUrl(venue, couple.language)}
            title={fill(t.mapTitle, { name: venue.name })}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="block h-[270px] w-full rounded-[4px] border-0 bg-paper shadow-[0_0_0_2px_#a81f2b,0_0_0_4px_#e3b04b]"
          />
        </div>
        </Anim>
        <Anim kind="rise">
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <a href={googleMapsUrl(venue)} target="_blank" rel="noopener noreferrer" aria-label={fill(t.mapsButtonLabel, { name: venue.name })} className={button} style={{ backgroundImage: TEAK }}>
            <PinIcon /> {t.mapsButton}
          </a>
          <a href={wazeUrl(venue)} target="_blank" rel="noopener noreferrer" aria-label={fill(t.wazeButtonLabel, { name: venue.name })} className={button} style={{ backgroundImage: TEAK }}>
            {wazeIcon} {t.wazeButton}
          </a>
        </div>
        </Anim>
      </Reveal>
    </section>
  );
}

/** The reply form as an ivory card tied with the red ribbon. */
export function GroundRsvp({ couple, t, guest }: { couple: Couple; t: Labels; guest?: string }) {
  const date = formatDate(couple.date, couple.language);
  const message = fill(t.rsvpWhatsapp, { couple: `${couple.groom.name} & ${couple.bride.name}`, date: date.long });
  return (
    <section>
      <Band />
      <div className="px-5 pb-16 pt-14 sm:px-12">
        <Reveal className="keep mx-auto max-w-[500px]">
          <div className="relative">
            <div className="lit-card overflow-hidden rounded-[12px] border border-[#d9bf93] bg-[#fffaf0] pb-4 shadow-[0_26px_46px_-20px_rgb(50_16_6/0.65)]">
              <div aria-hidden="true" className="mt-[34px] h-[24px] bg-[linear-gradient(to_bottom,#8d1420,#d62a39_30%,#e64a57_45%,#bf1f2e_70%,#86101b)] shadow-[0_3px_6px_rgb(60_10_10/0.4)]" />
              <div className="px-1 pt-[108px]">
                <GroundTitle enter="blink" className="text-[#33201a]">{t.rsvpHeading}</GroundTitle>
                {/* the card is the frame, so the form itself has none */}
                <div className="[&_[role=status]]:border-0 [&_[role=status]]:bg-transparent [&_form]:border-0 [&_form]:bg-transparent">
                  <Anim kind="focus" delay={0.4}><RsvpForm key={guest} guest={guest} slug={couple.slug} t={t} whatsappHref={couple.sample ? undefined : whatsappLink(couple.rsvp.whatsapp, message)} /></Anim>
                </div>
              </div>
            </div>
            <Bow className="pointer-events-none absolute left-1/2 top-[8px] w-[92px] -translate-x-1/2" />
          </div>
          {couple.rsvp.deadline && <Anim kind="wipe"><p className="mt-6 text-center text-[14.5px] italic [[lang=my]_&]:not-italic [[lang=zh]_&]:not-italic text-ink-soft">{fill(t.rsvpBy, { date: formatDate(couple.rsvp.deadline, couple.language).long })}</p></Anim>}
        </Reveal>
      </div>
    </section>
  );
}

/** The ending: the same doors at night, with the lanterns still lit. */
export function GroundClosing({ couple, t }: { couple: Couple; t: Labels }) {
  // Premium: the words come in one after another, once this part is well in view.
  const [words, seen] = useSeen<HTMLDivElement>(useContext(MotionOn), 0.25);
  return (
    <footer className="relative isolate bg-[#0a0c1c] text-[#fff1d8]">
      <Band />
      <div className="relative h-[min(178vw,760px)] overflow-hidden">
        <img src={couple.evening ? "/evening/doors.webp" : "/ground/night.webp"} alt="" loading="lazy" className="h-full w-full object-cover object-[50%_60%]" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[34%] bg-[linear-gradient(to_top,#0a0c1c_6%,rgb(10_12_28/0.72)_48%,transparent)]" />
      </div>
      <div ref={words} className="relative -mt-[116px] px-6 pb-16 text-center [text-shadow:0_2px_12px_rgb(4_4_16/0.95)]">
        <Particles go={seen}>
        <p className="font-display text-[19px] italic [[lang=my]_&]:not-italic [[lang=zh]_&]:not-italic">{t.closing}</p>
        </Particles>
        <p className="mt-2 font-display text-[44px] italic leading-tight">
          <Blink go={seen} delay={0.8}>{couple.groom.name}</Blink>{" "}
          <span className="text-[#f3c766]"><Blink go={seen} delay={1.4} span={0}>&</Blink></span>{" "}
          <Blink go={seen} delay={1.4}>{couple.bride.name}</Blink>
        </p>
        <Anim kind="zoom" go={seen} delay={1.8}><DiscRow className="mt-5" /></Anim>
        <Anim kind="wipe" go={seen} delay={2.2}><StudioCredit t={t} className="mt-8 text-[#fff1d8]/75" /></Anim>
      </div>
    </footer>
  );
}
