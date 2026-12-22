/** The studio's details, as on crownandsealstudio.com (src/data/studio.ts there). */
export const studio = {
  name: "Crown & Seal Studio",
  url: "https://crownandsealstudio.com",
  /** Each couple's invitation lives at <slug>.<domain>. */
  domain: "crownandsealstudio.com",
  /** WhatsApp, international format, digits only. Never printed on the page. */
  whatsapp: "60169456639",
};

export function coupleUrl(slug: string): string {
  return `https://${slug}.${studio.domain}`;
}
