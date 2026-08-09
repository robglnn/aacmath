// Clip/gradation probe. Usage:
//   node scratch/probe.mjs <in.png> <x0> <y0> <x1> <y1> [label]
// Reports min/max/mean per channel over the rect, the count of near-clipped pixels
// (all channels >= 248), and a 5x5 sample grid, so "is the head blowing out" is a
// measurement rather than an impression.
import { chromium } from "playwright";
import fs from "node:fs";

const [inPath, x0, y0, x1, y1, label = ""] = process.argv.slice(2);
const b64 = fs.readFileSync(inPath).toString("base64");
const browser = await chromium.launch();
const page = await browser.newPage();
const out = await page.evaluate(
  async ([data, ax0, ay0, ax1, ay1]) => {
    const img = new Image();
    img.src = "data:image/png;base64," + data;
    await img.decode();
    const c = document.createElement("canvas");
    c.width = img.width;
    c.height = img.height;
    const ctx = c.getContext("2d");
    ctx.drawImage(img, 0, 0);
    const w = ax1 - ax0;
    const h = ay1 - ay0;
    const d = ctx.getImageData(ax0, ay0, w, h).data;
    const mn = [255, 255, 255];
    const mx = [0, 0, 0];
    const sum = [0, 0, 0];
    let clipped = 0;
    let n = 0;
    for (let i = 0; i < d.length; i += 4) {
      for (let k = 0; k < 3; k++) {
        mn[k] = Math.min(mn[k], d[i + k]);
        mx[k] = Math.max(mx[k], d[i + k]);
        sum[k] += d[i + k];
      }
      if (d[i] >= 248 && d[i + 1] >= 248 && d[i + 2] >= 248) clipped++;
      n++;
    }
    const grid = [];
    for (let gy = 0; gy < 5; gy++) {
      const row = [];
      for (let gx = 0; gx < 5; gx++) {
        const px = Math.round(ax0 + ((gx + 0.5) / 5) * w);
        const py = Math.round(ay0 + ((gy + 0.5) / 5) * h);
        const p = ctx.getImageData(px, py, 1, 1).data;
        row.push(`${p[0]},${p[1]},${p[2]}`);
      }
      grid.push(row.join("  "));
    }
    return {
      imgW: img.width,
      imgH: img.height,
      mn,
      mx,
      mean: sum.map((s) => Math.round(s / n)),
      clipped,
      n,
      grid,
    };
  },
  [b64, Number(x0), Number(y0), Number(x1), Number(y1)]
);
await browser.close();
console.log(`--- ${label || inPath} rect(${x0},${y0})-(${x1},${y1}) of ${out.imgW}x${out.imgH}`);
console.log(`min  ${out.mn.join(",")}   max ${out.mx.join(",")}   mean ${out.mean.join(",")}`);
console.log(`near-clipped(all>=248): ${out.clipped}/${out.n} (${((100 * out.clipped) / out.n).toFixed(2)}%)`);
console.log(out.grid.join("\n"));
