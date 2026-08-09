// Renders the same frame twice - once normally, once with the sun's castShadow disabled - and
// writes an amplified difference image. Wherever the two differ, a shadow is landing. This makes
// "is the shadow there and where" a measurement instead of an impression.
import { spawn } from "node:child_process";
import { chromium } from "playwright";
import path from "node:path";
import fs from "node:fs";

const outDir = process.argv[2];
// --nodecal hides Player.js's contact-shadow blob in BOTH shots, so the difference isolates the
// sun's real cast shadow from the decal that sits on top of its near end.
const noDecal = process.argv.includes("--nodecal");
const port = 6300 + Math.floor(Math.random() * 200);
function killTree(pid) { if (pid) spawn("taskkill", ["/pid", String(pid), "/t", "/f"], { stdio: "ignore", shell: true }); }
function waitForServer(url, t) {
  const s = Date.now();
  return new Promise((res, rej) => {
    const go = async () => { try { if ((await fetch(url)).ok) return res(); } catch {} if (Date.now() - s > t) return rej(new Error("no server")); setTimeout(go, 250); };
    go();
  });
}
fs.mkdirSync(outDir, { recursive: true });
const server = spawn("npx", ["vite", "--port", String(port), "--strictPort"], { cwd: path.resolve(import.meta.dirname, ".."), stdio: "pipe", shell: true });
try {
  await waitForServer(`http://localhost:${port}/`, 20000);
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1760, height: 990 } });
  page.on("pageerror", (e) => console.error("PAGEERROR", String(e)));
  await page.goto(`http://localhost:${port}/`, { waitUntil: "load" });
  await page.waitForTimeout(3500);
  await page.evaluate((hideDecal) => {
    const d = window.__axiomDebug;
    for (let i = 0; i < 90; i++) d.player.updateCamera(1 / 30);
    if (hideDecal) {
      const blob = d.scene.getObjectByName("playerContactShadow");
      if (blob) blob.visible = false;
      d.player.updateContactShadow = () => {};
    }
    // Freeze everything animated (idle sway, banner cloth, emissive pulse, motes) so the only
    // thing that can differ between the two shots is the shadow term.
    d.player.update = () => {};
    d.world.update = () => {};
    d.buildSystem.update = () => {};
  }, noDecal);
  await page.waitForTimeout(1200);
  await page.screenshot({ path: `${outDir}/diff_on.png` });
  await page.evaluate(() => {
    let sun = null;
    window.__axiomDebug.scene.traverse((o) => { if (o.isDirectionalLight && o.castShadow) sun = o; });
    sun.castShadow = false;
  });
  await page.waitForTimeout(2500);
  await page.screenshot({ path: `${outDir}/diff_off.png` });
  await page.close();

  // build the amplified difference
  const a = fs.readFileSync(`${outDir}/diff_on.png`).toString("base64");
  const b = fs.readFileSync(`${outDir}/diff_off.png`).toString("base64");
  const p2 = await browser.newPage();
  const stats = await p2.evaluate(async ([da, db]) => {
    const load = async (d) => { const i = new Image(); i.src = "data:image/png;base64," + d; await i.decode(); return i; };
    const ia = await load(da), ib = await load(db);
    const c = document.createElement("canvas");
    c.width = ia.width; c.height = ia.height;
    const ctx = c.getContext("2d");
    ctx.drawImage(ia, 0, 0);
    const A = ctx.getImageData(0, 0, c.width, c.height);
    ctx.clearRect(0, 0, c.width, c.height);
    ctx.drawImage(ib, 0, 0);
    const B = ctx.getImageData(0, 0, c.width, c.height);
    let maxd = 0, n = 0;
    let minx = 1e9, maxx = -1, miny = 1e9, maxy = -1;
    for (let i = 0; i < A.data.length; i += 4) {
      const d0 = Math.abs(A.data[i] - B.data[i]) + Math.abs(A.data[i + 1] - B.data[i + 1]) + Math.abs(A.data[i + 2] - B.data[i + 2]);
      maxd = Math.max(maxd, d0);
      const v = Math.min(255, d0 * 3);
      if (d0 > 24) {
        n++;
        const px = (i / 4) % c.width, py = Math.floor(i / 4 / c.width);
        if (px < minx) minx = px; if (px > maxx) maxx = px;
        if (py < miny) miny = py; if (py > maxy) maxy = py;
      }
      A.data[i] = A.data[i + 1] = A.data[i + 2] = v;
      A.data[i + 3] = 255;
    }
    ctx.putImageData(A, 0, 0);
    return { url: c.toDataURL("image/png"), maxd, changedPixels: n, bbox: [minx, miny, maxx, maxy], w: c.width, h: c.height };
  }, [a, b]);
  fs.writeFileSync(`${outDir}/diff_amp.png`, Buffer.from(stats.url.split(",")[1], "base64"));
  console.log(JSON.stringify({ maxd: stats.maxd, changedPixels: stats.changedPixels, bbox: stats.bbox, w: stats.w, h: stats.h }));
  await browser.close();
} finally { killTree(server.pid); }
