// Proves handoff.md §4.6 — "show the correct reasoning path on every incorrect response" — for the
// case that actually happens, not the one the content anticipated.
//
// Items carry ~1 authored distractor each and 113 of 128 are free-typed, so the overwhelmingly
// common wrong answer is one nobody wrote down. That path used to produce a generic banner telling
// the student to "try again" — impossible, because checkCurrent() refuses a second answer and the
// UI has already swapped Check for Next — and never showed the correct answer at all.
//
// So this harness deliberately answers with NOVEL wrong answers ("zzz", "42"), not with the
// authored distractors, because a harness that only submits authored distractors tests the one
// arrangement in which the bug cannot appear. It checks the authored-distractor path too, to prove
// the specific diagnosis was not lost while making the generic path work.
//
// Run: node game/scratch/corrective.mjs [--shots=DIR]
import { chromium } from "playwright";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "../../docs");
const port = 4851;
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

const shots = process.argv.find((a) => a.startsWith("--shots="))?.split("=")[1];
if (shots) fs.mkdirSync(shots, { recursive: true });

const browser = await chromium.launch();
const errors = [];
const out = {};
const failures = [];

// Walks to the first item of a step of the given type, answers it with `answer`, and reports what
// the player put on screen.
const PROBE = ({ stepType, answer, useAuthoredDistractor }) => {
  const d = window.__axiomPlayerDebug;
  const app = document.getElementById("app");
  const click = (a) => {
    const b = app.querySelector(`[data-action="${a}"]`);
    if (b) b.click();
    return !!b;
  };
  // Advance to the requested step, answering everything on the way CORRECTLY. Steps that carry
  // items refuse to advance until their item is graded, so "just click next" only ever reaches the
  // first practice step — which is why the first version of this harness could not test the
  // 90-item gate at all, the very place the missing feedback hurt most.
  const fill = (it, correct) => {
    if (it.responseType === "multiple_choice") {
      const val = correct
        ? String(it.correctAnswer)
        : [...app.querySelectorAll('input[name="answer"]')].find((i) => i.value !== String(it.correctAnswer))?.value;
      const el = app.querySelector(`input[name="answer"][value="${CSS.escape(String(val))}"]`);
      if (el) el.checked = true;
      return;
    }
    if (it.responseType === "classification") {
      for (const sel of app.querySelectorAll("[data-classify-key]")) {
        const want = it.correctAnswer[sel.getAttribute("data-classify-key")];
        sel.value = correct ? want : [...sel.options].find((o) => o.value && o.value !== want)?.value || want;
      }
      return;
    }
    const inp = app.querySelector("#answer-input");
    if (!inp) return;
    const ca = it.correctAnswer;
    inp.value = correct
      ? Array.isArray(ca)
        ? ca.join(", ")
        : ca && typeof ca === "object"
          ? Object.values(ca).join(", ")
          : String(ca)
      : "zzz";
  };

  let guard = 0;
  while (guard++ < 4000 && d.sequence()[d.state.stepIndex]?.type !== stepType) {
    const s = d.sequence()[d.state.stepIndex];
    if (!s) break;
    const its = d.flattenItems(s);
    const cur = its[d.state.itemIndex];
    const before = d.state.stepIndex * 1000 + d.state.itemIndex;
    if (cur) {
      fill(cur, true);
      click("check");
      click("next-item");
    } else if (!click("next-step")) break;
    if (d.state.stepIndex * 1000 + d.state.itemIndex === before) break;
  }
  const step = d.sequence()[d.state.stepIndex];
  if (step?.type !== stepType) return { error: `never reached ${stepType}` };
  const items = d.flattenItems(step);
  const item = items[d.state.itemIndex];
  if (!item) return { error: `no item in ${stepType}` };

  let given = answer;
  if (useAuthoredDistractor) {
    const d0 = (item.distractors || []).find((x) => typeof x.response === "string");
    if (!d0) return { skipped: "item has no string distractor", id: item.id };
    given = d0.response;
  }

  if (item.responseType === "multiple_choice") {
    const wrong = [...app.querySelectorAll('input[name="answer"]')].find(
      (i) => i.value !== String(item.correctAnswer)
    );
    if (wrong) wrong.checked = true;
  } else if (item.responseType === "classification") {
    for (const sel of app.querySelectorAll("[data-classify-key]")) {
      const want = item.correctAnswer[sel.getAttribute("data-classify-key")];
      sel.value = [...sel.options].find((o) => o.value && o.value !== want)?.value || want;
    }
  } else {
    const inp = app.querySelector("#answer-input");
    if (inp) inp.value = given;
  }
  click("check");

  const panel = app.querySelector(".feedback");
  const actions = [...app.querySelectorAll("[data-action]")].map((b) => b.getAttribute("data-action"));
  return {
    id: item.id,
    responseType: item.responseType,
    graded: d.state.answered,
    gradedCorrect: (d.state.history[d.state.history.length - 1] || {}).ok,
    kind: d.state.lastFeedback?.kind,
    bannerText: d.state.lastFeedback?.text || "",
    answerLine: d.state.lastFeedback?.answerLine || null,
    reasoning: d.state.lastFeedback?.reasoning || null,
    domHasAnswerLine: !!app.querySelector(".feedback-answer"),
    domAnswerText: app.querySelector(".feedback-answer")?.textContent || null,
    domClass: panel ? panel.className : null,
    actions,
    notQuiteCopy: d.copy().notQuite,
    answerLabel: d.copy().theAnswerWas,
  };
};

