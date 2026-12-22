"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { themes, themesInFamily, themeStyle, type ThemeId } from "@/themes";

const ThemeChoice = createContext<{ id: ThemeId; setId: (id: ThemeId) => void } | null>(null);

/** Sets the theme's colours on everything inside it. The chosen theme can be changed live (the sample's colour picker). */
export function ThemeScope({ initial, lang, children }: { initial: ThemeId; lang: string; children: ReactNode }) {
  const [id, setId] = useState<ThemeId>(initial);
  return (
    <ThemeChoice.Provider value={{ id, setId }}>
      <div lang={lang} style={themeStyle(themes[id])}>
        {children}
      </div>
    </ThemeChoice.Provider>
  );
}

export function useThemeChoice() {
  const ctx = useContext(ThemeChoice);
  if (!ctx) throw new Error("useThemeChoice must be used inside <ThemeScope>");
  return ctx;
}

/** Round colour buttons for the themes of the same family (e.g. the three Lisu themes). */
export function ThemePicker({ label, className = "" }: { label: string; className?: string }) {
  const { id, setId } = useThemeChoice();
  return (
    <div role="group" aria-label={label} className={`flex items-center gap-2.5 ${className}`}>
      <span className="text-[12px] tracking-[0.08em]">{label}</span>
      {themesInFamily(id).map((t) => {
        const [a, b, c] = themes[t].swatches;
        return (
          <button
            key={t}
            type="button"
            onClick={() => setId(t)}
            aria-pressed={t === id}
            aria-label={themes[t].name}
            title={themes[t].name}
            className={`h-7 w-7 rounded-full border-2 transition ${t === id ? "scale-110 border-white ring-2 ring-black/40" : "border-white/70 hover:scale-105"}`}
            style={{ background: `conic-gradient(${a} 0 50%, ${b} 0 75%, ${c} 0)` }}
          />
        );
      })}
    </div>
  );
}
