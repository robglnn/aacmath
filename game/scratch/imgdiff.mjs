// Amplified difference between two screenshots, plus a per-rect changed-pixel census.
// Usage: node scratch/imgdiff.mjs <a.png> <b.png> <out.png> [gain=8]
//
// "Did that edit actually reach the screen, and where?" keeps being answered by eye off two
// full-frame shots, which is exactly how a round gets spent tuning a texture that was never
// being sampled. This makes it a measurement.
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const [aPath, bPath, outPath, gain = "8"] = process.argv.slice(2);
const a64 = fs.readFileSync(aPath).toString("base64");
const b64 = fs.readFileSync(bPath).toString("base64");
fs.mkdirSync(path.dirname(outPath), { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage();
const out = await page.evaluate(
  async ([da, db, g]) => {
    const load = async (d) => {
      const img = new Image();
      img.src = "data:image/png;base64," + d;
      await img.decode();
      const c = document.createElement("canvas");
      c.width = img.width;
      c.height = img.height;
      c.getContext("2d").drawImage(img, 0, 0);
      return c;
    };
    const ca = await load(da);
    const cb = await load(db);
    const w = ca.width;
    const h = ca.height;
    const A = ca.getContext("2d").getImageData(0, 0, w, h).data;
    const B = cb.getContext("2d").getImageData(0, 0, w, h).data;
    const oc = document.createElement("canvas");
    oc.width = w;
    oc.height = h;
    const octx = oc.getContext("2d");
    const od = octx.createImageData(w, h);
    // 8x8 blocks of "how many pixels here moved by more than 2 levels", so the report can name
    // regions instead of just showing a picture.
    const bw = Math.ceil(w / 8);
    const blocks = new Int32Array(bw * Math.ceil(h / 8));
    let changed = 0;
    for (let i = 0, p = 0; i < A.length; i += 4, p++) {
      let d = 0;
      for (let k = 0; k < 3; k++) d = Math.max(d, Math.abs(A[i + k] - B[i + k]));
      const v = Math.min(255, d * g);
      od.data[i] = od.data[i + 1] = od.data[i + 2] = v;
      od.data[i + 3] = 255;
      if (d > 2) {
        changed++;
        const x = p % w;
        const y = (p / w) | 0;
        blocks[((y / 8) | 0) * bw + ((x / 8) | 0)]++;
      }
    }
    octx.putImageData(od, 0, 0);
    // Coarse 12x8 grid summary of where the change lives.
    const rows = [];
    for (let gy = 0; gy < 8; gy++) {
      const row = [];
      for (let gx = 0; gx < 12; gx++) {
        const x0 = Math.floor((gx * w) / 12);
        const x1 = Math.floor(((gx + 1) * w) / 12);
        const y0 = Math.floor((gy * h) / 8);
        const y1 = Math.floor(((gy + 1) * h) / 8);
        let n = 0;
        let tot = 0;
        for (let y = y0; y < y1; y++) {
          for (let x = x0; x < x1; x++) {
            const i = (y * w + x) * 4;
            let d = 0;
            for (let k = 0; k < 3; k++) d = Math.max(d, Math.abs(A[i + k] - B[i + k]));
            if (d > 2) n++;
            tot++;
          }
        }
        row.push(String(Math.round((100 * n) / tot)).padStart(4));
      }
      rows.push(row.join(""));
    }
    return { w, h, changed, total: w * h, png: oc.toDataURL("image/png"), rows };
  },
  [a64, b64, Number(gain)]
);
await browser.close();
fs.writeFileSync(outPath, Buffer.from(out.png.split(",")[1], "base64"));
console.log(`${aPath} vs ${bPath}  (${out.w}x${out.h})`);
console.log(`changed(>2 levels): ${out.changed}/${out.total} (${((100 * out.changed) / out.total).toFixed(2)}%)`);
console.log("percent-changed grid (12 cols x 8 rows, top-left = frame top-left):");
for (const r of out.rows) console.log(r);
console.log(`diff image: ${outPath}`);
