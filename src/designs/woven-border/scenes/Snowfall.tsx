/**
 * Gently falling snow, used on the envelope cover and the Hkakabo Razi scenes.
 * It fills its parent (which must be positioned) and falls `height` (any CSS
 * length, e.g. "100vh"). The animation is .pz-snow in src/app/globals.css;
 * people who ask their phone for less motion see no snow.
 */

export type SnowSettings = { count: number; minSize: number; maxSize: number; minSeconds: number; maxSeconds: number };

export const DEFAULT_SNOW: SnowSettings = { count: 42, minSize: 2, maxSize: 5.5, minSeconds: 9, maxSeconds: 19 };

/* A fixed pseudo-random sequence, so the server and the browser draw the same flakes. */
export function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

function makeFlakes(snow: SnowSettings, seed: number) {
  const r = seeded(seed);
  return Array.from({ length: snow.count }, () => {
    const size = snow.minSize + r() * (snow.maxSize - snow.minSize);
    const seconds = snow.minSeconds + r() * (snow.maxSeconds - snow.minSeconds);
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
}

export function Snowfall({ height, snow = DEFAULT_SNOW, seed = 99, className = "" }: { height: string; snow?: SnowSettings; seed?: number; className?: string }) {
  const flakes = makeFlakes(snow, seed);
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} style={{ ["--pz-h" as string]: height }}>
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
