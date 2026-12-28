import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { couples, getCouple } from "@/couples";
import { themes } from "@/themes";
import { formatDate } from "@/lib/date";
import { groundPreview } from "@/lib/ground-preview";
import { hasPackage } from "@/lib/packages";
import type { Couple } from "@/types";

/**
 * The picture WhatsApp and Facebook show when the invitation link is shared.
 * It matches the couple's hero:
 * - Essential: the drawn Hkakabo Razi behind the names.
 * - `paintedHero` (Essential add-on, Classic "Hkakabo Razi"): the painting behind the names.
 * - Classic (arch): the names beside the drawn couple.
 * - Lisu doors with a `heroPhoto` (Signature): the photo in the teak arch between the curtains (src/lib/ground-preview.ts).
 * - Other Signature and up: the drawn mountain, the names and the couple.
 * The pictures it uses are in og-assets/ (the drawn mountain in each theme is
 * captured with scripts/capture-og-mountain.mjs; couples come from exports/png/).
 */
export const size = { width: 1200, height: 630 };
/** JPEG keeps the painted picture small enough for WhatsApp (as PNG it is about 1 MB). */
export const contentType = "image/jpeg";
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

/** A picture from og-assets/ as a data URL (the image renderer can't read files itself). */
async function asset(file: string): Promise<string> {
  const data = await readFile(path.join(process.cwd(), "og-assets", file));
  return `data:image/${file.endsWith(".jpg") ? "jpeg" : "png"};base64,${data.toString("base64")}`;
}

/** Which colour set of the drawings goes with the theme. */
const motifOf: Record<string, string> = { "lisu-wedding-blue": "wedding-blue", "lisu-festival": "festival", "lisu-red": "red-headdress" };

function coupleFile(couple: Couple, motif: string): string {
  const pose = couple.pose ?? "crossbow";
  return pose === "crossbow" ? `lisu-couple-${motif}.png` : `lisu-couple-${pose}-${motif}.png`;
}

