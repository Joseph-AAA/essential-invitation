import type { MotifProps } from "../types";
import { C } from "../types";

/**
 * The woven Lisu rattan basket with its red carrying strap and a woven red
 * band, filled with small white flowers for a wedding (flowers={false} for an empty basket).
 */
export function Basket({ className, title, flowers = true }: MotifProps & { flowers?: boolean }) {
  const slats = Array.from({ length: 12 }, (_, i) => 20 + i * 7.3);
  return (
    <svg viewBox="0 0 120 132" className={className} role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <defs>
        <linearGradient id="lisu-basket" x1="0" x2="1">
          <stop offset="0" stopColor={C.rattanDark} />
          <stop offset=".35" stopColor={C.rattan} />
          <stop offset=".7" stopColor={C.rattan} />
          <stop offset="1" stopColor={C.rattanDark} />
        </linearGradient>
        <clipPath id="lisu-basket-clip">
          <path d="M14 44H106L98 118Q60 128 22 118Z" />
        </clipPath>
      </defs>
      {/* strap */}
      <path d="M18 44C16 0 104 0 102 44" fill="none" stroke={C.accent} strokeWidth="4.5" strokeLinecap="round" />
      <path d="M18 44C16 0 104 0 102 44" fill="none" stroke="#000" strokeOpacity=".2" strokeWidth="1" strokeDasharray="3 3" />
      {/* flowers peeking out */}
      {flowers && (
        <g>
          <path d="M40 40q-6-12-14-14M60 38q0-14 4-20M80 40q6-12 14-13" fill="none" stroke="#5f8f4e" strokeWidth="1.6" strokeLinecap="round" />
          <ellipse cx="30" cy="30" rx="6" ry="3" fill="#6f9e5c" transform="rotate(-30 30 30)" />
          <ellipse cx="90" cy="30" rx="6" ry="3" fill="#6f9e5c" transform="rotate(30 90 30)" />
          {[
            [26, 25],
            [46, 33],
            [64, 18],
            [76, 33],
            [95, 26],
            [56, 34],
          ].map(([x, y], i) => (
            <g key={i}>
              {[0, 72, 144, 216, 288].map((r) => (
                <ellipse key={r} cx={x} cy={y - 3.2} rx="2" ry="3.2" fill="#fffdf8" stroke="#e6dccb" strokeWidth=".4" transform={`rotate(${r} ${x} ${y})`} />
              ))}
              <circle cx={x} cy={y} r="1.8" fill={C.gold} />
            </g>
          ))}
        </g>
      )}
      {/* body and weave */}
      <path d="M14 44H106L98 118Q60 128 22 118Z" fill="url(#lisu-basket)" />
      <g clipPath="url(#lisu-basket-clip)">
        {slats.map((x) => (
          <path key={x} d={`M${x} 44L${(60 + (x - 60) * 0.84).toFixed(1)} 126`} stroke="#f3d7a2" strokeOpacity=".4" strokeWidth="2.4" />
        ))}
        {Array.from({ length: 9 }, (_, i) => 66 + i * 7).map((y) => (
          <path key={y} d={`M0 ${y}H120`} stroke={C.woodDark} strokeOpacity=".45" strokeWidth="1.2" />
        ))}
        <rect x="0" y="52" width="120" height="6" fill={C.accent} />
        <rect x="0" y="59" width="120" height="2.4" fill={C.night} />
        {Array.from({ length: 10 }, (_, i) => (
          <path key={i} d={`M${16 + i * 9.6} 55l2.4-2.4 2.4 2.4-2.4 2.4Z`} fill={C.gold} />
        ))}
      </g>
      <path d="M14 44H106L98 118Q60 128 22 118Z" fill="none" stroke={C.woodDark} strokeWidth="1" opacity=".6" />
      {/* rim */}
      <ellipse cx="60" cy="44" rx="47" ry="6" fill={C.rattanDark} />
      <ellipse cx="60" cy="43.5" rx="42" ry="3.6" fill={C.woodDark} />
    </svg>
  );
}
