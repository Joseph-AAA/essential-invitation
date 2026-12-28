"use client";

import { useEffect, useRef, useState } from "react";
import { fill, type Labels } from "@/i18n/labels";
import type { Couple } from "@/types";
import { Anim, type AnimKind } from "./sections/Motion";

type Photo = NonNullable<Couple["gallery"]>[number];

/** Premium: how the hanging photos come in on the gallery page, in turn. */
const PHOTOS: AnimKind[] = ["swing", "zoom", "flip", "drop", "focus", "left", "right"];

/**
 * Classic and up: the couple's photos in a grid; tapping one opens it large,
 * with previous / next (buttons, arrow keys or a swipe) and Esc to close.
 * `hung`: the photos hang from strings of lights instead (Signature's wedding ground);
 * `hung="strip"`: on one long string to swipe sideways (Premium's Home page).
 * With no photos, `placeholders` empty "Your photo here" frames show instead (samples).
 */
export function Gallery({ photos, placeholders = 0, t, hung = false }: { photos: Photo[]; placeholders?: number; t: Labels; hung?: boolean | "strip" }) {
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);
  const total = photos.length;
  // The strip on Home comes in as one piece, so photos waiting off to the side are never blank.
  const enter = (i: number, photo: React.ReactNode) => (hung === true ? <Anim kind={PHOTOS[i % PHOTOS.length]} delay={i < 4 ? 0.5 + i * 0.25 : (i % 2) * 0.25}>{photo}</Anim> : photo);
  const strip = hung === "strip";
  const row = useRef<HTMLUListElement>(null);
  const slide = (way: number) => row.current?.scrollBy({ left: way * (row.current.firstElementChild?.clientWidth ?? 240), behavior: "smooth" });
  const go = (step: number) => setOpen((i) => (i === null ? i : (i + step + total) % total));

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) d.close();
  }, [open]);

  if (!total && placeholders) return <PhotoFrames count={placeholders} t={t} />;

  return (
    <>
      {hung && (
        <ul ref={row} className={strip ? "flex snap-x snap-mandatory overflow-x-auto overflow-y-hidden px-[17%] pb-8 [scrollbar-width:none] sm:px-0 [&::-webkit-scrollbar]:hidden" : "grid grid-cols-2 gap-y-7 sm:grid-cols-3"}>
          {photos.map((p, i) => (
            <li key={p.src} className={`relative pt-[25px] ${strip ? "w-full shrink-0 snap-center sm:w-1/3 sm:snap-start lg:w-1/4" : ""}`}>
              <LightString />
              {enter(i, <div className="wg-photo px-2.5 sm:px-4" style={{ animationDelay: `${-i * 1.3}s` }}>
                {/* the wooden peg */}
                <span aria-hidden="true" className="relative z-10 mx-auto -mb-2.5 block h-[24px] w-[8px] rounded-[2px] bg-[linear-gradient(to_right,#8f5c31,#dba469_45%,#8a572d)] shadow-[0_2px_3px_rgb(0_0_0/0.5)]" />
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  aria-label={fill(t.galleryOpen, { n: i + 1, total })}
                  className="block w-full cursor-pointer rounded-[3px] bg-[#fffaf0] p-2 pb-6 shadow-[0_16px_26px_-10px_rgb(0_0_0/0.8)] outline-none transition hover:brightness-105 focus-visible:ring-2 focus-visible:ring-[#f3c766]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.src} alt={p.alt} loading="lazy" className={`aspect-[4/5] w-full ${p.fit === "contain" ? "object-contain" : "object-cover"}`} />
                </button>
              </div>)}
            </li>
          ))}
        </ul>
      )}
      {strip && total > 1 && (
        <div className="flex justify-center gap-4">
          {([[-1, t.galleryBack, "‹"], [1, t.galleryOn, "›"]] as const).map(([way, label, sign]) => (
            <button key={way} type="button" onClick={() => slide(way)} aria-label={label} className="grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-[#f3c766]/60 bg-black/25 pb-1 text-[24px] leading-none text-[#ffe9bd] hover:bg-black/45">
              {sign}
            </button>
          ))}
        </div>
      )}
      {!hung && <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3">
        {photos.map((p, i) => (
          <li key={p.src} className={total % 2 && i === 0 ? "col-span-2 sm:col-span-1" : ""}>
            <button
              type="button"
              onClick={() => setOpen(i)}
              aria-label={fill(t.galleryOpen, { n: i + 1, total })}
              className="group block aspect-square w-full overflow-hidden rounded-xl border-2 border-paper bg-paper-deep shadow-[0_8px_18px_-10px_rgb(0_0_0/0.45)] outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={p.src}
                alt={p.alt}
                loading="lazy"
                className={`h-full w-full transition duration-500 group-hover:scale-105 ${p.fit === "contain" ? "object-contain p-2" : "object-cover"}`}
              />
            </button>
          </li>
        ))}
      </ul>}

      <dialog
        ref={dialog}
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === e.currentTarget && setOpen(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
        className="m-auto h-full max-h-none w-full max-w-none bg-transparent p-0 backdrop:bg-black/85"
      >
        {open !== null && (
          <div className="relative flex h-full w-full items-center justify-center p-4 sm:p-10" onClick={(e) => e.target === e.currentTarget && setOpen(null)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photos[open].src} alt={photos[open].alt} className={`max-h-full max-w-full rounded-lg ${photos[open].fit === "contain" ? "bg-paper p-4" : ""}`} />
            <p className="absolute inset-x-0 bottom-4 text-center text-[13px] text-white/80" aria-live="polite">
              {open + 1} / {total}
            </p>
            <button type="button" onClick={() => setOpen(null)} aria-label={t.galleryClose} className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-full bg-white/15 text-[22px] text-white hover:bg-white/25">
              ×
            </button>
            {total > 1 && (
              <>
                <button type="button" onClick={() => go(-1)} aria-label={t.galleryPrev} className="absolute left-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-[22px] text-white hover:bg-white/25">
                  ‹
                </button>
                <button type="button" onClick={() => go(1)} aria-label={t.galleryNext} className="absolute right-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-[22px] text-white hover:bg-white/25">
                  ›
                </button>
              </>
            )}
          </div>
        )}
      </dialog>
    </>
  );
}

