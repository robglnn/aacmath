// STEP 5: the point of the pool deepening.
//
// Unlike pool_gate_run.mjs's remedial probe -- which SYNTHESISES the post-run state (it writes
// state.seen and state.mastery by hand) -- this harness plays the real lesson through the real UI,
// answering real items wrong, so `state.seen` is whatever the run genuinely produced. It then
// clicks the miss screen's own [data-action="remedial"] button and reads the runtime's own draw
// accounting (`state.remedial.plan.draw`), which is the number the task asked for.
//
// Then it fails the remedial cycle too and starts a SECOND one, to measure how much freshness is
// left after the reserve has been spent once.
import { chromium } from "playwright";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..", "..", "docs");
const port = 4857;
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
const problems = [];
const P = (m) => { problems.push(m); console.log("  FAIL " + m); };

// The in-page driver. `failKps` is the set of KPs whose step-08 items are answered WRONG on purpose.
// Everything else is answered from the item's own model answer.
async function run(loc, failKps, label, failAllPass1 = false) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.addInitScript((v) => { window.__FAIL_ALL_PASS1 = v; }, failAllPass1);
  const errs = [];
  page.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); });
  page.on("pageerror", (e) => errs.push(String(e)));
  await page.goto(`http://127.0.0.1:${port}/index.html?embed=1&locale=${loc}`);
  await page.waitForFunction(() => window.__axiomPlayerDebug?.state?.lesson, null, { timeout: 20000 });
  await page.click("#start-btn");
  await page.waitForSelector("#app [data-action]", { timeout: 20000 });

  const out = await page.evaluate((failList) => {
    const d = window.__axiomPlayerDebug;
    const app = document.getElementById("app");
    const fail = new Set(failList);
    const click = (a) => { const b = app.querySelector(`[data-action="${a}"]`); if (b) b.click(); return !!b; };
    const assessedKp = (it) => it._kpGroup || (it.kpIds || [])[0] || null;
    const answerText = (item) => {
      const ca = item.correctAnswer;
      if (!Array.isArray(ca)) return ca && typeof ca === "object" ? Object.values(ca).join(", ") : String(ca);
      const atomic = ca.length > 1 && ca.every((e) => !/\s/.test(String(e)) && !/[+\-*/=]/.test(String(e).replace(/^[+-]/, "")));
      return atomic && item.answerMode !== "any" ? ca.join(", ") : String(ca[0]);
    };
    // Fill the answer widgets. `wrong:true` deliberately picks something the grader must reject.
    const fill = (item, wrong, notes) => {
      if (item.responseType === "multiple_choice") {
        const opts = [...app.querySelectorAll('input[name="answer"]')];
        const correct = String(item.correctAnswer);
        const pick = wrong ? opts.find((o) => o.value !== correct) : opts.find((o) => o.value === correct);
        if (pick) pick.checked = true; else notes.push(item.id + (wrong ? " (no wrong option)" : " (no option)"));
      } else if (item.responseType === "classification") {
        for (const sel of app.querySelectorAll("[data-classify-key]")) {
          const key = sel.getAttribute("data-classify-key");
          const correct = item.correctAnswer[key];
          if (wrong) {
            const other = [...sel.options].map((o) => o.value).find((v) => v && v !== correct);
            sel.value = other || "";
            if (!other) notes.push(item.id + " (no wrong classification option)");
          } else {
            sel.value = correct;
            if (!sel.value) notes.push(item.id + " (classification option missing)");
          }
        }
      } else {
        const inp = app.querySelector("#answer-input");
        if (inp) inp.value = wrong ? "qqzzqq" : answerText(item);
        else notes.push(item.id + (wrong ? " (no input, wrong)" : " (no input)"));
      }
    };

    // Walk the ACTIVE playlist (base sequence, or the remedial playlist once one is running) until
    // it runs out of items. Returns per-run bookkeeping.
    const drive = (opts) => {
      const notes = [];
      const served = [];        // ids served by a non-remedial independent_practice step
      const remedialServed = []; // ids served by the remedial independent step
      const gradedWrong = [];   // items that graded WRONG when we meant them to be RIGHT
      const gradedRight = [];   // items that graded RIGHT when we meant them to be WRONG
      let answered = 0, guard = 0;
      while (d.state.stepIndex < d.sequence().length && guard++ < 6000) {
        const step = d.sequence()[d.state.stepIndex];
        const items = d.flattenItems(step);
        if (!items.length) { if (!click("next-step")) break; continue; }
        const item = items[d.state.itemIndex];
        if (!item) { if (!click("next-step")) break; continue; }
        const indep = step.type === "independent_practice";
        if (indep && !step._remedial) served.push(item.id);
        if (indep && step._remedial) remedialServed.push(item.id);
        // Only step-08 / remedial-independent responses move an acquisition gate, so those are the
        // only places a deliberate miss is meaningful.
        const wantWrong = indep && (opts.failAll || fail.has(assessedKp(item)));
        fill(item, wantWrong, notes);
        const before = d.state.stepIndex * 1000 + d.state.itemIndex;
        click("check");
        const graded = d.state.history[d.state.history.length - 1];
        if (graded && graded.id === item.id) {
          if (wantWrong && graded.ok) gradedRight.push(item.id);
          if (!wantWrong && !graded.ok) gradedWrong.push(item.id);
        }
        answered++;
        click("next-item");
        if (d.state.stepIndex * 1000 + d.state.itemIndex === before) { notes.push("STUCK at " + item.id); break; }
      }
      return { answered, notes, served, remedialServed, gradedWrong, gradedRight };
    };

    click("restart");
    app.querySelector('[data-action="next-step"]')?.click();

    const pass1 = drive({ failAll: window.__FAIL_ALL_PASS1 === true });
    const s8 = d.state.lesson.sequence.find((s) => s.type === "independent_practice");
    const poolByKp = Object.fromEntries((s8.itemsByKp || []).map((g) => [g.kpId, g.items.map((i) => i.id)]));
    const gates = d.state.lesson.masteryGates.byKp;
    const seenAfterPass1 = Object.keys(d.state.seen).length;
    const failed1 = d.failedKps();
    const missScreen = !!app.querySelector('[data-action="remedial"]');

    // Click the miss screen's own button -- not startRemedial() directly -- so the measured path is
    // the one a player actually takes.
    if (missScreen) click("remedial");
    const cycle1 = d.state.remedial
      ? {
          cycle: d.state.remedial.cycle,
          kps: d.state.remedial.kps,
          draw: d.state.remedial.plan.draw,
          drawnIds: Object.fromEntries(d.state.remedial.plan.indep.map((g) => [g.kpId, g.items.map((i) => i.id)])),
        }
      : null;

    // Now fail the remedial cycle as well, and start a SECOND one.
    const pass2 = d.state.remedial ? drive({ failAll: true }) : null;
    const failed2 = d.failedKps();
    const missScreen2 = !!app.querySelector('[data-action="remedial"]');
    if (missScreen2) click("remedial");
    const cycle2 = d.state.remedial && d.state.remedial.cycle >= 2
      ? {
          cycle: d.state.remedial.cycle,
          kps: d.state.remedial.kps,
          draw: d.state.remedial.plan.draw,
          drawnIds: Object.fromEntries(d.state.remedial.plan.indep.map((g) => [g.kpId, g.items.map((i) => i.id)])),
        }
      : null;

    return {
      pass1: { answered: pass1.answered, served: pass1.served.length, notes: pass1.notes, gradedWrong: pass1.gradedWrong, gradedRight: pass1.gradedRight },
      seenAfterPass1,
      failed1, missScreen,
      cycle1,
      pass2: pass2 && { answered: pass2.answered, remedialServed: pass2.remedialServed.length, notes: pass2.notes },
      failed2, missScreen2,
      cycle2,
      poolSizes: Object.fromEntries(Object.entries(poolByKp).map(([k, v]) => [k, v.length])),
      required: Object.fromEntries(Object.entries(gates).map(([k, v]) => [k, { itemsRequired: v.itemsRequired, correctRequired: v.correctRequired }])),
    };
  }, failKps);

  console.log(`\n=========== ${label} [${loc}] ===========`);
  console.log(`pass 1: answered ${out.pass1.answered}, step-08 served ${out.pass1.served}, distinct items seen ${out.seenAfterPass1}`);
  if (out.pass1.gradedWrong.length) P(`${label}: ${out.pass1.gradedWrong.length} item(s) meant to be CORRECT graded wrong: ${out.pass1.gradedWrong.slice(0, 8).join(", ")}`);
  if (out.pass1.gradedRight.length) P(`${label}: ${out.pass1.gradedRight.length} item(s) meant to be WRONG graded correct: ${out.pass1.gradedRight.slice(0, 8).join(", ")}`);
  if (out.pass1.notes.length) console.log(`  notes: ${out.pass1.notes.slice(0, 10).join(" | ")}`);
  console.log(`miss screen shown: ${out.missScreen}   failed KPs (${out.failed1.length}): ${out.failed1.join(", ")}`);

  const table = (c) => {
    if (!c) { console.log("  (no remedial cycle)"); return; }
    console.log(`  --- REMEDIAL CYCLE ${c.cycle} draw accounting (runtime's own numbers) ---`);
    console.log("  KP                          pool  req  unseenAvailable  drawnUnseen  fullyUnseen");
    let bad = 0;
    for (const r of c.draw) {
      const ok = r.drawnUnseen === r.required;
      if (!ok) bad++;
      console.log(
        `  ${r.kp.padEnd(26)} ${String(r.poolSize).padStart(4)} ${String(r.required).padStart(4)} ${String(r.unseenAvailable).padStart(16)} ${String(r.drawnUnseen).padStart(12)}   ${ok ? "yes" : "NO"}`
      );
    }
    console.log(`  KPs that could NOT draw a fully unseen set: ${bad}/${c.draw.length}`);
  };
  table(out.cycle1);
  if (out.pass2) {
    console.log(`\npass 2 (remedial answered all-wrong): answered ${out.pass2.answered}, remedial-independent served ${out.pass2.remedialServed}`);
    console.log(`failed KPs after remedial (${out.failed2.length}): ${out.failed2.join(", ")}`);
  }
  table(out.cycle2);
  if (errs.length) P(`${label}: ${errs.length} console error(s): ${errs.slice(0, 3).join(" | ")}`);
  await page.close();
  return out;
}

