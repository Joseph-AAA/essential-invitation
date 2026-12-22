import type { Theme } from "./types";

/**
 * Lisu colour sets, from photos of Lisu wedding and festival dress.
 * Each is self-contained: copy this file and ./types.ts into any project.
 */

/** Today's Lisu wedding couple: light blue robe and skirt, black velvet vest with silver discs, red trim and gold embroidery. */
export const lisuWeddingBlue: Theme = {
  name: "Wedding Blue",
  family: "lisu",
  colors: {
    night: "#1b2033",
    nightSoft: "#2b3350",
    paper: "#e9eef9",
    paperDeep: "#d2dcf1",
    ink: "#1e2540",
    inkSoft: "#56607d",
    accent: "#c0262f",
    accentDeep: "#971c24",
    metal: "#cdd1da",
    metalDeep: "#878d9b",
  },
  stripes: ["#c0262f", "#d9a640", "#9fb3e3", "#c0262f", "#f4f7fc", "#6f86c4"],
  swatches: ["#9fb3e3", "#1b2033", "#c0262f", "#cdd1da"],
};

/** Festival dress: cream hemp robes with rainbow stripes on sleeves and hem, black turbans with white shells. */
export const lisuFestival: Theme = {
  name: "Festival Stripes",
  family: "lisu",
  colors: {
    night: "#17151f",
    nightSoft: "#25212f",
    paper: "#f5eedf",
    paperDeep: "#e7dbc2",
    ink: "#221c20",
    inkSoft: "#5f5558",
    accent: "#b3212b",
    accentDeep: "#8c1820",
    metal: "#d9d4c8",
    metalDeep: "#8e887c",
  },
  stripes: ["#c8232c", "#f0b429", "#2e8b57", "#2563a8", "#d9467f", "#f5eedf"],
  swatches: ["#e7dbc2", "#c8232c", "#f0b429", "#2e8b57"],
};

/** The women's red beaded headdress: red, black jacket, silver, red-and-white pompoms and bright bead necklaces. */
export const lisuRedHeaddress: Theme = {
  name: "Red Headdress",
  family: "lisu",
  colors: {
    night: "#1a1315",
    nightSoft: "#2c2023",
    paper: "#fbf4ec",
    paperDeep: "#f1e1d0",
    ink: "#2a1a1c",
    inkSoft: "#6a5355",
    accent: "#c41e2a",
    accentDeep: "#99151f",
    metal: "#d3d5da",
    metalDeep: "#8a8e96",
  },
  stripes: ["#c41e2a", "#fbf4ec", "#e8782a", "#2f8a4e", "#c41e2a", "#f2c14e"],
  swatches: ["#c41e2a", "#1a1315", "#fbf4ec", "#e8782a"],
};
