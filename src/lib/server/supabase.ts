import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * The studio's Supabase project (the same one as the S&N site and the studio
 * site). Replies go in its `rsvps` table, one `sites` row per couple, with the
 * couple's slug as the wedding id. Server only: the key can read every reply.
 * Null when the keys aren't set (then the RSVP form says it couldn't send).
 */
export function supabaseAdmin(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}
