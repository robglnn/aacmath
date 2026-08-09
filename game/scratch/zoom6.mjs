// Zoom into an arbitrary rect of a PNG. Usage: node scratch/zoom6.mjs <in> <out> <x> <y> <w> <h> <scale>
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const [inPath, outPath, x, y, w, h, sc = "3"] = process.argv.slice(2);
const b64 = fs.readFileSync(inPath).toString("base64");
fs.mkdirSync(path.dirname(outPath), { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage();
const dim = await page.evaluate(
  async ([data, X, Y, W, H, S]) => {
    const img = new Image();
    img.src = "data:image/png;base64," + data;
    await img.decode();
    const c = document.createElement("canvas");
    c.width = W * S;
    c.height = H * S;
    const ctx = c.getContext("2d");
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(img, X, Y, W, H, 0, 0, c.width, c.height);
    document.body.style.margin = "0";
    document.body.appendChild(c);
    return { width: c.width, height: c.height };
  },
  [b64, +x, +y, +w, +h, +sc]
);
await page.setViewportSize(dim);
await page.screenshot({ path: outPath });
await browser.close();
console.log("zoom", outPath, dim);
