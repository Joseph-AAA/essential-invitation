import type { MotifProps } from "../types";
import { C } from "../types";

/** Shared silver shine. Every motif that uses #lisu-silver draws this same gradient. */
function SilverDefs() {
  return (
    <defs>
      <radialGradient id="lisu-silver" cx="35%" cy="30%" r="75%">
        <stop offset="0" stopColor="#fff" />
        <stop offset=".45" stopColor={C.metal} />
        <stop offset="1" stopColor={C.metalDeep} />
      </radialGradient>
    </defs>
  );
}

/** Drawn inside an SVG: one silver disc like those on the Lisu vest, centred on (x, y). */
function Disc({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="url(#lisu-silver)" stroke={C.metalDeep} strokeWidth={r * 0.05} />
      <circle cx={x} cy={y} r={r * 0.72} fill="none" stroke={C.metalDeep} strokeWidth={r * 0.05} opacity=".8" />
      {Array.from({ length: 10 }, (_, i) => {
        const a = (i / 10) * Math.PI * 2;
        return <circle key={i} cx={+(x + Math.cos(a) * r * 0.58).toFixed(2)} cy={+(y + Math.sin(a) * r * 0.58).toFixed(2)} r={r * 0.07} fill={C.metalDeep} />;
      })}
      <circle cx={x} cy={y} r={r * 0.3} fill="url(#lisu-silver)" stroke={C.metalDeep} strokeWidth={r * 0.05} />
    </g>
  );
}

/** A single silver vest disc. */
export function SilverDisc({ className, title }: MotifProps) {
  return (
    <svg viewBox="0 0 40 40" className={className} role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <SilverDefs />
      <Disc x={20} y={20} r={18.5} />
    </svg>
  );
}

/** A row of silver discs with small beads between, like the trim of the Lisu vest. */
export function SilverDiscRow({ className, title, count = 7 }: MotifProps & { count?: number }) {
  const step = 30;
  const w = count * step;
  return (
    <svg viewBox={`0 0 ${w} 28`} className={className} role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <SilverDefs />
      <path d={`M0 14H${w}`} stroke={C.metalDeep} strokeWidth=".8" />
      {Array.from({ length: count }, (_, i) => (
        <g key={i}>
          <Disc x={i * step + 15} y={14} r={10.5} />
          {i < count - 1 && <circle cx={i * step + 30} cy="14" r="2.6" fill={i % 2 ? C.accent : "url(#lisu-silver)"} />}
        </g>
      ))}
    </svg>
  );
}
