import type { MotifProps } from "../types";
import { C } from "../types";

/**
 * The Lisu crossbow: bamboo bow, wooden stock, cocked string, an arrow
 * with a silver head, a red-and-black cord binding and a hanging pompom.
 */
/** The crossbow drawn inside another SVG (160 × 200 units; needs <CrossbowDefs /> in the same SVG). */
export function CrossbowShape() {
  return (
    <g>
      {/* bow arms */}
      <path d="M10 74C30 44 62 40 80 46 98 40 130 44 150 74" fill="none" stroke={C.dark} strokeWidth="7" strokeLinecap="round" />
      <path d="M12 71C32 43 62 39 80 44 98 39 128 43 148 71" fill="none" stroke={C.darkShine} strokeWidth="1.6" strokeLinecap="round" opacity=".8" />
      <circle cx="10" cy="74" r="4" fill={C.dark} />
      <circle cx="150" cy="74" r="4" fill={C.dark} />
      {/* string, drawn back */}
      <path d="M11 75 80 94 149 75" fill="none" stroke={C.string} strokeWidth="1.4" />
      {/* stock */}
      <path d="M74 38H86L88 150Q89 172 80 194 71 172 72 150Z" fill="url(#lisu-wood)" stroke={C.woodDark} strokeWidth="1" />
      <path d="M80 46V150" stroke={C.woodDark} strokeWidth="1" opacity=".45" />
      <path d="M88 118q9 4 6 15" fill="none" stroke={C.woodDark} strokeWidth="3.2" strokeLinecap="round" />
      {/* arrow: two feather vanes either side of the shaft at the tail, the shaft
          running through the middle, a nock on the string, a silver head */}
      <path d="M79 70 73 79 73 91 79 86Z" fill={C.accent} />
      <path d="M81 70 87 79 87 91 81 86Z" fill={C.accent} />
      <path d="M78 74 74.5 80M78 78 74.5 84M78 82 74.5 88M82 74 85.5 80M82 78 85.5 84M82 82 85.5 88" stroke="#000" strokeOpacity=".18" strokeWidth=".6" />
      <path d="M80 10V92" stroke={C.shaft} strokeWidth="2.2" />
      <path d="M78.6 91H81.4V95H78.6Z" fill={C.woodDark} />
      <path d="M80 0 85.5 13 80 10 74.5 13Z" fill="url(#lisu-silver)" stroke={C.metalDeep} strokeWidth=".6" />
      {/* cord binding */}
      <rect x="71" y="43" width="18" height="3.4" rx="1" fill={C.accent} />
      <rect x="71" y="48" width="18" height="3" rx="1" fill={C.night} />
      <rect x="71" y="52.6" width="18" height="3.4" rx="1" fill={C.accent} />
      {/* hanging cord and pompom */}
      <path d="M89 54q11 20 4 38" fill="none" stroke={C.accent} strokeWidth="1.5" />
      <circle cx="93" cy="96" r="6.5" fill={C.accent} />
      <circle cx="91" cy="94" r="2.4" fill="#fff" opacity=".35" />
    </g>
  );
}

/** Gradients the crossbow uses. */
export function CrossbowDefs() {
  return (
    <defs>
      <linearGradient id="lisu-wood" x1="0" x2="1">
        <stop offset="0" stopColor={C.woodLight} />
        <stop offset=".55" stopColor={C.wood} />
        <stop offset="1" stopColor={C.woodDark} />
      </linearGradient>
      <radialGradient id="lisu-silver" cx="35%" cy="30%" r="75%">
        <stop offset="0" stopColor="#fff" />
        <stop offset=".45" stopColor={C.metal} />
        <stop offset="1" stopColor={C.metalDeep} />
      </radialGradient>
    </defs>
  );
}

/** One crossbow, arrow pointing up. */
export function Crossbow({ className, title }: MotifProps) {
  return (
    <svg viewBox="0 0 160 200" className={className} role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <CrossbowDefs />
      <CrossbowShape />
    </svg>
  );
}

/** Two crossbows crossed, like a crest. */
export function CrossedCrossbows({ className, title }: MotifProps) {
  return (
    <svg viewBox="0 0 280 210" className={className} role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <CrossbowDefs />
      <g transform="translate(140 108) rotate(-32) translate(-80 -100)">
        <CrossbowShape />
      </g>
      <g transform="translate(140 108) scale(-1 1) rotate(-32) translate(-80 -100)">
        <CrossbowShape />
      </g>
    </svg>
  );
}
