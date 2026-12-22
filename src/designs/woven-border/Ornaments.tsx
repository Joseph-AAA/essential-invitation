/**
 * Woven Border ornaments. Colours come from the theme's CSS variables
 * (--t-stripe-1 … 6, --t-metal …), so they follow whatever theme is chosen.
 */

const STRIPES = [1, 2, 3, 4, 5, 6].map((n) => `var(--t-stripe-${n})`);

/** Horizontal woven stripes, like the bands on a sleeve: thin colour lines on the dark cloth. */
export function StripeBand({ className = "", size = "md" }: { className?: string; size?: "sm" | "md" }) {
  const h = size === "sm" ? "h-[2px]" : "h-[3px]";
  return (
    <div aria-hidden="true" className={`flex flex-col gap-[2px] bg-night py-[3px] ${className}`}>
      {STRIPES.map((c) => (
        <span key={c} className={`block ${h}`} style={{ background: c }} />
      ))}
    </div>
  );
}

/** A row of small woven diamonds between two fine lines. */
export function DiamondRow({ className = "", count = 9 }: { className?: string; count?: number }) {
  const w = count * 14;
  return (
    <svg aria-hidden="true" viewBox={`0 0 ${w + 80} 14`} className={`mx-auto h-[14px] w-auto ${className}`}>
      <line x1="0" y1="7" x2="36" y2="7" stroke="var(--t-metal-deep)" strokeWidth=".8" />
      <line x1={w + 44} y1="7" x2={w + 80} y2="7" stroke="var(--t-metal-deep)" strokeWidth=".8" />
      {Array.from({ length: count }, (_, i) => {
        const x = 40 + i * 14 + 7;
        return <path key={i} d={`M${x} 1 ${x + 6} 7 ${x} 13 ${x - 6} 7Z`} fill={STRIPES[i % 5]} stroke="var(--t-night)" strokeWidth=".6" />;
      })}
    </svg>
  );
}

/** A line of silver beads. */
export function Beads({ className = "", count = 15 }: { className?: string; count?: number }) {
  return (
    <svg aria-hidden="true" viewBox={`0 0 ${count * 10} 10`} className={`mx-auto h-[8px] w-auto ${className}`}>
      {Array.from({ length: count }, (_, i) => (
        <circle key={i} cx={i * 10 + 5} cy="5" r={i % 2 ? 2.2 : 3.4} fill="url(#ww-silver)" stroke="var(--t-metal-deep)" strokeWidth=".4" />
      ))}
    </svg>
  );
}

/** Shared gradients, rendered once on the page. */
export function SvgDefs() {
  return (
    <svg aria-hidden="true" width="0" height="0" className="absolute">
      <defs>
        <radialGradient id="ww-silver" cx="35%" cy="30%" r="75%">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".45" stopColor="var(--t-metal)" />
          <stop offset="1" stopColor="var(--t-metal-deep)" />
        </radialGradient>
      </defs>
    </svg>
  );
}

/** The silver seal: a disc ringed with beads, the couple's initials in the middle. */
export function SilverSeal({ initials, className = "" }: { initials: [string, string]; className?: string }) {
  const beads = Array.from({ length: 20 }, (_, i) => {
    const a = (i / 20) * Math.PI * 2;
    return { x: +(50 + Math.cos(a) * 43).toFixed(2), y: +(50 + Math.sin(a) * 43).toFixed(2) };
  });
  return (
    <svg aria-hidden="true" viewBox="0 0 100 100" className={className}>
      <circle cx="50" cy="50" r="48" fill="var(--t-metal-deep)" />
      {beads.map((b, i) => (
        <circle key={i} cx={b.x} cy={b.y} r="3.6" fill="url(#ww-silver)" stroke="var(--t-metal-deep)" strokeWidth=".5" />
      ))}
      <circle cx="50" cy="50" r="36" fill="url(#ww-silver)" />
      <circle cx="50" cy="50" r="31" fill="none" stroke="var(--t-metal-deep)" strokeWidth=".8" />
      <path d="M50 22 53 25 50 28 47 25Z M50 72 53 75 50 78 47 75Z" fill="var(--t-accent)" />
      <text x="50" y="56.5" textAnchor="middle" fontSize="19" fontStyle="italic" fill="var(--t-night)" style={{ fontFamily: "var(--font-display)" }}>
        {initials[0]}
        <tspan fill="var(--t-accent)" dx="1.5" dy="-1" fontSize="13">
          ✦
        </tspan>
        <tspan dx="1.5" dy="1">
          {initials[1]}
        </tspan>
      </text>
    </svg>
  );
}
