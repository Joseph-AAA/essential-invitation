import { getCouple } from "@/couples";
import { hasPackage } from "@/lib/packages";
import { isGuestKey } from "@/lib/server/guestKey";
import { guestReplies } from "@/lib/server/guests";

export const dynamic = "force-dynamic";

/** One CSV cell; a leading = + - @ is escaped so Excel never runs it as a formula. */
function cell(value: string | number | null): string {
  let s = value === null ? "" : String(value);
  if (/^[=+\-@]/.test(s)) s = `'${s}`;
  return `"${s.replace(/"/g, '""')}"`;
}

/** The guest list as a CSV file that opens in Excel or Google Sheets. */
export async function GET(request: Request, { params }: { params: Promise<{ couple: string }> }) {
  const couple = getCouple((await params).couple);
  const key = new URL(request.url).searchParams.get("key") ?? undefined;
  if (!couple || !hasPackage(couple, "classic") || (!couple.sample && !isGuestKey(couple.slug, key))) {
    return new Response("Not found", { status: 404 });
  }
  const replies = await guestReplies(couple);
  if (!replies) return new Response("The guest list can't be loaded right now. Please try again in a minute.", { status: 503 });

  const rows = [
    ["Name", "Phone", "Coming", "People", "Message", "Replied"],
    ...replies.map((r) => [r.name, r.phone, r.attending ? "Yes" : "No", r.guests, r.message, new Date(r.at).toLocaleString("en-MY", { timeZone: couple.timeZone })]),
  ];
  // The byte-order mark makes Excel read Burmese and other non-English names correctly.
  const csv = "\uFEFF" + rows.map((r) => r.map(cell).join(",")).join("\r\n");
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="guest-list-${couple.slug}.csv"`,
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}
