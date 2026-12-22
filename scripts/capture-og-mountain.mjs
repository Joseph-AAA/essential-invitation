/**
 * Captures the drawn Hkakabo Razi scene (src/designs/woven-border/scenes/PutaoDrawing.tsx)
 * in each Lisu theme at 1200×630, for the link-preview pictures (og-assets/putao-drawn-*.png).
 * Run it again after changing the drawing:
 *   npm run build && npx next start -p 3123     (in one terminal)
 *   node scripts/capture-og-mountain.mjs        (in another, from the project folder)
 */
import puppeteer from "puppeteer-core";

const browser = await puppeteer.launch({ executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe" });
const page = await browser.newPage();
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
// In the order of the sample bar's colour buttons.
const themes = ["wedding-blue", "festival", "red-headdress"];
for (let i = 0; i < themes.length; i++) {
  await page.setViewport({ width: 1300, height: 900, deviceScaleFactor: 1 });
  await page.goto("http://localhost:3123/essential-lisu", { waitUntil: "networkidle0" });
  await page.evaluate(() => [...document.querySelectorAll("button")].find((b) => /seal|open/i.test(b.getAttribute("aria-label") || b.textContent))?.click());
  await wait(3500);
  if (i) {
    await page.evaluate((n) => [...(document.querySelector(".fixed.bottom-0")?.querySelectorAll("button") ?? [])][n]?.click(), i);
    await wait(800);
  }
  await page.evaluate(() => {
    const scene = document.querySelector(".pz-scene");
    scene.querySelectorAll(".pz-snow").forEach((f) => f.remove());
    Object.assign(scene.style, { position: "fixed", top: "0", left: "0", width: "1200px", height: "630px", zIndex: "9999", maskImage: "none", webkitMaskImage: "none" });
    window.scrollTo(0, 0);
  });
  await wait(300);
  await page.screenshot({ path: `og-assets/putao-drawn-${themes[i]}.png`, clip: { x: 0, y: 0, width: 1200, height: 630 } });
  console.log("saved", themes[i]);
}
await browser.close();
