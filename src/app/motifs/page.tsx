import { notFound } from "next/navigation";
import { themeIds, themes, themeStyle } from "@/themes";
import { Basket, Crossbow, CrossedCrossbows, Lute, Pompom, PompomGarland, SilverDisc, SilverDiscRow } from "@/motifs/lisu";

/** Catalogue of every motif in every theme, for designing. Only in `npm run dev`: hidden on the live site. */
export default function MotifsPage() {
  if (process.env.NODE_ENV === "production") notFound();
  const items = [
    ["Crossbow", <Crossbow key="a" className="h-32 w-auto" />],
    ["CrossedCrossbows", <CrossedCrossbows key="b" className="h-28 w-auto" />],
    ["Lute", <Lute key="c" className="h-32 w-auto" />],
    ["Basket", <Basket key="d" className="h-28 w-auto" />],
    ["SilverDisc", <SilverDisc key="e" className="h-14 w-14" />],
    ["SilverDiscRow", <SilverDiscRow key="f" className="h-7 w-auto" />],
    ["Pompom", <Pompom key="g" className="h-10 w-10" />],
    ["PompomGarland", <PompomGarland key="h" className="h-auto w-72" />],
  ] as const;
  return (
    <main className="min-h-screen bg-neutral-100 p-6 font-sans">
      {themeIds.map((id) => (
        <section key={id} style={themeStyle(themes[id])} className="mb-6 rounded-2xl bg-[var(--t-paper)] p-6 text-[var(--t-ink)]">
          <h2 className="font-display text-2xl">
            {themes[id].name} <span className="text-sm text-[var(--t-ink-soft)]">({id})</span>
          </h2>
          <div className="mt-4 flex flex-wrap items-end gap-8">
            {items.map(([name, el]) => (
              <figure key={name} className="text-center">
                {el}
                <figcaption className="mt-2 text-xs text-[var(--t-ink-soft)]">{name}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