/** One stretch of the light string: it sags to the middle, where the photo hangs, and joins the next one. */
function LightString() {
  return (
    <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[34px]">
      <svg viewBox="0 0 100 34" preserveAspectRatio="none" className="h-full w-full">
        <path d="M0 6Q50 48 100 6" fill="none" stroke="#1c0f0a" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
      {[8, 22, 36, 64, 78, 92].map((x, k) => (
        <span
          key={x}
          className="wg-glow absolute h-[9px] w-[9px] -translate-x-1/2 rounded-full bg-[#ffe3a0] shadow-[0_0_10px_4px_rgb(255_184_84/0.75)]"
          style={{ left: `${x}%`, top: `${6 + 84 * (x / 100) * (1 - x / 100)}px`, animationDelay: `${-k * 0.6}s` }}
        />
      ))}
    </div>
  );
}

/** Empty photo frames for samples: a camera and "Your photo here". */
function PhotoFrames({ count, t }: { count: number; t: Labels }) {
  return (
    <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3">
      {Array.from({ length: count }, (_, i) => (
        <li key={i} className="grid aspect-square place-items-center rounded-xl border-2 border-dashed border-metal-deep/45 bg-paper-deep/55 text-ink-soft">
          <span className="flex flex-col items-center gap-2 px-2 text-center">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-8 w-8 opacity-70" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
              <path d="M3 8.5A1.5 1.5 0 0 1 4.5 7h3L9 4.5h6L16.5 7h3A1.5 1.5 0 0 1 21 8.5v10a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5z" />
              <circle cx="12" cy="13" r="3.8" />
            </svg>
            <span className="font-display text-[16px] italic">{t.galleryPlaceholder}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
