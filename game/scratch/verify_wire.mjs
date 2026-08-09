// END-TO-END verification of the District Gate <-> Lesson 1 wiring, against the PRODUCTION build
// served over HTTP at the /game/ subpath — i.e. exactly how GitHub Pages will serve it, minified
// bundle and all. Extends scratch/verify_build.mjs.
//
//   node scratch/verify_wire.mjs [--shots=<dir>]
//
// What it proves, in order:
//   1. the built game boots at /game/ with zero console errors and zero failed requests
//   2. the sealed gate physically blocks the player (walked, not asserted)
//   3. approaching the mentor's terminal raises the prompt and the localized mentor line
//   4. the embedded lesson is the PUBLISHED player (docs/index.html), fetched over a relative
//      path, with KaTeX rendering in all three locales
//   5. answering all 128 items correctly clears all 17 of masteryGates.byKp and opens the gate
//   6. the now-open gate lets the player walk through
//   7. the unlock survives a full page reload
import { chromium } from "playwright";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "../../docs");
const port = 4833;
const shotsFlag = process.argv.find((a) => a.startsWith("--shots="));
const shotsDir = shotsFlag ? shotsFlag.split("=")[1] : null;
if (shotsDir) fs.mkdirSync(shotsDir, { recursive: true });

const types = {
  ".html": "text/html", ".js": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".png": "image/png", ".svg": "image/svg+xml",
};
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]);
  if (p.endsWith("/")) p += "index.html";
  const file = path.join(root, p);
  if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    res.writeHead(404);
    return res.end("not found");
  }
  res.writeHead(200, { "Content-Type": types[path.extname(file)] || "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(port, r));

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
const failed = [];
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
page.on("pageerror", (e) => errors.push(String(e)));
page.on("requestfailed", (r) => failed.push(`${r.url()} :: ${r.failure()?.errorText}`));

const results = {};
const shot = async (n) => shotsDir && page.screenshot({ path: path.join(shotsDir, n) });

// Hold a key for a number of GAME frames rather than wall-clock ms: headless software GL renders
// this scene at a few FPS and main.js clamps dt to 1/30, so a wall-clock wait moves the character
// a few centimetres and makes every movement test a false negative.
// Returns the FURTHEST radius reached during the hold, not the final one. Past the open gate the
// character keeps running, walks off the 42-unit ground disc and is respawned at the hub — so the
// end-of-hold position of a successful walk-through is back near spawn, and only the peak radius
// answers "did he get through".
async function holdKey(key, frames) {
  await page.keyboard.down(key);
  const maxR = await page.evaluate(
    (n) =>
      new Promise((res) => {
        let seen = 0;
        let peak = 0;
        const cap = performance.now() + 120000;
        const t = () => {
          const p = window.__axiomDebug.player.position;
          peak = Math.max(peak, Math.hypot(p.x, p.z));
          if (++seen >= n || performance.now() > cap) return res(+peak.toFixed(2));
          requestAnimationFrame(t);
        };
        requestAnimationFrame(t);
      }),
    frames
  );
  await page.keyboard.up(key);
  return maxR;
}

async function teleport(x, z, lookX, lookZ) {
  await page.evaluate(
    ([px, pz, lx, lz]) => {
      const d = window.__axiomDebug;
      d.player.position.set(px, 2.0, pz);
      d.player.yaw = Math.atan2(lx - px, lz - pz);
      if (d.player.velocity) d.player.velocity.set(0, 0, 0);
    },
    [x, z, lookX, lookZ]
  );
}

const radius = () =>
  page.evaluate(() => {
    const p = window.__axiomDebug.player.position;
    return { r: +Math.hypot(p.x, p.z).toFixed(2), x: +p.x.toFixed(2), z: +p.z.toFixed(2) };
  });

// ---- 1. boot ---------------------------------------------------------------------------------
await page.goto(`http://localhost:${port}/game/`, { waitUntil: "load" });
await page.waitForTimeout(6000);
results.boot = await page.evaluate(() => {
  const d = window.__axiomDebug;
  return {
    booted: !!d,
    colliders: d?.world?.colliders?.length ?? null,
    gateSealed: d?.districtGate?.sealed ?? null,
    gatePos: d?.districtGate?.gatePosition?.toArray().map((v) => +v.toFixed(2)),
    terminalPos: d?.districtGate?.terminalPosition?.toArray().map((v) => +v.toFixed(2)),
  };
});

// ---- 2. the sealed gate blocks the player ----------------------------------------------------
// Dropped 2.5 units in front of the seal on the gate's own axis, facing straight at it, then made
// to run at it for ~3.5 s of game time.
await teleport(-16.2, -16.2, -30, -30);
await page.waitForTimeout(300);
results.sealedWalk = { peakR: await holdKey("KeyW", 210), ...(await radius()) };

// ---- 3. approach the terminal ----------------------------------------------------------------
// Out of range first, so the in-range transition (and with it the mentor's line) actually fires.
await teleport(0, 6, 0, 0);
await page.waitForTimeout(1500);
await teleport(-13.5, -13.5, results.boot.gatePos[0], results.boot.gatePos[2]);
await page.waitForTimeout(1500);
results.prompt = await page.evaluate(() => ({
  promptShown: document.querySelector(".ax-lt-prompt")?.classList.contains("show") ?? null,
  mentorShown: document.querySelector(".ax-lt-mentor")?.classList.contains("show") ?? null,
  mentorText: document.querySelector(".ax-lt-mentor .line")?.textContent?.slice(0, 48),
  hudUntouched: !!document.getElementById("status-panel") && !!document.getElementById("build-bar"),
}));
await shot("wire_10_built_at_gate.png");

// ---- 4. open the terminal, check all three locales --------------------------------------------
await page.keyboard.press("KeyE");
await page.waitForTimeout(4000);
const frame = page.frames().find((f) => f.url().includes("embed=1"));
results.frameUrl = frame ? frame.url().replace(`http://localhost:${port}`, "") : null;
if (!frame) {
  console.log(JSON.stringify({ results, errors, failed }, null, 2));
  await browser.close();
  server.close();
  process.exit(1);
}
await frame.waitForSelector("#start-btn:not([disabled])", { timeout: 20000 });
await frame.click("#start-btn");
await page.waitForTimeout(800);

results.locales = {};
for (const loc of ["en", "es", "pl"]) {
  await frame.selectOption("#locale", loc);
  await frame.waitForFunction(
    (l) => window.__axiomPlayerDebug?.state?.lesson?.locale?.startsWith(l),
    loc,
    { timeout: 20000 }
  );
  // step into the first explicit_teach so there is KaTeX on screen to count
  await frame.evaluate(() => {
    const d = window.__axiomPlayerDebug;
    const app = document.getElementById("app");
    while (d.state.lesson.sequence[d.state.stepIndex]?.type !== "explicit_teach") {
      app.querySelector('[data-action="next-step"]')?.click();
    }
  });
  await page.waitForTimeout(700);
  results.locales[loc] = await frame.evaluate(() => ({
    lessonLocale: window.__axiomPlayerDebug.state.lesson.locale,
    title: window.__axiomPlayerDebug.state.lesson.title,
    katexNodes: document.querySelectorAll("#app .katex").length,
    stepTitle: document.querySelector("#app h2")?.textContent?.slice(0, 46),
    hostChrome: window.parent.document.querySelector(".ax-lt-bar .t")?.textContent,
  }));
  await shot(`wire_11_built_${loc}.png`);
}

// ---- 5. drive the whole lesson correctly ------------------------------------------------------
await frame.selectOption("#locale", "en");
await frame.waitForFunction(() => window.__axiomPlayerDebug?.state?.lesson?.locale?.startsWith("en"), null, {
  timeout: 20000,
});
results.run = await frame.evaluate(() => {
  const d = window.__axiomPlayerDebug;
  const app = document.getElementById("app");
  // Everything the player does on a click is synchronous (checkCurrent -> paint), so the whole
  // lesson can be driven in one pass with no awaits.
  const click = (a) => {
    const b = app.querySelector(`[data-action="${a}"]`);
    if (b) b.click();
    return !!b;
  };
  const answerText = (ca) =>
    Array.isArray(ca)
      ? ca.join(", ")
      : ca && typeof ca === "object"
        ? Object.values(ca).join(", ")
        : String(ca);

  // restart from step 0 so the locale hops above don't count against the tally
  click("restart");
  d.state.stepIndex = 0;
  d.state.itemIndex = 0;
  d.state.mastery = {};
  d.state.hinted = {};
  d.state.completeEmitted = false;
  app.querySelector('[data-action="next-step"]')?.click();

  const problems = [];
  let answered = 0;
  let guard = 0;
  while (d.state.stepIndex < d.state.lesson.sequence.length && guard++ < 4000) {
    const step = d.state.lesson.sequence[d.state.stepIndex];
    const items = d.flattenItems(step);
    if (!items.length) {
      if (!click("next-step")) break;
      continue;
    }
    const item = items[d.state.itemIndex];
    if (!item) {
      if (!click("next-step")) break;
      continue;
    }
    if (item.responseType === "multiple_choice") {
      const el = app.querySelector(`input[name="answer"][value="${CSS.escape(String(item.correctAnswer))}"]`);
      if (el) el.checked = true;
      else problems.push(`${item.id}: no option matching ${item.correctAnswer}`);
    } else if (item.responseType === "classification") {
      for (const sel of app.querySelectorAll("[data-classify-key]")) {
        sel.value = item.correctAnswer[sel.getAttribute("data-classify-key")];
        if (!sel.value) problems.push(`${item.id}: classification option missing`);
      }
    } else {
      const inp = app.querySelector("#answer-input");
      if (inp) inp.value = answerText(item.correctAnswer);
      else problems.push(`${item.id}: no answer input`);
    }
    const before = d.state.stepIndex * 1000 + d.state.itemIndex;
    click("check");
    const graded = d.state.history[d.state.history.length - 1];
    if (graded && graded.id === item.id && !graded.ok) {
      problems.push(`${item.id} (${step.type}) graded WRONG on its own model answer`);
    }
    answered++;
    click("next-item");
    if (d.state.stepIndex * 1000 + d.state.itemIndex === before) {
      problems.push(`stuck at ${item.id}`);
      break;
    }
  }
  return { answered, guard, problems: problems.slice(0, 20), problemCount: problems.length, ...d.worldGateState() };
});
results.run.kps = results.run.kps.filter((k) => !k.passed); // only report the failures
await page.waitForTimeout(1200);
await shot("wire_12_built_complete.png");

// ---- 6. the gate opened, and the player can walk through --------------------------------------
results.afterRun = await page.evaluate(() => ({
  sealed: window.__axiomDebug.districtGate.sealed,
  colliders: window.__axiomDebug.world.colliders.length,
  saved: localStorage.getItem("axiom.world.lesson1.v1"),
  readoutOpen: !!document.querySelector(".ax-lt-toast")?.classList.contains("show"),
}));
await page.keyboard.press("Escape");
await page.waitForTimeout(800);
await shot("wire_13_built_gate_open.png");

await teleport(-16.2, -16.2, -30, -30);
await page.waitForTimeout(400);
results.openWalk = { peakR: await holdKey("KeyW", 210) };

// ---- 7. persistence across reload -------------------------------------------------------------
await page.reload({ waitUntil: "load" });
await page.waitForTimeout(6000);
results.afterReload = await page.evaluate(() => ({
  sealed: window.__axiomDebug.districtGate.sealed,
  sealVisible: window.__axiomDebug.districtGate.seal.visible,
  colliders: window.__axiomDebug.world.colliders.length,
}));

// ---- 8. re-opening the terminal resumes the saved run -----------------------------------------
await teleport(-13.5, -13.5, results.boot.gatePos[0], results.boot.gatePos[2]);
await page.waitForTimeout(1200);
await page.keyboard.press("KeyE");
await page.waitForTimeout(4000);
{
  const f2 = page.frames().find((fr) => fr.url().includes("embed=1"));
  results.resume = f2
    ? await f2.evaluate(() => {
        const s = window.__axiomPlayerDebug.state;
        return { stepIndex: s.stepIndex, steps: s.lesson.sequence.length, historyLen: s.history.length };
      })
    : null;
  await page.keyboard.press("Escape");
}

// ---- 9. a run that misses the bar leaves the Gate sealed (§5: no escalation, no scolding) ------
// Fresh context => fresh localStorage, so this is a genuinely first-time player who fails.
const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 } });
const p2 = await ctx.newPage();
const failErrors = [];
p2.on("console", (m) => m.type() === "error" && failErrors.push(m.text()));
p2.on("pageerror", (e) => failErrors.push(String(e)));
await p2.goto(`http://localhost:${port}/game/`, { waitUntil: "load" });
await p2.waitForTimeout(6000);
await p2.evaluate(() => {
  const d = window.__axiomDebug;
  d.player.position.set(-13.5, 2.0, -13.5);
  d.player.yaw = Math.atan2(-4.5, -4.5);
});
await p2.waitForTimeout(1200);
await p2.keyboard.press("KeyE");
await p2.waitForTimeout(4500);
const f3 = p2.frames().find((fr) => fr.url().includes("embed=1"));
await f3.waitForSelector("#start-btn:not([disabled])", { timeout: 20000 });
await f3.click("#start-btn");
await p2.waitForTimeout(600);
results.failedRun = await f3.evaluate(() => {
  const d = window.__axiomPlayerDebug;
  const app = document.getElementById("app");
  const click = (a) => {
    const b = app.querySelector(`[data-action="${a}"]`);
    if (b) b.click();
    return !!b;
  };
  let guard = 0;
  while (d.state.stepIndex < d.state.lesson.sequence.length && guard++ < 4000) {
    const step = d.state.lesson.sequence[d.state.stepIndex];
    const items = d.flattenItems(step);
    if (!items.length || !items[d.state.itemIndex]) {
      if (!click("next-step")) break;
      continue;
    }
    const item = items[d.state.itemIndex];
    if (item.responseType === "multiple_choice") {
      const wrong = [...app.querySelectorAll('input[name="answer"]')].find(
        (i) => i.value !== String(item.correctAnswer)
      );
      if (wrong) wrong.checked = true;
    } else if (item.responseType === "classification") {
      for (const sel of app.querySelectorAll("[data-classify-key]")) sel.selectedIndex = 1;
    } else {
      const inp = app.querySelector("#answer-input");
      if (inp) inp.value = "zzz";
    }
    click("check");
    click("next-item");
  }
  return d.worldGateState();
});
await p2.waitForTimeout(1200);
results.failedRunWorld = await p2.evaluate(() => ({
  sealed: window.__axiomDebug.districtGate.sealed,
  saved: localStorage.getItem("axiom.world.lesson1.v1"),
}));
await ctx.close();

