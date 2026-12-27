/**
 * Draws the blossom branches of the Classic couple design (our own artwork, no outside images):
 *   public/scenes/blossom-branch.webp        reaches in from the left
 *   public/scenes/blossom-branch-right.webp  reaches in from the right
 * Run: node scripts/draw-blossom-branch.mjs
 * Easy changes: PINKS, LEAVES, BARK, and the branch shapes in LEFT / RIGHT.
 */
import sharp from "sharp";

const W = 1200;
const H = 640;
const PINKS = [["#fff6f6", "#f7c3cd"], ["#fff0f2", "#f2a9b9"], ["#fffafa", "#f9d5db"]];
const LEAVES = [["#a9c48a", "#6f9558"], ["#bccf98", "#84a566"]];
const BARK = ["#8a6a58", "#5b4238", "#b3937d"];

// Each limb: four bezier points, thickness at the start and the end, how many blossoms.
// The first is the main branch; the others grow out of it (`from`: 0 = where it enters, 1 = its tip).
const LEFT = {
  seed: 11,
  limbs: [
    { p: [[-40, 190], [260, 120], [560, 250], [1000, 330]], w: [34, 5], n: 13 },
    { p: [[250, 170], [360, 90], [470, 80], [600, 95]], w: [13, 3], n: 5, from: 0.3 },
    { p: [[330, 185], [400, 330], [480, 420], [530, 540]], w: [14, 3], n: 6, from: 0.36 },
    { p: [[600, 240], [720, 180], [810, 170], [900, 185]], w: [10, 3], n: 4, from: 0.62 },
    { p: [[690, 265], [760, 360], [800, 420], [815, 480]], w: [9, 3], n: 4, from: 0.7 },
    { p: [[90, 180], [150, 290], [190, 350], [215, 420]], w: [12, 3], n: 4, from: 0.16 },
  ],
};
const RIGHT = {
  seed: 47,
  limbs: [
    { p: [[-40, 150], [240, 210], [520, 170], [960, 300]], w: [32, 5], n: 12 },
    { p: [[180, 180], [270, 300], [370, 380], [400, 510]], w: [15, 3], n: 6, from: 0.26 },
    { p: [[380, 185], [490, 100], [590, 95], [710, 110]], w: [12, 3], n: 5, from: 0.42 },
    { p: [[560, 195], [630, 310], [700, 370], [725, 450]], w: [11, 3], n: 5, from: 0.6 },
    { p: [[770, 235], [860, 200], [940, 200], [1010, 215]], w: [7, 3], n: 3, from: 0.78 },
  ],
};

