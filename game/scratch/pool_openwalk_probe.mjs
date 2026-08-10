// Isolates verify_wire's ONE failing assertion: openWalk.peakR > 28 measured 22.91, which is
// exactly hypot(16.2, 16.2) -- the teleport spawn radius. The player did not move at all.
//
// Hypothesis under test: LessonTerminal.openTerminal() hands keyboard focus to the lesson iframe
// (`this.iframe.focus()`), and close() unblocks the input handler but never takes focus back, so
// after the terminal has been used once, WASD is delivered to a hidden iframe and the game's
// window-level keydown listener never fires. This needs no lesson run to reproduce.
import { chromium } from "playwright";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..", "..", "docs");
const port = 4861;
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

// Same instrument verify_wire uses: hold the key for N animation frames, report peak radius.
async function holdKey(key, frames) {
  await page.keyboard.down(key);
  const r = await page.evaluate((n) => new Promise((res) => {
    let seen = 0, peak = 0;
    const start = window.__axiomDebug.player.position.clone ? window.__axiomDebug.player.position.clone() : null;
    const cap = performance.now() + 120000;
    const t = () => {
      const p = window.__axiomDebug.player.position;
      peak = Math.max(peak, Math.hypot(p.x, p.z));
      if (++seen >= n || performance.now() > cap) {
        const moved = start ? Math.hypot(p.x - start.x, p.z - start.z) : null;
        return res({ peakR: +peak.toFixed(2), moved: moved === null ? null : +moved.toFixed(2) });
      }
      requestAnimationFrame(t);
    };
    requestAnimationFrame(t);
  }), frames);
  await page.keyboard.up(key);
  return r;
}

const focusState = () => page.evaluate(() => ({
  activeTag: document.activeElement?.tagName || null,
  activeId: document.activeElement?.id || null,
  isIframe: document.activeElement?.tagName === "IFRAME",
  terminalOpen: !!window.__axiomDebug.lessonTerminal.open,
  inputBlocked: !!window.__axiomDebug.lessonTerminal.input?.blocked,
}));

const out = {};

// --- A. baseline: walk in the open, before the terminal has ever been touched -------------------
await teleport(0, 6, 0, 40);
await page.waitForTimeout(400);
out.beforeTerminal = { ...(await holdKey("KeyW", 210)), focus: await focusState() };

// --- B. open the terminal the way a player does, then close it with Escape ----------------------
await page.evaluate(() => window.__axiomDebug.lessonTerminal.openTerminal());
await page.waitForTimeout(2500);
out.whileOpen = await focusState();
await page.keyboard.press("Escape");
await page.waitForTimeout(800);
out.afterEscape = await focusState();

// --- C. walk again, from the same spot, with the terminal closed --------------------------------
await teleport(0, 6, 0, 40);
await page.waitForTimeout(400);
out.afterTerminal = { ...(await holdKey("KeyW", 210)), focus: await focusState() };

// --- D. click the game canvas to pull focus back, then walk once more ---------------------------
await page.click("canvas", { position: { x: 700, y: 700 } });
await page.waitForTimeout(400);
await teleport(0, 6, 0, 40);
await page.waitForTimeout(400);
out.afterCanvasClick = { ...(await holdKey("KeyW", 210)), focus: await focusState() };

console.log(JSON.stringify(out, null, 1));
const moved = (x) => x.moved > 1;
console.log(`\nbaseline moved:            ${out.beforeTerminal.moved}  (peakR ${out.beforeTerminal.peakR})`);
console.log(`after terminal+Escape:     ${out.afterTerminal.moved}  (peakR ${out.afterTerminal.peakR})`);
console.log(`after clicking the canvas: ${out.afterCanvasClick.moved}  (peakR ${out.afterCanvasClick.peakR})`);
const confirmed = moved(out.beforeTerminal) && !moved(out.afterTerminal) && moved(out.afterCanvasClick);
console.log(confirmed
  ? "\nCONFIRMED: movement dies after the terminal is used and comes back on a canvas click -> focus is never returned to the document."
  : "\nNOT the focus mechanism as described -- see numbers above.");

await browser.close();
server.close();
