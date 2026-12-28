/**
 * Evening hero: small golden lights rising slowly through the dark, and a few stars that twinkle
 * (.wg-ember, .wg-star in globals.css). Hidden for people who ask for less motion.
 * Easy changes: how many (EMBERS, STARS), their size and speed.
 */
const spread = (i: number, step: number) => (i * step) % 100;

const EMBERS = Array.from({ length: 16 }, (_, i) => ({
  left: 4 + spread(i, 61.8) * 0.92,
  size: 2.5 + (i % 4) * 0.9,
  seconds: 11 + (i % 5) * 2.4,
  delay: -i * 2.3,
  drift: (i % 2 ? 1 : -1) * (14 + (i % 3) * 12),
}));
const STARS = Array.from({ length: 14 }, (_, i) => ({ left: 3 + spread(i, 38.2) * 0.94, top: 7 + spread(i, 71) * 0.13, delay: -i * 0.7 }));

export function NightLights() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden [container-type:size]">
      {STARS.map((s, i) => (
        <span key={i} className="wg-star" style={{ left: `${s.left.toFixed(1)}%`, top: `${s.top.toFixed(1)}%`, animationDelay: `${s.delay.toFixed(1)}s` }} />
      ))}
      {EMBERS.map((e, i) => (
        <span
          key={i}
          className="wg-ember"
          style={{ left: `${e.left.toFixed(1)}%`, width: e.size, height: e.size, animationDuration: `${e.seconds}s`, animationDelay: `${e.delay.toFixed(1)}s`, ["--wg-drift" as string]: `${e.drift}px` }}
        />
      ))}
    </div>
  );
}
