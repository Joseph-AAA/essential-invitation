import { notFound } from "next/navigation";
import type { ComponentType } from "react";
import { themes, themeStyle, type ThemeId } from "@/themes";
import { Basket, Crossbow, CrossedCrossbows, LisuCouple, LisuCoupleArmInArm, LisuCoupleDance, LisuCoupleMusician, Lute, Pompom, PompomGarland, SilverDisc, SilverDiscRow } from "@/motifs/lisu";

/** Every exportable drawing, by file name. Used by scripts/export-motifs.mjs. */
const exportable: Record<string, ComponentType<{ className?: string }>> = {
  "lisu-couple": LisuCouple,
  "lisu-couple-musician": LisuCoupleMusician,
  "lisu-couple-arm-in-arm": LisuCoupleArmInArm,
  "lisu-couple-dance": LisuCoupleDance,
  "lisu-crossbow": Crossbow,
  "lisu-crossed-crossbows": CrossedCrossbows,
  "lisu-lute": Lute,
  "lisu-basket": Basket,
  "lisu-silver-disc": SilverDisc,
  "lisu-silver-disc-row": SilverDiscRow,
  "lisu-pompom": Pompom,
  "lisu-pompom-garland": PompomGarland,
};

/** One drawing alone on a see-through page: /motifs/render?m=lisu-lute&t=lisu-red. Only in `npm run dev`. */
export default async function RenderMotif({ searchParams }: { searchParams: Promise<{ m?: string; t?: string }> }) {
  if (process.env.NODE_ENV === "production") notFound();
  const { m = "", t = "" } = await searchParams;
  const Motif = exportable[m];
  if (!Motif || !(t in themes)) notFound();
  return (
    <div id="motif" data-ready style={themeStyle(themes[t as ThemeId])} className="inline-block">
      <Motif className="block h-auto w-[1000px]" />
    </div>
  );
}
