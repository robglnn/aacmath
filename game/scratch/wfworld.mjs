// Critic pass 3: the IN-WORLD path. Boots the production build at /game/, walks the approach,
// opens the Axion terminal, and reads the whole thing as a student would in en/es/pl.
//   node scratch/wfworld.mjs --shots=DIR
import { chromium } from "playwright";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "../../docs");
const arg = (n, d) => (process.argv.find((a) => a.startsWith(`--${n}=`)) || `=${d}`).split("=")[1];
const shotsDir = arg("shots", "");
const port = +arg("port", "4920");
if (shotsDir) fs.mkdirSync(shotsDir, { recursive: true });
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".png": "image/png" };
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
const errors = []; const failed = [];
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
page.on("pageerror", (e) => errors.push(String(e)));
page.on("requestfailed", (r) => failed.push(`${r.url()} :: ${r.failure()?.errorText}`));
const log = []; const say = (...a) => { const s = a.join(" "); log.push(s); console.log(s); };
let n = 0;
const shot = async (name) => { if (!shotsDir) return; n++; const f = path.join(shotsDir, `wfaudit_exp_world_${String(n).padStart(2, "0")}_${name}.png`); await page.screenshot({ path: f }); say(`  [shot] ${path.basename(f)}`); };

await page.goto(`http://localhost:${port}/game/`, { waitUntil: "load" });
await page.waitForTimeout(9000);
const boot = await page.evaluate(() => {
  const d = window.__axiomDebug;
  return { booted: !!d, gateSealed: d?.districtGate?.sealed, gatePos: d?.districtGate?.gatePosition?.toArray().map((v) => +v.toFixed(2)) };
});
say("BOOT: " + JSON.stringify(boot));
say("=== WHAT A STUDENT SEES ON LANDING IN THE HUB (all visible DOM text) ===");
say(await page.evaluate(() => document.body.innerText.trim()));
await shot("spawn");

async function teleport(x, z, lx, lz) {
  await page.evaluate(([px, pz, ax, az]) => {
    const d = window.__axiomDebug;
    d.player.position.set(px, 2.0, pz);
    d.player.yaw = Math.atan2(ax - px, az - pz);
    d.player.velocity?.set(0, 0, 0);
  }, [x, z, lx, lz]);
}

await teleport(0, 6, 0, 0);
await page.waitForTimeout(2500);
await shot("hub_center");
await teleport(-13.5, -13.5, boot.gatePos[0], boot.gatePos[2]);
await page.waitForTimeout(3000);
say("\n=== AT THE DISTRICT GATE (before pressing E) ===");
say(await page.evaluate(() => document.body.innerText.trim()));
await shot("at_gate");

await page.keyboard.press("KeyE");
// wait for the embedded player
let frame = null;
const deadline = Date.now() + 60000;
while (Date.now() < deadline) {
  frame = page.frames().find((f) => f.url().includes("embed=1"));
  if (frame) { try { await frame.waitForFunction(() => !!window.__axiomPlayerDebug?.state, null, { timeout: 5000 }); break; } catch {} }
  await page.waitForTimeout(500);
}
say("FRAME: " + (frame ? frame.url().replace(`http://localhost:${port}`, "") : "NONE"));
await page.waitForTimeout(2500);
say("\n=== TERMINAL OPEN (host page text) ===");
say(await page.evaluate(() => document.body.innerText.trim()));
if (frame) { say("\n=== TERMINAL OPEN (lesson iframe text) ==="); say(await frame.evaluate(() => document.body.innerText.trim())); }
await shot("terminal_open_en");

for (const loc of ["es", "pl"]) {
  const ok = await frame.evaluate((l) => {
    const s = document.querySelector("#locale");
    if (!s) return false; s.value = l; s.dispatchEvent(new Event("change", { bubbles: true })); return true;
  }, loc);
  await page.waitForTimeout(3500);
  say(`\n=== TERMINAL, locale ${loc} (switched=${ok}) ===`);
  say(await frame.evaluate(() => document.body.innerText.trim()));
  await shot(`terminal_open_${loc}`);
}
// back to en, begin the lesson so we see the in-world framing of step 1
await frame.evaluate(() => { const s = document.querySelector("#locale"); s.value = "en"; s.dispatchEvent(new Event("change", { bubbles: true })); });
await page.waitForTimeout(2500);
await frame.click("#start-btn");
await page.waitForTimeout(1500);
say("\n=== IN-WORLD, LESSON STEP 1 ===");
say(await frame.evaluate(() => document.querySelector("#app").innerText.trim()));
await shot("terminal_step1");
// how does a student get OUT?
say("EXIT AFFORDANCES (host): " + JSON.stringify(await page.evaluate(() =>
  [...document.querySelectorAll("button, .ax-lt-close, [class*=close]")].map((b) => (b.className || "") + "|" + (b.innerText || "").slice(0, 30)))));
say("\nERRORS: " + JSON.stringify(errors));
say("FAILED REQUESTS: " + JSON.stringify(failed));
if (shotsDir) fs.writeFileSync(path.join(shotsDir, "wfaudit_world_log.txt"), log.join("\n"));
await browser.close();
server.close();
