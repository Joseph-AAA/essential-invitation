import type { Couple } from "@/types";

/**
 * The studio's Signature sample: the Woven Border design in Lisu colours, with the 3D-look couple scene
 * (visitors can switch between the three Lisu themes).
 * The couple is made up; the venue is a real hall so the map works.
 */
export const signatureLisu: Couple = {
  slug: "signature-lisu",
  design: "woven-border",
  theme: "lisu-wedding-blue",
  language: "en",
  package: "signature",
  pose: "musician",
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

  // Signature: the Our Story page and the dress code (made-up story for the sample).
  story: [
    { title: "How We Met", date: "2019", text: "We met at a Lisu Christmas gathering in Kuala Lumpur, singing in the same choir.", image: "/couples/classic-lisu/gallery/couple-musician.svg" },
    { title: "Growing Closer", date: "2021", text: "Sunday lunches after church turned into long walks and even longer phone calls.", image: "/couples/classic-lisu/gallery/couple-arm-in-arm.svg" },
    { title: "The Proposal", date: "2026", text: "Abel asked at the New Year festival, between the dances, with both families nearby.", image: "/couples/classic-lisu/gallery/couple-dance.svg" },
    { title: "Our Next Chapter", text: "Now we are ready to begin a new journey together as husband and wife, and we are so happy to have you be a part of it." },
  ],
  dressCode: {
    colours: [
      { name: "Lisu Blue", hex: "#9fb3e3" },
      { name: "Festival Red", hex: "#c0262f" },
      { name: "Silver White", hex: "#e8ebf2" },
      { name: "Night Black", hex: "#1b2033" },
    ],
  },

  // Guests can switch to Burmese. (No verse in Burmese: the couple gives their own wording.)
  secondLanguage: {
    language: "my",
    events: ["မင်္ဂလာ အခမ်းအနား", "နေ့လယ်စာ ဧည့်ခံပွဲ"],
    story: [
      { title: "စတင်ဆုံစည်းခြင်း", text: "ကွာလာလမ်ပူရှိ လီဆူ ခရစ္စမတ်ပွဲတွင် ဓမ္မသီချင်းအဖွဲ့ တစ်ခုတည်း၌ အတူသီဆိုရင်း ဆုံတွေ့ခဲ့ကြပါသည်။" },
      { title: "ပိုမိုနီးစပ်လာခြင်း", text: "ဝတ်ပြုပြီးနောက် တနင်္ဂနွေ နေ့လယ်စာများမှသည် လမ်းလျှောက်ခြင်းနှင့် ဖုန်းအကြာကြီး ပြောခြင်းများအထိ ဖြစ်လာပါသည်။" },
      { title: "ထာဝရလက်တွဲရန် ဆုံးဖြတ်ခြင်း", text: "နှစ်သစ်ကူးပွဲတော်တွင် ကပြရင်းကြားမှ မိသားစုနှစ်ဖက်ရှေ့တွင် Abel က လက်ထပ်ခွင့် တောင်းခဲ့ပါသည်။" },
      { title: "ဘဝစာမျက်နှာသစ်ဆီသို့", text: "ယခု ကျွန်ုပ်တို့သည် လင်မယားအဖြစ် ခရီးအသစ်ကို အတူတကွ စတင်ရန် အသင့်ဖြစ်ပြီး သင်ပါဝင်ပေးသည့်အတွက် အလွန်ဝမ်းမြောက်မိပါသည်။" },
    ],
    dressCode: { colours: ["လီဆူ အပြာ", "ပွဲတော် အနီ", "ငွေရောင် အဖြူ", "ညအနက်"] },
    verse: null,
  },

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
