import { seeded } from "./Snowfall";

/**
 * Soft green forest and mountain shades behind a section's content (Classic "Hkakabo Razi").
 * Sits at the bottom of the section on one side and fades out towards the top and the middle,
 * so the theme's background still shows and the text stays easy to read.
 *
 * The section must be `relative isolate`: the scene is drawn at -z-10, above the section's
 * background but below its content. Each `seed` draws a different ridge and trees, fixed, so
 * the server and the browser draw the same picture.
 */

const W = 600;
const H = 260;

/* Colours mixed into the theme's paper colour, so the scene stays soft in all three Lisu themes. */
const MOUNTAIN = "color-mix(in srgb, #5d7f8c 26%, var(--t-paper))";
const HILL = "color-mix(in srgb, #5e8a62 34%, var(--t-paper))";
const BACK_TREES = "color-mix(in srgb, #4a7a54 42%, var(--t-paper))";
const FRONT_TREES = "color-mix(in srgb, #2f5c3d 50%, var(--t-paper))";

/** A ridge line across the scene: a few rounded peaks plus small bumps, closed along the bottom. */
function ridge(r: () => number, base: number, height: number, peaks: number) {
  const centres = Array.from({ length: peaks }, (_, i) => ({
    x: ((i + 0.3 + r() * 0.5) / peaks) * W,
    h: height * (0.55 + r() * 0.45),
    w: 70 + r() * 90,
  }));
  const pts: string[] = [];
  for (let x = 0; x <= W; x += 15) {
    let y = base;
    for (const c of centres) y -= c.h * Math.exp(-(((x - c.x) / c.w) ** 2));
    y -= (r() - 0.5) * 5;
    pts.push(`${x},${y.toFixed(1)}`);
  }
  return `M0,${H} L${pts.join(" L")} L${W},${H} Z`;
}

/** One pine: three stacked tiers on a short trunk line, standing on the ground at (x, y). */
function pine(x: number, y: number, h: number) {
  const w = h * 0.5;
  const p = (dx: number, dy: number) => `${(x + dx * w).toFixed(1)},${(y - dy * h).toFixed(1)}`;
  return `M${p(0, 1)} L${p(0.3, 0.66)} L${p(0.17, 0.66)} L${p(0.42, 0.34)} L${p(0.26, 0.34)} L${p(0.5, 0)} L${p(-0.5, 0)} L${p(-0.26, 0.34)} L${p(-0.42, 0.34)} L${p(-0.17, 0.66)} L${p(-0.3, 0.66)} Z`;
}

/** A row of pines, thick at the outer edge (x = 0) and thinning towards the middle. */
function trees(r: () => number, ground: number, minH: number, maxH: number, count: number) {
  return Array.from({ length: count }, () => {
    const x = W * r() ** 1.6;
    const h = (minH + r() * (maxH - minH)) * (1 - (x / W) * 0.45);
    return pine(x, ground + r() * 8, h);
  }).join(" ");
}

function scene(seed: number) {
  const r = seeded(seed);
  return {
    mountain: ridge(r, 205, 150, 3),
    hill: ridge(r, 238, 70, 4),
    backTrees: trees(r, 236, 40, 70, 16),
    frontTrees: trees(r, 256, 55, 100, 12),
  };
}

export function ForestBackdrop({ side = "left", seed = 7, className = "" }: { side?: "left" | "right"; seed?: number; className?: string }) {
  const s = scene(seed);
  // Fade out upwards and towards the middle of the section, with a little ground mist at the
  // bottom so the trees don't end on a hard line. (On the right the whole scene, mask included,
  // is mirrored, so "to right" still means towards the middle.)
  const mask = "linear-gradient(to top, rgb(0 0 0 / 0.25), #000 16%, #000 45%, transparent), linear-gradient(to right, #000 40%, transparent)";
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMax meet"
      className={`pointer-events-none absolute bottom-0 -z-10 h-auto w-[min(92%,600px)] ${side === "left" ? "left-0" : "right-0 -scale-x-100"} ${className}`}
      style={{ maskImage: mask, WebkitMaskImage: mask, maskComposite: "intersect", WebkitMaskComposite: "source-in" }}
    >
      <path d={s.mountain} fill={MOUNTAIN} />
      <path d={s.hill} fill={HILL} />
      <path d={s.backTrees} fill={BACK_TREES} />
      <path d={s.frontTrees} fill={FRONT_TREES} />
    </svg>
  );
}