function draw({ seed, limbs }) {
  let s = seed;
  const r = () => ((s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296);
  const f = (n) => n.toFixed(1);
  const at = ([a, b, c, d], t) => [0, 1].map((k) => (1 - t) ** 3 * a[k] + 3 * (1 - t) ** 2 * t * b[k] + 3 * (1 - t) * t * t * c[k] + t ** 3 * d[k]);
  const petal = "M0 0C-15 -8 -19 -29 -6 -37Q-2 -39 0 -34Q2 -39 6 -37C19 -29 15 -8 0 0Z";
  const wood = [];
  const back = [];
  const front = [];

  const leaf = (x, y, rot, k) => {
    const c = Math.floor(r() * LEAVES.length);
    back.push(`<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(k)})"><path d="M0 0C12 -15 38 -16 58 0C38 13 12 13 0 0Z" fill="url(#l${c})"/><path d="M3 0Q30 -3 54 0" stroke="#fff" stroke-opacity=".45" stroke-width="1.2" fill="none"/></g>`);
  };
  const flower = (x, y, k) => {
    const c = Math.floor(r() * PINKS.length);
    const turn = r() * 72;
    const squash = 0.72 + r() * 0.28;
    let g = "";
    for (let i = 0; i < 5; i++) g += `<path d="${petal}" transform="rotate(${f(turn + i * 72 + (r() - 0.5) * 10)}) scale(${(0.93 + r() * 0.16).toFixed(2)})" fill="url(#p${c})" stroke="#e08fa3" stroke-opacity=".55" stroke-width=".9"/>`;
    g += `<circle r="8" fill="#e58a9f" opacity=".45"/>`;
    for (let i = 0; i < 11; i++) {
      const a = (i / 11) * 6.283 + r() * 0.3;
      const d = 10 + r() * 8;
      g += `<path d="M0 0L${f(Math.cos(a) * d)} ${f(Math.sin(a) * d)}" stroke="#c9667f" stroke-width=".9"/><circle cx="${f(Math.cos(a) * d)}" cy="${f(Math.sin(a) * d)}" r="1.9" fill="#e6ae3c"/>`;
    }
    front.push(`<g transform="translate(${f(x)} ${f(y)}) rotate(${f(r() * 360)}) scale(${k.toFixed(2)} ${(k * squash).toFixed(2)})">${g}</g>`);
  };
  const bud = (x, y, k) => {
    const rot = (r() - 0.5) * 120;
    back.push(`<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${k.toFixed(2)})"><path d="M0 0Q3 -14 0 -26" stroke="${BARK[0]}" stroke-width="2.4" fill="none"/><path d="M0 -22C-12 -28 -10 -44 0 -50C10 -44 12 -28 0 -22Z" fill="url(#p1)" stroke="#e08fa3" stroke-width=".9"/><path d="M-6 -24Q0 -34 6 -24Q0 -18 -6 -24Z" fill="#9c5a55"/></g>`);
  };

  limbs.forEach(({ p: given, w, n, from }, li) => {
    // A side twig starts exactly on the main branch, `from` of the way along it.
    const p = li ? [at(limbs[0].p, from), ...given.slice(1)] : given;
    // Wood: a tapering shape with a slightly uneven edge, then a light upper edge.
    const up = [];
    const down = [];
    for (let i = 0; i <= 40; i++) {
      const t = i / 40;
      const [x, y] = at(p, t);
      const [x2, y2] = at(p, t + 0.01);
      const L = Math.hypot(x2 - x, y2 - y);
      const half = (w[0] + (w[1] - w[0]) * t ** 0.8) / 2 * (0.88 + r() * 0.24);
      const nx = -(y2 - y) / L;
      const ny = (x2 - x) / L;
      up.push([x - nx * half, y - ny * half]);
      down.push([x + nx * half, y + ny * half]);
    }
    const line = (a) => a.map(([x, y]) => `${f(x)} ${f(y)}`).join("L");
    wood.push(`<path d="M${line(up)}L${line(down.reverse())}Z" fill="url(#bark)"/><path d="M${line(up)}" fill="none" stroke="${BARK[2]}" stroke-width="${f(1 + w[0] / 14)}" stroke-opacity=".8" stroke-linejoin="round"/>`);

    for (let i = 0; i < n; i++) {
      const t = li === 0 ? 0.12 + (0.88 * (i + r() * 0.6)) / n : 0.22 + (0.72 * (i + r() * 0.5)) / n;
      const [x, y] = at(p, Math.min(t, 1));
      const spread = 30;
      const fx = x + (r() - 0.5) * spread;
      const fy = y + (r() - 0.5) * spread * 1.4;
      if (r() < 0.6) leaf(x, y, r() * 360, 0.75 + r() * 0.5);
      if (r() < 0.55) bud(x, y, 0.7 + r() * 0.35);
      flower(fx, fy, (0.78 + r() * 0.5) * (li ? 1.1 - 0.45 * t : 1)); // smaller towards the tip of a twig
    }
    const [ex, ey] = at(p, 1);
    bud(ex, ey, 0.9);
    leaf(ex, ey, r() * 90, 0.8);
  });

  const grad = (id, [a, b]) => `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  const petals = PINKS.map(([a, b], i) => `<radialGradient id="p${i}" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="40"><stop offset="0" stop-color="${b}"/><stop offset=".45" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`).join("");
  // A soft uneven edge, like brushwork, and a faint shadow so pale petals show on pale paper.
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><defs>${petals}${LEAVES.map((c, i) => grad(`l${i}`, c)).join("")}${grad("bark", BARK)}<filter id="brush" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="7" result="d"/><feDropShadow in="d" dx="1" dy="3" stdDeviation="2.5" flood-color="#7a4b5a" flood-opacity=".28"/></filter></defs><g filter="url(#brush)">${wood.join("")}${back.join("")}${front.join("")}</g></svg>`;
}

const save = async (shape, file, mirror) => {
  const img = sharp(Buffer.from(draw(shape)));
  const info = await (mirror ? img.flop() : img).webp({ quality: 82, alphaQuality: 85 }).toFile(file);
  console.log(file, `${Math.round(info.size / 1024)} KB`);
};
await Promise.all([save(LEFT, "public/scenes/blossom-branch.webp", false), save(RIGHT, "public/scenes/blossom-branch-right.webp", true)]);
