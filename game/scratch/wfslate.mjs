// Critic pass 2: the FAIL path and The Slate (Axiom Chart / Compact Ledger / Retention Drills),
// read as a student and as a guardian. Runs the standalone player.
//   node scratch/wfslate.mjs --shots=DIR --locale=en --fail=1
import { chromium } from "playwright";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "../../docs");
const arg = (n, d) => (process.argv.find((a) => a.startsWith(`--${n}=`)) || `=${d}`).split("=")[1];
const shotsDir = arg("shots", "");
const locale = arg("locale", "en");
const doFail = arg("fail", "0") === "1";
const port = +arg("port", "4910");
const prefix = arg("prefix", "slate");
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
const page = await browser.newPage({ viewport: { width: 1280, height: 1000 } });
const errors = [];
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
page.on("pageerror", (e) => errors.push(String(e)));
const log = [];
const say = (...a) => { const s = a.join(" "); log.push(s); console.log(s); };
let n = 0;
const shot = async (name) => { if (!shotsDir) return; n++; const f = path.join(shotsDir, `wfaudit_exp_${prefix}_${String(n).padStart(2, "0")}_${name}.png`); await page.screenshot({ path: f, fullPage: true }); say(`  [shot] ${path.basename(f)}`); };

await page.goto(`http://127.0.0.1:${port}/?locale=${locale}`, { waitUntil: "networkidle" });
await page.waitForFunction(() => !!window.__axiomPlayerDebug);
await page.waitForTimeout(500);
// standalone honours ?locale= only in embed mode, so drive the visible control instead
if (locale !== "en") {
  await page.evaluate((l) => { const s = document.querySelector("#locale"); s.value = l; s.dispatchEvent(new Event("change", { bubbles: true })); }, locale);
  await page.waitForTimeout(1500);
}
say("ACTIVE LOCALE: " + (await page.evaluate(() => window.__axiomPlayerDebug.state.locale)));

// ---- Slate BEFORE any work: what a brand-new student sees ------------------------------------
await page.click("#slate-btn");
await page.waitForTimeout(700);
say("=== SLATE, COLD (no work done yet) ===");
say(await page.evaluate(() => document.body.innerText.trim()));
await shot(`cold_${locale}`);
// tab through the panels
const tabs = await page.evaluate(() => [...document.querySelectorAll(".slate-tab, [data-slate-tab], .slate-nav button")].map((b) => b.getAttribute("data-slate-tab") || b.innerText));
say("SLATE TABS: " + JSON.stringify(tabs));
say("ESC closes slate? " + (await page.evaluate(async () => {
  document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
  await new Promise((r) => setTimeout(r, 200));
  return getComputedStyle(document.querySelector("#slate")).display !== "none" ? "NO — still open" : "yes";
})));
await page.click('[data-slate-action="close"]');
await page.waitForTimeout(300);

// ---- run the lesson -------------------------------------------------------------------------
await page.click("#start-btn");
await page.waitForTimeout(400);
let guard = 0;
while (guard++ < 1400) {
  const d = await page.evaluate(() => {
    const dbg = window.__axiomPlayerDebug;
    const seq = typeof dbg.sequence === "function" ? dbg.sequence() : dbg.sequence;
    const step = seq[dbg.state.stepIndex];
    return { type: step?.type, si: dbg.state.stepIndex, ii: dbg.state.itemIndex, done: !!document.querySelector("[data-complete]") };
  });
  if (d.done) break;
  if (await page.$('[data-action="next-step"]')) { await page.click('[data-action="next-step"]'); await page.waitForTimeout(60); continue; }
  const want = !(doFail && d.type === "independent_practice" && d.ii % 3 !== 0);
  await page.evaluate((wantCorrect) => {
    const dbg = window.__axiomPlayerDebug;
    const seq = typeof dbg.sequence === "function" ? dbg.sequence() : dbg.sequence;
    const step = seq[dbg.state.stepIndex];
    const item = dbg.flattenItems(step)[dbg.state.itemIndex];
    if (!item) return;
    const app = document.querySelector("#app");
    const opts = [...app.querySelectorAll(".option")];
    if (opts.length) {
      const want = String(item.correctAnswer);
      let pick = opts.find((o) => o.querySelector("input")?.value === want);
      if (!wantCorrect) pick = opts.find((o) => o.querySelector("input")?.value !== want) || opts[0];
      (pick || opts[0]).click(); return;
    }
    const sels = [...app.querySelectorAll("[data-classify-key]")];
    if (sels.length) {
      sels.forEach((s) => {
        const key = s.getAttribute("data-classify-key");
        const w = item.correctAnswer?.[key] ?? item.correctAnswer;
        const vals = [...s.options].map((o) => o.value).filter(Boolean);
        s.value = wantCorrect ? String(w) : (vals.find((v) => v !== String(w)) || vals[0]);
        s.dispatchEvent(new Event("change", { bubbles: true }));
      });
      return;
    }
    const inp = app.querySelector(".answer-input");
    if (inp) {
      const ca = item.correctAnswer;
      const good = Array.isArray(ca) ? ca.join(", ") : (typeof ca === "object" && ca ? Object.values(ca).join(", ") : ca);
      inp.value = wantCorrect ? String(good ?? "") : "0";
      inp.dispatchEvent(new Event("input", { bubbles: true }));
    }
  }, want);
  if (await page.$('[data-action="check"]')) { await page.click('[data-action="check"]'); await page.waitForTimeout(50); }
  if (await page.$('[data-action="next-item"]')) { await page.click('[data-action="next-item"]'); await page.waitForTimeout(50); }
}
say(`\n=== COMPLETION SCREEN (fail=${doFail}) ===`);
say(await page.evaluate(() => document.querySelector("#app").innerText.trim()));
await shot(`completion_${doFail ? "missed" : "passed"}_${locale}`);
say("BUTTONS: " + (await page.evaluate(() => [...document.querySelectorAll("[data-action]")].map((b) => b.getAttribute("data-action") + "|" + b.innerText))).join("  ,  "));

