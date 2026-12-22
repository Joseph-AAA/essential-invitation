import type { MotifProps } from "../types";
import { C } from "../types";

/** The lute's gradients; put once in any <svg> that uses LuteShape. */
export function LuteDefs() {
  return (
    <defs>
      <radialGradient id="lisu-lute-body" cx="40%" cy="35%" r="70%">
        <stop offset="0" stopColor={C.woodLight} />
        <stop offset=".6" stopColor={C.wood} />
        <stop offset="1" stopColor={C.woodDark} />
      </radialGradient>
      <radialGradient id="lisu-lute-board" cx="45%" cy="40%" r="65%">
        <stop offset="0" stopColor="#f6ecd6" />
        <stop offset="1" stopColor="#dcc79e" />
      </radialGradient>
    </defs>
  );
}

/** The lute in its own 80×200 coordinates, for use inside another drawing. */
export function LuteShape() {
  return (
    <g>
      {/* tassel from the head */}
      <path d="M36 36q-16 8-16 30" fill="none" stroke={C.accent} strokeWidth="1.4" />
      <circle cx="20" cy="70" r="5.5" fill={C.accent} />
      <circle cx="18.5" cy="68.5" r="2" fill="#fff" opacity=".35" />
      <path d="M17 75v9M20 76v10M23 75v9" stroke={C.gold} strokeWidth="1.2" strokeLinecap="round" />
      {/* head and pegs */}
      <path d="M44 8q-4-8-9-3-3 4 0 8l1 23h8Z" fill={C.dark} />
      <circle cx="37" cy="7" r="2.4" fill={C.darkShine} />
      <path d="M36 16h-8M36 27h-8M44 21h8" stroke={C.dark} strokeWidth="3" strokeLinecap="round" />
      <circle cx="27" cy="16" r="2.6" fill={C.woodLight} />
      <circle cx="27" cy="27" r="2.6" fill={C.woodLight} />
      <circle cx="53" cy="21" r="2.6" fill={C.woodLight} />
      {/* neck */}
      <rect x="36" y="34" width="8" height="106" rx="2" fill="url(#lisu-lute-body)" />
      {[56, 72, 86, 98, 108].map((y) => (
        <path key={y} d={`M36 ${y}h8`} stroke={C.metal} strokeWidth="1.2" />
      ))}
      {/* body */}
      <circle cx="40" cy="160" r="33" fill="url(#lisu-lute-body)" />
      <circle cx="40" cy="160" r="33" fill="none" stroke={C.woodDark} strokeWidth="1.2" />
      <circle cx="40" cy="160" r="25" fill="url(#lisu-lute-board)" />
      {Array.from({ length: 16 }, (_, i) => {
        const a = (i / 16) * Math.PI * 2;
        return <circle key={i} cx={+(40 + Math.cos(a) * 29).toFixed(2)} cy={+(160 + Math.sin(a) * 29).toFixed(2)} r="1.4" fill={i % 2 ? C.accent : C.gold} />;
      })}
      <circle cx="40" cy="150" r="4.5" fill={C.woodDark} opacity=".85" />
      <rect x="31" y="172" width="18" height="3.6" rx="1" fill={C.dark} />
      {/* strings */}
      {[38, 40, 42].map((x) => (
        <path key={x} d={`M${x} 14V173`} stroke={C.string} strokeWidth=".7" />
      ))}
    </g>
  );
}

/**
 * The small Lisu lute (the "little guitar"): round wooden body with a light
 * soundboard, long neck, three strings, tuning pegs and a hanging tassel.
 */
export function Lute({ className, title }: MotifProps) {
  return (
    <svg viewBox="0 0 80 200" className={className} role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <LuteDefs />
      <LuteShape />
    </svg>
  );
}
