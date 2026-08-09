// Independent critic probes against the PRODUCTION docs build, served at /game/ and /.
import { chromium } from "playwright";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "../../docs");
const port = 4877;
const shotsDir = process.argv.find((a) => a.startsWith("--shots="))?.split("=")[1];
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
const out = {};
const errs = [];

async function fresh() {
  const ctx = await browser.newContext({ viewport: { width: 1200, height: 900 } });
  const pg = await ctx.newPage();
  pg.on("pageerror", (e) => errs.push(String(e)));
  pg.on("console", (m) => m.type() === "error" && errs.push(m.text()));
  await pg.goto(`http://localhost:${port}/?embed=1`, { waitUntil: "load" });
  await pg.waitForSelector("#start-btn:not([disabled])");
  return { ctx, pg };
}

// Drives the base sequence. opts.hintKp: reveal the model answer on the FIRST free_response
// item of that KP in step-08, then answer everything else correctly.
// opts.wrongKps: answer every step-08 item of those KPs wrong.
const DRIVER = ({ hintKp, wrongKps, stopAfterStep }) => {
  const d = window.__axiomPlayerDebug;
  const app = document.getElementById("app");
  const click = (a) => { const b = app.querySelector(`[data-action="${a}"]`); if (b) b.click(); return !!b; };
  const txt = (ca) => Array.isArray(ca) ? ca.join(", ") : (ca && typeof ca === "object" ? Object.values(ca).join(", ") : String(ca));
  const hintedItems = [];
  let guard = 0;
  while (d.state.stepIndex < d.sequence().length && guard++ < 5000) {
    if (stopAfterStep != null && d.state.stepIndex > stopAfterStep) break;
    const step = d.sequence()[d.state.stepIndex];
    const items = d.flattenItems(step);
    if (!items.length) { if (!click("next-step")) break; continue; }
    const item = items[d.state.itemIndex];
    if (!item) { if (!click("next-step")) break; continue; }
    const kps = item.kpIds || (item._kpGroup ? [item._kpGroup] : []);
    const isIndep = step.type === "independent_practice";
    if (isIndep && hintKp && kps.includes(hintKp) && item.responseType === "free_response" && !hintedItems.length) {
      hintedItems.push(item.id);
      click("reveal");
      click("next-item");
      continue;
    }
    const wrong = isIndep && wrongKps && kps.some((k) => wrongKps.includes(k));
    if (item.responseType === "multiple_choice") {
      const want = wrong ? (item.options || []).map((o) => o.id).find((id) => id !== String(item.correctAnswer)) : String(item.correctAnswer);
      const el = app.querySelector(`input[name="answer"][value="${CSS.escape(String(want))}"]`);
      if (el) el.checked = true;
    } else if (item.responseType === "classification") {
      for (const sel of app.querySelectorAll("[data-classify-key]")) {
        const k = sel.getAttribute("data-classify-key");
        const good = item.correctAnswer[k];
        sel.value = wrong ? [...sel.options].map((o) => o.value).find((v) => v && v !== good) || good : good;
      }
    } else {
      const inp = app.querySelector("#answer-input");
      if (inp) inp.value = wrong ? "zzz nonsense zzz" : txt(item.correctAnswer);
    }
    click("check");
    if (!click("next-item")) { if (!click("next-step")) break; }
  }
  const g = d.worldGateState();
  const app2 = document.getElementById("app");
  return {
    hintedItems,
    hintedKps: Object.keys(d.state.hinted),
    gatePassed: g.gatePassed,
    passedCount: g.passedCount,
    total: g.total,
    perKp: g.kps.map((k) => ({ kp: k.kp, passed: k.passed, hinted: k.hinted, c: k.correct, t: k.total, kpPassedUi: d.kpPassed(k.kp) })),
    completeMarker: app2.querySelector("[data-complete]")?.getAttribute("data-complete"),
    pillPass: [...app2.querySelectorAll(".complete-hero .mastery-pill.pass")].map((e) => e.textContent.trim()),
    pillFail: [...app2.querySelectorAll(".complete-hero .mastery-pill.fail")].map((e) => e.textContent.trim()),
    heroText: app2.querySelector(".complete-hero")?.innerText,
    stepIndex: d.state.stepIndex,
  };
};

