import type { Language } from "@/types";

/**
 * Time-zone-aware dates (from the S&N invitation). The wedding is a wall-clock
 * time at the venue; the countdown converts it to an absolute instant so it is
 * right for guests in any country.
 */

function zoneOffsetMs(instant: number, timeZone: string): number {
  const dtf = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
  const p = Object.fromEntries(dtf.formatToParts(new Date(instant)).map((x) => [x.type, x.value])) as Record<string, string>;
  const asUtc = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute, +p.second);
  return asUtc - Math.floor(instant / 1000) * 1000;
}

/** "2027-04-17" + "10:00" in "Asia/Kuala_Lumpur" → UTC epoch ms. */
export function zonedTimeToUtc(date: string, time: string, timeZone: string): number {
  const [y, m, d] = date.split("-").map(Number);
  const [hh, mm] = time.split(":").map(Number);
  const naive = Date.UTC(y, m - 1, d, hh, mm, 0);
  const utc = naive - zoneOffsetMs(naive, timeZone);
  const corrected = naive - zoneOffsetMs(utc, timeZone);
  return corrected !== utc ? corrected : utc;
}

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isComplete: boolean;
}

export function countdownTo(targetUtc: number, now = Date.now()): CountdownParts {
  const diff = Math.max(0, targetUtc - now);
  const s = Math.floor(diff / 1000);
  return { days: Math.floor(s / 86400), hours: Math.floor((s % 86400) / 3600), minutes: Math.floor((s % 3600) / 60), seconds: s % 60, isComplete: diff === 0 };
}

export interface LocalDate {
  weekday: string;
  day: string;
  month: string;
  year: string;
  /** "17 April 2027" / "၂၀၂၇ ဧပြီ ၁၇" */
  long: string;
}

/*
 * Burmese is built in: desktop Chrome and Edge ship without Burmese date data,
 * so Intl would fall back to English there.
 */
const MY_DIGITS = "၀၁၂၃၄၅၆၇၈၉";
export const myNum = (n: number | string) => String(n).replace(/\d/g, (d) => MY_DIGITS[Number(d)]);
const MY_WEEKDAYS = ["တနင်္ဂနွေ", "တနင်္လာ", "အင်္ဂါ", "ဗုဒ္ဓဟူး", "ကြာသပတေး", "သောကြာ", "စနေ"];
const MY_MONTHS = ["ဇန်နဝါရီ", "ဖေဖော်ဝါရီ", "မတ်", "ဧပြီ", "မေ", "ဇွန်", "ဇူလိုင်", "ဩဂုတ်", "စက်တင်ဘာ", "အောက်တိုဘာ", "နိုဝင်ဘာ", "ဒီဇင်ဘာ"];

/* Chinese and Malay are built in too, for the same reason. */
const ZH_WEEKDAYS = ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"];
const MS_WEEKDAYS = ["Ahad", "Isnin", "Selasa", "Rabu", "Khamis", "Jumaat", "Sabtu"];
const MS_MONTHS = ["Januari", "Februari", "Mac", "April", "Mei", "Jun", "Julai", "Ogos", "September", "Oktober", "November", "Disember"];

/** A calendar date at the venue: the same day for every guest, whatever their time zone. */
export function formatDate(date: string, lang: Language): LocalDate {
  const [y, m, d] = date.split("-").map(Number);
  const noon = new Date(Date.UTC(y, m - 1, d, 12));
  if (lang === "my") {
    return { weekday: MY_WEEKDAYS[noon.getUTCDay()], day: myNum(d), month: MY_MONTHS[m - 1], year: myNum(y), long: `${myNum(y)} ${MY_MONTHS[m - 1]} ${myNum(d)}` };
  }
  const wd = noon.getUTCDay();
  if (lang === "zh") return { weekday: ZH_WEEKDAYS[wd], day: String(d), month: `${m}月`, year: String(y), long: `${y}年${m}月${d}日` };
  if (lang === "ms") return { weekday: MS_WEEKDAYS[wd], day: String(d), month: MS_MONTHS[m - 1], year: String(y), long: `${d} ${MS_MONTHS[m - 1]} ${y}` };
  const fmt = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", ...o }).format(noon);
  const month = fmt({ month: "long" });
  return { weekday: fmt({ weekday: "long" }), day: String(d), month, year: String(y), long: `${d} ${month} ${y}` };
}

/** "10:00" → "10:00 AM" / "နံနက် ၁၀:၀၀" / "上午 10:00" / "10:00 pagi" */
export function formatTime(time: string, lang: Language): string {
  const [hh, mm] = time.split(":").map(Number);
  const mins = String(mm).padStart(2, "0");
  if (lang === "my") return `${hh < 12 ? "နံနက်" : "ညနေ"} ${myNum(hh % 12 || 12)}:${myNum(mins)}`;
  const h12 = hh % 12 || 12;
  if (lang === "zh") return `${hh < 12 ? "上午" : hh < 13 ? "中午" : hh < 18 ? "下午" : "晚上"} ${h12}:${mins}`;
  if (lang === "ms") return `${h12}:${mins} ${hh < 12 ? "pagi" : hh < 14 ? "tengah hari" : hh < 19 ? "petang" : "malam"}`;
  return `${h12}:${mins} ${hh < 12 ? "AM" : "PM"}`;
}

/** Numbers in the page's language (Burmese digits for "my"). */
export function localNum(n: number | string, lang: Language): string {
  return lang === "my" ? myNum(n) : String(n);
}

/** The month's title on the calendar card: "April 2027" / "၂၀၂၇ ဧပြီ" / "2027年4月" / "April 2027". */
export function monthTitle(date: string, lang: Language): string {
  const [y, m] = date.split("-").map(Number);
  const d = formatDate(date, lang);
  if (lang === "zh") return `${y}年${m}月`;
  if (lang === "my") return `${d.year} ${d.month}`;
  return `${d.month} ${d.year}`;
}

/** The calendar card's grid: blank cells before the 1st (weeks start on Sunday), then 1…last day. */
export function monthGrid(date: string): (number | null)[] {
  const [y, m] = date.split("-").map(Number);
  const firstWeekday = new Date(Date.UTC(y, m - 1, 1)).getUTCDay();
  const days = new Date(Date.UTC(y, m, 0)).getUTCDate();
  return [...Array<null>(firstWeekday).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)];
}
