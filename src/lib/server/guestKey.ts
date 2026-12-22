import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * The couple's private guest-list link is /guests?key=<key>, where the key is
 * made from the couple's slug and the GUEST_LIST_SECRET setting. Nothing to
 * store per couple; print a couple's link with `node scripts/guest-link.mjs <slug>`.
 * Changing GUEST_LIST_SECRET makes every old link stop working.
 */
export function guestKey(slug: string): string | null {
  const secret = process.env.GUEST_LIST_SECRET;
  if (!secret) return null;
  return createHmac("sha256", secret).update(`guests:${slug}`).digest("base64url").slice(0, 24);
}

export function isGuestKey(slug: string, key: string | undefined): boolean {
  const expected = guestKey(slug);
  if (!expected || !key || key.length !== expected.length) return false;
  return timingSafeEqual(Buffer.from(key), Buffer.from(expected));
}
