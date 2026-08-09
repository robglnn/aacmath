// Stack horizon bands from several screenshots into one contact sheet.
// Usage: node scripts/montage.mjs <out.png> <yFrac> <hFrac> <in1.png> <in2.png> ...
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const [outPath, yFrac, hFrac, ...ins] = process.argv.slice(2);
const imgs = ins.map((p) => ({ name: path.basename(p), data: fs.readFileSync(p).toString("base64") }));
fs.mkdirSync(path.dirname(outPath), { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage();
const dim = await page.evaluate(
  async ([list, yf, hf]) => {
    document.body.style.cssText = "margin:0;background:#111;font:12px monospace;color:#fff";
    let W = 0;
    let H = 0;
    for (const it of list) {
      const img = new Image();
      img.src = "data:image/png;base64," + it.data;
      await img.decode();
      const sy = Math.round(img.height * yf);
      const sh = Math.max(1, Math.round(img.height * hf));
      const c = document.createElement("canvas");
      c.width = img.width;
      c.height = sh;
      c.getContext("2d").drawImage(img, 0, sy, img.width, sh, 0, 0, img.width, sh);
      const label = document.createElement("div");
      label.textContent = it.name;
      label.style.cssText = "padding:2px 4px";
      document.body.appendChild(label);
      c.style.display = "block";
      document.body.appendChild(c);
      W = Math.max(W, img.width);
      H += sh + 18;
    }
    return { w: W, h: H };
  },
  [imgs, Number(yFrac), Number(hFrac)]
);
await page.setViewportSize({ width: dim.w, height: dim.h });
await page.screenshot({ path: outPath, fullPage: true });
await browser.close();
console.log(`montage -> ${outPath} (${dim.w}x${dim.h})`);
