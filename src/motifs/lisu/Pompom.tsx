import type { MotifProps } from "../types";
import { C } from "../types";

/** Drawn inside an SVG: one woollen pompom centred on (x, y): a ring of soft tufts round a ball, lit from the top left. */
export function PompomBall({ x, y, r, color }: { x: number; y: number; r: number; color: string }) {
  return (
    <g>
      {Array.from({ length: 16 }, (_, i) => {
        const a = (i / 16) * Math.PI * 2;
        return <circle key={i} cx={+(x + Math.cos(a) * r * 0.74).toFixed(2)} cy={+(y + Math.sin(a) * r * 0.74).toFixed(2)} r={r * 0.36} fill={color} />;
      })}
      <circle cx={x} cy={y} r={r * 0.86} fill={color} />
      <circle cx={x + r * 0.12} cy={y + r * 0.18} r={r * 0.9} fill="#000" opacity=".1" />
      <circle cx={x - r * 0.1} cy={y - r * 0.12} r={r * 0.62} fill={color} />
      <circle cx={x - r * 0.32} cy={y - r * 0.34} r={r * 0.26} fill="#fff" opacity=".4" />
    </g>
  );
}

/** One pompom. */
export function Pompom({ className, title, color = C.accent }: MotifProps & { color?: string }) {
  return (
    <svg viewBox="0 0 30 30" className={className} role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <PompomBall x={15} y={15} r={10.5} color={color} />
    </svg>
  );
}

/**
 * A garland of pompoms hanging from a sagging cord, like those on the Lisu
 * headdress and bags. Colours repeat in order.
 */
export function PompomGarland({
  className,
  title,
  count = 9,
  colors = [C.accent, "#ffffff", C.gold, C.stripe(3)],
}: MotifProps & { count?: number; colors?: string[] }) {
  const w = 320;
  const sag = 22;
  return (
    <svg viewBox={`0 0 ${w} 70`} className={className} role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <path d={`M0 6Q${w / 2} ${6 + sag * 2} ${w} 6`} fill="none" stroke={C.metalDeep} strokeWidth="1.4" />
      {Array.from({ length: count }, (_, i) => {
        const t = (i + 0.5) / count;
        const x = +(w * t).toFixed(1);
        const y = +(6 + 4 * sag * t * (1 - t)).toFixed(1);
        const drop = i % 2 ? 16 : 9;
        return (
          <g key={i}>
            <path d={`M${x} ${y}V${y + drop}`} stroke={C.metalDeep} strokeWidth="1" />
            <PompomBall x={x} y={y + drop + 7} r={7} color={colors[i % colors.length]} />
          </g>
        );
      })}
    </svg>
  );
}
