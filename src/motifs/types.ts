/**
 * Shared by all motifs. Motifs are plain SVG drawings with no dependencies
 * beyond React: copy src/motifs/ into any project to reuse them.
 *
 * Colours: each motif reads the page's theme variables when they are set
 * (--t-accent, --t-night, --t-metal …, see src/themes/types.ts) and falls back
 * to the Lisu defaults below, so motifs also work on a page with no theme.
 * Gold, wood and string colours can be changed with --m-gold, --m-wood, --m-wood-light,
 * --m-wood-dark and --m-string.
 */

export interface MotifProps {
  className?: string;
  /** Spoken by screen readers. Leave out for decoration (the usual case). */
  title?: string;
}

export const C = {
  accent: "var(--t-accent, #c0262f)",
  night: "var(--t-night, #1b1d29)",
  paper: "var(--t-paper, #f5eedf)",
  metal: "var(--t-metal, #cdd1da)",
  metalDeep: "var(--t-metal-deep, #878d9b)",
  stripe: (n: 1 | 2 | 3 | 4 | 5 | 6) => `var(--t-stripe-${n}, ${["#c8232c", "#f0b429", "#2e8b57", "#2563a8", "#d9467f", "#f5eedf"][n - 1]})`,
  /** Gold beads, flower centres and woven diamonds (the same in every theme). */
  gold: "var(--m-gold, #e3ac2e)",
  wood: "var(--m-wood, #8f5d31)",
  woodLight: "var(--m-wood-light, #b9844c)",
  woodDark: "var(--m-wood-dark, #4d3018)",
  dark: "var(--m-dark, #2b2320)",
  darkShine: "var(--m-dark-shine, #6b5a4e)",
  string: "var(--m-string, #efe6d6)",
  shaft: "var(--m-shaft, #d9c39a)",
  rattan: "var(--m-rattan, #c99a5b)",
  rattanDark: "var(--m-rattan-dark, #8a5d2c)",
} as const;
