// Local-contrast probe. Usage:
//   node scratch/contrast.mjs <in.png> "<x0,y0,x1,y1,label>" ["<...>" ...]
// Reports, per rect, the luminance mean, standard deviation, and mean absolute
// neighbour gradient (the "how loud is the detail here" number). Judges keep saying
// the plaza's joints out-compete the hero; that is a local-contrast claim, so it needs
// a local-contrast measurement rather than a min/max.
import { chromium } from "playwright";
import fs from "node:fs";

const [inPath, ...rects] = process.argv.slice(2);
const b64 = fs.readFileSync(inPath).toString("base64");
const browser = await chromium.launch();
const page = await browser.newPage();
const out = await page.evaluate(
  async ([data, specs]) => {
    const img = new Image();
    img.src = "data:image/png;base64," + data;
    await img.decode();
    const c = document.createElement("canvas");
    c.width = img.width;
    c.height = img.height;
    const ctx = c.getContext("2d");
    ctx.drawImage(img, 0, 0);
    const full = ctx.getImageData(0, 0, img.width, img.height).data;
    const lum = new Float64Array(img.width * img.height);
    for (let i = 0, p = 0; i < full.length; i += 4, p++) {
      lum[p] = 0.2126 * full[i] + 0.7152 * full[i + 1] + 0.0722 * full[i + 2];
    }
    return {
      imgW: img.width,
      imgH: img.height,
      rows: specs.map((s) => {
        const [x0, y0, x1, y1, label] = s.split(",");
        const ax0 = Number(x0);
        const ay0 = Number(y0);
        const ax1 = Number(x1);
        const ay1 = Number(y1);
        let n = 0;
        let sum = 0;
        let sum2 = 0;
        let grad = 0;
        let gn = 0;
        let p99lo = [];
        for (let y = ay0; y < ay1; y++) {
          for (let x = ax0; x < ax1; x++) {
            const v = lum[y * img.width + x];
            sum += v;
            sum2 += v * v;
            n++;
            if (x + 1 < ax1 && y + 1 < ay1) {
              const gx = lum[y * img.width + x + 1] - v;
              const gy = lum[(y + 1) * img.width + x] - v;
              grad += Math.hypot(gx, gy);
              gn++;
            }
            if (p99lo.length < 400000) p99lo.push(v);
          }
        }
        p99lo.sort((a, b) => a - b);
        const q = (f) => p99lo[Math.min(p99lo.length - 1, Math.max(0, Math.round(f * (p99lo.length - 1))))];
        const mean = sum / n;
        return {
          label: label || `${ax0},${ay0}-${ax1},${ay1}`,
          mean: mean.toFixed(1),
          sd: Math.sqrt(Math.max(0, sum2 / n - mean * mean)).toFixed(1),
          grad: (grad / Math.max(1, gn)).toFixed(2),
          p02: q(0.02).toFixed(0),
          p98: q(0.98).toFixed(0),
          range98: (q(0.98) - q(0.02)).toFixed(0),
        };
      }),
    };
  },
  [b64, rects]
);
await browser.close();
console.log(`--- ${inPath} (${out.imgW}x${out.imgH})`);
console.log("label".padEnd(22), "mean".padStart(7), "sd".padStart(7), "grad".padStart(7), "p02".padStart(6), "p98".padStart(6), "rng98".padStart(7));
for (const r of out.rows) {
  console.log(r.label.padEnd(22), r.mean.padStart(7), r.sd.padStart(7), r.grad.padStart(7), r.p02.padStart(6), r.p98.padStart(6), r.range98.padStart(7));
}