for (const locale of ["en", "es", "pl"]) {
  for (const stepType of ["guided_practice", "independent_practice"]) {
    for (const mode of ["novel", "authored"]) {
      const page = await browser.newPage({ viewport: { width: 1280, height: 950 } });
      page.on("console", (m) => m.type() === "error" && errors.push(`${locale}/${stepType}/${mode}: ${m.text()}`));
      page.on("pageerror", (e) => errors.push(`${locale}/${stepType}/${mode}: ${String(e)}`));
      await page.goto(`http://localhost:${port}/?locale=${locale}`, { waitUntil: "load" });
      await page.waitForSelector("#start-btn:not([disabled])", { timeout: 20000 });
      await page.selectOption("#locale", locale).catch(() => {});
      await page.click("#start-btn");
      const r = await page.evaluate(PROBE, {
        stepType,
        answer: "zzz",
        useAuthoredDistractor: mode === "authored",
      });
      const key = `${locale}/${stepType}/${mode}`;
      out[key] = r;

      if (r.error) failures.push(`${key}: ${r.error}`);
      else if (r.skipped) {
        // not a failure — just nothing to assert for this shape
      } else {
        if (r.gradedCorrect) failures.push(`${key}: a wrong answer (${JSON.stringify(r.id)}) was graded CORRECT`);
        if (r.kind !== "bad") failures.push(`${key}: feedback kind is ${r.kind}, expected "bad"`);
        // THE POINT: the correct answer must be on screen, whatever the student typed.
        if (!r.answerLine) failures.push(`${key}: no correct-answer line in state.lastFeedback`);
        if (!r.domHasAnswerLine) failures.push(`${key}: correct-answer line never reached the DOM`);
        if (r.answerLabel && r.domAnswerText && !r.domAnswerText.includes(r.answerLabel)) {
          failures.push(`${key}: answer line is not localized (${JSON.stringify(r.domAnswerText.slice(0, 60))})`);
        }
        // The banner must not offer an affordance the player does not have.
        if (/try again|inténtalo de nuevo|spróbuj ponownie/i.test(r.bannerText)) {
          failures.push(`${key}: banner still promises a retry that checkCurrent() refuses`);
        }
        if (r.actions.includes("check")) failures.push(`${key}: Check is still offered after grading`);
        if (mode === "authored" && r.bannerText === r.notQuiteCopy) {
          failures.push(`${key}: authored distractor fell through to the generic banner`);
        }
      }
      if (shots) {
        await page.screenshot({ path: path.join(shots, `corrective_${locale}_${stepType}_${mode}.png`) });
      }
      await page.close();
    }
  }
}

// A language switch must carry the corrective block across, not silently drop back to a bare line.
{
  const page = await browser.newPage({ viewport: { width: 1280, height: 950 } });
  page.on("pageerror", (e) => errors.push(`localeswap: ${String(e)}`));
  await page.goto(`http://localhost:${port}/`, { waitUntil: "load" });
  await page.waitForSelector("#start-btn:not([disabled])", { timeout: 20000 });
  await page.click("#start-btn");
  await page.evaluate(PROBE, { stepType: "guided_practice", answer: "zzz", useAuthoredDistractor: false });
  await page.selectOption("#locale", "pl");
  await page.waitForTimeout(500);
  out.localeSwap = await page.evaluate(() => {
    const d = window.__axiomPlayerDebug;
    return {
      kind: d.state.lastFeedback?.kind,
      answerLine: d.state.lastFeedback?.answerLine || null,
      label: d.copy().theAnswerWas,
      domHasAnswerLine: !!document.querySelector(".feedback-answer"),
      stillAnswered: d.state.answered,
    };
  });
  if (!out.localeSwap.answerLine) failures.push("localeSwap: corrective block lost on language switch");
  if (!out.localeSwap.domHasAnswerLine) failures.push("localeSwap: corrective block missing from DOM after switch");
  if (out.localeSwap.answerLine && !out.localeSwap.answerLine.includes(out.localeSwap.label)) {
    failures.push("localeSwap: answer line not re-localized");
  }
  if (!out.localeSwap.stillAnswered) failures.push("localeSwap: state.answered dropped, item can be scored twice");
  await page.close();
}

await browser.close();
server.close();

console.log(JSON.stringify(out, null, 1));
if (errors.length) {
  console.log("\nCONSOLE ERRORS:\n" + errors.map((e) => " - " + e).join("\n"));
}
if (failures.length || errors.length) {
  console.log("\nFAILURES:\n" + [...failures, ...errors].map((f) => " - " + f).join("\n"));
  console.log("\nCORRECTIVE: FAIL");
  process.exit(1);
}
console.log("\nCORRECTIVE: PASS");
