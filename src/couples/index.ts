import type { Couple } from "@/types";
import { classicLisu } from "./classic-lisu";
import { classicPutao } from "./classic-putao";
import { premiumLisu } from "./premium-lisu";
import { signatureLisu } from "./signature-lisu";
import { essentialLisu } from "./essential-lisu";

/**
 * Every couple whose invitation is online. To add one: copy a couple file,
 * fill in their details, import it here and add it to the list.
 * To take one down after their time online ends: remove it here and delete
 * its file and its public/couples/<slug>/ folder.
 */
export const couples: Couple[] = [essentialLisu, classicLisu, classicPutao, signatureLisu, premiumLisu];

export function getCouple(slug: string): Couple | undefined {
  return couples.find((c) => c.slug === slug);
}