// ---- 10. the STANDALONE player at the docs root is unaffected ---------------------------------
await page.goto(`http://localhost:${port}/`, { waitUntil: "load" });
await page.waitForSelector("#start-btn:not([disabled])", { timeout: 20000 });
// The embedded run above left a saved run in localStorage, which the standalone page SHARES
// (same origin). It must ignore it completely: resume is embed-only, so the boot screen has to
// still be sitting there rather than the page dropping the visitor into someone else's session.
const standaloneShowedBoot = await page.evaluate(() => !!document.getElementById("boot"));
await page.click("#start-btn");
await page.evaluate(() => {
  const d = window.__axiomPlayerDebug;
  const app = document.getElementById("app");
  while (d.state.lesson.sequence[d.state.stepIndex]?.type !== "explicit_teach") {
    app.querySelector('[data-action="next-step"]')?.click();
  }
});
await page.waitForTimeout(900);
results.standalone = await page.evaluate(() => ({
  bodyEmbedClass: document.body.classList.contains("embed"),
  hubLinkVisible: !!document.querySelector("a.hub-link")?.offsetParent,
  katexNodes: document.querySelectorAll("#app .katex").length,
}));
results.standalone.showedBootScreen = standaloneShowedBoot;

results.errors = errors.concat(failErrors);
results.failedRequests = failed;

