/**
 * Essential's hero background (drawn): Hkakabo Razi above Putao, the Lisu homeland in
 * northern Myanmar. (The painted version, an add-on, is PutaoPainting.tsx.) A soft painted look: snow faces lit from the morning sun,
 * shaded sides, blue ranges fading into mist, forested foothills, falling snow.
 * The names sit over the lower slopes, so everything is kept pale.
 *
 * Easy changes (all below):
 * - PEAK_SPACE: how much of the mountain shows above the names.
 * - COLOURS: each layer's colour; mixed with the theme's paper colour so the
 *   scene suits all three themes. Higher % = stronger.
 * - SNOW: how many flakes, their size and speed.
 * The animations (.pz-snow, .pz-mist) are in src/app/globals.css.
 */

/** Space above the names, where the summit shows. */
export const PEAK_SPACE = "clamp(170px, 34vw, 300px)";
/** The scene's height: the summit space plus the names. */
const SCENE_HEIGHT = `calc(${PEAK_SPACE} + 380px)`;

const mix = (hex: string, pct: number) => `color-mix(in srgb, ${hex} ${pct}%, var(--t-paper))`;
const COLOURS = {
  skyTop: mix("#7d94c2", 42),
  far: mix("#8a9cc0", 30),
  sidePeakShade: mix("#7c8fb8", 34),
  snow: "#fbfdff",
  snowLow: mix("#c9d6ee", 70),
  snowShade: mix("#6d84b4", 40),
  snowShadeLow: mix("#7f93bb", 30),
  rock: mix("#56658a", 38),
  forestFar: mix("#4c6a78", 30),
  forestNear: mix("#3e5c66", 40),
  /** Warm morning light behind the summit (a pale warm white: gold over the blue sky turns grey). */
  sunGlow: "#fff3d6",
};

const SNOW = { count: 46, minSize: 2, maxSize: 5.5, minSeconds: 9, maxSeconds: 19 };

/* A fixed pseudo-random sequence, so the server and the browser draw the same trees and flakes. */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

/** A forested ridge: the ridge line and pine trees along it. */
function forest(ridge: (x: number) => number, seed: number, treeMin: number, treeMax: number, step: number) {
  const r = seeded(seed);
  let d = `M0 ${ridge(0)}`;
  for (let x = 20; x <= 1200; x += 20) d += ` L${x} ${ridge(x).toFixed(1)}`;
  d += " V560 H0 Z";
  let trees = "";
  for (let x = r() * step; x < 1200; x += step * (0.55 + r() * 0.9)) {
    const h = treeMin + r() * (treeMax - treeMin);
    const w = h * (0.2 + r() * 0.08);
    const y = ridge(x) + 3;
    // a pine: three stacked tiers
    trees += `M${(x - w).toFixed(1)} ${y.toFixed(1)} L${x.toFixed(1)} ${(y - h).toFixed(1)} L${(x + w).toFixed(1)} ${y.toFixed(1)} Z `;
    trees += `M${(x - w * 0.8).toFixed(1)} ${(y - h * 0.3).toFixed(1)} L${x.toFixed(1)} ${(y - h * 1.05).toFixed(1)} L${(x + w * 0.8).toFixed(1)} ${(y - h * 0.3).toFixed(1)} Z `;
  }
  return { d, trees };
}

const farForest = forest((x) => 388 + 13 * Math.sin(x / 130) + 7 * Math.sin(x / 53 + 1), 7, 12, 24, 15);
const nearForest = forest((x) => 455 + 15 * Math.sin(x / 170 + 2) + 7 * Math.sin(x / 61), 21, 22, 40, 22);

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
      opacity: (0.55 + r() * 0.4).toFixed(2),
      blur: size > 4.6 ? "1px" : "0px",
    };
  });
})();

