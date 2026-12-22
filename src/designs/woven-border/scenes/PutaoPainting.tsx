/**
 * The painted hero background (an add-on: +RM 50 on Essential; set
 * `paintedHero: true` in the couple's file): a painting of Hkakabo Razi above a Lisu village
 * near Putao, northern Myanmar, with drifting mist and falling snow on top.
 * The names sit over the lower part, so a soft veil of the page colour keeps
 * them readable, and the scene fades into the page at the bottom.
 *
 * Easy changes (all below):
 * - IMAGE: the paintings (files in public/scenes/; full-size originals in
 *   design-sources/): a wide one for tablets and computers, a tall one for phones.
 *   FOCUS: which part of each stays in view when it is cropped.
 * - PEAK_SPACE: how much of the mountain shows above the names.
 * - VEIL: how strongly the page colour lightens the painting behind the names.
 * - SNOW: falling snow on/off, how many flakes, their size and speed.
 * The animations (.pz-snow, .pz-mist) are in src/app/globals.css.
 */

const IMAGE = {
  wide: { small: "/scenes/putao-hkakabo-razi-960.webp", large: "/scenes/putao-hkakabo-razi-1536.webp" },
  tall: { small: "/scenes/putao-hkakabo-razi-portrait-640.webp", large: "/scenes/putao-hkakabo-razi-portrait-1024.webp" },
  /** Below this width (phones) the tall painting is used. */
  phoneMax: 767,
};
/** Which part stays in view when cropped (x% y%). */
const FOCUS = { wide: "46% 30%", tall: "50% 0%" };

/** Space above the names, where the summit shows. */
export const PEAK_SPACE = "clamp(190px, 38vw, 320px)";
/** The scene's height: the summit space plus the names. */
const SCENE_HEIGHT = `calc(${PEAK_SPACE} + 380px)`;

/** 0–100: how much of the page colour lies over the painting behind the names. */
const VEIL = 45;

const SNOW = { on: true, count: 42, minSize: 2, maxSize: 5.5, minSeconds: 9, maxSeconds: 19 };

/* A fixed pseudo-random sequence, so the server and the browser draw the same flakes. */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

const flakes = (() => {
  const r = seeded(99);
  return Array.from({ length: SNOW.count }, () => {
    const size = SNOW.minSize + r() * (SNOW.maxSize - SNOW.minSize);
    const seconds = SNOW.minSeconds + r() * (SNOW.maxSeconds - SNOW.minSeconds);
    return {
      left: `${(r() * 100).toFixed(2)}%`,
      size: size.toFixed(1),
      seconds: seconds.toFixed(1),
      delay: (-r() * seconds).toFixed(1),
      drift: `${Math.round(15 + r() * 45) * (r() > 0.5 ? 1 : -1)}px`,
      opacity: (0.6 + r() * 0.35).toFixed(2),
      blur: size > 4.6 ? "1px" : "0px",
    };
  });
})();

/** `height` and `veil` are set differently by the Classic couple scene (PutaoCoupleScene.tsx). */
export function PutaoPainting({ height = SCENE_HEIGHT, veil: veilPct = VEIL }: { height?: string; veil?: number } = {}) {
  const veil = `color-mix(in srgb, var(--t-paper) ${veilPct}%, transparent)`;
  return (
    <div aria-hidden="true" className="pz-scene pz-painted pointer-events-none absolute inset-x-0 top-0 overflow-hidden" style={{ height, ["--pz-h" as string]: height }}>
      {/* phones get the tall painting, wider screens the wide one */}
      <picture>
        <source media={`(max-width: ${IMAGE.phoneMax}px)`} srcSet={`${IMAGE.tall.small} 640w, ${IMAGE.tall.large} 1024w`} sizes="100vw" />
        {/* eslint-disable-next-line @next/next/no-img-element -- a plain background picture */}
        <img
          src={IMAGE.wide.large}
          srcSet={`${IMAGE.wide.small} 960w, ${IMAGE.wide.large} 1536w`}
          sizes="1040px"
          alt=""
          fetchPriority="high"
          className="pz-image absolute inset-0 h-full w-full object-cover"
          style={{ ["--pz-focus-wide" as string]: FOCUS.wide, ["--pz-focus-tall" as string]: FOCUS.tall }}
        />
      </picture>

      {/* the page colour behind the names, clear over the summit */}
      <div className={`absolute inset-0 ${veilPct ? "" : "hidden"}`} style={{ background: `linear-gradient(to bottom, transparent 0%, transparent 30%, ${veil} 52%, ${veil} 100%)` }} />

      {/* mist drifting across the valley */}
      <div className="pz-mist absolute inset-x-[-10%] top-[48%] h-[22%] rounded-[50%] bg-white/45 blur-2xl" />
      <div className="pz-mist pz-mist-slow absolute inset-x-[-10%] top-[66%] h-[18%] rounded-[50%] bg-white/40 blur-2xl" />

      {/* falling snow */}
      {SNOW.on &&
        flakes.map((f, i) => (
          <span
            key={i}
            className="pz-snow"
            style={{
              left: f.left,
              width: `${f.size}px`,
              height: `${f.size}px`,
              opacity: f.opacity,
              filter: `blur(${f.blur})`,
              animationDuration: `${f.seconds}s`,
              animationDelay: `${f.delay}s`,
              ["--pz-drift" as string]: f.drift,
            }}
          />
        ))}
    </div>
  );
}
