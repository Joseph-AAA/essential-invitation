/**
 * The online RSVP form (Classic and up): what a guest sends, and the checks run
 * both in the browser and again on the server. Same rules as the S&N site:
 * one reply per household, one reply per phone number.
 */

export const MAX_GUESTS = 10;
export const MESSAGE_MAX = 500;

export interface RsvpValues {
  name: string;
  phone: string;
  attending: "yes" | "no" | "";
  guests: number;
  message: string;
  /** Left empty by people; bots fill it in. */
  website?: string;
}

export type RsvpError =
  | "nameRequired"
  | "nameInvalid"
  | "phoneRequired"
  | "phoneInvalid"
  | "attendingRequired"
  | "guestsRange"
  | "messageTooLong";

export type RsvpErrors = Partial<Record<"name" | "phone" | "attending" | "guests" | "message", RsvpError>>;

export type RsvpResult = { ok: true; saved: boolean } | { ok: false; reason: "invalid" | "alreadyReplied" | "failed"; errors?: RsvpErrors };

/**
 * Malaysian numbers are stored in the local form, digits only, starting with 0:
 * "016-945 6639", "+60 16-945 6639" and "60169456639" all become "0169456639".
 * A number with another country code keeps its "+".
 */
export function normalisePhone(raw: string): string {
  const trimmed = raw.trim();
  const digits = trimmed.replace(/\D/g, "");
  if (!digits) return "";
  if (digits.startsWith("0060")) return `0${digits.slice(4)}`;
  if (digits.startsWith("60")) return `0${digits.slice(2)}`;
  if (trimmed.startsWith("+")) return `+${digits}`;
  if (digits.startsWith("0")) return digits;
  return `0${digits}`;
}

/** A Malaysian mobile (01x) or landline (03–09) number, or an international one written with "+". */
export function isValidPhone(raw: string): boolean {
  if (!/^\+?[\d\s\-().]+$/.test(raw.trim())) return false;
  const n = normalisePhone(raw);
  return /^(?:01\d{8,9}|0[3-9]\d{7,8})$/.test(n) || /^\+[1-9]\d{7,14}$/.test(n);
}

export function validateRsvp(v: RsvpValues): RsvpErrors {
  const e: RsvpErrors = {};
  const name = v.name.trim();
  if (!name) e.name = "nameRequired";
  else if (name.length < 2 || name.length > 100 || !/\p{L}/u.test(name)) e.name = "nameInvalid";
  if (!v.phone.trim()) e.phone = "phoneRequired";
  else if (!isValidPhone(v.phone)) e.phone = "phoneInvalid";
  if (v.attending !== "yes" && v.attending !== "no") e.attending = "attendingRequired";
  if (v.attending === "yes" && (!Number.isInteger(v.guests) || v.guests < 1 || v.guests > MAX_GUESTS)) e.guests = "guestsRange";
  if (v.message.length > MESSAGE_MAX) e.message = "messageTooLong";
  return e;
}
