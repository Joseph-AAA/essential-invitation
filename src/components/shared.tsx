"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { Couple } from "@/types";
import { fill, type Labels } from "@/i18n/labels";
import { countdownTo, zonedTimeToUtc, type CountdownParts } from "@/lib/date";
import { whatsappLink } from "@/lib/links";
import { studio } from "@/lib/studio";
import { themes } from "@/themes";
import { ThemePicker, useThemeChoice } from "./ThemeScope";

/** Fades its content up when it scrolls into view. */
export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${shown ? "is-in" : ""} ${className}`} style={delay ? { transitionDelay: `${delay}s` } : undefined}>
      {children}
    </div>
  );
}

/** Live countdown to the first event, in the venue's time zone. null until mounted (server and client markup match). */
export function useCountdown(couple: Couple): CountdownParts | null {
  const target = useMemo(() => zonedTimeToUtc(couple.date, couple.events[0]?.time || "00:00", couple.timeZone), [couple]);
  const [parts, setParts] = useState<CountdownParts | null>(null);
  useEffect(() => {
    const tick = () => setParts(countdownTo(target));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [target]);
  return parts;
}

/** Background music. start() must be called from a tap (browsers block sound before one). */
export function useMusic(music: Couple["music"]) {
  const audio = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const get = useCallback(() => {
    if (!audio.current && music) {
      const a = new Audio(music.src);
      a.loop = true;
      a.volume = music.volume ?? 0.5;
      a.addEventListener("play", () => setPlaying(true));
      a.addEventListener("pause", () => setPlaying(false));
      audio.current = a;
    }
    return audio.current;
  }, [music]);
  const start = useCallback(() => void get()?.play().catch(() => setPlaying(false)), [get]);
  const toggle = useCallback(() => {
    const a = get();
    if (!a) return;
    if (a.paused) a.play().catch(() => setPlaying(false));
    else a.pause();
  }, [get]);
  useEffect(() => () => audio.current?.pause(), []);
  return { enabled: Boolean(music), playing, start, toggle };
}

export function WhatsAppIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1l-.9 1.2c-.2.2-.3.2-.6.1-1.6-.8-2.7-1.4-3.8-3.2-.3-.5.3-.5.8-1.6.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.2 5.1 4.5 1.9.8 2.6.9 3.6.7.6-.1 1.7-.7 2-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3ZM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8Zm0-21.6A11.8 11.8 0 0 0 1.8 17.9L.1 24l6.3-1.6A11.8 11.8 0 1 0 12 .2Z" />
    </svg>
  );
}

export function PinIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  );
}

export function MusicIcon({ on, className = "h-5 w-5" }: { on: boolean; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 18V5l11-2v13" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="17" cy="16" r="3" />
      {!on && <path d="M3 3l18 18" />}
    </svg>
  );
}

/** Round music on/off button, top right of the screen. `inBar`: placed by the menu bar it sits in instead. */
export function MusicButton({ playing, onToggle, t, className = "", inBar = false }: { playing: boolean; onToggle: () => void; t: Labels; className?: string; inBar?: boolean }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={playing}
      aria-label={playing ? t.musicOn : t.musicOff}
      className={`${inBar ? "" : "fixed right-4 top-4 z-40"} grid h-11 w-11 place-items-center rounded-full backdrop-blur transition ${className}`}
    >
      <MusicIcon on={playing} />
    </button>
  );
}

/** "Invitation crafted by Crown & Seal Studio / Create yours ↗" */
export function StudioCredit({ t, className = "" }: { t: Labels; className?: string }) {
  return (
    <p className={`text-center text-[12.5px] leading-relaxed ${className}`}>
      {fill(t.studioCredit, { studio: studio.name })}
      <br />
      <a href={studio.url} target="_blank" rel="noopener" className="mt-1 inline-block underline decoration-1 underline-offset-4 opacity-90 hover:opacity-100">
        {t.studioCreditCta} ↗
      </a>
    </p>
  );
}

/** Bottom bar on the studio's own samples: what this is, and how to order it. */
/** `extra`: an optional row under the colours (e.g. an add-on switch); `orderExtra` is added to the WhatsApp message. */
export function SampleBar({ t, designName, pkg, extra, orderExtra }: { t: Labels; designName: string; pkg: { name: string; price: number }; extra?: ReactNode; orderExtra?: string }) {
  const themeName = themes[useThemeChoice().id].name;
  const message = `Hi ${studio.name}! I saw the ${designName} sample (${themeName} colours) and I'd like this for my wedding — ${pkg.name} package, RM ${pkg.price}${orderExtra ?? ""}.`;
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-black/10 bg-white/95 px-4 py-3 text-[#2b2530] shadow-[0_-10px_30px_-12px_rgb(0_0_0/0.35)] backdrop-blur">
      <ThemePicker label={t.tryColours} className="mx-auto mb-2.5 max-w-xl justify-center border-b border-black/10 pb-2.5" />
      {extra && <div className="mx-auto mb-2.5 flex max-w-xl justify-center border-b border-black/10 pb-2.5">{extra}</div>}
      <div className="mx-auto flex max-w-xl items-center gap-3">
        <div className="min-w-0 flex-1 leading-tight">
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#8a6a3a]">{t.sampleBadge}</p>
          <p className="mt-0.5 text-[13.5px]">{fill(t.sampleText, { package: pkg.name, price: pkg.price })}</p>
        </div>
        <a
          href={whatsappLink(studio.whatsapp, message)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#22a45a] px-4 py-2.5 text-[13.5px] font-medium text-white transition hover:bg-[#1b8c4b]"
        >
          <WhatsAppIcon /> {t.sampleCta}
        </a>
      </div>
    </div>
  );
}
