// Probe 4 -- reproduce verify_wire's openWalk state exactly, but in ~1 minute instead of 12.
//
// Established so far: movement is fine (gate open -> peakR 45.53), the sealed walk stops at 24.47,
// Escape closes the terminal, and terminal use alone breaks nothing. The only thing left that
// verify_wire does and these probes did not is COMPLETE THE LESSON inside the iframe, which fires
// the certification ceremony and the world's unlock beat. So: drive the real lesson to completion
// through the real terminal, then take the same walk verify_wire takes, and inspect what is
// holding the character still.
import { chromium } from "playwright";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..", "..", "docs");
const port = 4867;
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
const errs = [];
page.on("pageerror", (e) => errs.push(String(e)));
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

// Everything that could plausibly be holding the character still.
const st = () => page.evaluate(() => {
  const d = window.__axiomDebug;
  const lt = d.lessonTerminal;
  return {
    sealed: d.districtGate.sealed,
    colliders: d.world.colliders.length,
    terminalOpen: !!lt.open,
    inputBlocked: !!lt.input?.blocked,
    overlayOpen: !!document.querySelector(".ax-lt-overlay")?.classList.contains("open"),
    toastShown: !!document.querySelector(".ax-lt-toast")?.classList.contains("show"),
    pointerLock: !!document.pointerLockElement,
    activeTag: document.activeElement?.tagName || null,
    openOverlays: [...document.querySelectorAll("[class*='overlay'], [class*='ceremony'], [class*='modal']")]
      .filter((e) => getComputedStyle(e).display !== "none" && getComputedStyle(e).visibility !== "hidden" && e.classList.contains("open"))
      .map((e) => e.className),
  };
});

const out = {};
await page.evaluate(() => window.__axiomDebug.lessonTerminal.openTerminal());
await page.waitForTimeout(3000);
const frame = page.frames().find((f) => f.url().includes("index.html"));
await frame.click("#start-btn").catch(() => {});
await frame.waitForSelector("#app [data-action]", { timeout: 20000 });

// Drive the whole lesson correctly, inside the real terminal iframe.
out.run = await frame.evaluate(() => {
  const d = window.__axiomPlayerDebug;
  const app = document.getElementById("app");
  const click = (a) => { const b = app.querySelector(`[data-action="${a}"]`); if (b) b.click(); return !!b; };
  const answerText = (item) => {
    const ca = item.correctAnswer;
    if (!Array.isArray(ca)) return ca && typeof ca === "object" ? Object.values(ca).join(", ") : String(ca);
    const atomic = ca.length > 1 && ca.every((e) => !/\s/.test(String(e)) && !/[+\-*/=]/.test(String(e).replace(/^[+-]/, "")));
    return atomic && item.answerMode !== "any" ? ca.join(", ") : String(ca[0]);
  };
  click("restart");
  app.querySelector('[data-action="next-step"]')?.click();
  let answered = 0, guard = 0;
  while (d.state.stepIndex < d.sequence().length && guard++ < 6000) {
    const step = d.sequence()[d.state.stepIndex];
    const items = d.flattenItems(step);
    if (!items.length) { if (!click("next-step")) break; continue; }
    const item = items[d.state.itemIndex];
    if (!item) { if (!click("next-step")) break; continue; }
    if (item.responseType === "multiple_choice") {
      const el = app.querySelector(`input[name="answer"][value="${CSS.escape(String(item.correctAnswer))}"]`);
      if (el) el.checked = true;
    } else if (item.responseType === "classification") {
      for (const sel of app.querySelectorAll("[data-classify-key]")) sel.value = item.correctAnswer[sel.getAttribute("data-classify-key")];
    } else {
      const inp = app.querySelector("#answer-input");
      if (inp) inp.value = answerText(item);
    }
    const before = d.state.stepIndex * 1000 + d.state.itemIndex;
    click("check");
    answered++;
    click("next-item");
    if (d.state.stepIndex * 1000 + d.state.itemIndex === before) break;
  }
  const g = d.worldGateState();
  return { answered, gatePassed: g.gatePassed, passedCount: g.passedCount };
});
await page.waitForTimeout(1500);
out.afterRun = await st();

// verify_wire's exact next moves.
await page.keyboard.press("Escape");
await page.waitForTimeout(800);
out.afterEscape = await st();

await teleport(-16.2, -16.2, -30, -30);
await page.waitForTimeout(400);
out.openWalk = await holdKey("KeyW", 210);
out.afterWalk = await st();

// If it was stuck, find out whether unblocking input alone restores movement.
if (out.openWalk.moved < 1) {
  await page.evaluate(() => window.__axiomDebug.lessonTerminal.input.setBlocked(false));
  await teleport(-16.2, -16.2, -30, -30);
  await page.waitForTimeout(400);
  out.walkAfterUnblock = await holdKey("KeyW", 210);
  await page.evaluate(() => window.__axiomDebug.lessonTerminal.close());
  await page.waitForTimeout(500);
  await teleport(-16.2, -16.2, -30, -30);
  await page.waitForTimeout(400);
  out.walkAfterClose = await holdKey("KeyW", 210);
}

out.pageErrors = errs.slice(0, 5);
console.log(JSON.stringify(out, null, 1));
console.log(`\nlesson answered ${out.run.answered}, gate ${out.run.gatePassed} (${out.run.passedCount}/17)`);
console.log(`openWalk after a REAL completion: moved ${out.openWalk.moved}  peakR ${out.openWalk.peakR}  (verify_wire asserts > 28)`);
if (out.walkAfterUnblock) console.log(`after setBlocked(false):          moved ${out.walkAfterUnblock.moved}  peakR ${out.walkAfterUnblock.peakR}`);
if (out.walkAfterClose) console.log(`after close():                    moved ${out.walkAfterClose.moved}  peakR ${out.walkAfterClose.peakR}`);

await browser.close();
server.close();
