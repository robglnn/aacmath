// Fast smoke test for the Slate / graph / adaptive layer, on the STANDALONE player only (no 3D
// world, so it runs in seconds rather than minutes). Not a substitute for verify_wire.mjs — it is
// the loop used while building, and it stays in the tree because it is the cheapest way to catch a
// syntax/runtime break before paying for a full headless-WebGL run.
import { chromium } from "playwright";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "../../docs");
const port = 4844;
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
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const errors = [];
const failed = [];
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
page.on("pageerror", (e) => errors.push(String(e)));
page.on("requestfailed", (r) => failed.push(`${r.url()} :: ${r.failure()?.errorText}`));

const shots = process.argv.find((a) => a.startsWith("--shots="))?.split("=")[1];
if (shots) fs.mkdirSync(shots, { recursive: true });

await page.goto(`http://localhost:${port}/`, { waitUntil: "load" });
await page.waitForSelector("#start-btn:not([disabled])", { timeout: 20000 });
await page.click("#start-btn");

const DRIVE = ({ sabotage }) => {
  const d = window.__axiomPlayerDebug;
  const app = document.getElementById("app");
  const click = (a) => {
    const b = app.querySelector(`[data-action="${a}"]`);
    if (b) b.click();
    return !!b;
  };
  const txt = (ca) =>
    Array.isArray(ca) ? ca.join(", ") : ca && typeof ca === "object" ? Object.values(ca).join(", ") : String(ca);
  let guard = 0;
  while (d.state.stepIndex < d.sequence().length && guard++ < 5000) {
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
  return d.worldGateState();
};

const out = {};
out.gate = await page.evaluate(DRIVE, { sabotage: [] });
out.gate.kps = out.gate.kps.filter((k) => !k.passed);

// After a clean run every KP has passed ACQUISITION but nothing is Mastered yet.
out.afterRun = await page.evaluate(() => {
  const p = window.__axiomPlayerDebug.progress;
  const byStatus = {};
  for (const s of Object.values(p.store.kp)) byStatus[s.status] = (byStatus[s.status] || 0) + 1;
  return {
    byStatus,
    rank: p.riserRank(),
    creditEntries: p.store.testimony.filter((t) => t.kind === "credit").length,
    creditSkipped: p.store.testimony.filter((t) => t.kind === "credit_skipped").length,
    inferredCredits: p.store.testimony.filter((t) => t.kind === "credit" && t.inferred).length,
    halfLives: Object.fromEntries(Object.values(p.store.kp).map((s) => [s.kpId, s.halfLifeDays])),
  };
});

await page.click("#slate-btn");
await page.waitForTimeout(900);
out.ledgerBefore = await page.evaluate(() =>
  ["CCSS", "CA", "TX", "NY", "NJ", "WA", "MN"].map((j) => window.__axiomPlayerDebug.slate.debug.fingerprint(j))
);
if (shots) await page.screenshot({ path: path.join(shots, "wire2_50_standalone_ledger_acquired.png") });

// Move the clock past every retention floor and drill everything to Mastered.
out.drill = await page.evaluate(async () => {
  const d = window.__axiomPlayerDebug;
  d.advanceDays(6);
  const s = d.slate;
  s.view.tab = "drills";
  s.repaint();
  let guard = 0;
  const log = [];
  while (guard++ < 4000) {
    const row = d.progress.drillQueue().find((r) => r.eligible || r.due);
    if (!row) break;
    s.debug.startDrill(row.kpId);
    const item = s.view.drill?.item;
    if (!item) break;
    const panel = document.querySelector(".slate-panel");
    if (item.responseType === "multiple_choice") {
      const el = panel.querySelector(`input[name="slate-answer"][value="${CSS.escape(String(item.correctAnswer))}"]`);
      if (el) el.checked = true;
    } else if (item.responseType === "classification") {
      for (const sel of panel.querySelectorAll("[data-classify-key]")) {
        sel.value = item.correctAnswer[sel.getAttribute("data-classify-key")];
      }
    } else {
      const inp = panel.querySelector(".answer-input");
      const ca = item.correctAnswer;
      if (inp) inp.value = Array.isArray(ca) ? ca.join(", ") : ca && typeof ca === "object" ? Object.values(ca).join(", ") : String(ca);
    }
    s.debug.checkDrill();
    log.push({ kp: row.kpId, id: item.id });
    s.view.drill = null;
  }
  const byStatus = {};
  for (const st of Object.values(d.progress.store.kp)) byStatus[st.status] = (byStatus[st.status] || 0) + 1;
  return {
    answered: log.length,
    byStatus,
    ignitions: d.progress.store.testimony.filter((t) => t.event === "ignition").length,
    halfLives: Object.fromEntries(Object.values(d.progress.store.kp).map((s2) => [s2.kpId, s2.halfLifeDays])),
    rank: d.progress.riserRank(),
    warnings: d.progress.warnings.length,
  };
});

await page.evaluate(() => {
  window.__axiomPlayerDebug.slate.view.tab = "ledger";
  window.__axiomPlayerDebug.slate.repaint();
});
await page.waitForTimeout(500);
out.ledgerAfter = await page.evaluate(() =>
  ["CCSS", "CA", "TX", "NY", "NJ", "WA", "MN"].map((j) => window.__axiomPlayerDebug.slate.debug.fingerprint(j))
);
if (shots) await page.screenshot({ path: path.join(shots, "wire2_51_standalone_ledger_mastered.png") });
if (shots) {
  await page.evaluate(() => document.querySelector('[data-slate-action="guardian"]').click());
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(shots, "wire2_52_standalone_guardian.png") });
  await page.evaluate(() => {
    document.querySelector('[data-slate-action="guardian"]').click();
    const s = window.__axiomPlayerDebug.slate;
    s.view.tab = "drills";
    s.repaint();
  });
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(shots, "wire2_53_standalone_drills.png") });
}

out.errors = errors;
out.failed = failed;
console.log(JSON.stringify(out, null, 1));
await browser.close();
server.close();
if (errors.length || failed.length) process.exitCode = 1;