/** "#e9eef9" + 0.8 → "rgba(233,238,249,0.8)" */
function rgba(hex: string, alpha: number): string {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${alpha})`;
}

/** The finished picture as a JPEG. */
async function respond(png: ImageResponse): Promise<Response> {
  const jpeg = await sharp(Buffer.from(await png.arrayBuffer()))
    .jpeg({ quality: 84, progressive: false }) // plain (baseline) JPEG: the most widely read
    .toBuffer();
  return new Response(new Uint8Array(jpeg), { headers: { "Content-Type": contentType } });
}

/** Signature with the Lisu doors: light names on the left of the curtains-and-photo picture. */
async function photoPreview(couple: Couple, photo: NonNullable<Couple["heroPhoto"]>): Promise<Response> {
  const [regular, italic, background] = await Promise.all([cormorant("normal"), cormorant("italic"), groundPreview(photo, couple.evening)]);
  const fonts = [
    ...(regular ? [{ name: "Cormorant", data: regular, style: "normal" as const, weight: 500 as const }] : []),
    ...(italic ? [{ name: "Cormorant", data: italic, style: "italic" as const, weight: 500 as const }] : []),
  ];
  // Longer names are written smaller, so they stay beside the photo.
  const nameSize = Math.min(88, Math.floor(1080 / (couple.groom.name.length + couple.bride.name.length + 3)));
  return respond(
    new ImageResponse(
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", fontFamily: fonts.length ? "Cormorant" : undefined }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- rendered to a picture, not a page */}
        <img src={background} alt="" width={1200} height={630} style={{ position: "absolute", top: 0, left: 0 }} />
        <div style={{ position: "absolute", left: 170, top: 60, width: 490, height: 560, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", color: "#fff6e6" }}>
          <div style={{ fontSize: 25, letterSpacing: 8, textTransform: "uppercase" }}>The Wedding of</div>
          <div style={{ display: "flex", alignItems: "center", marginTop: 12, fontSize: nameSize, fontStyle: "italic", lineHeight: 1.05 }}>
            <span>{couple.groom.name}</span>
            <span style={{ color: "#f3c766", margin: "0 18px", fontSize: nameSize * 0.8 }}>&amp;</span>
            <span>{couple.bride.name}</span>
          </div>
          <div style={{ marginTop: 18, fontSize: 38 }}>{formatDate(couple.date, "en").long}</div>
          <div style={{ marginTop: 8, fontSize: 27, fontStyle: "italic", color: "#f1dfd2" }}>{couple.venue.name}</div>
        </div>
      </div>,
      { ...size, fonts },
    ),
  );
}

export default async function Image({ params }: { params: Promise<{ couple: string }> }) {
  const couple = getCouple((await params).couple)!;
  if (couple.opening === "gate" && couple.heroPhoto) return photoPreview(couple, couple.heroPhoto);
  const { colors, stripes } = themes[couple.theme];
  const motif = motifOf[couple.theme] ?? "wedding-blue";
  const classic = hasPackage(couple, "classic");
  const signature = hasPackage(couple, "signature");
  const layout = signature ? "mountain-couple" : couple.paintedHero ? "painting" : classic ? "couple" : "mountain";

  const [regular, italic, backdrop, drawing] = await Promise.all([
    cormorant("normal"),
    cormorant("italic"),
    layout === "painting" ? asset("putao-painting.jpg") : layout === "couple" ? null : asset(`putao-drawn-${motif}.png`),
    layout === "couple" || layout === "mountain-couple" ? asset(coupleFile(couple, motif)) : null,
  ]);
  const fonts = [
    ...(regular ? [{ name: "Cormorant", data: regular, style: "normal" as const, weight: 500 as const }] : []),
    ...(italic ? [{ name: "Cormorant", data: italic, style: "italic" as const, weight: 500 as const }] : []),
  ];

  // English date: the built-in image font has no Burmese letters.
  const date = formatDate(couple.date, "en").long;
  const band = (
    <div style={{ display: "flex", flexDirection: "column", gap: 3, padding: "5px 0", background: colors.night, width: "100%" }}>
      {stripes.map((s) => (
        <div key={s} style={{ height: 5, background: s, width: "100%" }} />
      ))}
    </div>
  );
  const withCouple = !!drawing;
  // The names, date and venue (left-aligned beside the couple, centred otherwise).
  const text = (
    <div style={{ display: "flex", flexDirection: "column", alignItems: withCouple ? "flex-start" : "center", color: colors.ink }}>
      <div style={{ fontSize: 26, letterSpacing: 9, textTransform: "uppercase", color: colors.ink }}>The Wedding of</div>
      <div style={{ display: "flex", alignItems: "center", marginTop: 12, fontSize: withCouple ? 92 : 100, fontStyle: "italic", lineHeight: 1.05 }}>
        <span>{couple.groom.name}</span>
        <span style={{ color: colors.accent, margin: "0 24px" }}>&amp;</span>
        <span>{couple.bride.name}</span>
      </div>
      <div style={{ marginTop: 16, fontSize: 38 }}>{date}</div>
      <div style={{ marginTop: 6, fontSize: 28, fontStyle: "italic", color: colors.inkSoft }}>{couple.venue.name}</div>
    </div>
  );

  const png = new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", position: "relative", background: colors.paper, fontFamily: fonts.length ? "Cormorant" : undefined }}>
      {backdrop && (
        // eslint-disable-next-line @next/next/no-img-element -- rendered to a picture, not a page
        <img src={backdrop} alt="" width={1200} height={630} style={{ position: "absolute", top: 0, left: 0, width: 1200, height: 630, objectFit: "cover" }} />
      )}
      {/* the page colour behind the text, so it stays readable over the picture */}
      {backdrop && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 1200,
            height: 630,
            backgroundImage: withCouple
              ? `linear-gradient(to right, ${rgba(colors.paper, 0.9)} 0%, ${rgba(colors.paper, 0.75)} 50%, ${rgba(colors.paper, 0)} 75%)`
              : `linear-gradient(to bottom, ${rgba(colors.paper, 0)} 20%, ${rgba(colors.paper, 0.6)} 50%, ${rgba(colors.paper, 0.85)} 100%)`,
          }}
        />
      )}
      {band}
      <div
        style={{
          flex: 1,
          display: "flex",
          position: "relative",
          alignItems: withCouple ? "center" : "flex-end",
          justifyContent: withCouple ? "space-between" : "center",
          padding: withCouple ? "0 40px 0 80px" : "0 0 44px",
        }}
      >
        {text}
        {drawing && (
          // eslint-disable-next-line @next/next/no-img-element -- rendered to a picture, not a page
          <img src={drawing} alt="" height={layout === "couple" ? 500 : 520} style={{ height: layout === "couple" ? 500 : 520, marginTop: 30 }} />
        )}
      </div>
      {!backdrop && band}
    </div>,
    { ...size, fonts },
  );
  return respond(png);
}
