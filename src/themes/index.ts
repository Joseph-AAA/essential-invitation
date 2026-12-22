import type { CSSProperties } from "react";
import type { ThemeId } from "@/types";
import { lisu } from "./lisu";

/**
 * A colour set. Designs never use colour codes directly: they use these
 * roles (bg-paper, text-accent, var(--t-stripe-1) …), so any design can be
 * shown in any theme.
 */
export interface Theme {
  name: string;
  colors: {
    /** Cover and dark bands. */
    night: string;
    nightSoft: string;
    /** The invitation paper. */
    paper: string;
    paperDeep: string;
    /** Text on paper. */
    ink: string;
    inkSoft: string;
    /** Main colour: buttons, the "&". */
    accent: string;
    accentDeep: string;
    /** Metal details: the seal, thin lines, text on night. */
    metal: string;
    metalDeep: string;
  };
  /** Exactly six colours for the woven stripes and diamond borders, top to bottom. */
  stripes: [string, string, string, string, string, string];
  /** Four dots for the studio's design cards. */
  swatches: [string, string, string, string];
}

export const themes: Record<ThemeId, Theme> = { lisu };

/** The theme as CSS variables, set on the page's outer element. */
export function themeStyle(theme: Theme): CSSProperties {
  const c = theme.colors;
  const vars: Record<string, string> = {
    "--t-night": c.night,
    "--t-night-soft": c.nightSoft,
    "--t-paper": c.paper,
    "--t-paper-deep": c.paperDeep,
    "--t-ink": c.ink,
    "--t-ink-soft": c.inkSoft,
    "--t-accent": c.accent,
    "--t-accent-deep": c.accentDeep,
    "--t-metal": c.metal,
    "--t-metal-deep": c.metalDeep,
  };
  theme.stripes.forEach((s, i) => (vars[`--t-stripe-${i + 1}`] = s));
  return vars as CSSProperties;
}
