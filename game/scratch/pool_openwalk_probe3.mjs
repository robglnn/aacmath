// Probe 3. Probe 2 showed the sealed walk stops at 24.47 (verify_wire's sealedWalk exactly) and
// that Escape does close the terminal. So the 22.91 "did not move at all" reading needs the gate
// OPEN. Two candidates left:
//   (a) geometry -- opening the gate leaves something in the doorway, so the player is stuck;
//   (b) state -- the completion ceremony leaves the character input-blocked.
// This walks the same line with the gate opened directly (no lesson), then again after driving the
// gate open through its real "axiom-lesson-complete" message path.
import { chromium } from "playwright";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..", "..", "docs");
const port = 4865;
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".png": "image/png", ".svg": "image/svg+xml" };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]);
  if (p.endsWith("/")) p += "index.html";
  const file = path.join(root, p);
  if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); return res.end("nf"); }
  res.writeHead(200, { "Content-Type": types[path.extname(file)] || "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(port, r));

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(`http://localhost:${port}/game/`, { waitUntil: "load" });
await page.waitForTimeout(6000);

const teleport = (x, z, lookX, lookZ) =>
  page.evaluate(([px, pz, lx, lz]) => {
    const d = window.__axiomDebug;
    d.player.position.set(px, 2.0, pz);
    d.player.yaw = Math.atan2(lx - px, lz - pz);
    if (d.player.velocity) d.player.velocity.set(0, 0, 0);
  }, [x, z, lookX, lookZ]);

async function holdKey(key, frames) {
  await page.keyboard.down(key);
  const r = await page.evaluate((n) => new Promise((res) => {
    let seen = 0, peak = 0;
    const s = window.__axiomDebug.player.position;
    const sx = s.x, sz = s.z;
    const cap = performance.now() + 120000;
    const t = () => {
      const p = window.__axiomDebug.player.position;
      peak = Math.max(peak, Math.hypot(p.x, p.z));
      if (++seen >= n || performance.now() > cap)
        return res({ peakR: +peak.toFixed(2), moved: +Math.hypot(p.x - sx, p.z - sz).toFixed(2), x: +p.x.toFixed(2), z: +p.z.toFixed(2) });
      requestAnimationFrame(t);
    };
    requestAnimationFrame(t);
  }), frames);
  await page.keyboard.up(key);
  return r;
}

const st = async () => ({
  ...(await page.evaluate(() => ({
    sealed: window.__axiomDebug.districtGate.sealed,
    colliders: window.__axiomDebug.world.colliders.length,
    terminalOpen: !!window.__axiomDebug.lessonTerminal.open,
    inputBlocked: !!window.__axiomDebug.lessonTerminal.input?.blocked,
  }))),
});

const out = {};
out.beforeOpen = await st();

// (a) open the gate directly -- no lesson, no terminal, nothing else touched.
await page.evaluate(() => window.__axiomDebug.districtGate.open({ instant: true }));
await page.waitForTimeout(1200);
out.afterDirectOpen = await st();
await teleport(-16.2, -16.2, -30, -30);
await page.waitForTimeout(400);
out.walkGateOpen = await holdKey("KeyW", 210);

// (b) now use the terminal too, then walk again -- terminal use + gate open together.
await page.evaluate(() => window.__axiomDebug.lessonTerminal.openTerminal());
await page.waitForTimeout(2500);
const frame = page.frames().find((f) => f.url().includes("index.html"));
await frame.click("#start-btn").catch(() => {});
await page.waitForTimeout(500);
await page.keyboard.press("Escape");
await page.waitForTimeout(800);
out.afterTerminalUse = await st();
await teleport(-16.2, -16.2, -30, -30);
await page.waitForTimeout(400);
out.walkGateOpenAfterTerminal = await holdKey("KeyW", 210);

console.log(JSON.stringify(out, null, 1));
console.log(`\ngate open, no terminal:        moved ${out.walkGateOpen.moved}  peakR ${out.walkGateOpen.peakR}  (verify_wire needs > 28)`);
console.log(`gate open, after terminal use: moved ${out.walkGateOpenAfterTerminal.moved}  peakR ${out.walkGateOpenAfterTerminal.peakR}`);

await browser.close();
server.close();
