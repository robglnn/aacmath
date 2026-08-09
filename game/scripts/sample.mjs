// Print a coarse colour profile of one horizontal row band of a screenshot.
// Usage: node scripts/sample.mjs <in.png> <yFrac> [cols]
import { chromium } from "playwright";
import fs from "node:fs";

const [inPath, yFrac = "0.5", cols = "22"] = process.argv.slice(2);
const b64 = fs.readFileSync(inPath).toString("base64");
const browser = await chromium.launch();
const page = await browser.newPage();
const out = await page.evaluate(
  async ([data, yf, n]) => {
    const img = new Image();
    img.src = "data:image/png;base64," + data;
    await img.decode();
    const c = document.createElement("canvas");
    c.width = img.width;
    c.height = img.height;
    const ctx = c.getContext("2d");
    ctx.drawImage(img, 0, 0);
    const y = Math.round(img.height * yf);
    const rows = [];
    for (let i = 0; i < n; i++) {
      const x = Math.round(((i + 0.5) / n) * img.width);
      const d = ctx.getImageData(x, y, 1, 1).data;
      rows.push({ x, r: d[0], g: d[1], b: d[2] });
    }
    return { y, w: img.width, rows };
  },
  [b64, Number(yFrac), Number(cols)]
);
await browser.close();
console.log(`row y=${out.y} of ${inPath}`);
console.log(
  out.rows
    .map((p) => `x${String(p.x).padStart(4)} ${String(p.r).padStart(3)},${String(p.g).padStart(3)},${String(p.b).padStart(3)}`)
    .join("\n")
);
