import { DEFAULT_SNOW, Snowfall, seeded } from "./Snowfall";

/**
 * Winter touches behind the sections of Classic "Hkakabo Razi":
 * - MountainBand: the snowy peaks cut from the hero painting
 *   (design-sources/putao-hkakabo-razi-original.png), across the bottom of a section.
 * - PineBranch: a snowy pine branch reaching in from the top left or top right, swaying gently.
 * - BranchSnow: snow falling from under a branch down to the bottom of its section.
 *
 * The section must be `relative isolate overflow-hidden`: mountains and branches are drawn at
 * -z-10, above the section's background but below its content. The snow falls in front.
 *
 * Easy changes: the image files (public/scenes/), BRANCH_WIDTH, BRANCH_SNOW.
 */

const IMAGES = {
  peaks: "/scenes/forest-peaks.webp",
  branch: { left: "/scenes/pine-branch.webp", right: "/scenes/pine-branch-right.webp" },
};

/** How wide a branch is: about half the screen on phones, up to 440px. */
const BRANCH_WIDTH = "w-[min(52vw,440px)]";

/** The snow under a branch: fewer, smaller flakes than the hero's. */
const BRANCH_SNOW = { ...DEFAULT_SNOW, count: 16, maxSize: 4.5, minSeconds: 10, maxSeconds: 20 };

/**
 * Only the snowy peaks, across the whole width of the section (behind the verse and the RSVP).
 * One range on phones; two side by side on wider screens (the second mirrored), so the
 * mountains keep a gentle size instead of growing huge.
 */
