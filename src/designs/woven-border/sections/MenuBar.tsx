"use client";

import type { ReactNode } from "react";
import type { Labels } from "@/i18n/labels";

/** The pages of a Signature invitation, in menu order. Add a page here and in WovenBorder's `pages`. */
export const PAGES = ["home", "story", "gallery", "rsvp"] as const;
export type PageId = (typeof PAGES)[number];

const icons: Record<PageId, string> = {
  home: "M4 11 12 4l8 7v9h-5v-6H9v6H4Z",
  story: "M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z",
  gallery: "M4 6h16v12H4ZM4 15l4.5-4 4 3.5L16 11l4 4",
  rsvp: "M4 7h16v11H4ZM4 7l8 6 8-6",
};

/**
 * Signature and up: the menu bar along the top of the invitation, between the
 * language button (`left`) and the music button (`right`). Both sit inside the bar, centred in it:
 * as separate floating buttons they slid away from the bar while scrolling on iPhones.
 * Easy changes: colours (bg-night, text-metal, the active text-paper), icon paths above, label sizes.
 */
export function MenuBar({ page, onChange, t, pages, left, right }: { page: PageId; onChange: (p: PageId) => void; t: Labels; pages: PageId[]; left?: ReactNode; right?: ReactNode }) {
  const label: Record<PageId, string> = { home: t.navHome, story: t.navStory, gallery: t.navGallery, rsvp: t.navRsvp };
  return (
    <nav aria-label={t.menuLabel} className="sticky top-0 z-30 bg-night/95 px-[64px] backdrop-blur sm:px-20">
      <div className="absolute inset-y-0 left-3 flex items-center">{left}</div>
      <div className="absolute inset-y-0 right-3 flex items-center">{right}</div>
      <ul className="mx-auto flex max-w-md justify-between">
        {pages.map((p) => (
          <li key={p} className="flex-1">
            <button
              type="button"
              onClick={() => onChange(p)}
              aria-current={page === p ? "page" : undefined}
              className={`flex w-full flex-col items-center gap-0.5 pb-2 pt-2.5 text-[11.5px] transition ${page === p ? "text-paper" : "text-metal/75 hover:text-metal"}`}
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
                <path d={icons[p]} />
              </svg>
              {label[p]}
              <span className={`mt-1 h-[2px] w-6 rounded-full ${page === p ? "bg-[var(--m-gold,#e3ac2e)]" : "bg-transparent"}`} />
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
