// Drives the PUBLISHED standalone player over HTTP, in all three locales, answering every item
// correctly, and checks what the pool merge could plausibly have broken: that step-08 still serves
// 90 items and still opens all 17 acquisition gates at 4-of-5 / 5-of-6 rather than at a bar diluted
// by the deeper bank. Then it fails a KP on purpose and confirms the remedial re-check is drawn
// entirely from items the run never showed — the freshness the deepening was for.
//
// The driver is modelled on verify_wire.mjs's: every player action is synchronous
// (checkCurrent -> paint), so the whole lesson runs in one in-page pass with no awaits.
import { chromium } from "playwright";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const root = path.resolve(import.meta.dirname, "..", "..", "docs");
const port = 4841;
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
// Per-KP tally the SHIPPED served set produces, computed from git HEAD so it is derived, not typed.
const headLesson = JSON.parse(
  execSync("git show HEAD:content/lessons/algebra-1/lesson-01/en.json", { cwd: path.resolve(import.meta.dirname, "..", ".."), maxBuffer: 32 * 1024 * 1024 }).toString()
);
const EXPECTED_TOTAL = {};
for (const g of headLesson.sequence.find((s) => s.type === "independent_practice").itemsByKp)
  for (const it of g.items) for (const kp of it.kpIds) EXPECTED_TOTAL[kp] = (EXPECTED_TOTAL[kp] || 0) + 1;

const problems = [];
const P = (m) => { problems.push(m); console.log("  FAIL " + m); };

for (const loc of ["en", "es", "pl"]) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const errs = [];
  page.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); });
  page.on("pageerror", (e) => errs.push(String(e)));
  await page.goto(`http://127.0.0.1:${port}/index.html?embed=1&locale=${loc}`);
  await page.waitForFunction(() => window.__axiomPlayerDebug?.state?.lesson, null, { timeout: 20000 });
  // The standalone player opens on a boot screen; the lesson does not paint until it is dismissed.
  await page.click("#start-btn");
  await page.waitForSelector('#app [data-action]', { timeout: 20000 });

  const r = await page.evaluate(() => {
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
    d.state.stepIndex = 0; d.state.itemIndex = 0; d.state.mastery = {}; d.state.hinted = {}; d.state.completeEmitted = false;
    app.querySelector('[data-action="next-step"]')?.click();

    const wrongItems = [];
    const servedIds = [];
    let answered = 0, guard = 0;
    while (d.state.stepIndex < d.state.lesson.sequence.length && guard++ < 4000) {
      const step = d.state.lesson.sequence[d.state.stepIndex];
      const items = d.flattenItems(step);
      if (!items.length) { if (!click("next-step")) break; continue; }
      const item = items[d.state.itemIndex];
      if (!item) { if (!click("next-step")) break; continue; }
      if (step.type === "independent_practice" && !step._remedial) servedIds.push(item.id);
      if (item.responseType === "multiple_choice") {
        const el = app.querySelector(`input[name="answer"][value="${CSS.escape(String(item.correctAnswer))}"]`);
        if (el) el.checked = true; else wrongItems.push(item.id + " (no option)");
      } else if (item.responseType === "classification") {
        for (const sel of app.querySelectorAll("[data-classify-key]")) {
          sel.value = item.correctAnswer[sel.getAttribute("data-classify-key")];
          if (!sel.value) wrongItems.push(item.id + " (classification option missing)");
        }
      } else {
        const inp = app.querySelector("#answer-input");
        if (inp) inp.value = answerText(item); else wrongItems.push(item.id + " (no input)");
      }
      const before = d.state.stepIndex * 1000 + d.state.itemIndex;
      click("check");
      const graded = d.state.history[d.state.history.length - 1];
      if (graded && graded.id === item.id && !graded.ok) wrongItems.push(item.id);
      answered++;
      click("next-item");
      if (d.state.stepIndex * 1000 + d.state.itemIndex === before) { wrongItems.push("STUCK at " + item.id); break; }
    }
    const g = d.worldGateState();
    return {
      answered, wrongItems, servedIds,
      poolSize: d.poolItems(d.state.lesson.sequence.find((s) => s.type === "independent_practice")).length,
      gatePassed: g.gatePassed,
      passedCount: g.passedCount,
      kps: g.kps.map((k) => ({ kp: k.kp, correct: k.correct, total: d.state.mastery[k.kp]?.total ?? 0, need: k.correctRequired, passed: k.passed })),
    };
  });

  console.log(`\n[${loc}] items answered: ${r.answered}   step-08 served: ${r.servedIds.length}   bank: ${r.poolSize}   gate passed: ${r.gatePassed}`);
  if (r.answered !== 128) P(`${loc}: answered ${r.answered} items, expected 128`);
  if (r.servedIds.length !== 90) P(`${loc}: step-08 served ${r.servedIds.length} items, expected 90`);
  if (new Set(r.servedIds).size !== r.servedIds.length) P(`${loc}: step-08 served a duplicate item`);
  if (r.poolSize !== 191) P(`${loc}: step-08 bank is ${r.poolSize}, expected 191`);
  if (r.wrongItems.length) P(`${loc}: ${r.wrongItems.length} item(s) graded WRONG on their own model answer: ${r.wrongItems.slice(0, 10).join(", ")}`);
  if (!r.gatePassed) P(`${loc}: gate did not open on an all-correct run`);
  for (const k of r.kps) {
    if (!k.passed) P(`${loc}: ${k.kp} did not pass (${k.correct}/${k.need} over ${k.total} items)`);
    // The bar must be measured against the SHIPPED served set, not against the deeper bank. The
    // expected tally is the KP's own itemsRequired plus the cross-tagged step-08 items the shipped
    // lesson already credited to it (i-trans-multistep-* and i-trans-reverse-* carry the operation
    // KPs per knowledge-graph §5 rows 12-16) — pre-existing arithmetic the merge must not move.
    const expected = EXPECTED_TOTAL[k.kp];
    if (k.total !== expected) P(`${loc}: ${k.kp} scored over ${k.total} items, shipped behaviour is ${expected} — the gate tally moved`);
  }
  if (errs.length) P(`${loc}: ${errs.length} console error(s): ${errs.slice(0, 3).join(" | ")}`);
  if (loc === "en") console.log(`[en] first 8 served: ${r.servedIds.slice(0, 8).join(", ")}`);
  await page.close();
}

