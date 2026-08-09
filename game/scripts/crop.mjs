// Crop a band out of a PNG and upscale it, for close inspection of the horizon.
// Usage: node scripts/crop.mjs <in.png> <out.png> <yFrac> <hFrac> [scale]
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const [inPath, outPath, yFrac = "0.5", hFrac = "0.12", scale = "1"] = process.argv.slice(2);
const b64 = fs.readFileSync(inPath).toString("base64");
fs.mkdirSync(path.dirname(outPath), { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage();
const dim = await page.evaluate(
  async ([data, yf, hf, sc]) => {
    const img = new Image();
    img.src = "data:image/png;base64," + data;
    await img.decode();
    const sy = Math.round(img.height * yf);
    const sh = Math.max(1, Math.round(img.height * hf));
    const c = document.createElement("canvas");
    c.width = Math.round(img.width * sc);
    c.height = Math.round(sh * sc);
    const ctx = c.getContext("2d");
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(img, 0, sy, img.width, sh, 0, 0, c.width, c.height);
    document.body.style.margin = "0";
    document.body.appendChild(c);
    return { w: c.width, h: c.height, srcH: img.height, sy, sh };
  },
  [b64, Number(yFrac), Number(hFrac), Number(scale)]
);
await page.setViewportSize({ width: dim.w, height: dim.h });
await page.screenshot({ path: outPath, clip: { x: 0, y: 0, width: dim.w, height: dim.h } });
await browser.close();
console.log(`crop ${inPath} rows ${dim.sy}-${dim.sy + dim.sh} of ${dim.srcH} -> ${outPath} (${dim.w}x${dim.h})`);
