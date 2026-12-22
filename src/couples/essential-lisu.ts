import type { Couple } from "@/types";

/**
 * The studio's sample for the Woven Border design in Lisu colours
 * (visitors can switch between the three Lisu themes).
 * The couple is made up; the venue is a real hall so the map works.
 */
export const essentialLisu: Couple = {
  slug: "essential-lisu",
  design: "woven-border",
  theme: "lisu-wedding-blue",
  language: "en",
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

  music: { src: "/couples/essential-lisu/music.wav", volume: 0.5 },
};
