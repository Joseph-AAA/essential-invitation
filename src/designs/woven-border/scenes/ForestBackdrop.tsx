import { seeded } from "./Snowfall";

/**
 * Soft forest and mountain shades behind a section's content (Classic "Hkakabo Razi").
 * Drawn to look natural: jagged rocky ridges with snowy tops, three layers that grow paler
 * with distance and mist between them, and spruces with uneven branches in front.
 * Sits at the bottom of the section on one side and fades out towards the top and the middle,
 * so the theme's background still shows and the text stays easy to read.
 *
 * The section must be `relative isolate`: the scene is drawn at -z-10, above the section's
 * background but below its content. Each `seed` draws a different landscape, fixed, so the
 * server and the browser draw the same picture.
 *
 * Easy changes: the colours (C) below; each section's `side` and `seed` are in WovenBorder.tsx.
 */

const W = 600;
const H = 280;

/** A colour mixed into the theme's paper colour, so the scene stays soft in all three Lisu themes. */
const mix = (hex: string, pct: number) => `color-mix(in srgb, ${hex} ${pct}%, var(--t-paper))`;
const C = {
  snow: mix("#ffffff", 70),
  farRock: mix("#6d8796", 30),
  midRock: mix("#5f7d80", 36),
  hill: mix("#5b8460", 40),
  farTrees: mix("#56805c", 40),
  midTrees: mix("#3f6c4a", 50),
  nearTrees: mix("#264f35", 60),
  mist: "var(--t-paper)",
};

type R = () => number;

/** A jagged ridge line by midpoint displacement: big shapes first, then smaller and smaller rocks. */
function ridgeLine(r: R, left: number, right: number, rough: number, depth = 7) {
  let pts: [number, number][] = [
    [0, left],
    [W, right],
  ];
  let amp = rough;
  for (let d = 0; d < depth; d++) {
    const next: [number, number][] = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const [x1, y1] = pts[i];
      const [x2, y2] = pts[i + 1];
      next.push([x1, y1], [(x1 + x2) / 2, (y1 + y2) / 2 + (r() - 0.5) * amp]);
    }
    next.push(pts[pts.length - 1]);
    pts = next;
    amp *= 0.55;
  }
  return pts;
}

/** Peaks: a few sharp summits added to a ridge line. */
function withPeaks(r: R, pts: [number, number][], peaks: number, height: number) {
  const tops = Array.from({ length: peaks }, (_, i) => ({ x: ((i + 0.2 + r() * 0.6) / peaks) * W, h: height * (0.6 + r() * 0.4), w: 60 + r() * 70 }));
  return pts.map(([x, y]) => {
    let lift = 0;
    for (const t of tops) lift = Math.max(lift, t.h * Math.max(0, 1 - Math.abs(x - t.x) / t.w) ** 1.3);
    return [x, y - lift] as [number, number];
  });
}

const closed = (pts: [number, number][]) => `M0,${H} L${pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" L")} L${W},${H} Z`;

/**
 * One spruce standing at (x, ground): a thin trunk and a jagged crown, its branches
 * sticking out unevenly on each side, wider towards the bottom, with a slight lean.
 */
function spruce(r: R, x: number, ground: number, h: number) {
  const w = h * (0.3 + r() * 0.12);
  const lean = (r() - 0.5) * h * 0.06;
  const top: [number, number] = [x + lean, ground - h];
  const tiers = 7 + Math.floor(r() * 5);
  const side = (dir: 1 | -1) => {
    const pts: [number, number][] = [];
    for (let i = 1; i <= tiers; i++) {
      const f = i / tiers; // 0 at the top, 1 at the bottom of the crown
      const y = ground - h + f * h * 0.9;
      const reach = w * (0.15 + 0.85 * f ** 0.9) * (0.75 + r() * 0.5);
      const cx = x + lean * (1 - f);
      pts.push([cx + dir * reach, y + h * 0.02], [cx + dir * reach * (0.35 + r() * 0.2), y - h * 0.015]);
    }
    return pts;
  };
  const right = side(1);
  const left = side(-1).reverse();
  const trunk = h * 0.025 + 0.6;
  const pts: [number, number][] = [top, ...right, [x + trunk, ground - h * 0.1], [x + trunk, ground], [x - trunk, ground], [x - trunk, ground - h * 0.1], ...left];
  return `M${pts.map(([a, b]) => `${a.toFixed(1)},${b.toFixed(1)}`).join(" L")} Z`;
}

