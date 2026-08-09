// Confirms the locale-wipe inside the REAL in-world terminal iframe, production build at /game/.
import { chromium } from "playwright";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
const root = path.resolve(import.meta.dirname, "../../docs");
const port = 4899;
const shots = process.argv.find((a) => a.startsWith("--shots="))?.split("=")[1];
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".png": "image/png" };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]);
  if (p.endsWith("/")) p += "index.html";
  const f = path.join(root, p);
  if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end("nf"); }
  res.writeHead(200, { "Content-Type": types[path.extname(f)] || "application/octet-stream" });
  fs.createReadStream(f).pipe(res);
});
await new Promise((r) => server.listen(port, r));
const browser = await chromium.launch();
const pg = await browser.newPage({ viewport: { width: 1440, height: 900 } });
pg.setDefaultNavigationTimeout(120000);
const errs = [];
pg.on("pageerror", (e) => errs.push(String(e)));
await pg.goto(`http://localhost:${port}/game/`, { waitUntil: "load" });
await pg.waitForTimeout(7000);
await pg.evaluate(() => { const d = window.__axiomDebug; d.player.position.set(-13.5, 2.0, -13.5); d.player.yaw = Math.atan2(-4.5, -4.5); });
await pg.waitForTimeout(1500);
await pg.keyboard.press("KeyE");
await pg.waitForTimeout(5000);
const fr = pg.frames().find((f) => f.url().includes("embed=1"));
await fr.waitForSelector("#start-btn:not([disabled])", { timeout: 30000 });
await fr.click("#start-btn");
await pg.waitForTimeout(600);
// drive everything correctly except EVAL-NEGATIVE
const before = await fr.evaluate(() => {
  const d = window.__axiomPlayerDebug, app = document.getElementById("app");
  const click = (a) => { const b = app.querySelector(`[data-action="${a}"]`); if (b) b.click(); return !!b; };
  const txt = (ca) => Array.isArray(ca) ? ca.join(", ") : (ca && typeof ca === "object" ? Object.values(ca).join(", ") : String(ca));
  let g = 0;
  while (d.state.stepIndex < d.sequence().length && g++ < 4000) {
    const step = d.sequence()[d.state.stepIndex], items = d.flattenItems(step);
    if (!items.length) { if (!click("next-step")) break; continue; }
    const it = items[d.state.itemIndex];
    if (!it) { if (!click("next-step")) break; continue; }
    const kk = it.kpIds || (it._kpGroup ? [it._kpGroup] : []);
    const wrong = step.type === "independent_practice" && kk.includes("ALG1-EVAL-NEGATIVE");
    if (it.responseType === "multiple_choice") {
      const w = wrong ? (it.options || []).map((o) => o.id).find((i) => i !== String(it.correctAnswer)) : String(it.correctAnswer);
      const el = app.querySelector(`input[name="answer"][value="${CSS.escape(String(w))}"]`); if (el) el.checked = true;
    } else if (it.responseType === "classification") {
      for (const s of app.querySelectorAll("[data-classify-key]")) s.value = it.correctAnswer[s.getAttribute("data-classify-key")];
    } else { const i2 = app.querySelector("#answer-input"); if (i2) i2.value = wrong ? "zzz" : txt(it.correctAnswer); }
    click("check"); if (!click("next-item")) { if (!click("next-step")) break; }
  }
  const w = d.worldGateState();
  return { passedCount: w.passedCount, history: d.state.history.length, stepIndex: d.state.stepIndex };
});
if (shots) await pg.screenshot({ path: path.join(shots, "fixcritic_e_ingame_before_locale.png") });
await fr.selectOption("#locale", "es");
await fr.waitForFunction(() => window.__axiomPlayerDebug?.state?.lesson?.locale?.startsWith("es"), null, { timeout: 25000 });
await pg.waitForTimeout(800);
const after = await fr.evaluate(() => {
  const d = window.__axiomPlayerDebug, w = d.worldGateState();
  return { passedCount: w.passedCount, history: d.state.history.length, stepIndex: d.state.stepIndex, screen: document.getElementById("app").innerText.slice(0, 120) };
});
if (shots) await pg.screenshot({ path: path.join(shots, "fixcritic_f_ingame_after_locale.png") });
console.log(JSON.stringify({ before, after, errs }, null, 1));
await browser.close(); server.close();
