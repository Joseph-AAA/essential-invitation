import "server-only";
import type { Couple } from "@/types";
import { supabaseAdmin } from "./supabase";

export interface GuestReply {
  name: string;
  phone: string;
  attending: boolean;
  guests: number;
  message: string | null;
  at: string;
}

/** Made-up replies, so the studio's samples can show what the guest list looks like. */
const sampleReplies: GuestReply[] = [
  { name: "Daniel Ngwa Lo", phone: "0123456781", attending: true, guests: 3, message: "Congratulations! So happy for you both.", at: "2027-03-02T10:15:00Z" },
  { name: "Grace Bya Seu", phone: "0167654322", attending: true, guests: 2, message: "May God bless your marriage.", at: "2027-03-01T08:40:00Z" },
  { name: "Peter Ah Mi", phone: "0198765433", attending: false, guests: 0, message: "Sorry we can't make it. Wishing you joy!", at: "2027-02-27T14:05:00Z" },
  { name: "Ruth Ngwa Pha", phone: "0112345678", attending: true, guests: 1, message: null, at: "2027-02-25T19:30:00Z" },
];

/** Every reply for this couple, newest first. Null when the database can't be reached. */
export async function guestReplies(couple: Couple): Promise<GuestReply[] | null> {
  if (couple.sample) return sampleReplies;
  const db = supabaseAdmin();
  if (!db) return null;
  const { data, error } = await db
    .from("rsvps")
    .select("guest_name, phone_number, attendance_status, attendee_count, additional_message, created_at")
    .eq("wedding_id", couple.slug)
    .order("created_at", { ascending: false });
  if (error || !data) {
    console.error("Guest list:", error?.message);
    return null;
  }
  return data.map((r) => ({
    name: r.guest_name,
    phone: r.phone_number,
    attending: r.attendance_status === "attending",
    guests: r.attendee_count,
    message: r.additional_message,
    at: r.created_at,
  }));
}