/** A row of spruces, thick at the outer edge (x = 0) and thinning towards the middle. */
function forest(r: R, ground: number, minH: number, maxH: number, count: number) {
  return Array.from({ length: count }, () => {
    const x = W * r() ** 1.7;
    const h = (minH + r() * (maxH - minH)) * (1 - (x / W) * 0.4);
    return spruce(r, x, ground + r() * 10, h);
  }).join(" ");
}

function scene(seed: number) {
  const r = seeded(seed);
  return {
    far: closed(withPeaks(r, ridgeLine(r, 175, 195, 60), 3, 120)),
    mid: closed(withPeaks(r, ridgeLine(r, 215, 205, 45), 2, 55)),
    hill: closed(ridgeLine(r, 245, 240, 25, 6)),
    farTrees: forest(r, 246, 22, 38, 26),
    midTrees: forest(r, 262, 40, 70, 16),
    nearTrees: forest(r, 284, 70, 130, 8),
  };
}

export function ForestBackdrop({ side = "left", seed = 7, className = "" }: { side?: "left" | "right"; seed?: number; className?: string }) {
  const s = scene(seed);
  const id = `fb${seed}`;
  // Fade out upwards and towards the middle of the section, with a little ground mist at the
  // bottom so the trees don't end on a hard line. (On the right the whole scene, mask included,
  // is mirrored, so "to right" still means towards the middle.)
  const mask = "linear-gradient(to top, rgb(0 0 0 / 0.25), #000 16%, #000 45%, transparent), linear-gradient(to right, #000 40%, transparent)";
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMax meet"
      className={`pointer-events-none absolute bottom-0 -z-10 h-auto w-[min(94%,620px)] ${side === "left" ? "left-0" : "right-0 -scale-x-100"} ${className}`}
      style={{ maskImage: mask, WebkitMaskImage: mask, maskComposite: "intersect", WebkitMaskComposite: "source-in" }}
    >
      <defs>
        {/* snow on the high slopes, fading into rock lower down */}
        <linearGradient id={`${id}-far`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.12" style={{ stopColor: C.snow }} />
          <stop offset="0.3" style={{ stopColor: C.farRock }} />
        </linearGradient>
        <linearGradient id={`${id}-mid`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.4" style={{ stopColor: C.midRock }} />
          <stop offset="0.8" style={{ stopColor: C.hill }} />
        </linearGradient>
        {/* mist lying in the valleys between the layers */}
        <linearGradient id={`${id}-mist`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: C.mist, stopOpacity: 0 }} />
          <stop offset="0.6" style={{ stopColor: C.mist, stopOpacity: 0.75 }} />
          <stop offset="1" style={{ stopColor: C.mist, stopOpacity: 0 }} />
        </linearGradient>
      </defs>
      <path d={s.far} fill={`url(#${id}-far)`} />
      <rect x="0" y="150" width={W} height="70" fill={`url(#${id}-mist)`} />
      <path d={s.mid} fill={`url(#${id}-mid)`} />
      <rect x="0" y="195" width={W} height="55" fill={`url(#${id}-mist)`} />
      <path d={s.hill} fill={C.hill} />
      <path d={s.farTrees} fill={C.farTrees} />
      <path d={s.midTrees} fill={C.midTrees} />
      <path d={s.nearTrees} fill={C.nearTrees} />
    </svg>
  );
}
