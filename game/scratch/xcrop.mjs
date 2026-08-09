// Crop an arbitrary pixel rect out of a PNG and upscale it, for close inspection.
// Usage: node scratch/xcrop.mjs <in.png> <out.png> <x0> <y0> <x1> <y1> [scale]
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const [inPath, outPath, x0, y0, x1, y1, scale = "2"] = process.argv.slice(2);
const b64 = fs.readFileSync(inPath).toString("base64");
fs.mkdirSync(path.dirname(outPath), { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage();
const out = await page.evaluate(
  async ([data, ax0, ay0, ax1, ay1, sc]) => {
    const img = new Image();
    img.src = "data:image/png;base64," + data;
    await img.decode();
    const w = ax1 - ax0;
    const h = ay1 - ay0;
    const c = document.createElement("canvas");
    c.width = Math.round(w * sc);
    c.height = Math.round(h * sc);
    const ctx = c.getContext("2d");
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(img, ax0, ay0, w, h, 0, 0, c.width, c.height);
    return c.toDataURL("image/png").split(",")[1];
  },
  [b64, Number(x0), Number(y0), Number(x1), Number(y1), Number(scale)]
);
fs.writeFileSync(outPath, Buffer.from(out, "base64"));
await browser.close();
console.log("wrote", outPath);
