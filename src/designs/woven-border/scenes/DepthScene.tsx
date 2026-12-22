"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { LisuCouple, PompomGarland } from "@/motifs/lisu";
import type { Couple } from "@/types";
import { WovenArch } from "./WovenArch";

/* ════════════════════════════════════════════════════════════════════════
 *  Signature hero: a "3D-look" scene. The picture is made of flat layers;
 *  when the guest tilts the phone, moves the mouse or scrolls, each layer
 *  shifts by a different amount, so the scene looks deep.
 *
 *  EASY CHANGES (everything is set here):
 *  - MOTION: how far and how smoothly the layers move.
 *  - DEPTH:  how much each layer moves. 0 = still; bigger = moves more.
 *            Negative = moves the other way (things far behind the window).
 *  - The layer pictures are the small components further down
 *    (Sky, FarHills, NearHills, Flowers); their colours follow the theme.
 * ════════════════════════════════════════════════════════════════════════ */

export const MOTION = {
  /** Pixels a layer with depth 1 moves at the edge of a tilt / mouse move. */
  maxShift: 16,
  /** 0–1: how quickly layers catch up with the movement (lower = softer). */
  smoothing: 0.08,
  /** Degrees the phone tilts for the full movement. */
  tiltRange: 22,
  /** With no tilt or mouse yet, the scene drifts gently by itself (0 = off). */
  idleDrift: 0.35,
  /** Seconds for one slow idle drift. */
  idleSeconds: 9,
};

export const DEPTH = {
  sky: -0.15,
  sun: -0.3,
  farHills: -0.45,
  nearHills: -0.8,
  arch: 0,
  garland: 0.35,
  couple: 0.75,
  flowers: 1.3,
};

/** A layer that moves by its depth (reads --dx / --dy set by useDepthMotion). */
function Layer({ depth, className = "", style, children }: { depth: number; className?: string; style?: CSSProperties; children: ReactNode }) {
  const d = depth * MOTION.maxShift;
  return (
    <div
      aria-hidden="true"
      className={`will-change-transform ${className}`}
      style={{ ...style, transform: `translate3d(calc(var(--dx, 0) * ${d}px), calc(var(--dy, 0) * ${d}px), 0)` }}
    >
      {children}
    </div>
  );
}

/* ── the motion: tilt, mouse, scroll, and a slow drift when nothing moves ── */

let tiltAllowed = false;

/**
 * iPhones only give the phone's tilt after asking, and only from a tap.
 * Called from the envelope's "open" tap. Other phones don't need it.
 */
export function askForTilt() {
  const D = typeof window !== "undefined" ? (window.DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> }) : undefined;
  if (D?.requestPermission) {
    D.requestPermission()
      .then((r) => (tiltAllowed = r === "granted"))
      .catch(() => {});
  } else tiltAllowed = true;
}

function useDepthMotion(ref: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const target = { x: 0, y: 0 };
    const now = { x: 0, y: 0 };
    let lastInput = 0;
    let baseBeta: number | null = null;
    const clamp = (v: number) => Math.max(-1, Math.min(1, v));

    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      target.x = clamp((e.clientX / window.innerWidth) * 2 - 1);
      target.y = clamp((e.clientY / window.innerHeight) * 2 - 1);
      lastInput = performance.now();
    };
    const onTilt = (e: DeviceOrientationEvent) => {
      if (!tiltAllowed || e.gamma === null || e.beta === null) return;
      baseBeta ??= e.beta; // the way the guest holds the phone counts as "level"
      target.x = clamp(e.gamma / MOTION.tiltRange);
      target.y = clamp((e.beta - baseBeta) / MOTION.tiltRange);
      lastInput = performance.now();
    };

    let frame = 0;
    const tick = (t: number) => {
      // scrolling: the scene shifts as it passes through the screen
      const r = el.getBoundingClientRect();
      const scroll = clamp((r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight);
      // nothing moved for a while: drift slowly in a loop
      const idle = performance.now() - lastInput > 2500;
      const a = (t / 1000 / MOTION.idleSeconds) * Math.PI * 2;
      const gx = idle ? Math.sin(a) * MOTION.idleDrift : target.x;
      const gy = idle ? Math.cos(a * 0.7) * MOTION.idleDrift * 0.6 : target.y;
      now.x += (gx - now.x) * MOTION.smoothing;
      now.y += (gy + scroll * 0.8 - now.y) * MOTION.smoothing;
      el.style.setProperty("--dx", now.x.toFixed(4));
      el.style.setProperty("--dy", now.y.toFixed(4));
      frame = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onPointer);
    window.addEventListener("deviceorientation", onTilt);
    frame = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("deviceorientation", onTilt);
      cancelAnimationFrame(frame);
    };
  }, [ref]);
}

