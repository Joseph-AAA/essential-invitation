import { DEFAULT_SNOW, Snowfall } from "./Snowfall";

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