export function PutaoDrawing() {
  return (
    <div
      aria-hidden="true"
      className="pz-scene pointer-events-none absolute inset-x-0 top-0 overflow-hidden"
      style={{ height: SCENE_HEIGHT, ["--pz-h" as string]: SCENE_HEIGHT, background: `linear-gradient(to bottom, ${COLOURS.skyTop}, var(--t-paper) 62%)` }}
    >
      <svg viewBox="0 0 1200 560" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full">
        <defs>
          <radialGradient id="pz-glow">
            <stop offset="0" style={{ stopColor: COLOURS.sunGlow, stopOpacity: 0.85 }} />
            <stop offset="0.45" style={{ stopColor: COLOURS.sunGlow, stopOpacity: 0.35 }} />
            <stop offset="1" style={{ stopColor: COLOURS.sunGlow, stopOpacity: 0 }} />
          </radialGradient>
          <linearGradient id="pz-lit" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" style={{ stopColor: COLOURS.snow }} />
            <stop offset="0.75" style={{ stopColor: COLOURS.snowLow }} />
          </linearGradient>
          <linearGradient id="pz-shade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" style={{ stopColor: COLOURS.snowShade }} />
            <stop offset="0.8" style={{ stopColor: COLOURS.snowShadeLow }} />
          </linearGradient>
          <filter id="pz-blur" x="-20%" y="-50%" width="140%" height="200%">
            <feGaussianBlur stdDeviation="16" />
          </filter>
        </defs>

        {/* morning light behind the summit */}
        <circle cx="470" cy="70" r="230" fill="url(#pz-glow)" />

        {/* far ranges in the haze */}
        <path
          d="M0 300 L70 268 L120 282 L190 240 L250 262 L330 230 L400 258 L470 236 L540 262 L700 250 L780 226 L850 250 L930 218 L1010 246 L1080 232 L1140 254 L1200 240 V560 H0 Z"
          style={{ fill: COLOURS.far }}
        />

        {/* side peaks */}
        <path d="M120 330 L215 205 L262 168 L300 196 L355 240 L420 300 L420 560 H120 Z" style={{ fill: "url(#pz-lit)" }} opacity="0.75" />
        <path d="M262 168 L300 196 L355 240 L420 300 L420 560 L282 560 L292 300 L270 230 Z" style={{ fill: COLOURS.sidePeakShade }} opacity="0.7" />
        <path d="M800 320 L880 215 L950 150 L1000 190 L1060 230 L1140 300 L1140 560 H800 Z" style={{ fill: "url(#pz-lit)" }} opacity="0.75" />
        <path d="M950 150 L1000 190 L1060 230 L1140 300 L1140 560 L960 560 L968 300 L944 220 Z" style={{ fill: COLOURS.sidePeakShade }} opacity="0.7" />

        {/* Hkakabo Razi: lit west face and shaded east face, split by the summit ridge */}
        <path
          d="M0 330 L150 305 L230 292 L290 264 L340 240 L390 202 L430 190 L470 160 L505 118 L530 121 L560 95 L600 58 L612 120 L598 170 L620 230 L605 290 L615 560 H0 Z"
          style={{ fill: "url(#pz-lit)" }}
        />
        <path
          d="M600 58 L626 84 L660 104 L690 140 L722 150 L760 185 L800 196 L850 230 L900 250 L980 270 L1080 286 L1200 302 V560 H615 L605 290 L620 230 L598 170 L612 120 Z"
          style={{ fill: "url(#pz-shade)" }}
        />
        {/* shaded gullies on the lit face, lit ribs on the shaded face */}
        <g style={{ fill: COLOURS.snowShade }} opacity="0.45">
          <path d="M505 118 L470 160 L480 218 L462 280 L492 230 L498 170 Z" />
          <path d="M430 190 L390 202 L402 250 L384 300 L414 262 L420 220 Z" />
          <path d="M560 95 L548 150 L560 210 L540 280 L572 220 L566 150 Z" />
        </g>
        <g style={{ fill: COLOURS.snow }} opacity="0.5">
          <path d="M690 140 L702 196 L684 262 L712 214 L716 170 Z" />
          <path d="M800 196 L806 240 L792 290 L820 250 L822 214 Z" />
        </g>
        <g fill="none" style={{ stroke: COLOURS.snowShade }} strokeWidth="1" opacity="0.16" strokeLinecap="round">
          <path d="M585 110 L575 160 L582 210" />
          <path d="M525 140 L515 190 L520 240" />
          <path d="M640 120 L650 170 L640 220" />
          <path d="M740 175 L748 220" />
        </g>

        {/* rock below the snow line */}
        <path
          d="M150 360 L210 330 L250 342 L300 318 L350 336 L410 312 L460 330 L520 306 L580 326 L640 300 L700 322 L760 304 L820 326 L880 310 L940 332 L1000 316 L1060 338 L1120 324 V560 H150 Z"
          style={{ fill: COLOURS.rock }}
          opacity="0.55"
        />

        {/* drifting mist, then forested foothills */}
        <g className="pz-mist" filter="url(#pz-blur)" fill="white">
          <ellipse cx="300" cy="350" rx="260" ry="30" opacity="0.8" />
          <ellipse cx="820" cy="340" rx="300" ry="32" opacity="0.75" />
        </g>
        <path d={farForest.d} style={{ fill: COLOURS.forestFar }} />
        <path d={farForest.trees} style={{ fill: COLOURS.forestFar }} />
        <g className="pz-mist pz-mist-slow" filter="url(#pz-blur)" fill="white">
          <ellipse cx="600" cy="430" rx="420" ry="34" opacity="0.7" />
        </g>
        <path d={nearForest.d} style={{ fill: COLOURS.forestNear }} />
        <path d={nearForest.trees} style={{ fill: COLOURS.forestNear }} />
      </svg>

      {/* falling snow */}
      {flakes.map((f, i) => (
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
