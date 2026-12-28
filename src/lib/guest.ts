/**
 * Premium, switched on with `guestNames: true` in the couple's file: a guest's own link carries their name, "…/?to=Uncle%20David%20%26%20family".
 * The name is shown on the doors and filled in on the RSVP form.
 */
export const GUEST_PARAM = "to";
export const GUEST_MAX = 60;

/** The guest's name from the address ("?to=…"), or "" when there is none or it isn't a name. */
export function guestFrom(search: string): string {
  const raw = new URLSearchParams(search).get(GUEST_PARAM) ?? "";
  const name = raw.replace(/[\p{Cc}\u202a-\u202e\u2066-\u2069]/gu, " ").replace(/\s+/g, " ").trim();
  // Anyone can write in an address, so web links and other odd texts are left out.
  if (!/\p{L}/u.test(name) || /:\/\/|www\.|[<>@]/i.test(name)) return "";
  return Array.from(name).slice(0, GUEST_MAX).join("").trim();
}
