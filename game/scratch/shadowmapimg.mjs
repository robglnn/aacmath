// Renders the sun's shadow map to a viewable PNG (contrast-stretched) so the depth buffer's
// contents can be inspected directly: is the character actually in it, and where?
import { spawn } from "node:child_process";
import { chromium } from "playwright";
import path from "node:path";
import fs from "node:fs";

const outPath = process.argv[2];
const port = 6500 + Math.floor(Math.random() * 200);
function killTree(pid) { if (pid) spawn("taskkill", ["/pid", String(pid), "/t", "/f"], { stdio: "ignore", shell: true }); }
function waitForServer(url, t) {
  const s = Date.now();
  return new Promise((res, rej) => {
    const go = async () => { try { if ((await fetch(url)).ok) return res(); } catch {} if (Date.now() - s > t) return rej(new Error("no server")); setTimeout(go, 250); };
    go();
  });
}
fs.mkdirSync(path.dirname(outPath), { recursive: true });
const server = spawn("npx", ["vite", "--port", String(port), "--strictPort"], { cwd: path.resolve(import.meta.dirname, ".."), stdio: "pipe", shell: true });
try {
  await waitForServer(`http://localhost:${port}/`, 20000);
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 900, height: 600 } });
  page.on("pageerror", (e) => console.error("PAGEERROR", String(e)));
  await page.goto(`http://localhost:${port}/`, { waitUntil: "load" });
  await page.waitForTimeout(4000);
  const out = await page.evaluate(() => {
    const d = window.__axiomDebug;
    const r = d.renderer;
    let sun = null;
    d.scene.traverse((o) => { if (o.isDirectionalLight && o.castShadow) sun = o; });
    const map = sun.shadow.map;
    const N = map.width;
    // where is the player in shadow-map UV?
    const sc = sun.shadow.camera;
    const v = d.player.position.clone();
    v.project(sc);
    const puv = [(v.x + 1) / 2, (v.y + 1) / 2];
    const cx = Math.round(puv[0] * N), cy = Math.round(puv[1] * N);
    const W = 700, H = 700;
    const x0 = Math.max(0, Math.min(N - W, cx - W / 2));
    const y0 = Math.max(0, Math.min(N - H, cy - H / 2));
    const buf = new Uint8Array(W * H * 4);
    r.readRenderTargetPixels(map, x0, y0, W, H, buf);
    const dep = new Float32Array(W * H);
    let mn = 2, mx = -1;
    for (let i = 0, j = 0; i < buf.length; i += 4, j++) {
      const z = buf[i] / 255 + buf[i + 1] / 65025 + buf[i + 2] / 16581375 + buf[i + 3] / 4228250625;
      dep[j] = z;
      if (z < 0.9999) { mn = Math.min(mn, z); mx = Math.max(mx, z); }
    }
    const c = document.createElement("canvas");
    c.width = W; c.height = H;
    const ctx = c.getContext("2d");
    const img = ctx.createImageData(W, H);
    for (let j = 0; j < dep.length; j++) {
      const z = dep[j];
      let g;
      if (z > 0.9999) g = 255;
      else g = Math.round(255 * (1 - (z - mn) / Math.max(1e-6, mx - mn)));
      // shadow map y is bottom-up; flip for viewing
      const sx = j % W, sy = H - 1 - Math.floor(j / W);
      const k = (sy * W + sx) * 4;
      img.data[k] = g; img.data[k + 1] = g; img.data[k + 2] = g; img.data[k + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
    return { url: c.toDataURL("image/png"), N, puv: puv.map((n) => +n.toFixed(4)), cx, cy, x0, y0, mn: +mn.toFixed(5), mx: +mx.toFixed(5) };
  });
  fs.writeFileSync(outPath, Buffer.from(out.url.split(",")[1], "base64"));
  delete out.url;
  console.log(JSON.stringify(out));
  await browser.close();
} finally { killTree(server.pid); }
