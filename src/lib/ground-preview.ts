import { readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import type { Couple } from "@/types";

/**
 * The background of the link-preview picture for couples with the Lisu doors and a `heroPhoto`
 * (Signature): the hero's silk curtains and sunset, with the couple's photo in the teak arch on the
 * right. The names are written over the left side in opengraph-image.tsx.
 *
 * Easy changes: ARCH (where the photo stands and how big), CURTAIN (size, and how far outside the picture).
 */
const ARCH = { x: 672, y: 88, scale: 1.32 };
const CURTAIN = { scale: 0.6, out: 52 };

/** A picture from public/ as a data URL the SVG can use. */
async function picture(file: string, format: "png" | "jpeg"): Promise<string> {
  const data = await readFile(path.join(/* turbopackIgnore: true */ process.cwd(), "public", file));
  const out = await sharp(data).toFormat(format, { quality: 92 }).toBuffer();
  return `data:image/${format};base64,${out.toString("base64")}`;
}

/** Middles of the silver discs (the frame is 300 × 390, as in GroundHero). */
function discs(): [number, number][] {
  const out: [number, number][] = [];
  for (let i = 0; i <= 16; i++) {
    const a = Math.PI + (Math.PI * i) / 16;
    out.push([150 + 137 * Math.cos(a), 150 + 137 * Math.sin(a)]);
  }
  for (let k = 1; k <= 8; k++) for (const x of [13, 287]) out.push([x, 150 + k * 27]);
  for (let k = 1; k <= 9; k++) out.push([13 + k * 27.4, 377]);
  return out;
}

export async function groundPreview(photo: NonNullable<Couple["heroPhoto"]>, evening = false): Promise<string> {
  const [sunset, curtain, teak, disc, couple] = await Promise.all([
    picture(evening ? "evening/sky.webp" : "ground/sunset.webp", "jpeg"),
    picture(evening ? "evening/curtain.webp" : "ground/curtain.webp", "png"),
    picture("ground/teak.webp", "jpeg"),
    picture("ground/disc.webp", "png"),
    picture(photo.src, "jpeg"),
  ]);
  // The photo's place in the arch, following its `focus` ("50% 38%") as on the page.
  const { width = 2, height = 3 } = await sharp(Buffer.from(couple.split(",")[1], "base64")).metadata();
  const [fx, fy] = (photo.focus ?? "50% 40%").split(" ").map((v) => parseFloat(v) / 100);
  const box = { x: 25, y: 25, w: 250, h: 340 };
  const k = Math.max(box.w / width, box.h / height);
  const at = { x: box.x + (box.w - width * k) * fx, y: box.y + (box.h - height * k) * fy };

  const c = CURTAIN;
  const cloth = `<image href="${curtain}" width="756" height="1344"/>`;
  const arch = (x: number, y: number, w: number, h: number) => `M${x} ${y + h}V${y + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0V${y + h}Z`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <defs>
      <clipPath id="l"><rect x="0" y="102" width="378" height="1242"/></clipPath>
      <clipPath id="r"><rect x="378" y="102" width="378" height="1242"/></clipPath>
      <clipPath id="rail"><rect x="12" y="30" width="732" height="72"/></clipPath>
      <clipPath id="frame"><path d="${arch(0, 0, 300, 390)}"/></clipPath>
      <clipPath id="photo"><path d="${arch(box.x, box.y, box.w, box.h)}"/></clipPath>
      <radialGradient id="dark" cx="0.34" cy="0.56" r="0.5"><stop offset="0" stop-color="${evening ? "#090c20" : "#2d1026"}" stop-opacity="0.84"/><stop offset="0.55" stop-color="${evening ? "#090c20" : "#2d1026"}" stop-opacity="0.62"/><stop offset="1" stop-color="${evening ? "#090c20" : "#2d1026"}" stop-opacity="0.12"/></radialGradient>
      <filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="9"/></filter>
    </defs>
    <image href="${sunset}" x="0" y="-190" width="1200" height="1800"/>
    <rect width="1200" height="630" fill="url(#dark)"/>
    <g transform="translate(${-c.out} ${-41 * c.scale}) scale(${c.scale})"><g clip-path="url(#l)">${cloth}</g></g>
    <g transform="translate(${1200 + c.out - 756 * c.scale} ${-41 * c.scale}) scale(${c.scale})"><g clip-path="url(#r)">${cloth}</g></g>
    <g transform="translate(-80 ${-38 * c.scale}) scale(${1360 / 756} ${c.scale})"><g clip-path="url(#rail)">${cloth}</g></g>
    <g transform="translate(${ARCH.x} ${ARCH.y}) scale(${ARCH.scale})">
      <path d="${arch(0, 8, 300, 390)}" fill="#14060a" opacity="0.6" filter="url(#soft)"/>
      <g clip-path="url(#frame)"><image href="${teak}" width="300" height="422"/></g>
      <g clip-path="url(#photo)"><image href="${couple}" x="${at.x}" y="${at.y}" width="${width * k}" height="${height * k}"/></g>
      <path d="${arch(box.x, box.y, box.w, box.h)}" fill="none" stroke="#e3b04b" stroke-width="5"/>
      <path d="${arch(box.x + 1.5, box.y + 1.5, box.w - 3, box.h - 3)}" fill="none" stroke="#a81f2b" stroke-width="2.5"/>
      ${discs().map(([x, y]) => `<image href="${disc}" x="${x - 8.5}" y="${y - 8.5}" width="17" height="17"/>`).join("")}
    </g>
  </svg>`;
  const jpeg = await sharp(Buffer.from(svg), { unlimited: true }).flatten().jpeg({ quality: 95 }).toBuffer();
  return `data:image/jpeg;base64,${jpeg.toString("base64")}`;
}
