// CRITIC probe: partial-failure path through the in-world terminal, plus hint path.
import { chromium } from "playwright";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "../../docs");
const port = 4841;
const shots = process.argv.find((a) => a.startsWith("--shots="))?.split("=")[1];
if (shots) fs.mkdirSync(shots, { recursive: true });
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
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
page.on("pageerror", (e) => console.log("PAGEERROR", String(e)));
const out = {};

await page.goto(`http://localhost:${port}/game/`, { waitUntil: "load" });
await page.waitForTimeout(6000);
out.boot = await page.evaluate(() => ({ booted: !!window.__axiomDebug, sealed: window.__axiomDebug?.districtGate?.sealed }));

await page.evaluate(() => {
  const d = window.__axiomDebug;
  const t = d.districtGate.terminalPosition;
  d.player.position.set(t.x + 1.5, 2.0, t.z + 1.5);
  d.player.yaw = Math.atan2(t.x - d.player.position.x, t.z - d.player.position.z);
});
await page.waitForTimeout(1800);
out.promptVisible = await page.evaluate(() => document.querySelector(".ax-lt-prompt")?.classList.contains("show"));
out.mentorText = await page.evaluate(() => document.querySelector(".ax-lt-mentor .line")?.textContent?.slice(0, 80));
await page.keyboard.press("KeyE");
await page.waitForTimeout(5000);
out.overlayOpen = await page.evaluate(() => document.querySelector(".ax-lt-overlay")?.classList.contains("open"));

const frame = page.frames().find((f) => f.url().includes("embed=1"));
out.frameUrl = frame?.url();
await frame.waitForFunction(() => !!window.__axiomPlayerDebug?.state?.lesson, null, { timeout: 30000 });

const FAILKP = "ALG1-TRANS-SUB";
const HINTKP = "ALG1-EXPR-VS-EQN";

out.drive = await frame.evaluate(
  async ([FAILKP, HINTKP]) => {
    const d = window.__axiomPlayerDebug;
    const st = d.state;
    const app = document.getElementById("app");
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    const clickAct = async (a) => {
      const b = app.querySelector(`[data-action="${a}"]`);
      if (!b) return false;
      b.click();
      await sleep(0);
      return true;
    };
    // start the run through the real UI
    document.getElementById("start-btn").click();
    await sleep(50);
    // jump to step-08 via the module's own next-step handler
    const ipIdx = st.lesson.sequence.findIndex((s) => s.type === "independent_practice");
    st.stepIndex = ipIdx - 1;
    st.itemIndex = 0;
    await clickAct("next-step");
    await sleep(50);
    const log = { startedStep: st.lesson.sequence[st.stepIndex].stepId, revealSeenOn: [] };

    const first = (v) => (Array.isArray(v) ? v.join(", ") : typeof v === "object" && v !== null ? v : String(v));

    let guard = 0;
    while (st.stepIndex < st.lesson.sequence.length && guard++ < 400) {
      const step = st.lesson.sequence[st.stepIndex];
      const items = d.flattenItems(step);
      const item = items[st.itemIndex];
      if (!item) { await clickAct("next-step"); await sleep(0); continue; }
      const kps = item.kpIds || (item._kpGroup ? [item._kpGroup] : []);
      const wantFail = kps.includes(FAILKP);
      const wantHint = kps.includes(HINTKP);

      if (wantHint && app.querySelector('[data-action="reveal"]')) {
        log.revealSeenOn.push(item.id);
        await clickAct("reveal");
        await sleep(0);
        await clickAct("next-item");
        await sleep(0);
        continue;
      }

      // fill the answer
      if (item.responseType === "multiple_choice") {
        const opts = [...app.querySelectorAll('input[name="answer"]')];
        let target = opts.find((o) => String(o.value) === String(item.correctAnswer));
        if (wantFail) target = opts.find((o) => String(o.value) !== String(item.correctAnswer)) || target;
        if (target) { target.checked = true; target.closest(".option")?.classList.add("selected"); }
      } else if (item.responseType === "classification") {
        app.querySelectorAll("[data-classify-key]").forEach((sel) => {
          const k = sel.getAttribute("data-classify-key");
          const want = (item.correctAnswer || {})[k];
          const opt = [...sel.options].find((o) => o.value === want) || sel.options[1];
          if (wantFail) {
            const bad = [...sel.options].find((o) => o.value && o.value !== want);
            sel.value = bad ? bad.value : (opt?.value ?? "");
          } else sel.value = opt ? opt.value : "";
        });
      } else {
        const inp = app.querySelector("#answer-input");
        if (inp) {
          const c = item.correctAnswer;
          inp.value = wantFail ? "zzz wrong" : (Array.isArray(c) ? c.join(", ") : typeof c === "object" && c ? Object.values(c).join(" ") : String(c));
        }
      }
      await clickAct("check");
      await sleep(0);
      await clickAct("next-item");
      await sleep(0);
    }
    return { log, gate: d.worldGateState(), stepIndex: st.stepIndex, guard };
  },
  [FAILKP, HINTKP]
);

await page.waitForTimeout(1200);
out.completeHeroText = await frame.evaluate(() => document.querySelector(".complete-hero")?.innerText?.slice(0, 320));
if (shots) await page.screenshot({ path: path.join(shots, "wcritic_partial_complete.png") });

out.worldAfter = await page.evaluate(() => {
  const d = window.__axiomDebug;
  return {
    sealed: d.districtGate.sealed,
    barState: document.querySelector(".ax-lt-bar .state")?.textContent,
    persisted: localStorage.getItem("axiom.world.lesson1.v1"),
  };
});

console.log(JSON.stringify(out, null, 1));
await browser.close();
server.close();
