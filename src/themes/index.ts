import { lisuFestival, lisuRedHeaddress, lisuWeddingBlue } from "./lisu";
import type { Theme } from "./types";

export { themeStyle, type Theme } from "./types";

/** Every colour set a couple can choose. Add a theme file and list it here. */
export const themes = {
  "lisu-wedding-blue": lisuWeddingBlue,
  "lisu-festival": lisuFestival,
  "lisu-red": lisuRedHeaddress,
} satisfies Record<string, Theme>;

export type ThemeId = keyof typeof themes;

export const themeIds = Object.keys(themes) as ThemeId[];

/** The themes of the same family (e.g. all Lisu ones), for the colour picker. */
export function themesInFamily(id: ThemeId): ThemeId[] {
  return themeIds.filter((t) => themes[t].family === themes[id].family);
}
