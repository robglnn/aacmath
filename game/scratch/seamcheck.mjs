import { chromium } from "playwright";
import fs from "node:fs";
const b64 = fs.readFileSync(process.argv[2]).toString("base64");
const browser = await chromium.launch();
const page = await browser.newPage();
const out = await page.evaluate(async (data) => {
  const img = new Image(); img.src = "data:image/png;base64," + data; await img.decode();
  const c = document.createElement("canvas"); c.width = img.width; c.height = img.height;
  const ctx = c.getContext("2d"); ctx.drawImage(img, 0, 0);
  const L = ctx.getImageData(0, 0, 1, img.height).data;
  const R = ctx.getImageData(img.width - 1, 0, 1, img.height).data;
  let worst = 0, worstY = -1; const rows = [];
  for (let y = 0; y < img.height; y++) {
    const d = Math.abs(L[y*4]-R[y*4]) + Math.abs(L[y*4+1]-R[y*4+1]) + Math.abs(L[y*4+2]-R[y*4+2]);
    if (d > worst) { worst = d; worstY = y; }
    if (y % 64 === 0) rows.push(`y=${y} L=${L[y*4]},${L[y*4+1]},${L[y*4+2]} R=${R[y*4]},${R[y*4+1]},${R[y*4+2]} d=${d}`);
  }
  return { worst, worstY, rows };
}, b64);
console.log("worst |dR|+|dG|+|dB| across wrap meridian:", out.worst, "at row", out.worstY);
console.log(out.rows.join("\n"));
await browser.close();