// ---- PROBE A: mixed hint usage --------------------------------------------------------------
{
  const { ctx, pg } = await fresh();
  await pg.click("#start-btn");
  out.hint = await pg.evaluate(DRIVER, { hintKp: "ALG1-TRANS-REVERSE" });
  if (shotsDir) await pg.screenshot({ path: path.join(shotsDir, "fixcritic_a_hint_miss.png"), fullPage: true });
  // does remedial include the hinted KP?
  out.hintRemedial = await pg.evaluate(() => {
    const d = window.__axiomPlayerDebug;
    const failed = d.failedKps();
    document.querySelector('[data-action="remedial"]')?.click();
    return { failed, remedialKps: d.state.remedial?.kps, playlist: d.sequence().map((s) => s.stepId) };
  });
  await ctx.close();
}

// ---- PROBE B: locale switch mid-run ---------------------------------------------------------
{
  const { ctx, pg } = await fresh();
  await pg.click("#start-btn");
  await pg.evaluate(DRIVER, { stopAfterStep: 8, wrongKps: ["ALG1-EVAL-NEGATIVE"] });
  const before = await pg.evaluate(() => {
    const d = window.__axiomPlayerDebug;
    const g = d.worldGateState();
    return { passedCount: g.passedCount, stepIndex: d.state.stepIndex, historyLen: d.state.history.length, masteryKeys: Object.keys(d.state.mastery).length };
  });
  await pg.selectOption("#locale", "es");
  await pg.waitForFunction(() => window.__axiomPlayerDebug?.state?.lesson?.locale?.startsWith("es"), null, { timeout: 20000 });
  await pg.waitForTimeout(400);
  const after = await pg.evaluate(() => {
    const d = window.__axiomPlayerDebug;
    const g = d.worldGateState();
    return { passedCount: g.passedCount, stepIndex: d.state.stepIndex, historyLen: d.state.history.length, masteryKeys: Object.keys(d.state.mastery).length, saved: localStorage.getItem("axiom-run-v1")?.slice(0, 120), bodyText: document.getElementById("app").innerText.slice(0, 220) };
  });
  out.localeMidRun = { before, after };
  if (shotsDir) await pg.screenshot({ path: path.join(shotsDir, "fixcritic_b_locale_midrun.png"), fullPage: true });
  await ctx.close();
}

// ---- PROBE C: locale switch mid-REMEDIAL ----------------------------------------------------
{
  const { ctx, pg } = await fresh();
  await pg.click("#start-btn");
  await pg.evaluate(DRIVER, { wrongKps: ["ALG1-EVAL-NEGATIVE", "ALG1-TRANS-SUB"] });
  const b = await pg.evaluate(() => {
    const d = window.__axiomPlayerDebug;
    document.querySelector('[data-action="remedial"]')?.click();
    return { remedialKps: d.state.remedial?.kps, passed: d.worldGateState().passedCount };
  });
  await pg.selectOption("#locale", "pl");
  await pg.waitForFunction(() => window.__axiomPlayerDebug?.state?.lesson?.locale?.startsWith("pl"), null, { timeout: 20000 });
  await pg.waitForTimeout(400);
  const a = await pg.evaluate(() => {
    const d = window.__axiomPlayerDebug;
    return { remedial: d.state.remedial, playlist: d.sequence().map((s) => s.stepId), passed: d.worldGateState().passedCount, stepIndex: d.state.stepIndex };
  });
  out.localeMidRemedial = { before: b, after: a };
  await ctx.close();
}