// ---- a deliberate miss, then the remedial draw ------------------------------------------------
{
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto(`http://127.0.0.1:${port}/index.html?embed=1&locale=en`);
  await page.waitForFunction(() => window.__axiomPlayerDebug?.state?.lesson, null, { timeout: 20000 });
  // The standalone player opens on a boot screen; the lesson does not paint until it is dismissed.
  await page.click("#start-btn");
  await page.waitForSelector('#app [data-action]', { timeout: 20000 });
  const r = await page.evaluate(() => {
    const d = window.__axiomPlayerDebug;
    const s8 = d.state.lesson.sequence.find((s) => s.type === "independent_practice");
    // A completed step-08 in which ALG1-EVAL-NEGATIVE was failed: mark every SERVED item seen and
    // give that one KP a failing tally.
    for (const it of d.flattenItems(s8)) d.state.seen[it.id] = 1;
    for (const g of s8.itemsByKp) {
      const gate = d.state.lesson.masteryGates.byKp[g.kpId];
      d.state.mastery[g.kpId] = { correct: gate.correctRequired, total: gate.itemsRequired };
    }
    d.state.mastery["ALG1-EVAL-NEGATIVE"] = { correct: 1, total: 6 };
    d.startRemedial();
    const step = d.sequence().find((s) => s.stepId === "remedial-independent");
    const items = d.flattenItems(step);
    return {
      kps: d.state.remedial.kps,
      drawn: items.map((i) => i.id),
      drawnUnseen: items.filter((i) => !d.state.seen[i.id]).length,
      draw: d.state.remedial.plan.draw,
    };
  });
  console.log(`\n[remedial] failed KPs: ${r.kps.join(", ")}`);
  console.log(`[remedial] drawn: ${r.drawn.join(", ")}`);
  console.log(`[remedial] unseen in the draw: ${r.drawnUnseen}/${r.drawn.length}`);
  console.log(`[remedial] accounting: ${JSON.stringify(r.draw)}`);
  if (r.drawnUnseen !== r.drawn.length) P(`remedial draw contained ${r.drawn.length - r.drawnUnseen} already-seen item(s)`);
  await page.close();
}

await browser.close();
server.close();
console.log(`\nPROBLEMS: ${problems.length}`);
console.log(problems.length ? "GATE RUN: FAIL" : "GATE RUN: PASS");
process.exit(problems.length ? 1 : 0);
