"use client";

import { useEffect, useRef, useState } from "react";
import { fill, type Labels } from "@/i18n/labels";
import type { Couple } from "@/types";

type Photo = NonNullable<Couple["gallery"]>[number];

/**
 * Classic and up: the couple's photos in a grid; tapping one opens it large,
 * with previous / next (buttons, arrow keys or a swipe) and Esc to close.
 */
export function Gallery({ photos, t }: { photos: Photo[]; t: Labels }) {
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);
  const total = photos.length;
  const go = (step: number) => setOpen((i) => (i === null ? i : (i + step + total) % total));

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) d.close();
  }, [open]);

  return (
    <>
      <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3">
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
      </ul>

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