export function MountainBand({ className = "" }: { className?: string }) {
  const mask = "linear-gradient(to top, rgb(0 0 0 / 0.3), #000 22%, #000 55%, transparent)";
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 bottom-0 -z-10 flex items-end justify-center opacity-60 ${className}`}
      style={{ maskImage: mask, WebkitMaskImage: mask }}
    >
      <img src={IMAGES.peaks} alt="" loading="lazy" className="aspect-[606/177] w-full md:w-[53%]" />
      <img src={IMAGES.peaks} alt="" loading="lazy" className="-ml-[6%] hidden aspect-[606/177] w-[53%] -scale-x-100 md:block" />
      {/* mist along the foot of the mountains */}
      <div className="absolute inset-x-0 bottom-0 h-[45%] bg-[linear-gradient(to_bottom,transparent,color-mix(in_srgb,var(--t-paper)_80%,transparent))]" />
    </div>
  );
}

/**
 * A snowy pine branch with cones reaching in from the top left ("Our moments") or the top
 * right ("The wedding day"). It sways very gently from where it enters (.fb-branch in
 * src/app/globals.css; still for people who ask for less motion).
 */
export function PineBranch({ side = "left", className = "" }: { side?: "left" | "right"; className?: string }) {
  const left = side === "left";
  return (
    <img
      src={IMAGES.branch[side]}
      alt=""
      aria-hidden="true"
      loading="lazy"
      className={`fb-branch ${left ? "-left-[3%] origin-[0_20%]" : "-right-[3%] origin-[100%_20%]"} pointer-events-none absolute top-2 -z-10 h-auto ${left ? "aspect-[600/403]" : "aspect-[600/400]"} ${BRANCH_WIDTH} opacity-90 ${className}`}
    />
  );
}

/**
 * Snow drifting down from under a branch to the bottom of the section. The box starts a little
 * below the top of the branch and is as wide as it; the flakes fall its full height (100cqh).
 * People who ask for less motion see no snow (.pz-snow in globals.css).
 */
export function BranchSnow({ side = "left", seed = 3 }: { side?: "left" | "right"; seed?: number }) {
  return (
    <div aria-hidden="true" className={`fb-snow pointer-events-none absolute bottom-0 top-12 z-[1] [container-type:size] ${side === "left" ? "left-0" : "right-0"} ${BRANCH_WIDTH}`}>
      <Snowfall height="100cqh" snow={BRANCH_SNOW} seed={seed} />
    </div>
  );
}

/**
 * A small group of pines on a grassy knoll, its foot cut straight so it stands on the section's
 * bottom edge (Venue). Where it stands is given by `className`: on phones behind the
 * "Open in Waze" button, on wider screens at the right edge (see Venue in WovenBorder.tsx).
 * The trees sway gently from their base (.fb-trees in globals.css).
 */
export function CornerTrees({ className = "" }: { className?: string }) {
  return (
    <img
      src="/scenes/venue-trees.webp"
      alt=""
      aria-hidden="true"
      loading="lazy"
      className={`fb-trees pointer-events-none absolute -z-10 aspect-[560/323] h-auto max-w-none ${className}`}
    />
  );
}

/* ---------- leaves and flowers around the RSVP form (also on the Classic couple design) ---------- */

const PETAL = "#fffdf8";
const PETAL_EDGE = "#e6dccb";
const CENTRE = "#e3ac2e";
const LEAF = "#6f9e5c";
const LEAF_DARK = "#5f8f4e";

/** A white five-petal flower with a gold centre, like the ones in the basket. */
function Flower({ size }: { size: number }) {
  return (
    <svg viewBox="-10 -10 20 20" width={size} height={size}>
      {[0, 72, 144, 216, 288].map((r) => (
        <ellipse key={r} cx="0" cy="-4.6" rx="3" ry="4.6" fill={PETAL} stroke={PETAL_EDGE} strokeWidth=".5" transform={`rotate(${r})`} />
      ))}
      <circle r="2.4" fill={CENTRE} />
    </svg>
  );
}

/** A single leaf with its middle vein. */
function Leaf({ size, dark }: { size: number; dark?: boolean }) {
  return (
    <svg viewBox="0 0 24 12" width={size} height={size / 2}>
      <path d="M1 6C6 -1 17 -1 23 6C17 13 6 13 1 6Z" fill={dark ? LEAF_DARK : LEAF} />
      <path d="M2 6H21" stroke="#fff" strokeOpacity=".35" strokeWidth=".8" />
    </svg>
  );
}

/** A little sprig: a curved stem, two leaves and a flower at the tip. */
function Sprig({ size }: { size: number }) {
  return (
    <svg viewBox="0 0 30 30" width={size} height={size}>
      <path d="M4 28Q12 18 22 8" fill="none" stroke={LEAF_DARK} strokeWidth="1.4" strokeLinecap="round" />
      <ellipse cx="10" cy="19" rx="5" ry="2.2" fill={LEAF} transform="rotate(-70 10 19)" />
      <ellipse cx="16" cy="15" rx="5" ry="2.2" fill={LEAF_DARK} transform="rotate(10 16 15)" />
      <g transform="translate(23 7) scale(.55)">
        {[0, 72, 144, 216, 288].map((r) => (
          <ellipse key={r} cx="0" cy="-4.6" rx="3" ry="4.6" fill={PETAL} stroke={PETAL_EDGE} strokeWidth=".6" transform={`rotate(${r})`} />
        ))}
        <circle r="2.4" fill={CENTRE} />
      </g>
    </svg>
  );
}

/**
 * Leaves and flowers scattered around the edges of the RSVP form, resting on its border.
 * Place inside a `relative` box around the form; they are drawn in front of the card (fully
 * visible; they never take taps) and drift gently (.fb-bloom in globals.css; still for people who ask for less motion).
 */
export function Blooms({ count = 14, seed = 5 }: { count?: number; seed?: number }) {
  const r = seeded(seed);
  const items = Array.from({ length: count }, (_, i) => {
    // Walk round the card: left edge, right edge, then the corners; each item sits just outside the edge.
    const spot = i % 4;
    const along = 4 + r() * 92;
    const out = -7 + r() * 6; // % beyond the edge: mostly outside, so they never cover a field
    const pos =
      spot === 0 ? { left: `${out}%`, top: `${along}%` }
      : spot === 1 ? { right: `${out}%`, top: `${along}%` }
      : spot === 2 ? { top: `${-2 + r() * 3}%`, left: `${r() < 0.5 ? 2 + r() * 14 : 84 + r() * 14}%` }
      : { bottom: `${-2 + r() * 3}%`, left: `${r() < 0.5 ? 2 + r() * 14 : 84 + r() * 14}%` };
    const kind = r();
    const size = 18 + r() * 18;
    return { pos, kind, size, rot: Math.round(r() * 360), delay: (-r() * 6).toFixed(1), seconds: (5 + r() * 4).toFixed(1) };
  });
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1]">
      {items.map((it, i) => (
        <span key={i} className="fb-bloom absolute" style={{ ...it.pos, ["--fb-rot" as string]: `${it.rot}deg`, animationDelay: `${it.delay}s`, animationDuration: `${it.seconds}s` }}>
          {it.kind < 0.4 ? <Flower size={it.size} /> : it.kind < 0.75 ? <Leaf size={it.size + 6} dark={it.kind > 0.6} /> : <Sprig size={it.size + 8} />}
        </span>
      ))}
    </div>
  );
}
