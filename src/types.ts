/**
 * Everything one couple's invitation needs. Each couple is one file in
 * src/couples/ that fills in this shape (copy an existing one to start).
 */

import type { DesignId } from "@/designs";
import type { PackageId } from "@/lib/packages";
import type { CouplePose } from "@/motifs/lisu";
import type { ThemeId } from "@/themes";

export type { CouplePose, DesignId, PackageId, ThemeId };

/** The page's language. Essential includes one; the labels are in src/i18n/labels.ts. */
export type Language = "en" | "my";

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
  /** What they bought (src/lib/packages.ts): switches on the extras. Essential when left out. */
  package?: PackageId;
  /** Classic and up: how the drawn couple stands in the hero. Default "crossbow". */
  pose?: CouplePose;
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

  /**
   * Classic and up: photos for the gallery, in public/couples/<slug>/gallery/.
   * `fit: "contain"` shows the whole picture (for drawings); photos fill their square.
   */
  gallery?: { src: string; alt: string; fit?: "cover" | "contain" }[];

  /**
   * Classic and up: the invitation in a second language, with a switch button
   * for guests. Give the wording that changes; anything left out stays as in
   * the main language (names usually stay). `verse: null` hides the verse in
   * this language.
   */
  secondLanguage?: {
    language: Language;
    groom?: Partial<Person>;
    bride?: Partial<Person>;
    /** Event titles, in the same order as `events`. */
    events?: string[];
    venue?: { name?: string; address?: string[] };
    invitationText?: string;
    verse?: { text: string; reference: string } | null;
  };

  /** Optional background music in public/couples/<slug>/. Starts when the guest opens the envelope. */
  music?: { src: string; volume?: number };
}
