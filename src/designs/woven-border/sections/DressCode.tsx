import type { Labels } from "@/i18n/labels";
import type { Couple } from "@/types";
import { Reveal } from "@/components/shared";

/**
 * Signature and up: the colours guests are asked to wear, as round cloth swatches.
 * Easy changes: swatch size (h-16 w-16), the woven ring (the two borders), the layout (grid-cols).
 */
export function DressCode({ couple, t, title }: { couple: Couple; t: Labels; title: (text: string) => React.ReactNode }) {
  const dress = couple.dressCode;
  if (!dress?.colours.length) return null;
  return (
    <section className="px-6 py-14 text-center sm:px-12">
      <Reveal>
        {title(t.dressCodeHeading)}
        <p className="mx-auto mt-5 max-w-sm font-display text-[18px] leading-snug text-ink-soft">{dress.text || t.dressCodeMessage}</p>
        <ul className="mx-auto mt-8 grid max-w-md grid-cols-2 gap-6 sm:grid-cols-4">
          {dress.colours.map((c) => (
            <li key={c.hex + c.name} className="flex flex-col items-center gap-2.5">
              <span className="grid h-[72px] w-[72px] place-items-center rounded-full border-2 border-metal-deep/40 p-1">
                <span className="h-full w-full rounded-full shadow-[inset_0_-6px_12px_rgb(0_0_0/0.18),0_6px_14px_-8px_rgb(0_0_0/0.5)]" style={{ background: c.hex }} />
              </span>
              <span className="text-[14px] text-ink">{c.name}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
