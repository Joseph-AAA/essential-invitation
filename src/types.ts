/**
 * Everything one couple's invitation needs. Each couple is one file in
 * src/couples/ that fills in this shape (copy an existing one to start).
 */

import type { DesignId } from "@/designs";
import type { PackageId } from "@/lib/packages";
import type { CouplePose } from "@/motifs/lisu";
import type { ThemeId } from "@/themes";

export type { CouplePose, DesignId, PackageId, ThemeId };

/** A page language: English, Burmese, Chinese, Malay. Labels are in src/i18n/labels.ts. */
export type Language = "en" | "my" | "zh" | "ms";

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
   * Samples: empty "Your photo here" frames in the gallery (when there are no photos),
   * so visitors see where their own photos will go.
   */
  galleryPlaceholders?: number;

  /** Signature and up: the couple's story as milestones, on the "Our Story" page. `image` in public/couples/<slug>/. */
  story?: { title: string; date?: string; text: string; image?: string }[];
  /** Signature and up: the colours guests are asked to wear. */
  dressCode?: { text?: string; colours: { name: string; hex: string }[] };

  /**
   * Classic and up: the invitation in more languages, with a language button
   * for guests. Give the wording that changes; anything left out stays as in
   * the main language (names usually stay). `verse: null` hides the verse in
   * that language.
   */
  translations?: Translation[];

  /** Add-on (+RM 50 on Essential): the painted Hkakabo Razi background in the hero instead of the drawn one. */
  paintedHero?: boolean;

  /** How the invitation opens: the sealed envelope (default), or the Lisu doors tied with a ribbon (Signature and up). */
  opening?: "envelope" | "gate";

  /**
   * Premium, with the doors: the whole invitation in the evening — lit doors and curtains, stars over
   * Hkakabo Razi, dark pages (.evening in globals.css; pictures from scripts/light-evening-pictures.py).
   */
  evening?: boolean;

  /** With the doors (`opening: "gate"`): the couple's photo in the hero's arch. `focus` = the part to keep in view, e.g. "50% 30%". */
  heroPhoto?: { src: string; alt: string; focus?: string };

  /**
   * Premium: a short silent film (mp4, H.264) that plays over `heroPhoto` in the arch. `heroPhoto` should be its
   * first picture, in the same shape: it shows until the film plays, and in place of it for people who ask for less motion.
   */
  heroFilm?: string;

  /**
   * Premium, only when the couple asks for it: each guest's own link ("?to=Uncle%20David") shows their name
   * at the doors and fills it in on the RSVP form (src/lib/guest.ts). Off when left out.
   */
  guestNames?: boolean;

  /** Optional background music in public/couples/<slug>/. Starts when the guest opens the envelope. */
  music?: { src: string; volume?: number };
}

/**
 * The couple's wording in one more language. Classic includes 1 (2 languages in
 * all), Signature and up 3 (4 in all); extra ones are ignored.
 */
export interface Translation {
  language: Language;
  groom?: Partial<Person>;
  bride?: Partial<Person>;
  /** Event titles, in the same order as `events`. */
  events?: string[];
  venue?: { name?: string; address?: string[] };
  invitationText?: string;
  verse?: { text: string; reference: string } | null;
  /** Story milestones, in the same order as `story`. */
  story?: { title?: string; date?: string; text?: string }[];
  /** Dress code wording and colour names (same order as `dressCode.colours`). */
  dressCode?: { text?: string; colours?: string[] };
}
