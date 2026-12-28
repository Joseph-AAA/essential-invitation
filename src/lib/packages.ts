import type { Couple } from "@/types";

/**
 * The studio's packages, cheapest first. A couple's `package` switches on the
 * extras: each package has everything the ones before it have.
 *   essential  – one page: names, verse, countdown, programme, venue, RSVP by WhatsApp
 *   classic    – + the drawn couple in the hero, online RSVP form + guest list, gallery, 2nd language
 *   signature  – + 3D-look layered hero (tilt, mouse, scroll), menu bar with pages: Our Story, Gallery, RSVP; dress code
 *   premium    – + the couple's film in the hero (`heroFilm`), a taste of the story and gallery on Home; on request: guests' own names (`guestNames`)
 */
export const packageOrder = ["essential", "classic", "signature", "premium"] as const;
export type PackageId = (typeof packageOrder)[number];

/** Names and prices, as on crownandsealstudio.com. */
export const packageInfo: Record<PackageId, { name: string; price: number }> = {
  essential: { name: "Essential", price: 229 },
  classic: { name: "Classic", price: 399 },
  signature: { name: "Signature", price: 699 },
  premium: { name: "Premium", price: 899 },
};

/** Extras a couple can add to their package. */
export const addOnInfo = {
  /** The painted Hkakabo Razi hero on Essential (included in Classic's "Hkakabo Razi" design). */
  paintedHero: { price: 50 },
};

/** The couple's package (Essential when not set). */
export function packageOf(couple: Couple): PackageId {
  return couple.package ?? "essential";
}

/** True when the couple's package is `min` or higher: hasPackage(couple, "classic"). */
export function hasPackage(couple: Couple, min: PackageId): boolean {
  return packageOrder.indexOf(packageOf(couple)) >= packageOrder.indexOf(min);
}
