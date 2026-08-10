// Probe 2. Probe 1 disproved "focus never comes back": after openTerminal() + Escape the player
// walks 29.31 units normally. But probe 1 focused the iframe ELEMENT only. verify_wire runs the
// whole lesson by clicking buttons INSIDE the iframe's document, which puts focus on an element in
// the child document -- and a keydown there never reaches the PARENT window listener that
// LessonTerminal registers for Escape. If that listener never fires, close() never runs, and
// input.setBlocked(true) from openTerminal() is still in force: the character cannot move at all,
// which is exactly the "peakR == spawn radius" signature verify_wire reported.
import { chromium } from "playwright";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..", "..", "docs");
const port = 4863;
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
        return res({ peakR: +peak.toFixed(2), moved: +Math.hypot(p.x - sx, p.z - sz).toFixed(2) });
      requestAnimationFrame(t);
    };
    requestAnimationFrame(t);
  }), frames);
  await page.keyboard.up(key);
  return r;
}

const st = () => page.evaluate(() => ({
  terminalOpen: !!window.__axiomDebug.lessonTerminal.open,
  inputBlocked: !!window.__axiomDebug.lessonTerminal.input?.blocked,
  overlayOpen: !!document.querySelector(".ax-lt-overlay")?.classList.contains("open"),
  activeTag: document.activeElement?.tagName || null,
}));

const out = {};
out.boot = await page.evaluate(() => ({ colliders: window.__axiomDebug.world.colliders.length, sealed: window.__axiomDebug.districtGate.sealed }));

// Open the terminal and interact INSIDE the iframe, the way verify_wire's lesson run does.
await page.evaluate(() => window.__axiomDebug.lessonTerminal.openTerminal());
await page.waitForTimeout(2500);
const frame = page.frames().find((f) => f.url().includes("index.html"));
await frame.click("#start-btn").catch(() => {});
await page.waitForTimeout(600);
await frame.evaluate(() => document.querySelector("#app [data-action]")?.focus());
out.afterIframeInteraction = { ...(await st()), focusInsideIframe: await frame.evaluate(() => document.activeElement?.tagName || null) };

// Now the exact escape verify_wire sends.
await page.keyboard.press("Escape");
await page.waitForTimeout(800);
out.afterEscape = await st();

// And the exact walk verify_wire measures: out through the gate from (-16.2, -16.2).
await teleport(-16.2, -16.2, -30, -30);
await page.waitForTimeout(400);
out.openWalkStyle = await holdKey("KeyW", 210);

// Control: close the terminal properly (the close button / close()) and repeat the same walk.
await page.evaluate(() => window.__axiomDebug.lessonTerminal.close());
await page.waitForTimeout(500);
out.afterProperClose = await st();
await teleport(-16.2, -16.2, -30, -30);
await page.waitForTimeout(400);
out.walkAfterProperClose = await holdKey("KeyW", 210);

console.log(JSON.stringify(out, null, 1));
console.log(`\nEscape while focus is inside the iframe closed the terminal? ${out.afterEscape.terminalOpen === false}`);
console.log(`input still blocked after that Escape?                        ${out.afterEscape.inputBlocked}`);
console.log(`walk with terminal still open:  moved ${out.openWalkStyle.moved}  peakR ${out.openWalkStyle.peakR}`);
console.log(`walk after a real close():      moved ${out.walkAfterProperClose.moved}  peakR ${out.walkAfterProperClose.peakR}`);

await browser.close();
server.close();
