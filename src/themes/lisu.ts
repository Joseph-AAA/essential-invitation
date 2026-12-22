import type { Theme } from ".";

/**
 * Lisu: the deep black-indigo of the jacket, the bright woven stripes on the
 * sleeves and shoulders (red, yellow, green, blue, pink), the red of the
 * sash and the silver of the bead and disc ornaments.
 * First version — to be checked against reference photos of the dress.
 */
export const lisu: Theme = {
  name: "Lisu",
  colors: {
    night: "#17151f",
    nightSoft: "#25212f",
    paper: "#f8f3ea",
    paperDeep: "#ede3d2",
    ink: "#211c26",
    inkSoft: "#5d5462",
    accent: "#b3212b",
    accentDeep: "#8c1820",
    metal: "#c7cad1",
    metalDeep: "#878c96",
  },
  stripes: ["#c8232c", "#f0b429", "#2e8b57", "#2563a8", "#d9467f", "#f8f3ea"],
  swatches: ["#17151f", "#c8232c", "#f0b429", "#2e8b57"],
};
