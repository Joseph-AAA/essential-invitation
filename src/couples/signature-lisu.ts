import type { Couple } from "@/types";

/**
 * The studio's Signature sample: the Woven Border design in Lisu colours, with the 3D-look couple scene
 * (visitors can switch between the three Lisu themes).
 * The couple is made up; the venue is a real hall so the map works.
 */
export const signatureLisu: Couple = {
  slug: "signature-lisu",
  design: "woven-border",
  theme: "lisu-festival",
  language: "en",
  package: "signature",
  pose: "musician",
  opening: "gate",
  heroPhoto: { src: "/couples/signature-lisu/hero.webp", alt: "The couple in Lisu dress in front of the Petronas Twin Towers at dusk", focus: "50% 38%" },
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
    { title: "How We Met", date: "2019", text: "We met at a Lisu Christmas gathering in Kuala Lumpur, singing in the same choir.", image: "/couples/classic-putao/gallery/01.webp" },
    { title: "Growing Closer", date: "2021", text: "Sunday lunches after church turned into long walks and even longer phone calls.", image: "/couples/classic-putao/gallery/05.webp" },
    { title: "The Proposal", date: "2026", text: "Abel asked at the New Year festival, between the dances, with both families nearby.", image: "/couples/classic-putao/gallery/06.webp" },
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

  // Signature: up to 4 languages. Guests can choose Burmese, Chinese or Malay.
  // (No verse in those languages: the couple gives their own Bible's wording.)
  translations: [
    {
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
    {
      language: "zh",
      events: ["婚礼仪式", "午宴"],
      story: [
        { title: "我们的相遇", text: "我们在吉隆坡的傈僳族圣诞聚会上相遇，当时在同一个诗班里献唱。" },
        { title: "日渐亲密", text: "主日崇拜后的午餐，渐渐变成了长长的散步和更长的电话。" },
        { title: "求婚", text: "在新年节庆的舞蹈之间，Abel 在双方家人身旁向 Lydia 求婚。" },
        { title: "我们的新篇章", text: "如今，我们已准备好以夫妻的身份携手开启新的旅程，非常高兴有您参与其中。" },
      ],
      dressCode: { colours: ["傈僳蓝", "节庆红", "银白", "夜黑"] },
      verse: null,
    },
    {
      language: "ms",
      events: ["Upacara Perkahwinan", "Majlis Makan Tengah Hari"],
      story: [
        { title: "Bagaimana Kami Bertemu", text: "Kami bertemu di sebuah perhimpunan Krismas Lisu di Kuala Lumpur, menyanyi dalam koir yang sama." },
        { title: "Semakin Rapat", text: "Makan tengah hari selepas gereja pada hari Ahad menjadi jalan-jalan yang panjang dan panggilan telefon yang lebih panjang." },
        { title: "Lamaran", text: "Abel melamar ketika pesta Tahun Baharu, di antara tarian, dengan kedua-dua keluarga berdekatan." },
        { title: "Bab Baharu Kami", text: "Kini, kami bersedia memulakan perjalanan baharu bersama sebagai suami isteri, dan kami amat gembira anda menjadi sebahagian daripadanya." },
      ],
      dressCode: { colours: ["Biru Lisu", "Merah Perayaan", "Putih Perak", "Hitam Malam"] },
      verse: null,
    },
  ],

  // The same six sample photos as classic-putao, until this sample has its own set.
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
