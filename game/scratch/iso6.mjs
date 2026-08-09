// Attribute cloud reads: hide sprites (leaves dome painting) vs hide dome.
import { spawn } from "node:child_process";
import { chromium } from "playwright";
import path from "node:path";
import fs from "node:fs";

const outDir = process.argv[2];
const GAME = "C:/dev/math/aacmath/game";
const port = 4930 + Math.floor(Math.random() * 30);
fs.mkdirSync(outDir, { recursive: true });
const killTree = (pid) => pid && spawn("taskkill", ["/pid", String(pid), "/t", "/f"], { stdio: "ignore", shell: true });
const server = spawn("npx", ["vite", "--port", String(port), "--strictPort"], { cwd: GAME, stdio: "pipe", shell: true });
const start = Date.now();
while (Date.now() - start < 30000) {
  try { const r = await fetch(`http://localhost:${port}/`); if (r.ok) break; } catch { await new Promise((r) => setTimeout(r, 250)); }
}
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1760, height: 990 } });
await page.goto(`http://localhost:${port}/`, { waitUntil: "load" });
await page.waitForTimeout(4000);

const info = await page.evaluate(() => {
  const scene = window.__axiomDebug.scene;
  const sprites = [];
  let sky = null;
  scene.traverse((o) => {
    if (o.isSprite) sprites.push(o);
    if (o.isMesh && o.material && o.material.side === 1 && o.geometry && o.geometry.type === "SphereGeometry" && o.geometry.parameters.radius > 500) sky = o;
  });
  window.__sprites = sprites;
  window.__sky = sky;
  return { sprites: sprites.length, sky: !!sky };
});
console.log("info", JSON.stringify(info));

for (const mode of ["nosprites", "spritesonly"]) {
  for (const deg of [90, 270, 45]) {
    await page.evaluate(([m, d]) => {
      for (const s of window.__sprites) s.visible = m !== "nosprites";
      if (window.__sky) window.__sky.visible = true;
      const pl = window.__axiomDebug.player;
      pl.yaw = Math.PI + (d * Math.PI) / 180;
      pl.pitch = 0.42;
    }, [mode, deg]);
    await page.evaluate(() => new Promise((res) => requestAnimationFrame(() => requestAnimationFrame(res))));
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(outDir, `env_critic6_${mode}_${deg}.png`) });
  }
}
await browser.close();
killTree(server.pid);
console.log("iso done");
