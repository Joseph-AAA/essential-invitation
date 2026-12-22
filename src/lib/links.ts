import type { Couple } from "@/types";

/** WhatsApp chat with a pre-filled message (encodeURIComponent writes spaces as %20, which WhatsApp shows correctly). */
export function whatsappLink(phone: string, message: string): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

function mapsQuery(venue: Couple["venue"]): string {
  return venue.mapsQuery || [venue.name, ...venue.address].join(", ");
}

export function googleMapsUrl(venue: Couple["venue"]): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapsQuery(venue))}`;
}

/** Opens the venue in Waze (popular in Malaysia), ready to navigate. */
export function wazeUrl(venue: Couple["venue"]): string {
  return `https://waze.com/ul?q=${encodeURIComponent(mapsQuery(venue))}&navigate=yes`;
}

export function googleMapsEmbedUrl(venue: Couple["venue"], lang: Couple["language"]): string {
  return `https://maps.google.com/maps?q=${encodeURIComponent(mapsQuery(venue))}&z=16&hl=${lang === "zh" ? "zh-CN" : lang}&output=embed`;
}
