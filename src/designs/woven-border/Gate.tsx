"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import type { Couple } from "@/types";
import { fill, type Labels } from "@/i18n/labels";

/**
 * "Gate" opening (`opening: "gate"` in the couple's file), instead of the envelope: Lisu doors tied
 * with a red ribbon. Scrolling down unties the bow and opens the doors, the view moves in, white
 * clouds cover everything, and when they clear the invitation is there in the same place (it does
 * not slide up). Scrolling up plays it backwards; the button plays it by itself.
 *
 * The doors belong to the Home page: on the other pages (`locked`) they are taken away, so scrolling
 * up there stops at the top of the page. Back on Home, scrolling up leads to the doors again.
 *
 * How it is made: a tall empty block (the "stage") gives the scroll its length. The picture is fixed
 * over the screen, and how far the guest has scrolled decides what it shows. The invitation is held
 * still behind the clouds until the stage ends; from there the page scrolls as usual.
 *
 * The pictures are the video in design-sources/lisu-gate-opening.mp4, saved one by one in
 * public/gates/lisu/ (000.webp, 001.webp, …); the cloud is public/gates/cloud.webp.
 *
 * Easy changes: everything in GATE, and the clouds' places in CLOUDS.
 */
const GATE = {
  folder: "/gates/lisu",
  /** The same pictures and cloud in the evening (`evening` in the couple's file). */
  eveningFolder: "/gates/lisu-evening",
  cloud: "/gates/cloud.webp",
  eveningCloud: "/gates/cloud-evening.webp",
  frames: 77,
  /** How much scrolling the opening takes, in screen heights. */
  screens: 3.8,
  /** Seconds the opening takes after a tap, and the cloud fade after "Skip". */
  tapSeconds: 7,
  skipSeconds: 1.8,
  /** When each part happens (0 = start of the scroll, 1 = the invitation). */
  doors: [0, 0.6],
  moveIn: [0.56, 0.84],
  cloudsIn: [0.66, 0.82],
  cloudsOut: [0.86, 1],
  /** How far the view moves in (1 = not at all), and towards which point of the picture. */
  zoom: 2.1,
  zoomTo: "50% 56%",
};

/** Each cloud: where its middle is (% of the screen), its size (% of the longer side), and the side it drifts in from. */
const CLOUDS = [
  { x: 8, y: 18, size: 95, from: -1 },
  { x: 92, y: 30, size: 100, from: 1 },
  { x: 18, y: 62, size: 105, from: -1 },
  { x: 86, y: 76, size: 100, from: 1 },
  { x: 30, y: 98, size: 90, from: -1 },
  { x: 66, y: 4, size: 85, from: 1 },
  { x: 50, y: 48, size: 90, from: -1 },
];

const picturesOf = (folder: string) => (i: number) => `${folder}/${String(i).padStart(3, "0")}.webp`;
const clamp = (n: number) => Math.min(1, Math.max(0, n));
const part = (p: number, [from, to]: number[]) => clamp((p - from) / (to - from));
const soft = (n: number) => n * n * (3 - 2 * n);

/** First and last, then every 8th, 4th, 2nd…: the doors can move before every picture has arrived. */
function loadOrder(total: number, light: boolean) {
  const order = [0, total - 1];
  for (const step of light ? [8] : [8, 4, 2, 1]) for (let i = 0; i < total; i += step) if (!order.includes(i)) order.push(i);
  return order;
}

type Props = {
  couple: Couple;
  t: Labels;
  /** A tap on one of the buttons (music may start). */
  onStart: () => void;
  /** The clouds begin to clear: the hero can start its animation. */
  onArrive: () => void;
  /** Whether the guest is in the invitation (true) or at the doors (false). */
  onInside: (inside: boolean) => void;
  /** Premium: the guest's name from their own link, shown in the line above the couple's names. */
  guest?: string;
  /** The page being shown; changing it goes to the top of the new page. */
  page: string;
  /** No doors above this page (every page but Home). */
  locked: boolean;
  /** Filled in here: where the top of the page is, in page pixels. */
  top: RefObject<() => number>;
  /** The doors in the evening. */
  evening?: boolean;
  /** The invitation. */
  children: ReactNode;
};

