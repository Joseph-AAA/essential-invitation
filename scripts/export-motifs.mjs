/**
 * Saves every Lisu drawing in every theme as a transparent PNG (2000 px on the
 * longest side) and as an SVG with the theme's colours built in:
 *   exports/png/<drawing>-<theme>.png   exports/svg/<drawing>-<theme>.svg
 *
 * Start `npm run dev` first (port 3000, or set BASE_URL), then: npm run export:motifs
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import puppeteer from "puppeteer-core";

const BASE = process.env.BASE_URL || "http://localhost:3000";
const CHROME = process.env.CHROME_PATH || "C:/Program Files/Google/Chrome/Application/chrome.exe";
const SIZE = 2000;
const drawings = [
  "lisu-couple",
  "lisu-couple-musician",
  "lisu-couple-arm-in-arm",
  "lisu-couple-dance",
  "lisu-crossbow",
  "lisu-crossed-crossbows",
  "lisu-lute",
  "lisu-basket",
  "lisu-silver-disc",
  "lisu-silver-disc-row",
  "lisu-pompom",
  "lisu-pompom-garland",
];
const themes = ["lisu-wedding-blue", "lisu-festival", "lisu-red"];
const themeLabel = { "lisu-wedding-blue": "wedding-blue", "lisu-festival": "festival", "lisu-red": "red-headdress" };

const out = join(process.cwd(), "exports");
mkdirSync(join(out, "png"), { recursive: true });
mkdirSync(join(out, "svg"), { recursive: true });

const browser = await puppeteer.launch({ executablePath: CHROME });
const page = await browser.newPage();
let count = 0;
for (const m of drawings) {
  for (const t of themes) {
    const res = await page.goto(`${BASE}/motifs/render?m=${m}&t=${t}`, { waitUntil: "networkidle0" });
    if (!res?.ok()) throw new Error(`${m} / ${t}: HTTP ${res?.status()}`);
    // Drawn at 1000 px wide; size the PNG so its longest side is SIZE.
    const box = await page.$eval("#motif svg", (s) => {
      document.documentElement.style.background = "transparent";
      document.body.style.background = "transparent";
      // The Next.js developer badge would show in the corner of the picture.
      document.querySelectorAll("nextjs-portal").forEach((n) => n.remove());
      const r = s.getBoundingClientRect();
      return { w: r.width, h: r.height };
    });
    const scale = SIZE / Math.max(box.w, box.h);
    await page.setViewport({ width: Math.ceil(box.w) + 20, height: Math.ceil(box.h) + 20, deviceScaleFactor: scale });
    const name = `${m}-${themeLabel[t]}`;
    const el = await page.$("#motif svg");
    await el.screenshot({ path: join(out, "png", `${name}.png`), omitBackground: true });

    // SVG: replace every var(--x, fallback) with the theme's actual colour, so the file stands alone.
    const svg = await page.$eval("#motif", (wrap) => {
      const css = getComputedStyle(wrap);
      const s = wrap.querySelector("svg").cloneNode(true);
      s.removeAttribute("class");
      s.removeAttribute("aria-hidden");
      s.setAttribute("xmlns", "http://www.w3.org/2000/svg");
      const [, , vw, vh] = s.getAttribute("viewBox").split(" ").map(Number);
      s.setAttribute("width", String(vw * 4));
      s.setAttribute("height", String(vh * 4));
      const resolve = (text) =>
        text.replace(/var\((--[\w-]+)(?:,\s*([^()]+?))?\)/g, (_, v, fb) => css.getPropertyValue(v).trim() || (fb || "").trim());
      return resolve(s.outerHTML);
    });
    if (svg.includes("var(")) throw new Error(`${name}.svg still has a CSS variable`);
    writeFileSync(join(out, "svg", `${name}.svg`), `<?xml version="1.0" encoding="UTF-8"?>\n${svg}\n`);
    count++;
    await page.setViewport({ width: 1100, height: 1300, deviceScaleFactor: 1 });
  }
}
await browser.close();
console.log(`Saved ${count} PNG and ${count} SVG files in exports/`);