const pass =
  results.boot.booted &&
  results.boot.gateSealed === true &&
  // The seal's outer face sits at r=25.33; a capsule of radius 0.4 stopped by it cannot exceed
  // ~24.9. Anything past 25.4 means he walked through a sealed gate.
  results.sealedWalk.peakR < 25.2 &&
  results.prompt.promptShown &&
  results.prompt.mentorShown &&
  results.prompt.hudUntouched &&
  results.locales.es.katexNodes > 0 &&
  results.locales.pl.katexNodes > 0 &&
  results.run.gatePassed === true &&
  results.run.problemCount === 0 &&
  results.afterRun.sealed === false &&
  results.openWalk.peakR > 28 &&
  results.afterReload.sealed === false &&
  results.resume?.stepIndex > 0 &&
  results.failedRun.gatePassed === false &&
  results.failedRunWorld.sealed === true &&
  // the standalone player must not have gained embed chrome or a saved run
  results.standalone.bodyEmbedClass === false &&
  results.standalone.hubLinkVisible === true &&
  results.standalone.katexNodes > 0 &&
  results.standalone.showedBootScreen === true &&
  results.errors.length === 0 &&
  failed.length === 0;

console.log(JSON.stringify(results, null, 1));
console.log(pass ? "\nVERIFY WIRE: PASS" : "\nVERIFY WIRE: FAIL");
await browser.close();
server.close();
if (!pass) process.exitCode = 1;
