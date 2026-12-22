"use server";

import { getCouple } from "@/couples";
import { hasPackage } from "@/lib/packages";
import { MESSAGE_MAX, normalisePhone, validateRsvp, type RsvpResult, type RsvpValues } from "@/lib/rsvp";
import { supabaseAdmin } from "@/lib/server/supabase";

/**
 * Saves one guest's reply (Classic and up). The studio's samples check the
 * form but save nothing. A phone number can reply once per wedding (the
 * database refuses a second reply: unique wedding_id + phone_number).
 */
export async function sendRsvp(slug: string, values: RsvpValues): Promise<RsvpResult> {
  const couple = getCouple(slug);
  if (!couple || !hasPackage(couple, "classic")) return { ok: false, reason: "failed" };

  const v: RsvpValues = {
    name: String(values.name ?? "").slice(0, 200),
    phone: String(values.phone ?? "").slice(0, 40),
    attending: values.attending === "yes" || values.attending === "no" ? values.attending : "",
    guests: Number(values.guests),
    message: String(values.message ?? "").slice(0, MESSAGE_MAX + 10),
  };
  const errors = validateRsvp(v);
  if (Object.keys(errors).length) return { ok: false, reason: "invalid", errors };
  // A bot filled in the hidden field: pretend it worked.
  if (values.website) return { ok: true, saved: false };
  if (couple.sample) return { ok: true, saved: false };

  const db = supabaseAdmin();
  if (!db) {
    console.error("RSVP: Supabase keys are not set");
    return { ok: false, reason: "failed" };
  }

  // The couple's row in `sites` (made on their first reply).
  const site = await db
    .from("sites")
    .upsert({ id: couple.slug, name: `${couple.groom.fullName} & ${couple.bride.fullName}` }, { onConflict: "id", ignoreDuplicates: true });
  if (site.error) {
    console.error("RSVP: sites", site.error.message);
    return { ok: false, reason: "failed" };
  }

  const attending = v.attending === "yes";
  const { error } = await db.from("rsvps").insert({
    wedding_id: couple.slug,
    guest_name: v.name.trim().replace(/\s+/g, " "),
    phone_number: normalisePhone(v.phone),
    attendance_status: attending ? "attending" : "declined",
    attendee_count: attending ? v.guests : 0,
    additional_message: v.message.trim() || null,
  });
  if (error) {
    if (error.code === "23505") return { ok: false, reason: "alreadyReplied" };
    console.error("RSVP: insert", error.message);
    return { ok: false, reason: "failed" };
  }
  return { ok: true, saved: true };
}
