"use client";

import type { Couple } from "@/types";
import { fill, type Labels } from "@/i18n/labels";
import { formatDate, formatTime, localNum, monthGrid, monthTitle } from "@/lib/date";
import { googleCalendarUrl, icsFile } from "@/lib/calendar";

/**
 * The wedding date as a small month calendar with the day circled, then the
 * weekday and time, and "Add to calendar" (Google Calendar, or an .ics file for
 * Apple Calendar / Outlook). Calendar helpers: src/lib/calendar.ts.
 *
 * Easy changes: the card (border / background / width) and the circled day's look (DAY_MARK).
 */
const DAY_MARK = "bg-accent text-paper font-semibold shadow-[0_6px_14px_-6px_var(--t-accent)] ring-4 ring-accent/20";

export function CalendarCard({ couple, t }: { couple: Couple; t: Labels }) {
  const lang = couple.language;
  const date = formatDate(couple.date, lang);
  const day = Number(couple.date.split("-")[2]);
  const firstTime = couple.events[0]?.time;
  const title = fill(t.calendarTitle, { names: `${couple.groom.name} & ${couple.bride.name}` });
  // Built on tap (it includes this page's address, known only in the browser).
  const details = () => `${couple.venue.name}\n${window.location.origin}${window.location.pathname}`;

  const downloadIcs = () => {
    const blob = new Blob([icsFile(couple, title, details())], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${couple.slug}-wedding.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  };

  const button = "inline-flex items-center justify-center gap-2 rounded-full border border-ink/60 px-4 py-2.5 text-[13.5px] text-ink transition hover:bg-ink hover:text-paper";
  return (
    <div className="[text-shadow:none]">
      <div className="mx-auto w-full max-w-[300px] rounded-2xl border border-metal-deep/30 bg-white/70 px-4 pb-4 pt-3.5 text-ink shadow-[0_14px_30px_-18px_rgb(0_0_0/0.45)] backdrop-blur-sm">
        <p className="font-display text-[17px] uppercase tracking-[0.22em]">{monthTitle(couple.date, lang)}</p>
        <div className="mt-2.5 grid grid-cols-7 text-[11px] uppercase tracking-wide text-ink-soft">
          {t.weekdaysShort.map((w, i) => (
            <span key={i}>{w}</span>
          ))}
        </div>
        <div className="mt-1 grid grid-cols-7 gap-y-1 font-display text-[15px]">
          {monthGrid(couple.date).map((d, i) => (
            <span key={i} className="grid place-items-center">
              {d && <span className={`grid h-8 w-8 place-items-center rounded-full ${d === day ? DAY_MARK : ""}`}>{localNum(d, lang)}</span>}
            </span>
          ))}
        </div>
      </div>

      <p className="mt-4 font-display text-[18px]">
        {date.weekday}
        {firstTime && ` · ${formatTime(firstTime, lang)}`}
      </p>
      <p className="mt-1 font-display text-[18px] italic text-ink-soft">{couple.venue.name}</p>

      <p className="mt-5 text-[12.5px] uppercase tracking-[0.2em] text-ink-soft">{t.addToCalendar}</p>
      <div className="mt-2.5 flex flex-wrap justify-center gap-2.5">
        <button type="button" onClick={() => window.open(googleCalendarUrl(couple, title, details()), "_blank", "noopener")} className={button}>
          <CalendarIcon /> {t.calendarGoogle}
        </button>
        <button type="button" onClick={downloadIcs} className={button}>
          <CalendarIcon /> {t.calendarApple}
        </button>
      </div>
    </div>
  );
}

function CalendarIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
      <path d="m10 15 1.6 1.6L15 13.2" />
    </svg>
  );
}
