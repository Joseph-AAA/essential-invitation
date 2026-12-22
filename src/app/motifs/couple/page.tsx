import { notFound } from "next/navigation";
import { themeIds, themes, themeStyle } from "@/themes";
import { LisuCouple } from "@/motifs/lisu";

/** The couple drawing large, on each theme's paper and night colours. Only in `npm run dev`. */
export default function CouplePreview() {
  if (process.env.NODE_ENV === "production") notFound();
  return (
    <main className="flex flex-wrap gap-4 bg-neutral-200 p-4">
      {themeIds.map((id) => (
        <div key={id} style={themeStyle(themes[id])} className="flex gap-0">
          <div className="bg-[var(--t-paper)] p-4">
            <LisuCouple className="h-[520px] w-auto" />
          </div>
        </div>
      ))}
      <div className="woven p-4" style={themeStyle(themes["lisu-wedding-blue"])}>
        <LisuCouple className="h-[520px] w-auto" />
      </div>
    </main>
  );
}
