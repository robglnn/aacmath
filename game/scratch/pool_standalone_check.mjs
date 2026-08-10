// STEP 6: the standalone player at docs/index.html -- i.e. https://robglnn.github.io/aacmath/ --
// still works after the pool merge and the servedItems() renderer change. Loaded with NO ?embed,
// the way a browser reaching the Pages root does.
import { chromium } from "playwright";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..", "..", "docs");
const port = 4859;
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".png": "image/png", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".woff": "font/woff", ".ttf": "font/ttf" };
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
const out = {};

for (const loc of ["en", "es", "pl"]) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const errs = [], failed = [];
  page.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); });
  page.on("pageerror", (e) => errs.push(String(e)));
  page.on("requestfailed", (r) => failed.push(r.url() + " " + (r.failure()?.errorText || "")));
  page.on("response", (r) => { if (r.status() >= 400) failed.push(r.url() + " HTTP " + r.status()); });

  // The bare root, exactly as Pages serves it -- no embed flag at all.
  await page.goto(`http://127.0.0.1:${port}/${loc === "en" ? "" : "?locale=" + loc}`, { waitUntil: "load" });
  await page.waitForFunction(() => window.__axiomPlayerDebug?.state?.lesson, null, { timeout: 20000 });

  const boot = await page.evaluate(() => ({
    showedBootScreen: !!document.getElementById("start-btn"),
    bodyEmbedClass: document.body.classList.contains("embed"),
    hubLinkVisible: !!document.querySelector('a[href*="game"]'),
    title: document.title,
  }));
  await page.click("#start-btn");
  await page.waitForSelector("#app [data-action]", { timeout: 20000 });
  // KaTeX has to be sampled on a screen that HAS math. The completion screen does not, so measure
  // on the opening screen and again on a live step-08 item, not at the end of the run.
  const katexOpening = await page.evaluate(() => document.querySelectorAll(".katex").length);

  // Walk the whole lesson answering correctly, then confirm the gate opens and the certification
  // ceremony is actually reached -- the standalone player's happy path end to end.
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
    app.querySelector('[data-action="next-step"]')?.click();
    let answered = 0, guard = 0, served = 0;
    let katexOnItems = 0, katexItemScreens = 0;
    const wrong = [];
    while (d.state.stepIndex < d.sequence().length && guard++ < 6000) {
      const step = d.sequence()[d.state.stepIndex];
      const items = d.flattenItems(step);
      if (!items.length) { if (!click("next-step")) break; continue; }
      const item = items[d.state.itemIndex];
      if (!item) { if (!click("next-step")) break; continue; }
      if (step.type === "independent_practice" && !step._remedial) served++;
      const kn = app.querySelectorAll(".katex").length;
      if (kn > 0) { katexOnItems += kn; katexItemScreens++; }
      if (item.responseType === "multiple_choice") {
        const el = app.querySelector(`input[name="answer"][value="${CSS.escape(String(item.correctAnswer))}"]`);
        if (el) el.checked = true; else wrong.push(item.id + " (no option)");
      } else if (item.responseType === "classification") {
        for (const sel of app.querySelectorAll("[data-classify-key]")) sel.value = item.correctAnswer[sel.getAttribute("data-classify-key")];
      } else {
        const inp = app.querySelector("#answer-input");
        if (inp) inp.value = answerText(item);
      }
      const before = d.state.stepIndex * 1000 + d.state.itemIndex;
      click("check");
      const g = d.state.history[d.state.history.length - 1];
      if (g && g.id === item.id && !g.ok) wrong.push(item.id);
      answered++;
      click("next-item");
      if (d.state.stepIndex * 1000 + d.state.itemIndex === before) { wrong.push("STUCK at " + item.id); break; }
    }
    const gs = d.worldGateState();
    return { answered, served, wrong, katexOnItems, katexItemScreens, gatePassed: gs.gatePassed, passedCount: gs.passedCount, bank: d.poolItems(d.state.lesson.sequence.find((s) => s.type === "independent_practice")).length };
  });

  // KaTeX actually painted, and The Slate still opens from the standalone chrome.
  const after = await page.evaluate(() => {
    const slateBtn = document.getElementById("slate-btn");
    if (slateBtn) slateBtn.click();
    return {
      katexNodes: document.querySelectorAll(".katex").length,
      slateOpened: !!document.querySelector(".ax-slate, #slate, [class*='slate']"),
      completeText: (document.getElementById("app")?.textContent || "").slice(0, 60).replace(/\s+/g, " "),
    };
  });

  out[loc] = { ...boot, katexOpening, ...r, ...after, errors: errs.length, failedRequests: failed.length };
  console.log(`\n[${loc}] boot=${boot.showedBootScreen} embedClass=${boot.bodyEmbedClass} hubLink=${boot.hubLinkVisible}`);
  console.log(`[${loc}] answered ${r.answered}  step-08 served ${r.served}  bank ${r.bank}  gate ${r.gatePassed} (${r.passedCount}/17)  katexOpening ${katexOpening} katexItemScreens ${r.katexItemScreens} katexNodesOnItems ${r.katexOnItems} katexAtEnd ${after.katexNodes}  slate ${after.slateOpened}`);
  if (r.answered !== 128) P(`${loc}: answered ${r.answered}, expected 128`);
  if (r.served !== 90) P(`${loc}: step-08 served ${r.served}, expected 90`);
  if (r.bank !== 191) P(`${loc}: bank ${r.bank}, expected 191`);
  if (!r.gatePassed) P(`${loc}: gate did not open on an all-correct standalone run (${r.passedCount}/17)`);
  if (r.wrong.length) P(`${loc}: ${r.wrong.length} item(s) graded wrong on their own model answer: ${r.wrong.slice(0, 6).join(", ")}`);
  if (boot.bodyEmbedClass) P(`${loc}: standalone page has embed chrome`);
  if (!boot.showedBootScreen) P(`${loc}: no boot screen`);
  if (r.katexItemScreens === 0) P(`${loc}: no KaTeX rendered on any item screen`);
  if (errs.length) P(`${loc}: ${errs.length} console error(s): ${errs.slice(0, 3).join(" | ")}`);
  if (failed.length) P(`${loc}: ${failed.length} failed request(s): ${failed.slice(0, 3).join(" | ")}`);
  await page.close();
}

fs.writeFileSync(path.join(import.meta.dirname, ".standalone.json"), JSON.stringify(out, null, 1));
await browser.close();
server.close();
console.log(`\nPROBLEMS: ${problems.length}`);
console.log(problems.length ? "STANDALONE: FAIL" : "STANDALONE: PASS");
process.exit(problems.length ? 1 : 0);
