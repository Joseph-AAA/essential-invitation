import { SHAPES } from "./PutaoDrawing";
import { seeded } from "./Snowfall";

/**
 * Behind "With love & thanks" at the closing: Hkakabo Razi at night (the same
 * outlines as the drawn morning scene), moonlit snow, a moon and twinkling stars.
 * The page opens with the mountain at dawn and ends with it at night.
 * Colours come from the theme's night and silver (--t-night, --t-metal), kept dark
 * so the text above stays easy to read. The twinkle is .nm-star in globals.css.
 *
 * Easy changes: STARS (how many), HEIGHT (how much of the closing the mountain covers),
 * and the % in COLOURS (higher = brighter).
 */
const STARS = 38;
const HEIGHT = "min(68%, 330px)";

const night = (pct: number) => `color-mix(in srgb, var(--t-metal) ${pct}%, var(--t-night))`;
const COLOURS = {
  far: night(14),
  snowLit: night(36),
  snowShade: night(20),
  sideLit: night(26),
  sideShade: night(15),
  moon: "color-mix(in srgb, var(--t-metal) 60%, white)",
};

const stars = (() => {
  const r = seeded(7);
  return Array.from({ length: STARS }, () => ({
    left: `${(r() * 100).toFixed(2)}%`,
    top: `${(r() * 55).toFixed(2)}%`,
    size: (1 + r() * 1.8).toFixed(1),
    delay: (-r() * 4).toFixed(1),
    seconds: (2.5 + r() * 3).toFixed(1),
  }));
})();

export function NightMountain() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {stars.map((s, i) => (
        <span key={i} className="nm-star" style={{ left: s.left, top: s.top, width: `${s.size}px`, height: `${s.size}px`, animationDelay: `${s.delay}s`, animationDuration: `${s.seconds}s` }} />
      ))}
      {/* the moon, with a soft glow */}
      <div className="absolute right-[5%] top-[34%] h-14 w-14 sm:right-[10%] sm:top-[24%] rounded-full opacity-80 blur-xl" style={{ background: COLOURS.moon }} />
      <div className="absolute right-[calc(5%+12px)] top-[calc(34%+12px)] h-8 w-8 sm:right-[calc(10%+12px)] sm:top-[calc(24%+12px)] rounded-full opacity-90" style={{ background: COLOURS.moon }} />

      <svg viewBox="0 0 1200 560" preserveAspectRatio="xMidYMin slice" className="absolute inset-x-0 bottom-0 w-full" style={{ height: HEIGHT }}>
        <path d={SHAPES.far} style={{ fill: COLOURS.far }} />
        <path d={SHAPES.leftPeakLit} style={{ fill: COLOURS.sideLit }} />
        <path d={SHAPES.leftPeakShade} style={{ fill: COLOURS.sideShade }} />
        <path d={SHAPES.rightPeakLit} style={{ fill: COLOURS.sideLit }} />
        <path d={SHAPES.rightPeakShade} style={{ fill: COLOURS.sideShade }} />
        <path d={SHAPES.summitLit} style={{ fill: COLOURS.snowLit }} />
        <path d={SHAPES.summitShade} style={{ fill: COLOURS.snowShade }} />
      </svg>
      {/* the valley fades into the night */}
      <div className="absolute inset-x-0 bottom-0" style={{ height: HEIGHT, background: "linear-gradient(to bottom, transparent 30%, var(--t-night) 92%)" }} />
    </div>
  );
}
