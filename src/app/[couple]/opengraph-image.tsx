import { ImageResponse } from "next/og";
import { couples, getCouple } from "@/couples";
import { themes } from "@/themes";
import { formatDate } from "@/lib/date";

/** The picture WhatsApp and Facebook show when the invitation link is shared. */
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Wedding invitation";

export function generateStaticParams() {
  return couples.map((c) => ({ couple: c.slug }));
}

/**
 * Cormorant Garamond, fetched once when the site is built (the image font must
 * be TTF; next/font only keeps WOFF2). If it can't be fetched, the built-in font is used.
 */
async function cormorant(style: "normal" | "italic"): Promise<ArrayBuffer | null> {
  try {
    const family = style === "italic" ? "Cormorant+Garamond:ital,wght@1,500" : "Cormorant+Garamond:wght@500";
    // An old browser name makes Google send TTF links instead of WOFF2.
    const css = await (await fetch(`https://fonts.googleapis.com/css2?family=${family}`, { headers: { "User-Agent": "Mozilla/4.0" } })).text();
    const url = css.match(/src: url\((.+?)\) format\('(?:truetype|opentype)'\)/)?.[1];
    return url ? await (await fetch(url)).arrayBuffer() : null;
  } catch {
    return null;
  }
}

export default async function Image({ params }: { params: Promise<{ couple: string }> }) {
  const couple = getCouple((await params).couple)!;
  const { colors, stripes } = themes[couple.theme];
  // English date: the built-in image font has no Burmese letters.
  const date = formatDate(couple.date, "en").long;
  const band = (
    <div style={{ display: "flex", flexDirection: "column", gap: 4, padding: "6px 0", background: colors.night, width: "100%" }}>
      {stripes.map((s) => (
        <div key={s} style={{ height: 6, background: s, width: "100%" }} />
      ))}
    </div>
  );
  const [regular, italic] = await Promise.all([cormorant("normal"), cormorant("italic")]);
  const fonts = [
    ...(regular ? [{ name: "Cormorant", data: regular, style: "normal" as const, weight: 500 as const }] : []),
    ...(italic ? [{ name: "Cormorant", data: italic, style: "italic" as const, weight: 500 as const }] : []),
  ];
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: colors.night, fontFamily: fonts.length ? "Cormorant" : undefined }}>
        {band}
        <div
          style={{
            flex: 1,
            margin: "0 70px",
            background: colors.paper,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            color: colors.ink,
          }}
        >
          <div style={{ fontSize: 28, letterSpacing: 10, textTransform: "uppercase", color: colors.inkSoft }}>The Wedding of</div>
          <div style={{ display: "flex", alignItems: "center", marginTop: 18, fontSize: 104, fontStyle: "italic" }}>
            <span>{couple.groom.name}</span>
            <span style={{ color: colors.accent, margin: "0 28px" }}>&amp;</span>
            <span>{couple.bride.name}</span>
          </div>
          <div style={{ marginTop: 22, fontSize: 40, color: colors.ink }}>{date}</div>
          <div style={{ marginTop: 8, fontSize: 30, fontStyle: "italic", color: colors.inkSoft }}>{couple.venue.name}</div>
        </div>
        {band}
      </div>
    ),
    { ...size, fonts },
  );
}
