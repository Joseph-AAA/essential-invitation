import type { Couple } from "@/types";
import { signatureLisu } from "./signature-lisu";

/**
 * The studio's Premium sample: everything in the Signature sample but in the evening, the couple moving in the hero's
 * arch, and a taste of the story and the gallery on Home.
 */
export const premiumLisu: Couple = {
  ...signatureLisu,
  slug: "premium-lisu",
  package: "premium",
  evening: true,
  heroPhoto: { src: "/couples/premium-lisu/hero.webp", alt: "The couple in Lisu dress on a lakeside promenade at sunset, the bride holding flowers", focus: "50% 50%" },
  heroFilm: "/couples/premium-lisu/hero.mp4",
};
