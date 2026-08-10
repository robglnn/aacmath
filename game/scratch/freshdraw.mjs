// Task #18's payoff, measured on the runtime's OWN accounting rather than on pool arithmetic.
//
// Before the pools were deepened, every knowledge point's independent-practice pool was sized to
// `itemsRequired` EXACTLY (90 items = 12 KPs x 5 + 5 KPs x 6), so after a full step-08 pass there
// were ZERO unseen items left and a remedial re-check re-presented the same 5-6 surface forms
// reordered. `buildRemedialPlan` already reports `unseenAvailable` and `drawnUnseen` per KP; both
// were 0 for every failed KP. This drives a real partial-miss run and reads those numbers back.
//
// It matters twice over now: revealing the correct answer after a wrong one (shipped this round)
// is only sound teaching if the re-check asks something the student has not already been handed.
//
// Run: node game/scratch/freshdraw.mjs
import { chromium } from "playwright";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "../../docs");
const port = 4863;
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json" };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]);
  if (p.endsWith("/")) p += "index.html";
  const file = path.join(root, p);
  if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    res.writeHead(404);
    return res.end("nope");
  }
  res.writeHead(200, { "Content-Type": types[path.extname(file)] || "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(port, r));

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 950 } });
const errors = [];
page.on("pageerror", (e) => errors.push(String(e)));
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
await page.goto(`http://localhost:${port}/`, { waitUntil: "load" });
await page.waitForSelector("#start-btn:not([disabled])", { timeout: 20000 });
await page.click("#start-btn");

const out = await page.evaluate(() => {
  const d = window.__axiomPlayerDebug;
  const app = document.getElementById("app");
  const click = (a) => {
    const b = app.querySelector(`[data-action="${a}"]`);
    if (b) b.click();
    return !!b;
  };
  const txt = (ca) =>
    Array.isArray(ca) ? ca.join(", ") : ca && typeof ca === "object" ? Object.values(ca).join(", ") : String(ca);

  // Fail a handful of knowledge points outright and pass the rest — the PARTIAL state, which is the
  // only one that produces a remedial plan at all. Failing everything or nothing both hide this.
  const sabotage = ["ALG1-TRANS-SUB", "ALG1-TRANS-DIV", "ALG1-EVAL-ORDER", "ALG1-TERM-ID"];
  let guard = 0;
  while (d.state.stepIndex < d.sequence().length && guard++ < 20000) {
    const step = d.sequence()[d.state.stepIndex];
    const items = d.flattenItems(step);
    if (!items.length || !items[d.state.itemIndex]) {
      if (!click("next-step")) break;
      continue;
    }
    const item = items[d.state.itemIndex];
    const kp = item._kpGroup || null;
    const wrong = step.type === "independent_practice" && sabotage.includes(kp);
    if (item.responseType === "multiple_choice") {
      const right = app.querySelector(`input[name="answer"][value="${CSS.escape(String(item.correctAnswer))}"]`);
      const other = [...app.querySelectorAll('input[name="answer"]')].find((i) => i.value !== String(item.correctAnswer));
      const pick = wrong ? other || right : right;
      if (pick) pick.checked = true;
    } else if (item.responseType === "classification") {
      for (const sel of app.querySelectorAll("[data-classify-key]")) {
        const key = sel.getAttribute("data-classify-key");
        const want = item.correctAnswer[key];
        sel.value = wrong ? [...sel.options].find((o) => o.value && o.value !== want)?.value || want : want;
      }
    } else {
      const inp = app.querySelector("#answer-input");
      if (inp) inp.value = wrong ? "zzz" : txt(item.correctAnswer);
    }
    const before = d.state.stepIndex * 1000 + d.state.itemIndex;
    click("check");
    click("next-item");
    if (d.state.stepIndex * 1000 + d.state.itemIndex === before) break;
  }

  const gate = d.worldGateState();
  const failed = d.failedKps();
  // buildRemedialPlan is reached through startRemedial; read its accounting off the debug seam.
  const before = JSON.parse(JSON.stringify(d.state.seen));
  d.startRemedial();
  const draw = d.state.remedial ? d.state.remedial.plan.draw : null;
  return {
    gatePassed: gate.gatePassed,
    passedCount: gate.passedCount,
    total: gate.total,
    failed,
    seenCount: Object.keys(before).length,
    draw,
    remedialKeys: Object.keys(d.state).filter((k) => /remed/i.test(k)),
  };
});

await browser.close();
server.close();

// The assertion, stated as the thing that was FALSE before the pools were deepened: every failed
// knowledge point must be able to fill its whole re-check from items the student has never seen.
const bad = [];
if (!out.draw || !out.draw.length) bad.push("no remedial plan was produced — the partial-miss state never arrived");
for (const r of out.draw || []) {
  if (r.unseenAvailable <= 0) bad.push(`${r.kp}: unseenAvailable=0 — the pool is exhausted, so a re-check can only repeat`);
  if (r.drawnUnseen < r.required) bad.push(`${r.kp}: drew ${r.drawnUnseen} unseen of ${r.required} required`);
}
console.log(JSON.stringify(out, null, 1));
if (bad.length || errors.length) {
  console.log("\nFAILURES:");
  for (const b of [...bad, ...errors]) console.log(" - " + b);
  console.log("\nFRESH DRAW: FAIL");
  process.exit(1);
}
console.log("\nFRESH DRAW: PASS — every failed KP filled its re-check entirely from unseen items");