/* ── the scene ── */

export function DepthScene({ couple, shown }: { couple: Couple; shown: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useDepthMotion(ref);
  return (
    <div ref={ref} className={`ww-scene relative mx-auto mt-5 aspect-[4/5] w-[min(92%,400px)] md:w-[500px] ${shown ? "is-shown" : ""}`}>
      {/* the window: sky, sun and hills seen through the woven arch */}
      <WovenArch className="absolute inset-x-[6%] bottom-[6%] top-[6%] drop-shadow-[0_16px_18px_rgb(0_0_0/0.22)]">
        {/* layers are bigger than the window, so moving never shows an edge */}
        <Layer depth={DEPTH.sky} className="absolute -inset-[8%]">
          <Sky />
        </Layer>
        <Layer depth={DEPTH.sun} className="absolute -inset-[8%]">
          <Sun />
        </Layer>
        <Layer depth={DEPTH.farHills} className="absolute -inset-x-[10%] -bottom-[4%] top-[30%]">
          <FarHills />
        </Layer>
        <Layer depth={DEPTH.nearHills} className="absolute -inset-x-[12%] -bottom-[6%] top-[52%]">
          <NearHills />
        </Layer>
      </WovenArch>

      <Layer depth={DEPTH.garland} className="absolute inset-x-[1%] top-[2%]">
        <div className="ww-sway">
          <PompomGarland className="w-full" count={11} />
        </div>
      </Layer>

      {/* the couple stand in front of the window, feet past its edge */}
      <Layer depth={DEPTH.couple} className="absolute inset-x-[14%] bottom-[1%]">
        <div className="ww-couple">
          <LisuCouple pose={couple.pose ?? "crossbow"} className="block h-auto w-full drop-shadow-[0_10px_12px_rgb(0_0_0/0.25)]" title={`${couple.groom.name} & ${couple.bride.name}`} />
        </div>
      </Layer>

      {/* flowers closest to the guest, at the corners */}
      <Layer depth={DEPTH.flowers} className="absolute -left-[3%] bottom-0 w-[30%]">
        <Flowers />
      </Layer>
      <Layer depth={DEPTH.flowers} className="absolute -right-[3%] bottom-0 w-[30%] -scale-x-100">
        <Flowers />
      </Layer>
    </div>
  );
}

/* ── the layer pictures (colours from the theme: --t-*) ── */

function Sky() {
  return (
    <div className="h-full w-full bg-[linear-gradient(180deg,var(--t-paper)_0%,var(--t-paper-deep)_55%,color-mix(in_srgb,var(--t-paper-deep)_70%,var(--t-night-soft))_100%)]">
      {/* a few birds far away */}
      <svg viewBox="0 0 100 100" className="h-full w-full" preserveAspectRatio="none">
        <path d="M22 26q2-2 4 0q2-2 4 0M33 20q1.5-1.5 3 0q1.5-1.5 3 0M70 32q1.5-1.5 3 0q1.5-1.5 3 0" fill="none" stroke="var(--t-ink-soft)" strokeWidth=".5" opacity=".5" />
      </svg>
    </div>
  );
}

function Sun() {
  return <div className="absolute right-[22%] top-[20%] h-[26%] w-[26%] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--m-gold,#e3ac2e)_75%,white)_0%,transparent_68%)] opacity-80" />;
}

/** Misty mountains far away. */
function FarHills() {
  return (
    <svg viewBox="0 0 400 200" preserveAspectRatio="none" className="h-full w-full">
      <path d="M0 90 45 52 82 78 130 30 175 70 214 40 262 82 300 46 345 74 400 38V200H0Z" fill="var(--t-night-soft)" opacity=".22" />
      <path d="M0 120 60 88 110 110 165 76 220 104 270 84 330 110 400 80V200H0Z" fill="var(--t-night-soft)" opacity=".3" />
      <rect y="110" width="400" height="90" fill="url(#ds-mist)" />
      <defs>
        <linearGradient id="ds-mist" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="white" stopOpacity="0" />
          <stop offset="1" stopColor="white" stopOpacity=".45" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/** Green hills close by, with rice terraces and a few pine trees. */
function NearHills() {
  const trees = [
    [70, 46],
    [84, 52],
    [300, 40],
    [318, 48],
    [336, 44],
  ];
  return (
    <svg viewBox="0 0 400 160" preserveAspectRatio="none" className="h-full w-full">
      <path d="M0 60Q90 20 190 52T400 40V160H0Z" fill="color-mix(in srgb, var(--t-stripe-6, #6f86c4) 35%, #4f7a52)" opacity=".75" />
      {[70, 82, 94, 106].map((y) => (
        <path key={y} d={`M0 ${y}Q100 ${y - 26} 200 ${y - 4}T400 ${y - 14}`} fill="none" stroke="white" strokeOpacity=".22" strokeWidth="1.4" />
      ))}
      {trees.map(([x, y]) => (
        <path key={x} d={`M${x} ${y}l7 18h-14Z M${x} ${y + 8}l9 20h-18Z`} fill="#2f5a3a" opacity=".8" />
      ))}
      <path d="M0 112Q120 92 220 108T400 100V160H0Z" fill="color-mix(in srgb, var(--t-paper-deep) 55%, #6a9a5e)" />
    </svg>
  );
}

/** A cluster of white flowers with leaves, for the front corners. */
function Flowers() {
  const blooms = [
    [30, 62, 9],
    [52, 50, 8],
    [18, 44, 7],
    [44, 74, 7],
    [64, 68, 6],
  ];
  return (
    <svg viewBox="0 0 90 100" className="h-auto w-full">
      {[
        "M10 100Q14 70 30 58",
        "M24 100Q30 76 52 50",
        "M40 100Q40 84 64 68",
        "M4 100Q4 64 18 44",
      ].map((d) => (
        <path key={d} d={d} fill="none" stroke="#4d7a45" strokeWidth="2" />
      ))}
      {[
        [14, 80, -30],
        [36, 72, 20],
        [52, 86, 35],
        [8, 62, -50],
      ].map(([x, y, r]) => (
        <ellipse key={`${x}${y}`} cx={x} cy={y} rx="9" ry="3.6" fill="#5f8f4e" transform={`rotate(${r} ${x} ${y})`} />
      ))}
      {blooms.map(([x, y, r]) => (
        <g key={`${x}${y}`}>
          {Array.from({ length: 5 }, (_, i) => {
            const a = (i / 5) * Math.PI * 2;
            return <circle key={i} cx={+(x + Math.cos(a) * r * 0.55).toFixed(2)} cy={+(y + Math.sin(a) * r * 0.55).toFixed(2)} r={r * 0.5} fill="#fffdf8" stroke="#e5dccb" strokeWidth=".5" />;
          })}
          <circle cx={x} cy={y} r={r * 0.3} fill="var(--m-gold, #e3ac2e)" />
        </g>
      ))}
    </svg>
  );
}
