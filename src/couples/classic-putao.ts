import type { Couple } from "@/types";

/**
 * The studio's second Classic sample, "Hkakabo Razi": the painting of Hkakabo Razi above a
 * Lisu village, with the drawn couple standing on the meadow (`paintedHero: true`).
 * Visitors can switch between the three Lisu themes.
 * The couple is made up; the venue is a real hall so the map works.
 */
export const classicPutao: Couple = {
  slug: "classic-putao",
  design: "woven-border",
  theme: "lisu-wedding-blue",
  language: "en",
  package: "classic",
  pose: "arm-in-arm",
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

  // The sample shows the drawings in place of the couple's photos.
  gallery: [
    { src: "/couples/classic-lisu/gallery/couple-crossbow.svg", alt: "The bride and groom in Lisu wedding dress; he holds a crossbow, she a basket of flowers", fit: "contain" },
    { src: "/couples/classic-lisu/gallery/couple-musician.svg", alt: "The groom plays the small Lisu lute beside the bride", fit: "contain" },
    { src: "/couples/classic-lisu/gallery/couple-arm-in-arm.svg", alt: "The couple arm in arm; she holds a small posy", fit: "contain" },
    { src: "/couples/classic-lisu/gallery/couple-dance.svg", alt: "The couple dancing, hands joined high", fit: "contain" },
    { src: "/couples/classic-lisu/gallery/basket.svg", alt: "A woven Lisu basket of white flowers", fit: "contain" },
  ],

  music: { src: "/music/gentle-vows.mp3", volume: 0.5 },
};