export function Gate({ couple, t, onStart, onArrive, onInside, guest, page, locked, top, evening = false, children }: Props) {
  const folder = evening ? GATE.eveningFolder : GATE.folder;
  const src = picturesOf(folder);
  const stage = useRef<HTMLElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const picture = useRef<HTMLDivElement>(null);
  const words = useRef<HTMLDivElement>(null);
  const mist = useRef<HTMLDivElement>(null);
  const veil = useRef<HTMLDivElement>(null);
  const skip = useRef<HTMLButtonElement>(null);
  const holder = useRef<HTMLDivElement>(null);
  const held = useRef<HTMLDivElement>(null);
  /** The running automatic scroll, and when the cloud fade of "Skip" began (0 = not running). */
  const playing = useRef(0);
  const skipping = useRef(0);
  const wake = useRef<() => void>(() => {});
  const lock = useRef(locked);
  /** Shows the invitation at once, without waiting for the next frame. */
  const arriveNow = useRef<() => void>(() => {});
  const [still, setStill] = useState(false);

  /** Where the invitation begins, in page pixels. */
  const end = useCallback(() => (stage.current && layer.current ? stage.current.offsetHeight - (still ? 0 : layer.current.offsetHeight) : 0), [still]);

  // A new page starts at its top, with the doors already out of the way.
  const lastPage = useRef(page);
  useLayoutEffect(() => {
    top.current = end;
    lock.current = locked;
    if (lastPage.current === page) return;
    lastPage.current = page;
    window.scrollTo({ top: end(), behavior: "instant" });
    arriveNow.current();
  }, [page, locked, top, end]);

  /** Scrolls to `to` by itself; a touch or the wheel takes over. */
  const glide = useCallback((to: number, seconds: number) => {
    cancelAnimationFrame(playing.current);
    const from = window.scrollY;
    const begun = performance.now();
    const step = (now: number) => {
      const p = clamp((now - begun) / (seconds * 1000));
      // steady, with a soft start and stop
      window.scrollTo({ top: from + (to - from) * (0.7 * p + 0.3 * soft(p)), behavior: "instant" });
      playing.current = p < 1 ? requestAnimationFrame(step) : 0;
    };
    playing.current = requestAnimationFrame(step);
  }, []);

  useEffect(() => {
    const quiet = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setStill(quiet);
    if (quiet) {
      // No moving pictures: the closed doors, then the invitation below them.
      onArrive();
      const look = () => onInside(lock.current || window.scrollY > (stage.current?.offsetHeight ?? 0) * 0.9);
      arriveNow.current = look;
      look();
      window.addEventListener("scroll", look, { passive: true });
      return () => window.removeEventListener("scroll", look);
    }

    const images: (HTMLImageElement | undefined)[] = [];
    let drawn = -1;
    let shown = -1;
    let raf = 0;
    let idle = 0;
    let lastY = window.scrollY;
    let down = true;
    let touching = false;
    let inside: boolean | null = null;
    let arrived = false;
    let gone = false;

    const draw = (wanted: number) => {
      // the nearest picture that has arrived
      let best = -1;
      images.forEach((img, i) => {
        if (img && (best < 0 || Math.abs(i - wanted) < Math.abs(best - wanted))) best = i;
      });
      const img = images[best];
      if (!img || best === drawn || !canvas.current) return;
      canvas.current.getContext("2d")?.drawImage(img, 0, 0, canvas.current.width, canvas.current.height);
      drawn = best;
    };

    const finish = () => (stage.current && layer.current ? stage.current.offsetHeight - layer.current.offsetHeight : 1);
    // Phones round the scroll position, so the last 2 pixels count as arrived. Otherwise the doors' layer
    // would stay over the invitation, unseen, and catch the taps.
    const target = () => (lock.current || window.scrollY >= finish() - 2 ? 1 : clamp(window.scrollY / finish()));

    /** Behind the clouds the invitation is held still at the top of the screen. */
    const hold = (on: boolean) => {
      const h = holder.current;
      const m = held.current;
      if (!h || !m || (m.style.position === "fixed") === on) return;
      h.style.height = on ? `${m.offsetHeight}px` : "";
      m.style.cssText = on ? "position:fixed;top:0;left:0;right:0" : "";
    };

    const paint = () => {
      raf = 0;
      const goal = target();
      // follow the finger softly instead of jumping from picture to picture
      shown = shown < 0 ? goal : shown + (goal - shown) * 0.2;
      if (Math.abs(goal - shown) < 0.0008) shown = goal;
      hold(goal < 1 && goal > GATE.cloudsIn[0]);

      let cover = soft(part(shown, GATE.cloudsIn));
      let clear = soft(part(shown, GATE.cloudsOut));
      if (skipping.current) {
        // "Skip": the clouds close over whatever is showing, then clear on the invitation
        const q = clamp((performance.now() - skipping.current) / (GATE.skipSeconds * 1000));
        cover = soft(clamp(q / 0.45));
        clear = soft(clamp((q - 0.55) / 0.45));
        if (q >= 0.5 && goal < 1) window.scrollTo({ top: finish(), behavior: "instant" });
        shown = q >= 0.5 ? 1 : shown;
        if (q >= 1) skipping.current = 0;
      }
      if (!skipping.current || cover === 1) {
        const move = part(shown, GATE.moveIn);
        if (clear < 1) draw(Math.round(part(shown, GATE.doors) * (GATE.frames - 1)));
        if (picture.current) picture.current.style.transform = `scale(${1 + (GATE.zoom - 1) * move * move})`;
      }
      // once the clouds are closed, what is behind them changes from the doors to the invitation
      if (picture.current) picture.current.parentElement!.style.visibility = cover === 1 ? "hidden" : "visible";
      if (veil.current) veil.current.style.opacity = String(clamp((cover - 0.35) / 0.6) * (1 - clear));
      if (mist.current) {
        mist.current.style.visibility = cover > 0 && clear < 1 ? "visible" : "hidden";
        Array.from(mist.current.children).forEach((c, i) => {
          const el = c as HTMLElement;
          const { from } = CLOUDS[i];
          el.style.opacity = String(clamp(cover * 1.6) * (1 - clamp(clear * 1.15)));
          el.style.transform = `translate(-50%, -50%) translateX(${from * ((1 - cover) * 75 + clear * 45)}%) scale(${1 + clear * 0.35})`;
        });
      }
      if (words.current) {
        const w = 1 - clamp(shown / 0.06);
        words.current.style.opacity = String(w);
        words.current.style.visibility = w > 0 && !skipping.current ? "visible" : "hidden";
      }
      if (skip.current) skip.current.style.visibility = shown > 0.06 && cover < 0.3 && !skipping.current ? "visible" : "hidden";
      if (layer.current) {
        layer.current.style.visibility = clear >= 1 ? "hidden" : "visible";
        // the last of the clouds must not catch taps meant for the menu
        layer.current.style.pointerEvents = clear > 0.92 ? "none" : "";
      }

      if (clear > 0.05 && !arrived) {
        arrived = true;
        onArrive();
      }
      const now = clear > 0.92;
      if (now !== inside) {
        inside = now;
        onInside(now);
      }
      if (shown !== goal || skipping.current) ask();
    };
    const ask = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };
    wake.current = ask;
    arriveNow.current = () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(playing.current);
      window.clearTimeout(idle);
      playing.current = 0;
      skipping.current = 0;
      shown = 1;
      lastY = window.scrollY;
      paint();
    };

    // Nobody should be left standing in the clouds: when the scrolling stops there, carry on by itself.
    const settle = () => {
      const p = target();
      if (touching || playing.current || skipping.current || p >= 1 || p <= GATE.cloudsIn[0] + 0.02) return;
      const on = down || p > 0.97;
      glide(on ? finish() : finish() * GATE.doors[1], on ? 0.4 + (1 - p) * 5 : 0.4 + (p - GATE.doors[1]) * 4);
    };
    const onScroll = () => {
      if (window.scrollY !== lastY) down = window.scrollY > lastY;
      lastY = window.scrollY;
      window.clearTimeout(idle);
      idle = window.setTimeout(settle, 260);
      ask();
    };
    const takeOver = () => {
      cancelAnimationFrame(playing.current);
      playing.current = 0;
    };
    const touchStart = () => {
      touching = true;
      takeOver();
    };
    const touchEnd = () => {
      touching = false;
      window.clearTimeout(idle);
      idle = window.setTimeout(settle, 260);
    };

    const light = Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData);
    const order = loadOrder(GATE.frames, light);
    const next = async () => {
      const i = order.shift();
      if (i === undefined || gone) return;
      const img = new Image();
      img.src = picturesOf(folder)(i);
      try {
        await img.decode();
        images[i] = img;
        drawn = -1;
        ask();
      } catch {
        // a missing picture is skipped: the nearest one is shown
      }
      void next();
    };
    for (let k = 0; k < 6; k++) void next();

    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", ask);
    window.addEventListener("wheel", takeOver, { passive: true });
    window.addEventListener("touchstart", touchStart, { passive: true });
    window.addEventListener("touchend", touchEnd, { passive: true });
    window.addEventListener("touchcancel", touchEnd, { passive: true });
    return () => {
      gone = true;
      hold(false);
      cancelAnimationFrame(raf);
      takeOver();
      window.clearTimeout(idle);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", ask);
      window.removeEventListener("wheel", takeOver);
      window.removeEventListener("touchstart", touchStart);
      window.removeEventListener("touchend", touchEnd);
      window.removeEventListener("touchcancel", touchEnd);
    };
  }, [onArrive, onInside, glide, folder]);

  const open = () => {
    onStart();
    if (still) window.scrollTo({ top: end(), behavior: "instant" });
    else glide(end(), GATE.tapSeconds);
  };
  const skipAll = () => {
    onStart();
    cancelAnimationFrame(playing.current);
    playing.current = 0;
    skipping.current = performance.now();
    wake.current();
  };

  return (
    <>
      {/* Not positioned: the invitation overlaps its last screen and must stay on top of it. */}
      <section ref={stage} aria-label={t.youAreInvited} className={still ? "relative" : undefined} style={{ height: locked ? 0 : still ? "100vh" : `${(GATE.screens + 1) * 100}vh` }}>
        <div ref={layer} className={`${locked ? "hidden" : ""} ${still ? "absolute" : "fixed"} inset-x-0 top-0 z-[35] h-screen overflow-hidden`}>
          <div className="absolute inset-0 bg-night">
            {/* wide screens: the same picture, large and soft, behind the tall one */}
            <div aria-hidden="true" className="absolute inset-[-6%] hidden bg-cover bg-center opacity-55 blur-2xl md:block" style={{ backgroundImage: `url(${src(0)})` }} />
            <div ref={picture} className="absolute inset-0 will-change-transform" style={{ transformOrigin: GATE.zoomTo }}>
              {/* the closed doors show at once; the canvas draws over them */}
              <img src={src(0)} alt="" className="absolute inset-0 mx-auto h-full w-full object-cover md:w-auto md:object-contain" />
              <canvas ref={canvas} width={720} height={1280} aria-hidden="true" className="absolute inset-0 mx-auto h-full w-full object-cover md:w-auto md:object-contain" />
            </div>
          </div>

          <div ref={veil} aria-hidden="true" className={`absolute inset-0 opacity-0 ${evening ? "bg-[#1c2444]" : "bg-[color-mix(in_srgb,var(--t-paper)_45%,white)]"}`} />
          <div ref={mist} aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ visibility: "hidden" }}>
            {CLOUDS.map((c, i) => (
              <img key={i} src={evening ? GATE.eveningCloud : GATE.cloud} alt="" className="absolute max-w-none opacity-0 will-change-transform" style={{ left: `${c.x}%`, top: `${c.y}%`, width: `${c.size}vmax`, height: `${c.size * 0.8}vmax` }} />
            ))}
          </div>

          <div ref={words} className="absolute inset-x-0 top-0 mx-auto flex h-[100svh] flex-col items-center justify-between text-center text-white md:max-w-[calc(100vh*9/16)]">
            <div className="w-full bg-[linear-gradient(to_bottom,rgb(20_8_6/0.92),rgb(20_8_6/0.84)_70%,transparent)] px-5 pb-12 pt-[4.1rem] [text-shadow:0_1px_8px_rgb(0_0_0/0.6)]">
              {guest ? (
                <p className="mx-auto max-w-[330px] break-words font-display text-[18px] leading-snug text-[#ffe9bd] [[lang=my]_&]:text-[15.5px] [[lang=my]_&]:leading-[1.7]">{fill(t.guestInvited, { name: guest })}</p>
              ) : (
                <p className="font-display text-[13px] uppercase tracking-[0.3em]">{t.youAreInvited}</p>
              )}
              <p className="mt-1.5 font-display text-[clamp(30px,8.8vw,42px)] italic leading-tight">
                {couple.groom.name} <span className="text-[#f0c564]">&amp;</span> {couple.bride.name}
              </p>
            </div>
            <div className="w-full bg-[linear-gradient(to_top,rgb(20_8_6/0.8),transparent)] px-5 pb-8 pt-16">
              <button
                type="button"
                onClick={open}
                className="cursor-pointer rounded-full border border-[#f6dfa4] bg-[linear-gradient(180deg,#f7dd9a,#dba944)] px-9 py-3.5 font-display text-[19px] font-semibold text-[#3a1510] shadow-[0_10px_30px_-8px_rgb(0_0_0/0.8)] transition-transform hover:scale-[1.03] active:scale-95"
              >
                {t.gateOpen}
              </button>
              {!still && <p className="mt-3 text-[13px] tracking-[0.06em] text-white/90">{t.gateHint}</p>}
            </div>
          </div>

          <button
            ref={skip}
            type="button"
            onClick={skipAll}
            style={{ visibility: "hidden" }}
            className="absolute bottom-[calc(100vh-100svh+1.75rem)] left-1/2 -translate-x-1/2 cursor-pointer rounded-full bg-black/55 px-5 py-2.5 text-[13.5px] text-white backdrop-blur-sm"
          >
            {t.gateSkip}
          </button>
        </div>
      </section>
      <div ref={holder} style={still || locked ? undefined : { marginTop: "-100vh" }}>
        <div ref={held}>{children}</div>
      </div>
    </>
  );
}
