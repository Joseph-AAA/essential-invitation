"use client";

import { useEffect, useRef, useState } from "react";
import { labels } from "@/i18n/labels";
import type { Language } from "@/types";

/*
 * The guest's language button, fixed at the top left.
 * - 2 languages (Classic): one tap switches to the other language.
 * - 3–4 languages (Signature and up): a tap opens a short list to choose from.
 * `inBar` makes it a round globe icon that sits in the Signature menu bar.
 * Colours come from the theme (night / metal), like the music button.
 */

const BUTTON = "inline-flex h-11 items-center justify-center gap-1.5 rounded-full border border-metal/40 bg-night/70 text-[14px] text-metal backdrop-blur transition hover:bg-night";

export function LanguageButton({ languages, current, onChange, inBar = false }: { languages: Language[]; current: Language; onChange: (lang: Language) => void; inBar?: boolean }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  // Close the list on a tap outside it or on Escape.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (languages.length < 2) return null;
  const shape = inBar ? "w-11" : "px-4";
  const place = inBar ? "relative" : "fixed left-4 top-4 z-[60]";

  // Two languages: a simple switch to the other one.
  if (languages.length === 2) {
    const other = languages.find((l) => l !== current) ?? languages[0];
    return (
      <button type="button" onClick={() => onChange(other)} lang={other} aria-label={labels[other].readIn} title={labels[other].readIn} className={`${place} ${BUTTON} ${shape}`}>
        <GlobeIcon /> {!inBar && labels[other].languageName}
      </button>
    );
  }

  // Three or four: a list, each language written in itself.
  const t = labels[current];
  return (
    <div ref={box} className={place}>
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-haspopup="true" aria-label={t.chooseLanguage} title={t.chooseLanguage} className={`${BUTTON} ${shape}`}>
        <GlobeIcon /> {!inBar && labels[current].languageName}
        {!inBar && <Chevron />}
      </button>
      {open && (
        <ul className="absolute left-0 top-full mt-2 min-w-[11rem] overflow-hidden rounded-2xl border border-metal/40 bg-night/95 py-1 text-[15px] text-metal shadow-lg backdrop-blur">
          {languages.map((l) => (
            <li key={l}>
              <button
                type="button"
                lang={l}
                aria-current={l === current ? "true" : undefined}
                onClick={() => {
                  onChange(l);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between gap-4 px-4 py-2.5 text-left transition hover:bg-metal/15 ${l === current ? "font-semibold text-accent" : ""}`}
              >
                {labels[l].languageName}
                {l === current && <span aria-hidden="true">✓</span>}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function GlobeIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z" />
    </svg>
  );
}

function Chevron() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}
