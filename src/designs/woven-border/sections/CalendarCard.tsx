import type { Couple } from "@/types";
import type { Labels } from "@/i18n/labels";
import { Particles } from "./Motion";
import { formatDate, formatTime, localNum, monthGrid, monthTitle } from "@/lib/date";

/**
 * The wedding date as a small month calendar with the day circled, then the
 * weekday, time and venue.
 *
 * Easy changes: the card (border / background / width) and the circled day's look (DAY_MARK).
 */
const DAY_MARK = "bg-accent text-paper font-semibold shadow-[0_6px_14px_-6px_var(--t-accent)] ring-4 ring-accent/20";

export function CalendarCard({ couple, t }: { couple: Couple; t: Labels }) {
  const lang = couple.language;
  const date = formatDate(couple.date, lang);
  const day = Number(couple.date.split("-")[2]);
  const firstTime = couple.events[0]?.time;
  return (
    <div className="[text-shadow:none]">
      <div className="lit-card mx-auto w-full max-w-[300px] rounded-2xl border border-metal-deep/30 bg-white/70 px-4 pb-4 pt-3.5 text-ink shadow-[0_14px_30px_-18px_rgb(0_0_0/0.45)] backdrop-blur-sm">
        <Particles>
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
        </Particles>
      </div>

      <Particles>
      <p className="mt-4 font-display text-[18px]">
        {date.weekday}
        {firstTime && ` · ${formatTime(firstTime, lang)}`}
      </p>
      <p className="mt-1 font-display text-[18px] italic text-ink-soft">{couple.venue.name}</p>
      </Particles>
    </div>
  );
}

