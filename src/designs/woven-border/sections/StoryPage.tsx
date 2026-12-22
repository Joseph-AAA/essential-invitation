import { fill, type Labels } from "@/i18n/labels";
import type { Couple } from "@/types";
import { Reveal } from "@/components/shared";
import { DiamondRow } from "../Ornaments";
import { localNum } from "@/lib/date";

/**
 * Signature and up: "Our Story", the couple's milestones down a woven line.
 * Easy changes: the line (border-l), the dot (the diamond), picture size (w-28), text sizes.
 */
export function StoryPage({ couple, t }: { couple: Couple; t: Labels }) {
  const story = couple.story ?? [];
  return (
    <section className="px-6 py-14 sm:px-12">
      <Reveal className="text-center">
        <p className="font-display text-[13px] uppercase tracking-[0.3em] text-ink-soft">{fill(t.storyJourneyOf, { names: `${couple.groom.name} & ${couple.bride.name}` })}</p>
        <h2 className="mt-3 font-display text-[40px] italic leading-tight text-ink">{t.storyHeading}</h2>
        <DiamondRow className="mt-4" count={5} />
      </Reveal>

      <ol className="relative mx-auto mt-10 max-w-md border-l-2 border-dashed border-metal-deep/40 pl-8">
        {story.map((m, i) => (
          <li key={m.title + i} className="relative pb-10 last:pb-0">
            <span aria-hidden="true" className="absolute -left-[41px] top-1 h-4 w-4 rotate-45 border-2 border-paper bg-accent shadow" />
            <Reveal>
              {m.date && <p className="font-display text-[15px] uppercase tracking-[0.2em] text-accent">{localNum(m.date, couple.language)}</p>}
              <h3 className="mt-1 font-display text-[24px] leading-snug text-ink">{m.title}</h3>
              <div className="mt-3 flex items-start gap-4">
                {m.image && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={m.image} alt="" loading="lazy" className="w-28 shrink-0 rounded-xl border-2 border-paper bg-paper-deep object-contain p-1 shadow-[0_8px_18px_-10px_rgb(0_0_0/0.45)]" />
                )}
                <p className="text-[15.5px] leading-relaxed text-ink-soft">{m.text}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>

      <Reveal className="mt-12 text-center">
        <p className="mx-auto max-w-sm font-display text-[19px] italic leading-snug text-ink">{t.storyClosing}</p>
      </Reveal>
    </section>
  );
}
