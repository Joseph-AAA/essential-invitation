import type { Couple } from "@/types";
import { zonedTimeToUtc } from "./date";

/**
 * "Add to calendar" for guests: a Google Calendar link, and an .ics file that
 * Apple Calendar, Outlook and most phones open. The event runs from the first
 * programme time to 3 hours after the last one, at the venue's local time.
 */

const HOURS_AFTER_LAST = 3;

function times(couple: Couple) {
  const first = couple.events[0]?.time ?? "10:00";
  const last = couple.events.at(-1)?.time ?? first;
  const start = zonedTimeToUtc(couple.date, first, couple.timeZone);
  const end = Math.max(zonedTimeToUtc(couple.date, last, couple.timeZone) + HOURS_AFTER_LAST * 3600_000, start + 3600_000);
  return { start, end };
}

/** 2027-04-17T02:00:00Z → "20270417T020000Z" */
function stamp(ms: number): string {
  return new Date(ms).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

function where(couple: Couple): string {
  return [couple.venue.name, ...couple.venue.address].join(", ");
}

export function googleCalendarUrl(couple: Couple, title: string, details: string): string {
  const { start, end } = times(couple);
  const q = new URLSearchParams({ action: "TEMPLATE", text: title, dates: `${stamp(start)}/${stamp(end)}`, location: where(couple), details });
  return `https://calendar.google.com/calendar/render?${q.toString()}`;
}

/** Text in an .ics file: commas, semicolons and line breaks escaped. */
const ics = (s: string) => s.replace(/\\/g, "\\\\").replace(/([,;])/g, "\\$1").replace(/\n/g, "\\n");

export function icsFile(couple: Couple, title: string, details: string): string {
  const { start, end } = times(couple);
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Crown & Seal Studio//Wedding Invitation//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${couple.slug}-${couple.date}@crownandsealstudio.com`,
    `DTSTAMP:${stamp(start)}`,
    `DTSTART:${stamp(start)}`,
    `DTEND:${stamp(end)}`,
    `SUMMARY:${ics(title)}`,
    `LOCATION:${ics(where(couple))}`,
    `DESCRIPTION:${ics(details)}`,
    "BEGIN:VALARM",
    "TRIGGER:-P1D",
    "ACTION:DISPLAY",
    `DESCRIPTION:${ics(title)}`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}
