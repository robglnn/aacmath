// The miss screen, driven in the state that produces the WORST version of it: a run that fails
// almost everything, so `blockedByPrereq()` returns a long list.
//
// That list used to render one 40-word paragraph per blocked knowledge point — up to 15 near-
// identical paragraphs carrying one paragraph's worth of rule, on the screen a struggling student
// most needs to read. This asserts the rule is now stated once and the pairs are a list, in all
// three locales, and that the screen still says the honest things it is required to say (no Gate
// Warden, no unlock list, a working re-teach button).
//
// Run: node game/scratch/missscreen.mjs [--shots=DIR]
import { chromium } from "playwright";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "../../docs");
const port = 4857;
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
const out = {};
const failures = [];
const errors = [];

// `sabotageAll` fails every gate item; `sabotageOne` fails exactly one KP, which is the branch that
// should still use the original inline sentence rather than a rule-plus-list-of-one.
const DRIVE = ({ mode }) => {
  const d = window.__axiomPlayerDebug;
  const app = document.getElementById("app");
  const click = (a) => {
    const b = app.querySelector(`[data-action="${a}"]`);
    if (b) b.click();
    return !!b;
  };
  const txt = (ca) =>
    Array.isArray(ca) ? ca.join(", ") : ca && typeof ca === "object" ? Object.values(ca).join(", ") : String(ca);
  let oneKp = null;
  let guard = 0;
  while (d.state.stepIndex < d.sequence().length && guard++ < 6000) {
    const step = d.sequence()[d.state.stepIndex];
    const items = d.flattenItems(step);
    if (!items.length || !items[d.state.itemIndex]) {
      if (!click("next-step")) break;
      continue;
    }
    const item = items[d.state.itemIndex];
    const kp = item._kpGroup || null;
    if (mode === "one" && kp && !oneKp) oneKp = kp;
    const wrong =
      step.type === "independent_practice" && (mode === "all" || (mode === "one" && kp === oneKp));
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
  const hero = app.querySelector('[data-complete="missed"]');
  return {
    reachedMissScreen: !!hero,
    blockedPairs: Object.keys(d.blockedByPrereq()).length,
    noteParagraphs: app.querySelectorAll("p[data-prereq-note]").length,
    listRows: app.querySelectorAll(".prereq-pairs li[data-prereq-note]").length,
    ledes: app.querySelectorAll("p[data-prereq-lede]").length,
    // The honesty requirements this screen has always carried.
    hasRemedialBtn: !!app.querySelector('[data-action="remedial"]'),
    mentionsWarden: /warden|guardián|guardian|stra[żz]nik/i.test(hero ? hero.textContent : ""),
    unlockWords: (hero ? hero.textContent : "").match(/unlock|desbloque|odblokow/gi)?.length || 0,
    gateOpened: d.worldGateState().gatePassed,
    heroChars: hero ? hero.textContent.trim().length : 0,
  };
};

for (const locale of ["en", "es", "pl"]) {
  for (const mode of ["all", "one"]) {
    const page = await browser.newPage({ viewport: { width: 1280, height: 1400 } });
    page.on("console", (m) => m.type() === "error" && errors.push(`${locale}/${mode}: ${m.text()}`));
    page.on("pageerror", (e) => errors.push(`${locale}/${mode}: ${String(e)}`));
    await page.goto(`http://localhost:${port}/`, { waitUntil: "load" });
    await page.waitForSelector("#start-btn:not([disabled])", { timeout: 20000 });
    await page.selectOption("#locale", locale).catch(() => {});
    await page.click("#start-btn");
    const r = await page.evaluate(DRIVE, { mode });
    const key = `${locale}/${mode}`;
    out[key] = r;

    if (!r.reachedMissScreen) failures.push(`${key}: never reached the miss screen`);
    if (r.gateOpened) failures.push(`${key}: the Gate opened on a failed run`);
    if (!r.hasRemedialBtn) failures.push(`${key}: no re-teach button`);
    if (r.mentionsWarden) failures.push(`${key}: the Gate Warden speaks on a failed run`);
    if (r.unlockWords > 1) failures.push(`${key}: ${r.unlockWords} unlock mentions on a failed run`);

    if (mode === "all") {
      if (r.blockedPairs < 2) failures.push(`${key}: expected a long blocked list, got ${r.blockedPairs}`);
      // THE POINT: one rule, then rows — never one paragraph per pair.
      if (r.noteParagraphs > 0) {
        failures.push(`${key}: ${r.noteParagraphs} repeated paragraphs still rendered (expected 0)`);
      }
      if (r.ledes !== 1) failures.push(`${key}: expected exactly 1 rule paragraph, got ${r.ledes}`);
      if (r.listRows !== r.blockedPairs) {
        failures.push(`${key}: ${r.listRows} rows for ${r.blockedPairs} blocked pairs`);
      }
    } else if (r.blockedPairs === 1) {
      if (r.noteParagraphs !== 1) failures.push(`${key}: a single blocked pair should keep the inline sentence`);
      if (r.ledes !== 0) failures.push(`${key}: a single blocked pair should not print the general rule`);
    }
    if (shots) await page.screenshot({ path: path.join(shots, `missscreen_${locale}_${mode}.png`), fullPage: true });
    await page.close();
  }
}

await browser.close();
server.close();

console.log(JSON.stringify(out, null, 1));
if (failures.length || errors.length) {
  console.log("\nFAILURES:\n" + [...failures, ...errors].map((f) => " - " + f).join("\n"));
  console.log("\nMISS SCREEN: FAIL");
  process.exit(1);
}
console.log("\nMISS SCREEN: PASS");