// ---- Slate AFTER --------------------------------------------------------------------------
await page.click("#slate-btn");
await page.waitForTimeout(900);
say(`\n=== SLATE AFTER RUN (fail=${doFail}) — default panel ===`);
say(await page.evaluate(() => document.body.innerText.trim()));
await shot(`after_default_${doFail ? "missed" : "passed"}_${locale}`);

// visit each tab
for (const tab of ["chart", "ledger", "drills"]) {
  const ok = await page.evaluate((tb) => {
    const b = [...document.querySelectorAll('[data-slate-action="tab"]')].find((x) => x.getAttribute("data-key") === tb);
    if (!b) return false; b.click(); return true;
  }, tab);
  if (!ok) { say(`(no tab ${tab})`); continue; }
  await page.waitForTimeout(600);
  say(`\n=== SLATE TAB ${tab} (fail=${doFail}) ===`);
  say(await page.evaluate(() => document.querySelector("#slate").innerText.trim()));
  await shot(`tab_${tab}_${doFail ? "missed" : "passed"}_${locale}`);
}

// ledger with a NON-CCSS jurisdiction (withheld percentages) + guardian mode
await page.evaluate(() => {
  const b = [...document.querySelectorAll('[data-slate-action="tab"]')].find((x) => x.getAttribute("data-key") === "ledger");
  b?.click();
});
await page.waitForTimeout(400);
for (const j of ["NJ", "TX", "CA"]) {
  const done = await page.evaluate((jj) => {
    const s = document.querySelector("#slate-jurisdiction");
    if (!s) return false;
    const o = [...s.options].find((x) => x.value === jj || x.text === jj);
    if (!o) return false;
    s.value = o.value; s.dispatchEvent(new Event("change", { bubbles: true })); return true;
  }, j);
  if (!done) { say(`(no jurisdiction ${j})`); continue; }
  await page.waitForTimeout(600);
  say(`\n=== LEDGER · jurisdiction ${j} (fail=${doFail}) ===`);
  say(await page.evaluate(() => document.querySelector("#slate").innerText.trim().slice(0, 3000)));
  await shot(`ledger_${j}_${doFail ? "missed" : "passed"}_${locale}`);
}
// guardian mode
await page.evaluate(() => document.querySelector('[data-slate-action="guardian"]')?.click());
await page.waitForTimeout(600);
say(`\n=== LEDGER · GUARDIAN MODE (fail=${doFail}) ===`);
say(await page.evaluate(() => document.querySelector("#slate").innerText.trim().slice(0, 4000)));
await shot(`guardian_${doFail ? "missed" : "passed"}_${locale}`);
say("\nCONSOLE ERRORS: " + JSON.stringify(errors));
await browser.close();
server.close();
if (shotsDir) fs.writeFileSync(path.join(shotsDir, `wfaudit_${prefix}_${locale}_${doFail ? "missed" : "passed"}.txt`), log.join("\n"));
