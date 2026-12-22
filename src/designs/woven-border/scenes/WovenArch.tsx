import type { ReactNode } from "react";

/**
 * An arch edged with woven bands (thin stripes in the theme's colours on dark
 * cloth), like the border of a Lisu sleeve. Whatever is passed as children
 * fills the inside of the arch.
 *
 * Easy changes: `bands` = which theme stripes (1–6) make the edge, outside first.
 */
export function WovenArch({ children, bands = [1, 2, 3, 5], className = "" }: { children?: ReactNode; bands?: number[]; className?: string }) {
  // clip-path as well as overflow: moving (will-change) layers can escape rounded overflow clipping
  const inside = <div className="relative h-full overflow-hidden rounded-t-full [clip-path:inset(0_round_9999px_9999px_0_0)]">{children}</div>;
  const arch = bands.reduceRight<ReactNode>(
    (inner, n) => (
      <div className="h-full rounded-t-full bg-night p-[2px]">
        <div className="h-full rounded-t-full p-[2px]" style={{ background: `var(--t-stripe-${n})` }}>
          {inner}
        </div>
      </div>
    ),
    inside,
  );
  return <div className={className}>{arch}</div>;
}

/** The soft light inside the Classic arch. */
export function ArchGlow() {
  return <div className="h-full bg-[radial-gradient(ellipse_at_50%_38%,rgb(255_255_255/0.75),var(--t-paper-deep)_70%)]" />;
}
