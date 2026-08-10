// Independent critic harness. Serves docs/ over HTTP and drives the STANDALONE player like a
// student: every screen screenshotted, wrong answers given on purpose, Slate opened.
//   node scratch/wfaudit.mjs --shots=DIR [--locale=en] [--mode=perfect|partial|explore]
import { chromium } from "playwright";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "../../docs");
const arg = (n, d) => (process.argv.find((a) => a.startsWith(`--${n}=`)) || `=${d}`).split("=")[1];
const shotsDir = arg("shots", "");
const locale = arg("locale", "en");
const mode = arg("mode", "explore");
const snapIds = arg("snapItems", "").split(",").filter(Boolean);
const port = +arg("port", "4901");
if (shotsDir) fs.mkdirSync(shotsDir, { recursive: true });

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
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
const errors = [];
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
page.on("pageerror", (e) => errors.push(String(e)));
const log = [];
const say = (...a) => { const s = a.join(" "); log.push(s); console.log(s); };
let n = 0;
const shot = async (name) => { if (!shotsDir) return; n++; const f = path.join(shotsDir, `wfaudit_exp_${String(n).padStart(2, "0")}_${name}.png`); await page.screenshot({ path: f, fullPage: true }); say(`  [shot] ${path.basename(f)}`); };

await page.goto(`http://127.0.0.1:${port}/?locale=${locale}`, { waitUntil: "networkidle" });
await page.waitForFunction(() => !!window.__axiomPlayerDebug);
await page.waitForTimeout(600);
await shot(`boot_${locale}`);

// what a student sees on the landing screen, verbatim
say("=== BOOT TEXT ===");
say(await page.evaluate(() => document.body.innerText.trim()));

await page.click("#start-btn");
await page.waitForTimeout(500);

// -- walk the lesson --------------------------------------------------------------------------
async function dump(tag) {
  const d = await page.evaluate(() => {
    const dbg = window.__axiomPlayerDebug;
    const st = dbg.state;
    const seq = typeof dbg.sequence === "function" ? dbg.sequence() : dbg.sequence;
    const step = seq[st.stepIndex];
    return {
      stepIndex: st.stepIndex, stepId: step?.id, type: step?.type, title: step?.title,
      itemIndex: st.itemIndex, nItems: dbg.flattenItems(step).length,
      chip: document.querySelector(".step-chip")?.innerText,
      text: document.querySelector("#app")?.innerText,
    };
  });
  say(`\n===== ${tag} :: step ${d.stepIndex} [${d.type}] item ${d.itemIndex + 1}/${d.nItems} chip="${d.chip}" =====`);
  say(d.text);
  return d;
}

// wantCorrect: true | false | "distractor" (answer with an authored misconception response)
async function answer(correct) {
  return page.evaluate((wantCorrect) => {
    const dbg = window.__axiomPlayerDebug;
    const seq = typeof dbg.sequence === "function" ? dbg.sequence() : dbg.sequence;
    const step = seq[dbg.state.stepIndex];
    const items = dbg.flattenItems(step);
    const item = items[dbg.state.itemIndex];
    if (!item) return "no-item";
    const app = document.querySelector("#app");
    const opts = [...app.querySelectorAll(".option")];
    if (opts.length) {
      const want = String(item.correctAnswer);
      let pick = opts.find((o) => o.querySelector("input")?.value === want);
      if (!wantCorrect) pick = opts.find((o) => o.querySelector("input")?.value !== want) || opts[0];
      if (!pick) pick = opts[0];
      pick.click();
      return "choice:" + pick.innerText.slice(0, 60);
    }
    const sels = [...app.querySelectorAll("[data-classify-key]")];
    if (sels.length) {
      sels.forEach((s) => {
        const key = s.getAttribute("data-classify-key");
        const want = item.correctAnswer?.[key] ?? item.correctAnswer;
        const optvals = [...s.options].map((o) => o.value).filter(Boolean);
        s.value = wantCorrect ? String(want) : (optvals.find((v) => v !== String(want)) || optvals[0]);
        s.dispatchEvent(new Event("change", { bubbles: true }));
      });
      return "classify";
    }
    const inp = app.querySelector(".answer-input");
    if (inp) {
      const ca = item.correctAnswer;
      const good = Array.isArray(ca) ? ca.join(", ") : (typeof ca === "object" && ca ? Object.values(ca)[0] : ca);
      const dist = item.distractors?.find((d) => d.response != null)?.response;
      inp.value =
        wantCorrect === true ? String(good ?? "")
        : wantCorrect === "distractor" && dist != null ? String(dist)
        : "0";
      inp.dispatchEvent(new Event("input", { bubbles: true }));
      return "typed:" + inp.value.slice(0, 40);
    }
    return "no-control";
  }, correct);
}

