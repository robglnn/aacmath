// A/B the player's contact-shadow decal at an identical camera: shoot with it visible and with it
// hidden, then diff. Reports how much it actually darkens the ground and where, which is the only
// reliable read while another agent is concurrently changing the world's materials underneath.
//
// Usage: node scratch/ao_ab.mjs <outPrefix> [--yaw=deg] [--jump] [--pos=x,y,z]
import { spawn } from "node:child_process";
import { chromium } from "playwright";
import path from "node:path";
import fs from "node:fs";

const args = process.argv.slice(2);
const prefix = args[0];
const flag = (n, d) => {
  const h = args.find((a) => a.startsWith(`--${n}=`));
  return h ? h.split("=").slice(1).join("=") : d;
};
fs.mkdirSync(path.dirname(prefix), { recursive: true });

const port = 4830 + Math.floor(Math.random() * 60);
const server = spawn("npx", ["vite", "--port", String(port), "--strictPort"], {
  cwd: path.resolve(import.meta.dirname, ".."),
  stdio: "pipe",
  shell: true,
});
const start = Date.now();
while (Date.now() - start < 25000) {
  try {
    const r = await fetch(`http://localhost:${port}/`);
    if (r.ok) break;
  } catch {
    await new Promise((r) => setTimeout(r, 250));
  }
}
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1760, height: 990 } });
await page.route("**/@vite/client", (route) => route.fulfill({ body: "export {}", contentType: "text/javascript" }));
const errors = [];
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
page.on("pageerror", (e) => errors.push(String(e)));
await page.goto(`http://localhost:${port}/`, { waitUntil: "load" });
await page.waitForTimeout(3500);

const yaw = flag("yaw", null);
const pos = flag("pos", null);
const pitch = flag("pitch", null);
if (yaw !== null || pos !== null || pitch !== null) {
  await page.evaluate(([y, p, pi]) => {
    const pl = window.__axiomDebug.player;
    if (y !== null) pl.yaw = Math.PI + (Number(y) * Math.PI) / 180;
    if (pi !== null) pl.pitch = (Number(pi) * Math.PI) / 180;
    if (p !== null) {
      const [x, yy, z] = p.split(",").map(Number);
      pl.position.set(x, yy, z);
    }
  }, [yaw, pos, pitch]);
  await page.waitForTimeout(600);
}
if (args.includes("--jump")) {
  await page.evaluate(() => {
    const pl = window.__axiomDebug.player;
    pl.velocity.y = 8.4;
    pl.grounded = false;
    pl.position.y += 0.9;
  });
}
const state = await page.evaluate((n) => {
  const p = window.__axiomDebug.player;
  for (let i = 0; i < n; i++) p.updateCamera(1 / 30);
  const d = p.contactShadow;
  return {
    playerPos: p.position.toArray().map((v) => +v.toFixed(2)),
    grounded: p.grounded,
    state: p.state,
    decalVisible: d.visible,
    decalY: +d.position.y.toFixed(3),
    feetY: +(p.position.y - 1.3).toFixed(3),
    opacity: +d.material.opacity.toFixed(3),
    scale: +d.scale.x.toFixed(3),
  };
}, 90);
console.log("state:", JSON.stringify(state));

// Freeze the sim so the two frames are pixel-identical apart from the decal.
await page.evaluate(() => {
  const p = window.__axiomDebug.player;
  p.__realUpdate = p.update;
  p.update = function () {};
  const w = window.__axiomDebug.world;
  if (w && w.update) w.update = function () {};
});
await page.waitForTimeout(500);
await page.screenshot({ path: `${prefix}_on.png` });
await page.evaluate(() => {
  window.__axiomDebug.player.contactShadow.visible = false;
});
await page.waitForTimeout(500);
await page.screenshot({ path: `${prefix}_off.png` });

// Diff in-page.
const on = fs.readFileSync(`${prefix}_on.png`).toString("base64");
const off = fs.readFileSync(`${prefix}_off.png`).toString("base64");
const diff = await page.evaluate(
  async ([a, b]) => {
    const load = async (d) => {
      const i = new Image();
      i.src = "data:image/png;base64," + d;
      await i.decode();
      const c = document.createElement("canvas");
      c.width = i.width;
      c.height = i.height;
      c.getContext("2d").drawImage(i, 0, 0);
      return c.getContext("2d").getImageData(0, 0, i.width, i.height);
    };
    const A = await load(a);
    const B = await load(b);
    let minX = 1e9, minY = 1e9, maxX = -1, maxY = -1, maxD = 0, sum = 0, n = 0, mxAt = null;
    for (let y = 0; y < A.height; y++) {
      for (let x = 0; x < A.width; x++) {
        const i = (y * A.width + x) * 4;
        const d = (B.data[i] - A.data[i] + B.data[i + 1] - A.data[i + 1] + B.data[i + 2] - A.data[i + 2]) / 3;
        if (d > 2) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
          sum += d;
          n++;
          if (d > maxD) {
            maxD = d;
            mxAt = [x, y];
          }
        }
      }
    }
    let pct = 0;
    if (mxAt) {
      const i = (mxAt[1] * A.width + mxAt[0]) * 4;
      const before = (B.data[i] + B.data[i + 1] + B.data[i + 2]) / 3;
      pct = before > 0 ? (maxD / before) * 100 : 0;
    }
    return { box: [minX, minY, maxX, maxY], w: maxX - minX, h: maxY - minY, maxDarken: +maxD.toFixed(1), maxAt: mxAt, maxPct: +pct.toFixed(1), meanDarken: n ? +(sum / n).toFixed(1) : 0, pixels: n };
  },
  [on, off]
);
console.log("decal contribution:", JSON.stringify(diff));
console.log("errors:", errors);
await browser.close();
spawn("taskkill", ["/pid", String(server.pid), "/t", "/f"], { stdio: "ignore", shell: true });
