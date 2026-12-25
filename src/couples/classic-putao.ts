import type { Couple } from "@/types";

/**
 * The studio's second Classic sample, "Hkakabo Razi": the painting of Hkakabo Razi above a
 * Lisu village behind the names (`paintedHero: true`), instead of the drawn couple.
 * Visitors can switch between the three Lisu themes.
 * The couple is made up; the venue is a real hall so the map works.
 */
export const classicPutao: Couple = {
  slug: "classic-putao",
  design: "woven-border",
  theme: "lisu-wedding-blue",
  language: "en",
  package: "classic",
  paintedHero: true,
  sample: true,

  groom: { name: "Abel", fullName: "Abel Ngwa Pha", parents: "Mr. & Mrs. Ngwa Seu" },
  bride: { name: "Lydia", fullName: "Lydia Bya Mi", parents: "Mr. & Mrs. Bya Lo" },

  date: "2027-04-17",
  timeZone: "Asia/Kuala_Lumpur",
  events: [
    { title: "Wedding Ceremony", time: "10:00" },
    { title: "Lunch Reception", time: "12:30" },
  ],

  venue: {
    name: "Dewan Merdeka, World Trade Centre",
    address: ["41 Jalan Tun Ismail", "50480 Kuala Lumpur"],
    mapsQuery: "World Trade Centre Kuala Lumpur",
  },

  verse: { text: "Love is patient and is kind; love doesn’t envy. Love doesn’t brag, is not proud.", reference: "1 Corinthians 13:4" },

  rsvp: { whatsapp: "60169456639", deadline: "2027-04-03" },

  // Classic: guests can switch to Burmese. (No verse in Burmese: the couple gives their own wording.)
  translations: [
    {
      language: "my",
      events: ["မင်္ဂလာ အခမ်းအနား", "နေ့လယ်စာ ဧည့်ခံပွဲ"],
      verse: null,
    },
  ],

  // Sample photos of the made-up couple, in Lisu dress and in wedding clothes around Kuala Lumpur and Putrajaya.
  gallery: [
    { src: "/couples/classic-putao/gallery/01.webp", alt: "The couple in Lisu dress dancing towards each other under a big tree" },
    { src: "/couples/classic-putao/gallery/02.webp", alt: "The couple in a suit and a white wedding gown in a sunlit courtyard" },
    { src: "/couples/classic-putao/gallery/03-lake.webp", alt: "The bride in a deep red gown with a long train and the groom in navy by a lake railing" },
    { src: "/couples/classic-putao/gallery/04.webp", alt: "The couple embracing on a promenade by the lake at sunset, a pink-domed mosque behind" },
    { src: "/couples/classic-putao/gallery/05.webp", alt: "The couple in Lisu dress on the same lakeside promenade at sunset" },
    { src: "/couples/classic-putao/gallery/06.webp", alt: "The couple in Lisu dress in front of the Petronas Twin Towers at dusk" },
  ],

  music: { src: "/music/gentle-vows.mp3", volume: 0.5 },
};
