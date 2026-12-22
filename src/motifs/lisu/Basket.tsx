import type { MotifProps } from "../types";
import { C } from "../types";

/** The flowers' heads (x, y) and where each stem goes into the basket's opening. */
const FLOWERS = [
  { x: 27, y: 25, stem: [38, 47] },
  { x: 47, y: 32, stem: [48, 46] },
  { x: 63, y: 16, stem: [60, 46] },
  { x: 76, y: 31, stem: [72, 46] },
  { x: 94, y: 26, stem: [84, 47] },
  { x: 57, y: 36, stem: [57, 46] },
] as const;

/**
 * The woven Lisu rattan basket with its red carrying strap and a woven red
 * band, filled with small white flowers for a wedding (flowers={false} for an empty basket).
 *
 * Drawn back to front, so the flowers sit inside: strap, back of the rim and
 * the dark opening, the flowers (stems going down into the opening), then the
 * basket's front and the front edge of the rim over the stems.
 */
export function Basket({ className, title, flowers = true }: MotifProps & { flowers?: boolean }) {
  const slats = Array.from({ length: 12 }, (_, i) => 20 + i * 7.3);
  // Body outline: its top edge follows the front of the rim.
  const body = "M13 44A47 6 0 0 0 107 44L98 118Q60 128 22 118Z";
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
          <path d={body} />
        </clipPath>
      </defs>
      {/* strap */}
      <path d="M18 44C16 0 104 0 102 44" fill="none" stroke={C.accent} strokeWidth="4.5" strokeLinecap="round" />
      <path d="M18 44C16 0 104 0 102 44" fill="none" stroke="#000" strokeOpacity=".2" strokeWidth="1" strokeDasharray="3 3" />
      {/* back of the rim and the dark opening */}
      <ellipse cx="60" cy="44" rx="47" ry="6" fill={C.rattanDark} />
      <ellipse cx="60" cy="44" rx="42.5" ry="4" fill={C.woodDark} />
      {/* flowers standing in the basket */}
      {flowers && (
        <g>
          {FLOWERS.map(({ x, y, stem: [sx, sy] }) => (
            <path key={x} d={`M${sx} ${sy}Q${(sx + x) / 2} ${(sy + y) / 2 + 4} ${x} ${y}`} fill="none" stroke="#5f8f4e" strokeWidth="1.6" strokeLinecap="round" />
          ))}
          <ellipse cx="33" cy="36" rx="6.5" ry="3" fill="#6f9e5c" transform="rotate(-35 33 36)" />
          <ellipse cx="88" cy="37" rx="6.5" ry="3" fill="#6f9e5c" transform="rotate(35 88 37)" />
          <ellipse cx="52" cy="42" rx="6" ry="2.6" fill="#5f8f4e" transform="rotate(-15 52 42)" />
          <ellipse cx="68" cy="42" rx="6" ry="2.6" fill="#5f8f4e" transform="rotate(15 68 42)" />
          {FLOWERS.map(({ x, y }) => (
            <g key={x}>
              {[0, 72, 144, 216, 288].map((r) => (
                <ellipse key={r} cx={x} cy={y - 3.2} rx="2" ry="3.2" fill="#fffdf8" stroke="#e6dccb" strokeWidth=".4" transform={`rotate(${r} ${x} ${y})`} />
              ))}
              <circle cx={x} cy={y} r="1.8" fill={C.gold} />
            </g>
          ))}
        </g>
      )}
      {/* basket front and weave, over the stems */}
      <path d={body} fill="url(#lisu-basket)" />
      <g clipPath="url(#lisu-basket-clip)">
        {slats.map((x) => (
          <path key={x} d={`M${x} 44L${(60 + (x - 60) * 0.84).toFixed(1)} 126`} stroke="#f3d7a2" strokeOpacity=".4" strokeWidth="2.4" />
        ))}
        {Array.from({ length: 9 }, (_, i) => 66 + i * 7).map((y) => (
          <path key={y} d={`M0 ${y}H120`} stroke={C.woodDark} strokeOpacity=".45" strokeWidth="1.2" />
        ))}
        <rect x="0" y="54" width="120" height="6" fill={C.accent} />
        <rect x="0" y="61" width="120" height="2.4" fill={C.night} />
        {Array.from({ length: 10 }, (_, i) => (
          <path key={i} d={`M${16 + i * 9.6} 57l2.4-2.4 2.4 2.4-2.4 2.4Z`} fill={C.gold} />
        ))}
      </g>
      <path d={body} fill="none" stroke={C.woodDark} strokeWidth="1" opacity=".6" />
      {/* front edge of the rim */}
      <path d="M13 44A47 6 0 0 0 107 44" fill="none" stroke={C.rattanDark} strokeWidth="3.4" />
      <path d="M15 45.6A45 5 0 0 0 105 45.6" fill="none" stroke="#f3d7a2" strokeOpacity=".45" strokeWidth=".8" />
    </svg>
  );
}