// Scenario A -- a realistic PARTIAL miss: five KPs failed, one from each pool-depth class,
// including the zero-reserve ALG1-EXPR-VS-EQN.
const A = await run("en", ["ALG1-VAR-ID", "ALG1-EXPR-RECOGNIZE", "ALG1-EXPR-VS-EQN", "ALG1-EVAL-NEGATIVE", "ALG1-TRANS-MULTISTEP"], "SCENARIO A: partial miss (5 KPs)");
// Scenario B -- every step-08 item wrong, so all 17 gates fail and every KP's draw is measured.
const B = await run("en", [], "SCENARIO B: total miss (all step-08 wrong)", true);
// A partial miss in Spanish, to prove the accounting is not English-only.
const C = await run("es", ["ALG1-VAR-ID", "ALG1-EXPR-VS-EQN", "ALG1-EVAL-NEGATIVE"], "SCENARIO C: partial miss (es)");

// Machine-readable dump for the report.
fs.writeFileSync(path.join(import.meta.dirname, ".remedial_draw.json"), JSON.stringify({ A, B, C }, null, 1));

await browser.close();
server.close();
console.log(`\nPROBLEMS: ${problems.length}`);
console.log(problems.length ? "REMEDIAL DRAW: FAIL" : "REMEDIAL DRAW: PASS");
process.exit(problems.length ? 1 : 0);