// ---- PROBE D: fail the remedial cycle twice -------------------------------------------------
{
  const { ctx, pg } = await fresh();
  await pg.click("#start-btn");
  await pg.evaluate(DRIVER, { wrongKps: ["ALG1-EVAL-NEGATIVE", "ALG1-TRANS-MULTISTEP"] });
  const cycles = [];
  for (let i = 0; i < 3; i++) {
    const r = await pg.evaluate((wrongKps) => {
      const d = window.__axiomPlayerDebug;
      const app = document.getElementById("app");
      const btn = app.querySelector('[data-action="remedial"]');
      if (!btn) return { noBtn: true, marker: app.querySelector("[data-complete]")?.getAttribute("data-complete") };
      btn.click();
      const plan = JSON.parse(JSON.stringify(d.state.remedial.plan.draw));
      const kps = [...d.state.remedial.kps];
      const cycle = d.state.remedial.cycle;
      // fail the remedial independent step again
      const click = (a) => { const b2 = app.querySelector(`[data-action="${a}"]`); if (b2) b2.click(); return !!b2; };
      const txt = (ca) => Array.isArray(ca) ? ca.join(", ") : (ca && typeof ca === "object" ? Object.values(ca).join(", ") : String(ca));
      let guard = 0;
      while (d.state.stepIndex < d.sequence().length && guard++ < 3000) {
        const step = d.sequence()[d.state.stepIndex];
        const items = d.flattenItems(step);
        if (!items.length) { if (!click("next-step")) break; continue; }
        const item = items[d.state.itemIndex];
        if (!item) { if (!click("next-step")) break; continue; }
        const kk = item.kpIds || (item._kpGroup ? [item._kpGroup] : []);
        const wrong = step.type === "independent_practice" && kk.some((k) => wrongKps.includes(k));
        if (item.responseType === "multiple_choice") {
          const want = wrong ? (item.options || []).map((o) => o.id).find((id) => id !== String(item.correctAnswer)) : String(item.correctAnswer);
          const el = app.querySelector(`input[name="answer"][value="${CSS.escape(String(want))}"]`);
          if (el) el.checked = true;
        } else if (item.responseType === "classification") {
          for (const sel of app.querySelectorAll("[data-classify-key]")) {
            const k2 = sel.getAttribute("data-classify-key"); const good = item.correctAnswer[k2];
            sel.value = wrong ? [...sel.options].map((o) => o.value).find((v) => v && v !== good) || good : good;
          }
        } else {
          const inp = app.querySelector("#answer-input");
          if (inp) inp.value = wrong ? "zzz nonsense zzz" : txt(item.correctAnswer);
        }
        click("check");
        if (!click("next-item")) { if (!click("next-step")) break; }
      }
      const g = d.worldGateState();
      const heroEl = document.querySelector(".complete-hero");
      return {
        cycle, kps, draw: plan,
        passedCount: g.passedCount, total: g.total,
        marker: heroEl?.getAttribute("data-complete"),
        hero: heroEl?.innerText,
        historyLen: d.state.history.length,
      };
    }, ["ALG1-EVAL-NEGATIVE", "ALG1-TRANS-MULTISTEP"]);
    cycles.push(r);
  }
  out.repeatFail = cycles;
  if (shotsDir) await pg.screenshot({ path: path.join(shotsDir, "fixcritic_d_third_failure.png"), fullPage: true });
  await ctx.close();
}

// ---- PROBE E: cross-tagged credit during remedial -------------------------------------------
{
  const { ctx, pg } = await fresh();
  await pg.click("#start-btn");
  await pg.evaluate(DRIVER, { wrongKps: ["ALG1-TRANS-MULTISTEP", "ALG1-TRANS-SUB"] });
  out.cross = await pg.evaluate(() => {
    const d = window.__axiomPlayerDebug;
    const snap = () => Object.fromEntries(Object.entries(d.state.mastery).map(([k, v]) => [k, `${v.correct}/${v.total}`]));
    const beforeAll = snap();
    document.querySelector('[data-action="remedial"]')?.click();
    const afterReset = snap();
    const kps = [...d.state.remedial.kps];
    const indep = d.sequence().find((s) => s.stepId === "remedial-independent");
    const items = d.flattenItems(indep);
    return {
      kps, beforeAll, afterReset,
      itemKpTags: items.map((i) => ({ id: i.id, group: i._kpGroup, kpIds: i.kpIds })),
      offScopeTags: [...new Set(items.flatMap((i) => (i.kpIds || []).concat(i._kpGroup ? [i._kpGroup] : [])))].filter((k) => !kps.includes(k)),
    };
  });
  await ctx.close();
}

console.log(JSON.stringify(out, null, 1));
console.log("ERRORS:", errs.length, errs.slice(0, 5));
await browser.close();
server.close();
