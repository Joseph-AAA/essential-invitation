import { seeded } from "./Snowfall";

/**
 * Pine trees and snowy mountains behind a section's content (Classic "Hkakabo Razi"),
 * cut out of the hero painting itself (design-sources/putao-hkakabo-razi-original.png),
 * so they match it: the snowy peaks at the back, mist below them, and the pine cluster
 * in front. The pines are mirrored so the painting's
 * cut edge sits at the outer edge of the section and their soft side faces the middle.
 * Sits at the bottom of the section on one side and fades out towards the top and the middle,
 * so the theme's background still shows and the text stays easy to read.
 *
 * The section must be `relative isolate`: the scene is drawn at -z-10, above the section's
 * background but below its content. Each `seed` moves, sizes and mirrors the pieces a little
 * differently, so the sections don't all look the same.
 *
 * Easy changes: IMAGES (files in public/scenes/); each section's `side` and `seed` are in WovenBorder.tsx.
 */

const IMAGES = { peaks: "/scenes/forest-peaks.webp", pines: "/scenes/forest-pines.webp" };

export function ForestBackdrop({ side = "left", seed = 7, className = "" }: { side?: "left" | "right"; seed?: number; className?: string }) {
  const r = seeded(seed);
  const peaks = { left: 8 + r() * 14, bottom: 26 + r() * 8, width: 80 + r() * 14, flip: r() > 0.5 };
  const front = { left: -4 + r() * 4, height: 84 + r() * 12 };
  // Fade out upwards and towards the middle of the section, with a little ground mist at the
  // bottom so the trees don't end on a hard line. (On the right the whole scene, mask included,
  // is mirrored, so "to right" still means towards the middle.)
  const mask = "linear-gradient(to top, rgb(0 0 0 / 0.3), #000 16%, #000 55%, transparent), linear-gradient(to right, #000 35%, transparent 85%)";
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute bottom-0 -z-10 aspect-[600/270] w-[min(82%,520px)] ${side === "left" ? "left-0" : "right-0 -scale-x-100"} ${className}`}
      style={{ maskImage: mask, WebkitMaskImage: mask, maskComposite: "intersect", WebkitMaskComposite: "source-in" }}
    >
      <img
        src={IMAGES.peaks}
        alt=""
        loading="lazy"
        className={`absolute h-auto opacity-60 ${peaks.flip ? "-scale-x-100" : ""}`}
        style={{ left: `${peaks.left}%`, bottom: `${peaks.bottom}%`, width: `${peaks.width}%` }}
      />
      {/* mist lying below the peaks */}
      <div className="absolute inset-x-0 bottom-[14%] h-[34%] bg-[linear-gradient(to_bottom,transparent,color-mix(in_srgb,var(--t-paper)_85%,transparent)_55%,transparent)]" />
      <img src={IMAGES.pines} alt="" loading="lazy" className="absolute -bottom-[4%] aspect-[406/485] w-auto -scale-x-100 opacity-90" style={{ left: `${front.left}%`, height: `${front.height}%` }} />
    </div>
  );
}

/**
 * Only the pine cluster, whole and pale, standing at one edge of the section (used in
 * "The wedding day", beside the couple). The painting's cut edge sits against the section's
 * edge. Same -z-10 rule as above.
 */
export function PineCluster({ side = "right", className = "" }: { side?: "left" | "right"; className?: string }) {
  return (
    <img
      src={IMAGES.pines}
      alt=""
      aria-hidden="true"
      loading="lazy"
      className={`pointer-events-none absolute bottom-0 -z-10 aspect-[406/485] h-[clamp(190px,32vw,320px)] w-auto opacity-45 ${side === "right" ? "right-0" : "left-0 -scale-x-100"} ${className}`}
    />
  );
}

/**
 * Only the snowy peaks, across the whole width of the section (used behind the verse).
 * One range on phones; two side by side on wider screens (the second mirrored), so the
 * mountains keep a gentle size instead of growing huge. Same -z-10 rule as above.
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
