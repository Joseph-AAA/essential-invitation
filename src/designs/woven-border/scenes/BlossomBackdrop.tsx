import { seeded } from "./Snowfall";

/**
 * Spring touches behind the sections of the Classic couple design (the drawn Lisu couple):
 * - BlossomBranch: a blossom branch reaching in from the top left or top right, swaying gently.
 * - Petals: pink petals falling and turning, down to the bottom of the section.
 *
 * The section must be `relative isolate overflow-hidden`: branches are drawn at -z-10, above the
 * section's background but below its content. The petals fall in front and never take taps.
 *
 * Easy changes: BRANCH_WIDTH, PETALS. The branch images are drawn by scripts/draw-blossom-branch.mjs.
 */

const IMAGES = { left: "/scenes/blossom-branch.webp", right: "/scenes/blossom-branch-right.webp" };

/** How wide a branch is: over half the screen on phones, up to 460px. */
const BRANCH_WIDTH = "w-[min(58vw,460px)]";

/** The falling petals: how many, their size in px, and how many seconds each takes to fall. */
const PETALS = { count: 14, minSize: 8, maxSize: 14, minSeconds: 10, maxSeconds: 19, colours: ["#f4b3c1", "#f9ccd5", "#ee9fb1"] };

export function BlossomBranch({ side }: { side: "left" | "right" }) {
  return (
    <img
      src={IMAGES[side]}
      alt=""
      aria-hidden="true"
      loading="lazy"
      className={`fb-branch ${side === "left" ? "-left-[3%] origin-[0_20%]" : "-right-[3%] origin-[100%_20%]"} pointer-events-none absolute top-2 -z-10 aspect-[1200/640] h-auto ${BRANCH_WIDTH}`}
    />
  );
}

/**
 * Petals falling the full height of the section (100cqh). With `side` they come from under that
 * branch; without it they fall across the whole width. People who ask for less motion see none.
 */
export function Petals({ side, seed = 3, count = PETALS.count }: { side?: "left" | "right"; seed?: number; count?: number }) {
  const r = seeded(seed);
  const petals = Array.from({ length: count }, () => {
    const size = PETALS.minSize + r() * (PETALS.maxSize - PETALS.minSize);
    const seconds = PETALS.minSeconds + r() * (PETALS.maxSeconds - PETALS.minSeconds);
    return {
      left: `${(r() * 100).toFixed(2)}%`,
      size: size.toFixed(1),
      seconds: seconds.toFixed(1),
      delay: (-r() * seconds).toFixed(1),
      drift: `${Math.round(20 + r() * 50) * (r() > 0.5 ? 1 : -1)}px`,
      turn: `${Math.round(200 + r() * 340)}deg`,
      colour: PETALS.colours[Math.floor(r() * PETALS.colours.length)],
    };
  });
  const place = side ? `top-12 ${side === "left" ? "left-0" : "right-0"} ${BRANCH_WIDTH}` : "inset-x-0 top-0";
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute bottom-0 z-[1] overflow-hidden [container-type:size] ${place}`}>
      {petals.map((p, i) => (
        <span
          key={i}
          className="fb-petal"
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size}px`,
            background: p.colour,
            animationDuration: `${p.seconds}s`,
            animationDelay: `${p.delay}s`,
            ["--fb-drift" as string]: p.drift,
            ["--fb-turn" as string]: p.turn,
          }}
        />
      ))}
    </div>
  );
}
