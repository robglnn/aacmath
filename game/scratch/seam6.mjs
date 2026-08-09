// Chase the hard rectangular edge seen in the upper sky at yaw 90 / pitch 0.42.
import { spawn } from "node:child_process";
import { chromium } from "playwright";
import path from "node:path";
import fs from "node:fs";

const outDir = process.argv[2];
const GAME = "C:/dev/math/aacmath/game";
const port = 4890 + Math.floor(Math.random() * 30);
fs.mkdirSync(outDir, { recursive: true });
const killTree = (pid) => pid && spawn("taskkill", ["/pid", String(pid), "/t", "/f"], { stdio: "ignore", shell: true });
const server = spawn("npx", ["vite", "--port", String(port), "--strictPort"], { cwd: GAME, stdio: "pipe", shell: true });
const s0 = Date.now();
while (Date.now() - s0 < 30000) { try { const r = await fetch(`http://localhost:${port}/`); if (r.ok) break; } catch { await new Promise((r) => setTimeout(r, 250)); } }
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1760, height: 990 } });
await page.goto(`http://localhost:${port}/`, { waitUntil: "load" });
await page.waitForTimeout(4000);

await page.evaluate(() => {
  const s = window.__axiomDebug.scene;
  window.__quads = [];
  s.traverse((o) => { if (o.isMesh && o.material && o.material.transparent && o.geometry && o.geometry.type === "PlaneGeometry") window.__quads.push(o); });
  return window.__quads.length;
});
const q = await page.evaluate(() => window.__quads.length);
console.log("transparent plane quads:", q);

for (const [tag, hideQuads] of [["all", false], ["noquads", true]]) {
  await page.evaluate(([hq]) => {
    for (const o of window.__quads) o.visible = !hq;
    const pl = window.__axiomDebug.player;
    pl.yaw = Math.PI + Math.PI / 2;
    pl.pitch = 0.42;
  }, [hideQuads]);
  await page.evaluate(() => new Promise((res) => requestAnimationFrame(() => requestAnimationFrame(res))));
  await page.waitForTimeout(600);
  await page.screenshot({ path: path.join(outDir, `env_critic6_seam_${tag}.png`) });
}
await browser.close();
killTree(server.pid);
console.log("seam done");
