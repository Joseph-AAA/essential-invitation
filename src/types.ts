/**
 * Everything one couple's invitation needs. Each couple is one file in
 * src/couples/ that fills in this shape (copy an existing one to start).
 */

/** The page's language. Essential includes one; the labels are in src/i18n/labels.ts. */
export type Language = "en" | "my";

/** The layouts in src/designs/ (one folder each). */
export type DesignId = "woven-border";

/** The colour sets in src/themes/ (one file each). */
export type ThemeId = "lisu";

export interface Person {
  /** Short name used in big type: "Abel". */
  name: string;
  /** Full name on the invitation: "Abel Ngwa Pha". */
  fullName: string;
  /** Optional, shown as "Son of …" / "Daughter of …": "Mr. & Mrs. Ngwa Seu". */
  parents?: string;
}

export interface WeddingEvent {
  /** Written in the couple's language: "Wedding Ceremony", "Lunch Reception". */
  title: string;
  /** 24-hour time at the venue: "10:00". */
  time: string;
}

export interface Couple {
  /** Web address: "essential-lisu" → essential-lisu.crownandsealstudio.com. Lowercase letters, digits and dashes. */
  slug: string;
  design: DesignId;
  theme: ThemeId;
  language: Language;
  /** The studio's own sample: shows the "Like this design?" bar and a demo RSVP button. */
  sample?: boolean;

  groom: Person;
  bride: Person;

  /** Wedding day at the venue: "2027-04-17". */
  date: string;
  /** IANA time zone of the venue, for the countdown: "Asia/Kuala_Lumpur". */
  timeZone: string;
  /** The day's programme, in order. The first event's time is used for the countdown. */
  events: WeddingEvent[];

  venue: {
    name: string;
    address: string[];
    /** What to search on Google Maps, if the name + address don't find it. */
    mapsQuery?: string;
  };

  /** Optional line under the names, replacing the default "joyfully invite you…". */
  invitationText?: string;
  /** Optional Bible verse or quote. */
  verse?: { text: string; reference: string };

  rsvp: {
    /** The couple's WhatsApp, international format, digits only: "60123456789". */
    whatsapp: string;
    /** Optional reply-by date: "2027-04-01". */
    deadline?: string;
  };

  /** Optional background music in public/couples/<slug>/. Starts when the guest opens the envelope. */
  music?: { src: string; volume?: number };
}