async function clickAction(a) {
  const el = await page.$(`[data-action="${a}"]`);
  if (!el) return false;
  await el.click();
  await page.waitForTimeout(220);
  return true;
}

export {};

// Strategy per mode:
//  explore  -> answer correctly through teaching + guided, but deliberately get the FIRST guided
//              item wrong to capture the corrective-feedback screen; screenshot every step type once.
//  partial  -> deliberately fail a chunk of the mastery gate to land on the miss screen.
//  perfect  -> all correct.
const seen = new Set();
let guard = 0;
let capture = 0;

while (guard++ < 1200) {
  const d = await page.evaluate(() => {
    const dbg = window.__axiomPlayerDebug;
    const seq = typeof dbg.sequence === "function" ? dbg.sequence() : dbg.sequence;
    const step = seq[dbg.state.stepIndex];
    return { type: step?.type, si: dbg.state.stepIndex, ii: dbg.state.itemIndex, done: !!document.querySelector("[data-complete]"), complete: document.querySelector("[data-complete]")?.getAttribute("data-complete") };
  });
  if (d.done) { await dump("COMPLETE:" + d.complete); await shot(`complete_${d.complete}_${mode}_${locale}`); break; }

  const key = `${d.type}:${d.si}`;
  if (!seen.has(key)) {
    seen.add(key);
    await dump(d.type);
    await shot(`${String(d.si).padStart(2, "0")}_${d.type}_${locale}`);
  }

  if (await clickAction("next-step")) continue;

  // targeted capture of named items
  if (snapIds.length) {
    const cur = await page.evaluate(() => {
      const dbg = window.__axiomPlayerDebug;
      const seq = typeof dbg.sequence === "function" ? dbg.sequence() : dbg.sequence;
      return dbg.flattenItems(seq[dbg.state.stepIndex])[dbg.state.itemIndex]?.id;
    });
    if (snapIds.includes(cur)) {
      await dump("SNAP:" + cur);
      await shot(`item_${cur}_${locale}`);
      const html = await page.evaluate(() => document.querySelector(".item-card .prompt")?.innerHTML || "");
      say("  prompt innerHTML: " + html.slice(0, 700));
    }
  }

  // What answer to give
  let want = true;
  if (mode === "partial" && d.type === "independent_practice") want = d.ii % 2 === 0 ? false : true;
  if (mode === "distractor" && (d.type === "guided_practice" || d.type === "independent_practice")) {
    want = d.ii < 2 ? "distractor" : d.ii === 2 ? false : true;
  }

  const res = await answer(want);
  if (res === "no-item" || res === "no-control") {
    say(`  !! harness cannot answer item at step ${d.si} item ${d.ii}: ${res}`);
    if (!(await clickAction("next-item"))) break;
    continue;
  }
  await clickAction("check");
  await page.waitForTimeout(150);
  if (want !== true && capture < 6) {
    capture++;
    await dump(`AFTER-WRONG(${want}) gave=${res}`);
    await shot(`wrong${capture}_${want === "distractor" ? "authored" : "novel"}_${d.type}_${locale}`);
    const opts = await page.evaluate(() => [...document.querySelectorAll("[data-action]")].map((b) => b.getAttribute("data-action") + "|" + b.innerText));
    say("  buttons after wrong answer: " + JSON.stringify(opts));
  }
  if (!(await clickAction("next-item"))) {
    if (!(await clickAction("check"))) { if (!(await clickAction("next-step"))) break; }
  }
}

say("\n=== CONSOLE ERRORS === " + JSON.stringify(errors));
if (shotsDir) fs.writeFileSync(path.join(shotsDir, `wfaudit_log_${mode}_${locale}.txt`), log.join("\n"));
await browser.close();
server.close();
