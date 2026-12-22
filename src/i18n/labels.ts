import type { Language } from "@/types";

/**
 * The words around the couple's own details, in each language.
 * {name} placeholders are filled in by fill().
 * Burmese: wording shared with the S&N invitation where the same phrase
 * exists there; the rest is new and should be checked by a Burmese speaker.
 */
const en = {
  youAreInvited: "You are invited",
  tapToOpen: "Tap the seal to open",
  openEnvelope: "Open the invitation",
  weddingOf: "The Wedding of",
  togetherWith: "Together with their families",
  inviteYou: "joyfully invite you to celebrate their marriage",
  sonOf: "Son of {parents}",
  daughterOf: "Daughter of {parents}",
  countdownHeading: "Counting down to our day",
  countdownComplete: "Today we say “I do”",
  days: "Days",
  hours: "Hours",
  minutes: "Minutes",
  seconds: "Seconds",
  countdownSummary: "{days} days, {hours} hours and {minutes} minutes until the wedding.",
  programme: "The wedding day",
  venueHeading: "Venue",
  mapsButton: "View on Google Maps",
  mapsButtonLabel: "View {name} on Google Maps (opens in a new tab)",
  mapTitle: "Map to {name}",
  rsvpHeading: "RSVP",
  rsvpMessage: "Will you be joining us? Please let us know on WhatsApp.",
  rsvpButton: "Reply on WhatsApp",
  rsvpBy: "Kindly reply by {date}",
  rsvpWhatsapp: "Hi {couple}! Thank you for the invitation to your wedding on {date}.\n\nName: \nWill attend: Yes / No\nNumber of guests: ",
  closing: "With love & thanks",
  musicOn: "Turn music off",
  musicOff: "Turn music on",
  studioCredit: "Invitation crafted by {studio}",
  studioCreditCta: "Create yours",
  sampleBadge: "Sample invitation",
  sampleText: "Like this design? {package} package · RM {price}",
  sampleCta: "Order on WhatsApp",
  tryColours: "Try the colours:",
  sampleRsvpNote: "In your invitation, this button opens WhatsApp to you, with the guest's reply ready to send.",
};

export type Labels = typeof en;

const my: Labels = {
  youAreInvited: "မင်္ဂလာပွဲသို့ ဖိတ်ကြားအပ်ပါသည်",
  tapToOpen: "ဖိတ်စာဖွင့်ရန် တံဆိပ်ကို နှိပ်ပါ",
  openEnvelope: "ဖိတ်စာ ဖွင့်ရန်",
  weddingOf: "မင်္ဂလာဧည့်ခံပွဲ ဖိတ်ကြားလွှာ",
  togetherWith: "နှစ်ဖက်သော မိဘများ၏ သဘောတူညီချက်ဖြင့်",
  inviteYou: "မင်္ဂလာပွဲသို့ ကြွရောက်ချီးမြှင့်ပေးပါရန် လေးစားစွာ ဖိတ်ကြားအပ်ပါသည်",
  sonOf: "{parents} ၏ သား",
  daughterOf: "{parents} ၏ သမီး",
  countdownHeading: "မင်္ဂလာပွဲသို့ ရေတွက်ချိန်",
  countdownComplete: "ယနေ့ ကျွန်ုပ်တို့ လက်ထပ်ကြပါပြီ",
  days: "ရက်",
  hours: "နာရီ",
  minutes: "မိနစ်",
  seconds: "စက္ကန့်",
  countdownSummary: "မင်္ဂလာပွဲအထိ {days} ရက်၊ {hours} နာရီနှင့် {minutes} မိနစ် ကျန်ပါသည်။",
  programme: "မင်္ဂလာနေ့ အစီအစဉ်",
  venueHeading: "ပွဲကျင်းပမည့်နေရာ",
  mapsButton: "Google Maps တွင် ကြည့်ရန်",
  mapsButtonLabel: "{name} ကို Google Maps တွင် ကြည့်ရန် (တက်ဘ်အသစ်တွင် ဖွင့်ပါမည်)",
  mapTitle: "{name} မြေပုံ",
  rsvpHeading: "တက်ရောက်မှု အကြောင်းကြားရန်",
  rsvpMessage: "ကျွန်ုပ်တို့နှင့်အတူ ပါဝင်နိုင်ပါသလား။ WhatsApp မှတစ်ဆင့် အသိပေးပါ။",
  rsvpButton: "WhatsApp ဖြင့် အကြောင်းပြန်ရန်",
  rsvpBy: "{date} နောက်ဆုံးထား၍ အကြောင်းပြန်ပေးပါ",
  rsvpWhatsapp: "မင်္ဂလာပါ {couple}၊ {date} မင်္ဂလာပွဲသို့ ဖိတ်ကြားပေးသည့်အတွက် ကျေးဇူးတင်ပါသည်။\n\nအမည် - \nတက်ရောက်မည် - ဟုတ်ကဲ့ / မတက်ရောက်နိုင်ပါ\nဧည့်သည် အရေအတွက် - ",
  closing: "ချစ်ခြင်းမေတ္တာနှင့် ကျေးဇူးတင်လျက်",
  musicOn: "ဂီတ ပိတ်ရန်",
  musicOff: "ဂီတ ဖွင့်ရန်",
  studioCredit: "ဤဖိတ်စာကို {studio} မှ ဖန်တီးထားပါသည်",
  studioCreditCta: "သင့်ဖိတ်စာ ဖန်တီးရန်",
  sampleBadge: "နမူနာ ဖိတ်စာ",
  sampleText: "ဒီဒီဇိုင်းကို နှစ်သက်ပါသလား။ {package} ပက်ကေ့ချ် · RM {price}",
  sampleCta: "WhatsApp ဖြင့် မှာယူရန်",
  tryColours: "အရောင် ရွေးကြည့်ရန် -",
  sampleRsvpNote: "သင့်ဖိတ်စာတွင် ဤခလုတ်က ဧည့်သည်၏ အကြောင်းပြန်စာကို အသင့်ရေးပြီး သင့် WhatsApp သို့ ဖွင့်ပေးပါမည်။",
};

export const labels: Record<Language, Labels> = { en, my };

export function fill(text: string, values: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (m, k: string) => (k in values ? String(values[k]) : m));
}
