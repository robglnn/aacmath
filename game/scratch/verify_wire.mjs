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
//   8. re-opening the terminal resumes the saved run
//   9. a PARTIAL run (14/17) ends honestly in en/es/pl: the Gate Warden never speaks, step-09 is
//      never served, no unlock is recited, the gate stays sealed, and the closing beat is localized
//  10. the miss offers a REMEDIAL re-teach scoped to the failed clusters, not a full replay
//  11. clearing the remedial pass finally earns the certification ceremony and opens the gate
//  14. switching LANGUAGE mid-run and mid-remedial preserves the whole run (mastery, history,
//      step, seen/wrong, the saved run and the remedial draw) instead of resetting it, and the
//      per-KP pills on a hinted miss agree with worldGateState() rather than contradicting the
//      headline above them
//  12/13. the standalone player at the docs root is unaffected and ends just as honestly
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

// The in-world terminal's iframe loads the published player: an HTML document, a stylesheet, five
// ES modules and two JSON fetches, all while a headless-software-GL 3D scene is chewing the main
// thread. A fixed `waitForTimeout` after pressing E is therefore a coin flip, and the coin landed
// badly often enough to be worth removing: this waits for the player to actually be ready.
async function readyFrame(pg, timeout = 45000) {
  const deadline = Date.now() + timeout;
  let fr = null;
  while (Date.now() < deadline) {
    fr = pg.frames().find((f) => f.url().includes("embed=1"));
    if (fr) {
      try {
        await fr.waitForFunction(() => !!window.__axiomPlayerDebug?.state?.lesson, null, { timeout: 5000 });
        return fr;
      } catch {
        /* frame swapped or still booting — look again */
      }
    }
    await pg.waitForTimeout(400);
  }
  return fr;
}

// Hold a key for a number of GAME frames rather than wall-clock ms: headless software GL renders
// this scene at a few FPS and main.js clamps dt to 1/30, so a wall-clock wait moves the character
// a few centimetres and makes every movement test a false negative.
// Returns the FURTHEST radius reached during the hold, not the final one. This used to be because
// the character ran off the 42-unit ground disc past the open gate and was respawned at the hub;
// he no longer can — the causeway and the first hub district now carry him out to r~85 — but peak
// radius remains the right measure of "did he get through", since a run that clips a parapet or a
// portal post can end at a smaller radius than it reached.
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
const frame = await readyFrame(page);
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
{
  const f2 = await readyFrame(page);
  results.resume = f2
    ? await f2.evaluate(() => {
        const s = window.__axiomPlayerDebug.state;
        return { stepIndex: s.stepIndex, steps: s.lesson.sequence.length, historyLen: s.history.length };
      })
    : null;
  await page.keyboard.press("Escape");
}

// ================================================================================================
// 9-11. THE FAILURE PATH.
//
// The old section 9 only asked "does the gate stay sealed" — the mechanics — and passed while the
// completion screen was congratulating the failing student in the Gate Warden's voice and reciting
// five unlocks that had not fired. What is asserted below is what the player is SHOWN:
//
//   §2/§5  the Gate Warden never speaks on a miss, and step-09 is never served
//   §4     the unlock list is not recited when nothing unlocked
//   §5 + adaptive-engine.md §6.2  a miss buys a remedial re-teach of the WEAK CLUSTER with a fresh
//          draw — not resetRun(), and never a re-proof of an already-cleared KP
//   full EN/ES/PL fidelity on the closing beat and on the step chrome around it
// ================================================================================================

// One partial run, driven off the item data: every KP answered correctly except `sabotage`, whose
// independent items are answered wrong throughout. 3 sabotaged KPs => 14/17, the critic's own run.
const SABOTAGE = ["ALG1-EVAL-NEGATIVE", "ALG1-TRANS-SUB", "ALG1-VAR-MEANING"];

// Written out by hand rather than imported from the player's own COPY table on purpose: a test that
// reads the same table the renderer reads only proves the renderer called a function. `readout` is
// each locale's own approved gate readout from worldIntegration.entryBeat.trigger — the miss screen
// must show the string the Gate outside is still displaying, unchanged (§5).
const COPY_EXPECT = {
  en: {
    mentorWho: "Lumen mentor",
    readout: "UNPROVEN PASSAGE — THE LATTICE IS NOT CONVINCED.",
    remedialBtn: "Re-teach the weak points",
    youDo: "You Do",
    stepWord: "Step",
  },
  es: {
    mentorWho: "Mentor de Lumen",
    readout: "PASO NO DEMOSTRADO — LA RETÍCULA NO ESTÁ CONVENCIDA.",
    remedialBtn: "Repasar los puntos débiles",
    youDo: "Tú lo haces",
    stepWord: "Paso",
  },
  pl: {
    mentorWho: "Mentor z Lumen",
    readout: "PRZEJŚCIE NIEUDOWODNIONE — KRATOWNICA NIE JEST PRZEKONANA.",
    remedialBtn: "Powtórz słabe punkty",
    youDo: "Ty ćwiczysz",
    stepWord: "Krok",
  },
};

// Shared in-page driver. Returns the facts the assertions below are made of.
const DRIVER = ({ sabotage, mode }) => {
  const d = window.__axiomPlayerDebug;
  const app = document.getElementById("app");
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

  const chips = {};
  const served = [];
  const historyStart = d.state.history.length;
  let guard = 0;
  while (d.state.stepIndex < d.sequence().length && guard++ < 5000) {
    const step = d.sequence()[d.state.stepIndex];
    const items = d.flattenItems(step);
    chips[step.stepId] = {
      chip: app.querySelector(".step-chip")?.textContent?.trim(),
      progress: app.querySelector(".progress-meta span")?.textContent?.trim(),
      title: app.querySelector("#app h2, h2")?.textContent?.trim(),
    };
    if (!items.length || !items[d.state.itemIndex]) {
      if (!click("next-step")) break;
      continue;
    }
    const item = items[d.state.itemIndex];
    served.push({ id: item.id, step: step.stepId, kp: item._kpGroup || (item.kpIds || [])[0] });
    // Sabotage applies to the mastery gate only — the guided steps are answered honestly so this
    // reads as a real student who is weak on three knowledge points, not one who typed junk.
    const kp = item._kpGroup || null;
    const wrongOnPurpose =
      mode === "fail" && step.type === "independent_practice" && sabotage.includes(kp);

    if (item.responseType === "multiple_choice") {
      const right = app.querySelector(
        `input[name="answer"][value="${CSS.escape(String(item.correctAnswer))}"]`
      );
      const wrong = [...app.querySelectorAll('input[name="answer"]')].find(
        (i) => i.value !== String(item.correctAnswer)
      );
      const pick = wrongOnPurpose ? wrong || right : right;
      if (pick) pick.checked = true;
    } else if (item.responseType === "classification") {
      for (const sel of app.querySelectorAll("[data-classify-key]")) {
        const key = sel.getAttribute("data-classify-key");
        const want = item.correctAnswer[key];
        if (wrongOnPurpose) {
          const other = [...sel.options].find((o) => o.value && o.value !== want);
          sel.value = other ? other.value : want;
        } else sel.value = want;
      }
    } else {
      const inp = app.querySelector("#answer-input");
      if (inp) inp.value = wrongOnPurpose ? "zzz" : answerText(item.correctAnswer);
    }
    const before = d.state.stepIndex * 1000 + d.state.itemIndex;
    click("check");
    click("next-item");
    if (d.state.stepIndex * 1000 + d.state.itemIndex === before) break;
  }

  // ---- what the completion screen actually says -------------------------------------------
  const lesson = d.state.lesson;
  const cert = lesson.sequence.find((s) => s.type === "in_world_application");
  const warden = (cert?.framing?.npc || "").replace(/\s*\([^)]*\)\s*$/, "").trim();
  const exit = lesson.worldIntegration.exitBeat;
  const closing = String(exit.gateWardenClosingLine).replace(/^["']|["']$/g, "");
  const closingFirst = closing.split(/(?<=\.)\s+/)[0];
  // textContent, NOT innerText: .eyebrow is `text-transform: uppercase`, so innerText hands back
  // "GATE WARDEN" and every leak check for the Warden's name silently reports "not present".
  const text = app.textContent;
  const hero = app.querySelector("[data-complete]");

  return {
    locale: lesson.locale,
    gate: d.worldGateState(),
    completeKind: hero?.getAttribute("data-complete") ?? null,
    eyebrow: app.querySelector(".eyebrow")?.textContent?.trim(),
    big: app.querySelector(".big")?.textContent?.trim(),
    lede: app.querySelector(".lede")?.textContent?.trim(),
    meta: app.querySelector(".meta")?.textContent?.trim(),
    primaryBtn: app.querySelector(".actions .btn.primary")?.textContent?.trim(),
    hasUnlockList: !!app.querySelector("[data-unlocks]"),
    hasRemedialBtn: !!app.querySelector('[data-action="remedial"]'),
    hasRestartBtn: !!app.querySelector('[data-action="restart"]'),
    // Leak detectors: none of the Warden's authored copy may appear on a miss.
    wardenName: warden,
    wardenMentioned: !!warden && text.includes(warden),
    closingMentioned: text.includes(closingFirst),
    unlocksMentioned: exit.unlocksOnMastery.filter((u) => text.includes(u.slice(0, 36))).length,
    // Step-09 is the Warden's scene. If any aw-* item was served, the player met him.
    awServed: d.state.history.slice(historyStart).filter((h) => String(h.id).startsWith("aw-")).length,
    servedCount: served.length,
    servedIndependent: served.filter((s) => s.step === "step-08-independent-practice").length,
    chips,
  };
};

// Boots a fresh browser context, walks to the terminal and opens it in `locale`, with the lesson
// started. Everything below drives a run through the REAL in-world iframe from here.
async function openWorldTerminal(locale, tag) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 } });
  const pg = await ctx.newPage();
  // Headless software GL renders this scene at a few FPS and each of these contexts boots a full
  // 3D world, so the default 30s navigation budget is not enough once another context is alive.
  pg.setDefaultNavigationTimeout(120000);
  // One shared sink, so console errors raised later (during the remedial sections, which run on the
  // en context after this function has returned) are still counted.
  pg.on("console", (m) => m.type() === "error" && missErrors.push(`[${tag || locale}] ${m.text()}`));
  pg.on("pageerror", (e) => missErrors.push(`[${tag || locale}] ${String(e)}`));
  await pg.goto(`http://localhost:${port}/game/`, { waitUntil: "load" });
  await pg.waitForTimeout(6000);
  await pg.evaluate(() => {
    const d = window.__axiomDebug;
    d.player.position.set(-13.5, 2.0, -13.5);
    d.player.yaw = Math.atan2(-4.5, -4.5);
  });
  await pg.waitForTimeout(1200);
  await pg.keyboard.press("KeyE");
  const fr = await readyFrame(pg);
  await fr.waitForSelector("#start-btn:not([disabled])", { timeout: 20000 });
  if (locale !== "en") {
    await fr.selectOption("#locale", locale);
    await fr.waitForFunction(
      (l) => window.__axiomPlayerDebug?.state?.lesson?.locale?.startsWith(l),
      locale,
      { timeout: 20000 }
    );
  }
  await fr.click("#start-btn");
  await pg.waitForTimeout(500);
  return { ctx, pg, fr };
}

async function failingRun(locale) {
  const { ctx, pg, fr } = await openWorldTerminal(locale);
  const facts = await fr.evaluate(DRIVER, { sabotage: SABOTAGE, mode: "fail" });
  await pg.waitForTimeout(1200);
  facts.world = await pg.evaluate(() => ({
    sealed: window.__axiomDebug.districtGate.sealed,
    saved: localStorage.getItem("axiom.world.lesson1.v1"),
    barState: document.querySelector(".ax-lt-bar .state")?.textContent?.trim(),
    toastShown: !!document.querySelector(".ax-lt-toast")?.classList.contains("show"),
  }));
  return { ctx, pg, fr, facts };
}

// ---- 9. the miss path, in all three locales ---------------------------------------------------
// The main page's 3D scene is parked first: three simultaneous headless-WebGL worlds starve each
// other badly enough to blow the navigation budget. Section 12 brings this page back for the
// standalone check, and localStorage (which that check depends on) survives the blank navigation.
await page.goto("about:blank");
results.miss = {};
const missRuns = {};
const missErrors = [];
// es/pl are rendered, asserted, shot and closed one at a time; en is kept open because sections 10
// and 11 carry on from its miss screen.
for (const loc of ["es", "pl", "en"]) {
  const run = await failingRun(loc);
  results.miss[loc] = run.facts;
  if (shotsDir) {
    await run.pg.screenshot({ path: path.join(shotsDir, `fixfail_20_miss_${loc}.png`) });
  }
  if (loc === "en") missRuns.en = run;
  else await run.ctx.close();
}

// ---- 10. the remedial re-teach (EN context, carried on from its miss screen) -------------------
const rp = missRuns.en.pg;
let rf = missRuns.en.fr;

results.remedialPlan = await rf.evaluate(() => {
  const d = window.__axiomPlayerDebug;
  const before = d.worldGateState();
  const failed = d.failedKps();
  const historyLen = d.state.history.length;
  document.querySelector('[data-action="remedial"]').click();
  const seq = d.sequence();
  const s8 = d.state.lesson.sequence.find((s) => s.type === "independent_practice");
  const poolOf = (kp) => (s8.itemsByKp.find((g) => g.kpId === kp)?.items || []).map((i) => i.id);
  const clearedKps = before.kps.filter((k) => k.passed).map((k) => k.kp);
  const clearedItemIds = new Set(clearedKps.flatMap(poolOf));
  const indepStep = seq.find((s) => s.stepId === "remedial-independent");
  const indepIds = d.flattenItems(indepStep).map((i) => i.id);
  const guidedStep = seq.find((s) => s.stepId === "remedial-guided");
  const teachStep = seq.find((s) => s.stepId === "remedial-teach");
  return {
    failed,
    historyLen,
    cycle: d.state.remedial.cycle,
    // The cleared KPs' tallies must survive the reset — §6.2 clears the FAILED KP's log only.
    passedCountBefore: before.passedCount,
    passedCountAfterReset: d.worldGateState().passedCount,
    playlist: seq.map((s) => ({
      stepId: s.stepId,
      type: s.type,
      kpIds: s.kpIds,
      items: d.flattenItems(s).length,
    })),
    // Re-teach content must be scoped to the failed clusters only.
    teachModelingKps: [...new Set((teachStep?.modeling || []).map((m) => m.kpId))],
    teachOffScope: (teachStep?.modeling || []).filter((m) => !failed.includes(m.kpId)).length,
    guidedIds: d.flattenItems(guidedStep || { items: [] }).map((i) => i.id),
    guidedOffScope: d
      .flattenItems(guidedStep || { items: [] })
      .filter((i) => !(i.kpIds || []).some((k) => failed.includes(k))).length,
    indepCount: indepIds.length,
    indepKpIds: indepStep.kpIds,
    // THE key assertion: not one independent item belonging to an already-cleared KP is replayed.
    indepFromClearedKp: indepIds.filter((id) => clearedItemIds.has(id)).length,
    baselineFullReplay: d.flattenItems(s8).length,
    requiredSum: failed.reduce((a, kp) => a + d.state.lesson.masteryGates.byKp[kp].itemsRequired, 0),
    // Honest freshness accounting for the draw (see the report note on pool depth).
    draw: d.state.remedial.plan.draw,
    chip: document.querySelector(".step-chip")?.textContent?.trim(),
    stepTitle: document.querySelector("#app h2")?.textContent?.trim(),
  };
});
await rp.waitForTimeout(600);
if (shotsDir) await rp.screenshot({ path: path.join(shotsDir, "fixfail_21_remedial_en.png") });

// ---- 10b. a remedial cycle survives walking away and coming back -------------------------------
// The remedial playlist is not in the lesson JSON, so resuming it means rebuilding it from the
// saved draw. If that rebuild rolled a NEW draw, a player who closed the terminal mid-remedial
// would come back to a different set of items; if it failed outright they would resume into a step
// that does not exist. Both are checked here, against a real page reload.
await rf.evaluate(() => {
  const app = document.getElementById("app");
  app.querySelector('[data-action="next-step"]').click(); // through the re-teach cards
});
await rp.waitForTimeout(400);
const beforeReload = await rf.evaluate(() => {
  const d = window.__axiomPlayerDebug;
  return {
    stepIds: d.sequence().map((s) => s.stepId),
    indepIds: d.flattenItems(d.sequence().find((s) => s.stepId === "remedial-independent")).map((i) => i.id),
    guidedIds: d.flattenItems(d.sequence().find((s) => s.stepId === "remedial-guided")).map((i) => i.id),
    stepIndex: d.state.stepIndex,
    kps: d.state.remedial.kps,
  };
});
await rp.reload({ waitUntil: "load" });
await rp.waitForTimeout(7000);
await rp.evaluate(() => {
  const d = window.__axiomDebug;
  d.player.position.set(-13.5, 2.0, -13.5);
  d.player.yaw = Math.atan2(-4.5, -4.5);
});
await rp.waitForTimeout(1200);
await rp.keyboard.press("KeyE");
rf = await readyFrame(rp);
const afterReload = await rf.evaluate(() => {
  const d = window.__axiomPlayerDebug;
  return {
    stepIds: d.sequence().map((s) => s.stepId),
    indepIds: d.flattenItems(d.sequence().find((s) => s.stepId === "remedial-independent")).map((i) => i.id),
    guidedIds: d.flattenItems(d.sequence().find((s) => s.stepId === "remedial-guided")).map((i) => i.id),
    stepIndex: d.state.stepIndex,
    kps: d.state.remedial?.kps ?? null,
    passedCount: d.worldGateState().passedCount,
  };
});
results.remedialResume = {
  before: beforeReload,
  after: afterReload,
  sameDraw:
    JSON.stringify(beforeReload.indepIds) === JSON.stringify(afterReload.indepIds) &&
    JSON.stringify(beforeReload.guidedIds) === JSON.stringify(afterReload.guidedIds) &&
    JSON.stringify(beforeReload.stepIds) === JSON.stringify(afterReload.stepIds) &&
    JSON.stringify(beforeReload.kps) === JSON.stringify(afterReload.kps),
  stepPreserved: beforeReload.stepIndex === afterReload.stepIndex,
  clearedKpsStillCleared: afterReload.passedCount === results.remedialPlan.passedCountBefore,
  sealed: await rp.evaluate(() => window.__axiomDebug.districtGate.sealed),
};

// ---- 11. driving the remedial pass correctly earns the ceremony -------------------------------
results.remedialRun = await rf.evaluate(DRIVER, { sabotage: [], mode: "pass" });
results.remedialRun.replayedClearedKp = await rf.evaluate((from) => {
  const d = window.__axiomPlayerDebug;
  const s8 = d.state.lesson.sequence.find((s) => s.type === "independent_practice");
  const failed = d.state.remedial.kps;
  const clearedIds = new Set(
    s8.itemsByKp.filter((g) => !failed.includes(g.kpId)).flatMap((g) => g.items.map((i) => i.id))
  );
  // `history` is cumulative across the whole session — the first, failing run's 90 independent
  // answers are still in it — so only the slice AFTER the remedial click is the remedial pass.
  return d.state.history.slice(from).filter((h) => clearedIds.has(h.id)).length;
}, results.remedialPlan.historyLen);
await rp.waitForTimeout(1500);
results.remedialWorld = await rp.evaluate(() => ({
  sealed: window.__axiomDebug.districtGate.sealed,
  saved: localStorage.getItem("axiom.world.lesson1.v1"),
  toastShown: !!document.querySelector(".ax-lt-toast")?.classList.contains("show"),
  barState: document.querySelector(".ax-lt-bar .state")?.textContent?.trim(),
}));
if (shotsDir) await rp.screenshot({ path: path.join(shotsDir, "fixfail_22_remedial_passed_en.png") });

await missRuns.en.ctx.close();

// ================================================================================================
// 14. THE LANGUAGE SELECTOR, AND THE PER-KP PILLS ON A HINTED MISS.
//
// Everything above hopped locales either BEFORE the run started (§4, which then reset) or on the
// boot screen (failingRun), so none of it could see what the selector did once a run was underway:
// it called resetRun(). 16/17 gates certified and 124 items answered became 0/17 and 0, the saved
// run was overwritten with an empty mastery map, and mid-remedial the weak-points-only playlist
// was replaced by the full 90-item sequence — the exact re-proving design/world.md forbids and the
// exact full replay the remedial system exists to prevent. This section switches language mid-run
// AND mid-remedial, inside the real in-world terminal, and asserts the run survives both.
//
// The same run carries the pill check. One "Show model answer" on `i-trans-reverse-1` used to
// leave the miss screen rendering 17 green pills under a lede reading "1 of 17 ... still
// unproven", because the pills were painted from hint-blind kpPassed() while the headline and the
// Gate outside were computed from worldGateState(). `pillsWouldHaveLied` records the hint-blind
// count so the assertion below is provably exercising that case and not a run where the two views
// happen to agree. It also pins the hint SCOPE: `i-trans-reverse-1` is tagged
// [TRANS-REVERSE, TRANS-ADD], and a reveal on it must not un-certify ALG1-TRANS-ADD, which the
// player proved clean on its own five items.
// ================================================================================================

// Everything a language switch is forbidden to destroy, plus enough of the screen to tell
// "preserved" apart from "preserved but rendering nothing".
const SNAP = () => {
  const d = window.__axiomPlayerDebug;
  const g = d.worldGateState();
  const app = document.getElementById("app");
  let saved = null;
  try {
    saved = JSON.parse(localStorage.getItem("axiom-run-v1") || "null");
  } catch {
    saved = null;
  }
  const step = d.sequence()[d.state.stepIndex];
  const indepStep = d.sequence().find((s) => s.stepId === "remedial-independent");
  return {
    locale: d.state.lesson.locale,
    passedCount: g.passedCount,
    total: g.total,
    passedKps: g.kps.filter((k) => k.passed).map((k) => k.kp),
    masteryKeys: Object.keys(d.state.mastery).length,
    mastery: Object.fromEntries(
      Object.entries(d.state.mastery).map(([k, v]) => [k, `${v.correct}/${v.total}`])
    ),
    hinted: Object.keys(d.state.hinted).sort(),
    historyLen: d.state.history.length,
    seenCount: Object.keys(d.state.seen).length,
    wrongCount: Object.keys(d.state.wrong).length,
    stepIndex: d.state.stepIndex,
    itemIndex: d.state.itemIndex,
    answered: d.state.answered,
    currentItemId: step ? (d.flattenItems(step)[d.state.itemIndex] || {}).id ?? null : null,
    playlistIds: d.sequence().map((s) => s.stepId),
    remedial: d.state.remedial
      ? {
          cycle: d.state.remedial.cycle,
          kps: d.state.remedial.kps,
          guidedIds: d.state.remedial.plan.guided.map((i) => i.id),
          indepIds: d.flattenItems(indepStep || { items: [] }).map((i) => i.id),
          draw: d.state.remedial.plan.draw,
        }
      : null,
    // The saved run is what makes the old wipe unrecoverable, so it is snapshotted too.
    savedLocale: saved?.locale ?? null,
    savedStepIndex: saved?.stepIndex ?? null,
    savedMasteryKeys: saved ? Object.keys(saved.mastery || {}).length : null,
    savedHistoryLen: saved ? (saved.history || []).length : null,
    savedRemedialKps: saved?.remedial?.kps ?? null,
    chip: app.querySelector(".step-chip")?.textContent?.trim() ?? null,
    h2: app.querySelector("h2")?.textContent?.trim() ?? null,
    prompt: app.querySelector(".prompt")?.textContent?.trim().slice(0, 70) ?? null,
    lede: app.querySelector(".lede")?.textContent?.trim().slice(0, 60) ?? null,
    feedback: app.querySelector(".feedback")?.textContent?.trim().slice(0, 50) ?? null,
  };
};

// Drives the ACTIVE playlist correctly. `hintKp`: reveal the model answer on the first
// free_response independent item assessed for that KP. `stopAfterIndep`: stop after N independent
// answers, deliberately leaving the feedback banner up and `answered` true, so the switch lands on
// an answered item rather than a clean one. Adapted from scratch/fixcritic_probe.mjs.
const HINT_DRIVER = ({ hintKp, stopAfterIndep }) => {
  const d = window.__axiomPlayerDebug;
  const app = document.getElementById("app");
  const click = (a) => {
    const b = app.querySelector(`[data-action="${a}"]`);
    if (b) b.click();
    return !!b;
  };
  const txt = (ca) =>
    Array.isArray(ca)
      ? ca.join(", ")
      : ca && typeof ca === "object"
        ? Object.values(ca).join(", ")
        : String(ca);
  const hinted = [];
  let indepAnswered = 0;
  let guard = 0;
  while (d.state.stepIndex < d.sequence().length && guard++ < 5000) {
    const step = d.sequence()[d.state.stepIndex];
    const items = d.flattenItems(step);
    if (!items.length || !items[d.state.itemIndex]) {
      if (!click("next-step")) break;
      continue;
    }
    const item = items[d.state.itemIndex];
    const isIndep = step.type === "independent_practice";
    const assessed = item._kpGroup || (item.kpIds || [])[0];
    if (isIndep && hintKp && assessed === hintKp && item.responseType === "free_response" && !hinted.length) {
      hinted.push(item.id);
      click("reveal");
      indepAnswered++;
      if (!click("next-item")) if (!click("next-step")) break;
      continue;
    }
    if (item.responseType === "multiple_choice") {
      const el = app.querySelector(
        `input[name="answer"][value="${CSS.escape(String(item.correctAnswer))}"]`
      );
      if (el) el.checked = true;
    } else if (item.responseType === "classification") {
      for (const sel of app.querySelectorAll("[data-classify-key]")) {
        sel.value = item.correctAnswer[sel.getAttribute("data-classify-key")];
      }
    } else {
      const inp = app.querySelector("#answer-input");
      if (inp) inp.value = txt(item.correctAnswer);
    }
    click("check");
    if (isIndep) indepAnswered++;
    if (isIndep && stopAfterIndep && indepAnswered >= stopAfterIndep) {
      return { hinted, indepAnswered, stoppedOn: item.id };
    }
    if (!click("next-item")) if (!click("next-step")) break;
  }
  return { hinted, indepAnswered, stoppedOn: null };
};

// What the completion screen's per-KP pills say, next to what worldGateState() says.
const PILL_CHECK = () => {
  const d = window.__axiomPlayerDebug;
  const g = d.worldGateState();
  const hero = document.querySelector(".complete-hero");
  const pills = [...hero.querySelectorAll(".mastery-pill")].map((e) => ({
    kp: e.textContent.trim().split(/\s+/)[0],
    cls: e.classList.contains("pass") ? "pass" : e.classList.contains("fail") ? "fail" : "none",
    text: e.textContent.trim(),
  }));
  const failedByGate = g.kps.filter((k) => !k.passed).map((k) => k.kp).sort();
  const failPills = pills.filter((p) => p.cls === "fail").map((p) => p.kp).sort();
  const passPills = pills.filter((p) => p.cls === "pass").map((p) => p.kp).sort();
  const lede = hero.querySelector(".lede")?.textContent?.trim() ?? "";
  return {
    marker: hero.getAttribute("data-complete"),
    lede: lede.slice(0, 90),
    ledeMissed: g.total - g.passedCount,
    // The headline number and the red-pill count are the two readouts that contradicted each other.
    ledeStartsWithMissedCount: lede.startsWith(String(g.total - g.passedCount)),
    passedCount: g.passedCount,
    total: g.total,
    pillCount: pills.length,
    failedByGate,
    failPills,
    passPills,
    agrees:
      JSON.stringify(failedByGate) === JSON.stringify(failPills) &&
      passPills.length === g.passedCount &&
      pills.length === g.total,
    hinted: Object.keys(d.state.hinted).sort(),
    // The OLD pill source. 17 here is the proof this run is the case that used to lie.
    pillsWouldHaveLied: g.kps.filter((k) => d.kpPassed(k.kp)).length,
    hintNoted: pills.filter((p) => p.text.includes("·")).map((p) => p.text),
  };
};

const PL_REMEDIAL_TEACH_TITLE = "Jeszcze raz od początku: punkty wciąż nieudowodnione";
const ES_YOU_DO_CHIP = "Tú lo haces";

{
  const lt = await openWorldTerminal("en", "locale-switch");

  // ---- 14a. mid-run: 70 independent items deep, one model answer revealed ---------------------
  results.localeMidRun = { drive: await lt.fr.evaluate(HINT_DRIVER, { hintKp: "ALG1-TRANS-REVERSE", stopAfterIndep: 70 }) };
  const beforeSwitch = await lt.fr.evaluate(SNAP);
  if (shotsDir) await lt.pg.screenshot({ path: path.join(shotsDir, "localefix_30_midrun_before_en.png") });
  await lt.fr.selectOption("#locale", "es");
  await lt.fr.waitForFunction(
    () => window.__axiomPlayerDebug?.state?.lesson?.locale?.startsWith("es"),
    null,
    { timeout: 20000 }
  );
  await lt.pg.waitForTimeout(700);
  const afterSwitch = await lt.fr.evaluate(SNAP);
  if (shotsDir) await lt.pg.screenshot({ path: path.join(shotsDir, "localefix_31_midrun_after_es.png") });
  results.localeMidRun.before = beforeSwitch;
  results.localeMidRun.after = afterSwitch;

  // ---- 14b. finish the run in Spanish; the pills must agree with the gate ---------------------
  results.localeMidRun.finish = await lt.fr.evaluate(HINT_DRIVER, {});
  await lt.pg.waitForTimeout(800);
  results.hintedPills = await lt.fr.evaluate(PILL_CHECK);
  results.hintedPills.world = await lt.pg.evaluate(() => ({
    sealed: window.__axiomDebug.districtGate.sealed,
    toastShown: !!document.querySelector(".ax-lt-toast")?.classList.contains("show"),
  }));
  if (shotsDir) await lt.pg.screenshot({ path: path.join(shotsDir, "localefix_32_hinted_pills_es.png") });

  // ---- 14c. mid-REMEDIAL: the drawn set and the weak-points-only playlist must survive --------
  await lt.fr.evaluate(() => document.querySelector('[data-action="remedial"]').click());
  await lt.pg.waitForTimeout(500);
  const beforeRem = await lt.fr.evaluate(SNAP);
  await lt.fr.selectOption("#locale", "pl");
  await lt.fr.waitForFunction(
    () => window.__axiomPlayerDebug?.state?.lesson?.locale?.startsWith("pl"),
    null,
    { timeout: 20000 }
  );
  await lt.pg.waitForTimeout(700);
  const afterRem = await lt.fr.evaluate(SNAP);
  if (shotsDir) await lt.pg.screenshot({ path: path.join(shotsDir, "localefix_33_midremedial_pl.png") });
  results.localeMidRemedial = { before: beforeRem, after: afterRem };

  // ---- 14d. and the switched-locale remedial cycle is still PLAYABLE to the ceremony ----------
  results.localeMidRemedial.finish = await lt.fr.evaluate(HINT_DRIVER, {});
  await lt.pg.waitForTimeout(1500);
  results.localeMidRemedial.end = await lt.fr.evaluate(() => {
    const d = window.__axiomPlayerDebug;
    return {
      ...d.worldGateState(),
      kps: undefined,
      marker: document.querySelector("[data-complete]")?.getAttribute("data-complete"),
    };
  });
  results.localeMidRemedial.world = await lt.pg.evaluate(() => ({
    sealed: window.__axiomDebug.districtGate.sealed,
    toastShown: !!document.querySelector(".ax-lt-toast")?.classList.contains("show"),
  }));
  if (shotsDir) await lt.pg.screenshot({ path: path.join(shotsDir, "localefix_34_remedial_passed_pl.png") });

  await lt.ctx.close();
}

const lmr = results.localeMidRun;
const lrem = results.localeMidRemedial;
const hp = results.hintedPills;
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
results.localeVerdict = {
  // the setup actually happened: deep in step-08, with one hint and a live feedback banner
  probeIsRealistic:
    lmr.before.passedCount >= 12 &&
    lmr.before.historyLen >= 70 &&
    lmr.before.answered === true &&
    lmr.before.hinted.length === 1,
  // NOTHING the run is made of may change across the switch
  midRunPreserved:
    lmr.after.passedCount === lmr.before.passedCount &&
    same(lmr.after.passedKps, lmr.before.passedKps) &&
    same(lmr.after.mastery, lmr.before.mastery) &&
    same(lmr.after.hinted, lmr.before.hinted) &&
    lmr.after.historyLen === lmr.before.historyLen &&
    lmr.after.seenCount === lmr.before.seenCount &&
    lmr.after.wrongCount === lmr.before.wrongCount &&
    lmr.after.stepIndex === lmr.before.stepIndex &&
    lmr.after.itemIndex === lmr.before.itemIndex &&
    lmr.after.currentItemId === lmr.before.currentItemId,
  // ...including the answered flag, so the switch is not a second scoring shot at the same item
  answeredItemNotReopened: lmr.after.answered === true && lmr.after.feedback !== null,
  // the saved run is not wiped; it is re-saved under the new locale, still complete
  savedRunIntact:
    lmr.after.savedLocale === "es" &&
    lmr.after.savedMasteryKeys === lmr.before.savedMasteryKeys &&
    lmr.after.savedStepIndex === lmr.before.stepIndex &&
    lmr.after.savedHistoryLen === lmr.before.historyLen,
  // and the page really did repaint in the new language, in place
  repaintedInPlace:
    lmr.after.locale.startsWith("es") &&
    lmr.after.chip === ES_YOU_DO_CHIP &&
    lmr.after.prompt !== lmr.before.prompt &&
    !!lmr.after.prompt,
  // the pills now say exactly what the gate says, on the case that used to lie
  pillsAgreeWithGate: hp.agrees && hp.marker === "missed" && hp.ledeStartsWithMissedCount,
  pillsWereTheLyingCase: hp.pillsWouldHaveLied === hp.total && hp.failPills.length > 0,
  // the hint is scoped to the KP the item was ASSESSED for, not every KP it is tagged with
  hintScopedToAssessedKp:
    same(hp.hinted, ["ALG1-TRANS-REVERSE"]) &&
    same(hp.failPills, ["ALG1-TRANS-REVERSE"]) &&
    hp.passPills.includes("ALG1-TRANS-ADD") &&
    hp.passedCount === hp.total - 1,
  // mid-remedial: the weak-points-only playlist and its DRAWN SET survive, and so does the tally
  midRemedialPreserved:
    same(lrem.after.playlistIds, lrem.before.playlistIds) &&
    same(lrem.after.remedial, lrem.before.remedial) &&
    lrem.after.passedCount === lrem.before.passedCount &&
    same(lrem.after.mastery, lrem.before.mastery) &&
    lrem.after.stepIndex === lrem.before.stepIndex &&
    lrem.after.historyLen === lrem.before.historyLen &&
    lrem.after.savedRemedialKps !== null &&
    // never dropped back onto the base 10-step sequence
    !lrem.after.playlistIds.includes("step-00-objective") &&
    lrem.after.playlistIds.length < 6,
  midRemedialRepainted:
    lrem.after.locale.startsWith("pl") && lrem.after.h2 === PL_REMEDIAL_TEACH_TITLE,
  // and the cycle is still playable through to the ceremony after the switch
  switchedRemedialStillEarnsTheGate:
    lrem.end.gatePassed === true &&
    lrem.end.marker === "passed" &&
    lrem.world.sealed === false,
};

// ================================================================================================
// 15. THE SLATE: KNOWLEDGE GRAPH, STANDARDS LEDGER, SPACED REPETITION.
//
// Everything above verifies the ACQUISITION half of the system. This section verifies the three
// artefacts wired in this pass, and it is written against the states where each could lie rather
// than the state where it obviously works:
//
//   15a  partial run  — a 14/17 miss must not certify anything, and the graph must name which
//                       failed KP is blocked by another failed KP (prerequisite ordering)
//   15b  post-acquisition — ALL 17 gates cleared and STILL nothing is Mastered and no clause in any
//                       of the 13 jurisdictions is Fully Evidenced. This is the assertion that
//                       catches the roll-up bug found while building (partial per-KP scores summing
//                       past 1.0 and certifying a clause nobody had earned).
//   15c  the calendar floor — nothing is drillable before the retention window elapses, and at
//                       exactly 3 days the ≥5-day KPs are STILL not drillable (a partial state)
//   15d  ignition + the §4.1 half-life re-seed, checked numerically against the spec's own formula
//   15e  decay to Due, and Design Tension #2: encompassing credit moves the clock but CANNOT clear
//                       the amber ring; only a direct correct response does
//   15f  a wrong answer on a Mastered KP applies GAMMA_FAIL and flips it to Due immediately
//   15g  ledger invariants across every jurisdiction, including the ones where the honest answer is
//                       "zero counted clauses"
//   15h  all of it survives a real page reload inside the world
// ================================================================================================

// Drives the whole authored lesson correctly inside whatever surface it is given.
const FULL_RUN = () => {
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
    if (item.responseType === "multiple_choice") {
      const el = app.querySelector(`input[name="answer"][value="${CSS.escape(String(item.correctAnswer))}"]`);
      if (el) el.checked = true;
    } else if (item.responseType === "classification") {
      for (const sel of app.querySelectorAll("[data-classify-key]")) {
        sel.value = item.correctAnswer[sel.getAttribute("data-classify-key")];
      }
    } else {
      const inp = app.querySelector("#answer-input");
      if (inp) inp.value = txt(item.correctAnswer);
    }
    const before = d.state.stepIndex * 1000 + d.state.itemIndex;
    click("check");
    click("next-item");
    if (d.state.stepIndex * 1000 + d.state.itemIndex === before) break;
  }
  return d.worldGateState();
};

// Answers ONE retrieval drill on a named KP through the Slate's own UI, exactly as a player would:
// the item is rendered by the lesson's renderer, read back by the lesson's reader and graded by the
// lesson's matcher. `wrong` deliberately mis-answers it.
const DRILL_ONE = ({ kpId, wrong }) => {
  const d = window.__axiomPlayerDebug;
  const s = d.slate;
  s.debug.startDrill(kpId);
  const item = s.view.drill?.item;
  if (!item) return { served: false };
  const panel = document.querySelector(".slate-panel");
  const txt = (ca) =>
    Array.isArray(ca) ? ca.join(", ") : ca && typeof ca === "object" ? Object.values(ca).join(", ") : String(ca);
  if (item.responseType === "multiple_choice") {
    const right = panel.querySelector(`input[name="slate-answer"][value="${CSS.escape(String(item.correctAnswer))}"]`);
    const other = [...panel.querySelectorAll('input[name="slate-answer"]')].find(
      (i) => i.value !== String(item.correctAnswer)
    );
    const pick = wrong ? other || right : right;
    if (pick) pick.checked = true;
  } else if (item.responseType === "classification") {
    for (const sel of panel.querySelectorAll("[data-classify-key]")) {
      const key = sel.getAttribute("data-classify-key");
      const want = item.correctAnswer[key];
      sel.value = wrong ? [...sel.options].find((o) => o.value && o.value !== want)?.value || want : want;
    }
  } else {
    const inp = panel.querySelector(".answer-input");
    if (inp) inp.value = wrong ? "zzz" : txt(item.correctAnswer);
  }
  s.debug.checkDrill();
  const st = d.progress.store.kp[kpId];
  s.view.drill = null;
  return { served: true, itemId: item.id, status: st.status, halfLifeDays: st.halfLifeDays };
};

// Every honesty invariant the ledger has to hold in EVERY jurisdiction, evaluated in-page so the
// harness asserts on facts rather than on screenshots.
const LEDGER_AUDIT = () => {
  const d = window.__axiomPlayerDebug;
  const s = d.slate;
  const rows = [];
  let sealedUnverified = 0;
  let noDirectCodeAsClause = 0;
  let unverifiedInDenominator = 0;
  for (const j of ["CCSS", "CA", "NJ", "MI", "TX", "NY", "IL", "MO", "FL", "WA", "DC", "OH", "MN"]) {
    const l = s.debug.buildLedger(j);
    for (const c of l.charter.concat(l.prerequisiteRecap)) {
      if (c.tag.verificationStatus === "NEEDS_VERIFICATION") unverifiedInDenominator += 1;
    }
    for (const c of l.unverified) {
      if (c.claimedStatus !== null) sealedUnverified += 1;
      if (!c.withheldReason) sealedUnverified += 1;
    }
    for (const c of l.charter.concat(l.prerequisiteRecap, l.unverified)) {
      if (c.mappings.some((m) => m.coverageType === "SUPPORTS_NO_DIRECT_CODE")) noDirectCodeAsClause += 1;
    }
    // §3.4's actual claim: switching Charter changes the LEDGER and nothing else. The per-KP layer
    // is re-fingerprinted after each jurisdiction's ledger is built, and all 13 must be identical.
    rows.push({
      ...s.debug.fingerprint(j),
      unverified: l.unverified.length,
      noDirectCode: l.noDirectCode.length,
      kpFingerprint: JSON.stringify(
        Object.entries(s.debug.kpViews()).map(([k, v]) => [k, v.status, v.fillPercent])
      ),
    });
  }
  const kpFingerprints = [...new Set(rows.map((r) => r.kpFingerprint))];
  return {
    rows: rows.map(({ kpFingerprint, ...r }) => r),
    sealedUnverified,
    noDirectCodeAsClause,
    unverifiedInDenominator,
    distinctKpFingerprints: kpFingerprints.length,
    kpFingerprint: kpFingerprints[0],
  };
};

{
  const sl = await openWorldTerminal("en", "slate");
  // DRILL_ONE is used from inside several page evaluations; install it once in the frame rather
  // than re-serialising it into each one.
  await sl.fr.evaluate((src) => {
    // eslint-disable-next-line no-eval
    window.__DRILL_ONE = eval(`(${src})`);
  }, DRILL_ONE.toString());

  // ---- 15a. the PARTIAL state: a 14/17 miss certifies nothing, and the graph says why ----------
  results.slatePartial = await sl.fr.evaluate(
    ({ sabotage }) => {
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
        const bad = step.type === "independent_practice" && sabotage.includes(kp);
        if (item.responseType === "multiple_choice") {
          const right = app.querySelector(`input[name="answer"][value="${CSS.escape(String(item.correctAnswer))}"]`);
          const other = [...app.querySelectorAll('input[name="answer"]')].find(
            (i) => i.value !== String(item.correctAnswer)
          );
          const pick = bad ? other || right : right;
          if (pick) pick.checked = true;
        } else if (item.responseType === "classification") {
          for (const sel of app.querySelectorAll("[data-classify-key]")) {
            const key = sel.getAttribute("data-classify-key");
            const want = item.correctAnswer[key];
            sel.value = bad ? [...sel.options].find((o) => o.value && o.value !== want)?.value || want : want;
          }
        } else {
          const inp = app.querySelector("#answer-input");
          if (inp) inp.value = bad ? "zzz" : txt(item.correctAnswer);
        }
        const before = d.state.stepIndex * 1000 + d.state.itemIndex;
        click("check");
        click("next-item");
        if (d.state.stepIndex * 1000 + d.state.itemIndex === before) break;
      }
      const status = Object.fromEntries(Object.values(d.progress.store.kp).map((s) => [s.kpId, s.status]));
      return {
        gate: { ...d.worldGateState(), kps: undefined },
        failedOrder: d.failedKps(),
        blocked: d.blockedByPrereq(),
        // The DAG's own ordering, exercised on a deliberately REVERSED input so the assertion is
        // not satisfied by the lesson's authored KP order happening to already be topological.
        topoOfReversed: d.topoOrder([
          "ALG1-TRANS-MULTISTEP",
          "ALG1-TRANS-SUB",
          "ALG1-EVAL-NEGATIVE",
          "ALG1-VAR-MEANING",
          "ALG1-EVAL-MULTIOP",
          "ALG1-VAR-ID",
        ]),
        prereqNoteInDom: !!document.querySelector("[data-prereq-note]"),
        sabotagedStatuses: sabotage.map((k) => status[k]),
        acquiredCount: d.progress.riserRank().acquiredCount,
        ignitedCount: d.progress.riserRank().ignitedCount,
      };
    },
    { sabotage: SABOTAGE }
  );

  // Open the Slate and audit the ledger on this partial state.
  await sl.fr.click("#slate-btn");
  await sl.pg.waitForTimeout(900);
  results.slatePartialLedger = await sl.fr.evaluate(LEDGER_AUDIT);
  if (shotsDir) await sl.pg.screenshot({ path: path.join(shotsDir, "wire2_40_ledger_partial_en.png") });

  // ---- 15b. clear the remedial, then re-audit: all 17 acquired, still nothing Mastered ---------
  await sl.fr.evaluate(() => {
    window.__axiomPlayerDebug.slate.close();
    document.querySelector('[data-action="remedial"]').click();
  });
  await sl.pg.waitForTimeout(400);
  await sl.fr.evaluate(FULL_RUN);
  await sl.pg.waitForTimeout(900);
  await sl.fr.click("#slate-btn");
  await sl.pg.waitForTimeout(700);
  results.slateAcquired = await sl.fr.evaluate(() => {
    const d = window.__axiomPlayerDebug;
    const byStatus = {};
    for (const s of Object.values(d.progress.store.kp)) byStatus[s.status] = (byStatus[s.status] || 0) + 1;
    const q = d.progress.drillQueue();
    return {
      gatePassed: d.worldGateState().gatePassed,
      byStatus,
      rank: d.progress.riserRank(),
      // Nothing is drillable yet: the retention window has not elapsed for a single KP.
      eligibleNow: q.filter((r) => r.eligible || r.due).length,
      minDaysRemaining: Math.min(...q.map((r) => r.daysRemaining ?? 99)),
      nextDrill: d.progress.nextDrill((kp) => d.practicePoolFor(kp)) ? true : false,
      creditEvents: d.progress.store.testimony.filter((t) => t.kind === "credit").length,
      creditSkipped: d.progress.store.testimony.filter((t) => t.kind === "credit_skipped").length,
      inferredCredits: d.progress.store.testimony.filter((t) => t.kind === "credit" && t.inferred).length,
      // The §5 conditional rows genuinely fired on the right operations, and only those.
      inferTagProbe: {
        additive: d.inferOpTags("2n + 5"),
        subtractive: d.inferOpTags("x - 5"),
        quotient: d.inferOpTags("\\tfrac{n}{4}"),
      },
    };
  });
  results.slateAcquiredLedger = await sl.fr.evaluate(LEDGER_AUDIT);
  if (shotsDir) await sl.pg.screenshot({ path: path.join(shotsDir, "wire2_41_ledger_acquired_en.png") });

  // The Compact Ledger in all three languages, plus Guardian Mode. Codes and published text must
  // stay untranslated; the chrome around them must not.
  results.slateLocales = {};
  for (const loc of ["en", "es", "pl"]) {
    await sl.fr.selectOption("#locale", loc);
    await sl.fr.waitForFunction((l) => window.__axiomPlayerDebug?.state?.lesson?.locale?.startsWith(l), loc, {
      timeout: 20000,
    });
    await sl.pg.waitForTimeout(600);
    results.slateLocales[loc] = await sl.fr.evaluate(() => {
      const panel = document.querySelector(".slate-panel");
      return {
        open: !document.getElementById("slate").hasAttribute("hidden"),
        title: panel.querySelector(".slate-title")?.textContent?.trim(),
        tabs: [...panel.querySelectorAll(".slate-tab")].map((e) => e.textContent.trim()),
        headline: panel.querySelector(".slate-aggregate")?.textContent?.trim(),
        counts: panel.querySelector("[data-ledger-counts]")?.textContent?.trim(),
        firstCode: panel.querySelector(".slate-code")?.textContent?.trim(),
        firstStatus: panel.querySelector(".slate-status")?.textContent?.trim(),
        // The Slate must never bleed into the lesson surface.
        outsideApp: !document.getElementById("app").querySelector(".slate-panel"),
        appStillRendered: !!document.getElementById("app").querySelector(".panel, .complete-hero"),
      };
    });
    if (shotsDir) await sl.pg.screenshot({ path: path.join(shotsDir, `wire2_42_ledger_${loc}.png`) });
  }
  await sl.fr.selectOption("#locale", "en");
  await sl.fr.waitForFunction(() => window.__axiomPlayerDebug?.state?.lesson?.locale?.startsWith("en"), null, {
    timeout: 20000,
  });
  await sl.pg.waitForTimeout(500);

  // Switching Charter to a jurisdiction whose every code is unverified: the DOM must show no
  // percentage, no seal and no status word — not "0%", which would read as a verdict on the
  // student rather than on the dataset.
  await sl.fr.selectOption("#slate-jurisdiction", "NJ");
  await sl.pg.waitForTimeout(400);
  results.slateWithheld = await sl.fr.evaluate(() => {
    const panel = document.querySelector(".slate-panel");
    return {
      jurisdiction: panel.querySelector(".slate-ledger")?.getAttribute("data-jurisdiction"),
      noCountableShown: !!panel.querySelector("[data-no-countable]"),
      headline: panel.querySelector(".slate-aggregate")?.textContent?.trim(),
      // Every rendered clause row for NJ is an unverified one, so every seal is the em dash and
      // every status reads "Status withheld".
      seals: [...panel.querySelectorAll(".slate-seal")].map((e) => e.textContent.trim()),
      statuses: [...new Set([...panel.querySelectorAll(".slate-status")].map((e) => e.textContent.trim()))],
      withheldReasonsShown: panel.querySelectorAll(".slate-clause.withheld .slate-warn").length,
      expandedAny: (() => {
        const head = panel.querySelector(".slate-clause.withheld .slate-clause-head");
        head?.click();
        const body = document.querySelector(".slate-clause.withheld .slate-clause-body");
        return { opened: !!body, reason: body?.querySelector(".slate-warn")?.textContent?.slice(0, 40) || null };
      })(),
    };
  });
  if (shotsDir) await sl.pg.screenshot({ path: path.join(shotsDir, "wire2_46_ledger_withheld_nj.png") });
  await sl.fr.selectOption("#slate-jurisdiction", "CCSS");
  await sl.pg.waitForTimeout(400);

  results.slateGuardian = await sl.fr.evaluate(() => {
    const before = document.querySelectorAll(".slate-clause").length;
    document.querySelector('[data-slate-action="guardian"]').click();
    const panel = document.querySelector(".slate-panel");
    return {
      guardianClass: panel.classList.contains("guardian"),
      // §3.5: "not a lesser view" — the same rows, the same count, the same data.
      clausesBefore: before,
      clausesAfter: document.querySelectorAll(".slate-clause").length,
      noteShown: !!panel.querySelector(".guardian-note"),
    };
  });
  if (shotsDir) await sl.pg.screenshot({ path: path.join(shotsDir, "wire2_43_guardian_en.png") });
  await sl.fr.evaluate(() => document.querySelector('[data-slate-action="guardian"]').click());

  // ---- 15c. the calendar floor, including the PARTIAL day-3 state ------------------------------
  results.slateFloor = await sl.fr.evaluate(() => {
    const d = window.__axiomPlayerDebug;
    const snap = () => {
      const q = d.progress.drillQueue();
      return {
        eligible: q.filter((r) => r.eligible || r.due).map((r) => r.kpId).sort(),
        blocked: q.filter((r) => !r.eligible && !r.due).map((r) => r.kpId).sort(),
      };
    };
    const at0 = snap();
    d.advanceDays(2);
    const at2 = snap();
    d.advanceDays(1.01); // just past the 3-day floor, still short of the 5-day one
    const at3 = snap();
    return { at0, at2, at3 };
  });

  // ---- 15d/15e/15f. ignition, the half-life re-seed, decay, and what may clear a decayed star ---
  results.slateRetention = await sl.fr.evaluate((probeKp) => {
    const d = window.__axiomPlayerDebug;
    const graph = d.graph();
    const mult = graph.constants.INITIAL_POST_MASTERY_HALF_LIFE_MULTIPLIER;
    d.advanceDays(3); // past every window, including the 5-day ones
    const s = d.slate;
    s.view.tab = "drills";
    s.repaint();

    // Drill everything to Mastered through the Slate's own UI.
    const answered = [];
    let guard = 0;
    while (guard++ < 3000) {
      const row = d.progress.drillQueue().find((r) => r.eligible || r.due);
      if (!row) break;
      const before = d.progress.store.kp[row.kpId].status;
      const r = window.__DRILL_ONE({ kpId: row.kpId, wrong: false });
      if (!r.served) break;
      answered.push({ kp: row.kpId, before, after: r.status });
    }

    const byStatus = {};
    for (const st of Object.values(d.progress.store.kp)) byStatus[st.status] = (byStatus[st.status] || 0) + 1;
    const ignitions = d.progress.store.testimony.filter((t) => t.event === "ignition");

    // §4.1's re-seed, checked against the spec's own arithmetic rather than against a magic number:
    // at ignition h must equal retentionWindowDays * MULTIPLIER, and the resulting time-to-due
    // (h * -log2(threshold)) must be materially longer than the un-reseeded value would have been.
    const reseed = ignitions.map((e) => {
      const cfg = graph.nodes[e.kp].gate;
      const toDue = (h) => h * -Math.log2(cfg.retentionAccuracy);
      return {
        kp: e.kp,
        halfLifeBefore: +e.halfLifeBefore.toFixed(4),
        halfLifeDays: +e.halfLifeDays.toFixed(4),
        multiplier: e.multiplier,
        seedWas: cfg.retentionWindowDays,
        // The re-seed multiplies whatever the clock says at ignition. For most KPs that is the
        // acquisition seed; for the ones that received encompassing credit during their retention
        // window it is already higher, and it must be — resetting to the seed would throw away
        // real evidence. Both are asserted: exact multiplication, and never below the seeded floor.
        ok: Math.abs(e.halfLifeDays - e.halfLifeBefore * mult) < 1e-6,
        atOrAboveSeededFloor: e.halfLifeDays >= cfg.retentionWindowDays * mult - 1e-9,
        creditBoostedBeforeIgnition: e.halfLifeBefore > cfg.retentionWindowDays + 1e-9,
        daysToDueWithReseed: +toDue(e.halfLifeDays).toFixed(3),
        daysToDueWithoutReseed: +toDue(e.halfLifeBefore).toFixed(3),
      };
    });

    // Decay: push past the re-seeded half-lives so real stars flip to Due.
    d.advanceDays(4);
    d.progress.sweep();
    const dueAfterDecay = Object.values(d.progress.store.kp)
      .filter((st) => st.status === "DUE_FOR_REVIEW")
      .map((st) => st.kpId)
      .sort();

    // Design Tension #2: credit moves the clock, only a drill clears the seal.
    const upstream = probeKp.upstream;
    const downstream = probeKp.downstream;
    const beforeCredit = {
      status: d.progress.store.kp[upstream].status,
      lastPracticedAt: d.progress.store.kp[upstream].lastPracticedAt,
      halfLifeDays: d.progress.store.kp[upstream].halfLifeDays,
    };
    const creditDrill = window.__DRILL_ONE({ kpId: downstream, wrong: false });
    const afterCredit = {
      status: d.progress.store.kp[upstream].status,
      lastPracticedAt: d.progress.store.kp[upstream].lastPracticedAt,
      halfLifeDays: d.progress.store.kp[upstream].halfLifeDays,
    };
    const directDrill = window.__DRILL_ONE({ kpId: upstream, wrong: false });

    // A wrong answer on a Mastered KP: GAMMA_FAIL and an immediate flip to Due (§4.1).
    const missTarget = Object.values(d.progress.store.kp).find((st) => st.status === "MASTERED");
    const beforeMiss = missTarget ? { kp: missTarget.kpId, h: missTarget.halfLifeDays } : null;
    const missResult = missTarget ? window.__DRILL_ONE({ kpId: missTarget.kpId, wrong: true }) : null;

    return {
      drillsAnswered: answered.length,
      byStatus,
      ignitionCount: ignitions.length,
      reseed,
      dueAfterDecay,
      credit: {
        upstream,
        downstream,
        served: creditDrill.served,
        statusBefore: beforeCredit.status,
        statusAfterCredit: afterCredit.status,
        clockMovedDays: +((afterCredit.lastPracticedAt - beforeCredit.lastPracticedAt) / 86400000).toFixed(3),
        statusAfterDirect: d.progress.store.kp[upstream].status,
        directServed: directDrill.served,
      },
      miss: beforeMiss
        ? {
            kp: beforeMiss.kp,
            halfLifeBefore: +beforeMiss.h.toFixed(3),
            halfLifeAfter: +d.progress.store.kp[beforeMiss.kp].halfLifeDays.toFixed(3),
            statusAfter: missResult.status,
            gammaFail: graph.constants.GAMMA_FAIL,
          }
        : null,
      rank: d.progress.riserRank(),
      bankWarnings: d.progress.warnings.length,
    };
  }, { upstream: "ALG1-EVAL-1OP", downstream: "ALG1-EVAL-MULTIOP" });

  results.slateMasteredLedger = await sl.fr.evaluate(LEDGER_AUDIT);
  await sl.fr.evaluate(() => {
    const s = window.__axiomPlayerDebug.slate;
    s.view.tab = "ledger";
    s.repaint();
  });
  await sl.pg.waitForTimeout(500);
  if (shotsDir) await sl.pg.screenshot({ path: path.join(shotsDir, "wire2_44_ledger_mastered_en.png") });
  await sl.fr.evaluate(() => {
    const s = window.__axiomPlayerDebug.slate;
    s.view.tab = "chart";
    s.repaint();
  });
  await sl.pg.waitForTimeout(500);
  if (shotsDir) await sl.pg.screenshot({ path: path.join(shotsDir, "wire2_45_chart_en.png") });

  // ---- 15h. it all survives a reload of the world ----------------------------------------------
  const beforeReloadSlate = await sl.fr.evaluate(() => {
    const d = window.__axiomPlayerDebug;
    return {
      statuses: Object.fromEntries(Object.values(d.progress.store.kp).map((s) => [s.kpId, s.status])),
      halfLives: Object.fromEntries(
        Object.values(d.progress.store.kp).map((s) => [s.kpId, s.halfLifeDays ? +s.halfLifeDays.toFixed(3) : null])
      ),
      testimony: d.progress.store.testimony.length,
    };
  });
  await sl.pg.reload({ waitUntil: "load" });
  await sl.pg.waitForTimeout(7000);
  await sl.pg.evaluate(() => {
    const d = window.__axiomDebug;
    d.player.position.set(-13.5, 2.0, -13.5);
    d.player.yaw = Math.atan2(-4.5, -4.5);
  });
  await sl.pg.waitForTimeout(1200);
  await sl.pg.keyboard.press("KeyE");
  const sf2 = await readyFrame(sl.pg);
  const afterReloadSlate = await sf2.evaluate(() => {
    const d = window.__axiomPlayerDebug;
    return {
      statuses: Object.fromEntries(Object.values(d.progress.store.kp).map((s) => [s.kpId, s.status])),
      halfLives: Object.fromEntries(
        Object.values(d.progress.store.kp).map((s) => [s.kpId, s.halfLifeDays ? +s.halfLifeDays.toFixed(3) : null])
      ),
      testimony: d.progress.store.testimony.length,
      // The debug clock is deliberately NOT persisted: a reload must put the honest clock back.
      clockOffsetDays: d.clockOffsetDays(),
    };
  });
  results.slatePersistence = { before: beforeReloadSlate, after: afterReloadSlate };

  await sl.ctx.close();
}

// ---- 12. the STANDALONE player at the docs root is unaffected ---------------------------------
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

// ---- 13. the same honesty on the STANDALONE player -------------------------------------------
// docs/index.html shares player.js with the embedded terminal, so the miss path is the same code
// with EMBED=false. It has to reach the same ending — minus the "Return to the Gate" button, which
// only means anything inside the world — and it must still not write a saved run.
await page.goto(`http://localhost:${port}/`, { waitUntil: "load" });
await page.waitForSelector("#start-btn:not([disabled])", { timeout: 20000 });
const savedBefore = await page.evaluate(() => localStorage.getItem("axiom-run-v1"));
await page.click("#start-btn");
results.standaloneMiss = await page.evaluate(DRIVER, { sabotage: SABOTAGE, mode: "fail" });
results.standaloneMiss.hasReturnToGate = await page.evaluate(
  () => !!document.querySelector('[data-action="return-to-gate"]')
);
results.standaloneMiss.runKeyUntouched =
  (await page.evaluate(() => localStorage.getItem("axiom-run-v1"))) === savedBefore;
await shot("fixfail_23_standalone_miss.png");

// The in-place locale switch calls saveRun(), so the embed-only property of `axiom-run-v1` has to
// be re-proved on the standalone page: the run survives the switch in memory, and nothing is
// written to storage (saveRun/loadRun early-return on !EMBED, and the key here belongs to the
// embedded run this same context played in section 5).
{
  const before = await page.evaluate(SNAP);
  await page.selectOption("#locale", "pl");
  await page.waitForFunction(
    () => window.__axiomPlayerDebug?.state?.lesson?.locale?.startsWith("pl"),
    null,
    { timeout: 20000 }
  );
  await page.waitForTimeout(400);
  const after = await page.evaluate(SNAP);
  results.standaloneLocale = {
    preserved:
      after.passedCount === before.passedCount &&
      after.historyLen === before.historyLen &&
      after.stepIndex === before.stepIndex &&
      JSON.stringify(after.mastery) === JSON.stringify(before.mastery),
    repainted: after.locale.startsWith("pl") && !!after.lede && after.lede !== before.lede,
    runKeyUntouched:
      (await page.evaluate(() => localStorage.getItem("axiom-run-v1"))) === savedBefore,
    passedCount: after.passedCount,
  };
  await shot("localefix_35_standalone_locale_pl.png");
}

results.errors = errors.concat(missErrors);
results.failedRequests = failed;

// ---- assertions on the failure path ------------------------------------------------------------
const missOk = (loc) => {
  const m = results.miss[loc];
  return (
    m.gate.gatePassed === false &&
    m.gate.passedCount === m.gate.total - SABOTAGE.length &&
    // §2/§5: the Warden's scene is never served and the Warden never speaks.
    m.awServed === 0 &&
    m.wardenMentioned === false &&
    m.closingMentioned === false &&
    // §4: nothing unlocked, so nothing is recited.
    m.unlocksMentioned === 0 &&
    m.hasUnlockList === false &&
    m.completeKind === "missed" &&
    // §5 + §6.2: the offered next step is a remedial re-teach, not a full replay.
    m.hasRemedialBtn === true &&
    m.hasRestartBtn === false &&
    // full localization: the closing beat and the step chrome are in the player's language.
    m.locale.startsWith(loc) &&
    m.eyebrow === COPY_EXPECT[loc].mentorWho &&
    m.big === COPY_EXPECT[loc].readout &&
    m.primaryBtn === COPY_EXPECT[loc].remedialBtn &&
    m.chips["step-08-independent-practice"]?.chip === COPY_EXPECT[loc].youDo &&
    (m.chips["step-00-objective"]?.progress || "").startsWith(COPY_EXPECT[loc].stepWord) &&
    // the world side stayed sealed and said nothing celebratory
    m.world.sealed === true &&
    m.world.toastShown === false
  );
};
results.missVerdict = Object.fromEntries(["en", "es", "pl"].map((l) => [l, missOk(l)]));

const rp2 = results.remedialPlan;
const rr = results.remedialRun;
results.remedialVerdict = {
  // only the failed clusters are re-taught
  scopedTeach: rp2.teachOffScope === 0 && rp2.teachModelingKps.every((k) => rp2.failed.includes(k)),
  scopedGuided: rp2.guidedOffScope === 0,
  scopedIndependent:
    rp2.indepFromClearedKp === 0 &&
    JSON.stringify(rp2.indepKpIds) === JSON.stringify(rp2.failed) &&
    rp2.indepCount === rp2.requiredSum &&
    rp2.indepCount < rp2.baselineFullReplay / 4,
  // cleared KPs keep their tallies through the §6.2 log reset
  clearedKpsKept: rp2.passedCountAfterReset === rp2.passedCountBefore,
  // and are never re-served during the remedial pass
  noReplayOfClearedKps: rr.replayedClearedKp === 0,
  // a remedial pass that succeeds finally earns the ceremony the first run was handed for free
  ceremonyEarned:
    rr.gate.gatePassed === true &&
    rr.completeKind === "passed" &&
    rr.awServed === 4 &&
    rr.hasUnlockList === true &&
    rr.wardenMentioned === true &&
    rr.closingMentioned === true &&
    rr.unlocksMentioned === 5,
  gateOpened: results.remedialWorld.sealed === false && results.remedialWorld.toastShown === true,
  // the cycle survives a reload with the same drawn set and the cleared KPs still cleared
  resumesIdentically:
    results.remedialResume.sameDraw &&
    results.remedialResume.stepPreserved &&
    results.remedialResume.clearedKpsStillCleared &&
    results.remedialResume.sealed === true,
};

// ---- assertions on the Slate / graph / adaptive layer ------------------------------------------
{
  const p = results.slatePartial;
  const a = results.slateAcquired;
  const r = results.slateRetention;
  const fl = results.slateFloor;
  const anyFully = (audit) => audit.rows.reduce((n, row) => n + row.fully, 0);
  const auditClean = (audit) =>
    audit.sealedUnverified === 0 && audit.noDirectCodeAsClause === 0 && audit.unverifiedInDenominator === 0;

  results.slateVerdict = {
    // 15a — the graph drives real ordering, on a REVERSED input so authored order cannot mask it.
    topoRespectsHardEdges: same(p.topoOfReversed, [
      "ALG1-VAR-ID",
      "ALG1-VAR-MEANING",
      "ALG1-TRANS-SUB",
      "ALG1-EVAL-MULTIOP",
      "ALG1-TRANS-MULTISTEP",
      "ALG1-EVAL-NEGATIVE",
    ]),
    // the failed set is re-teachable prerequisite-first, and the blocked pair is named on screen
    // VAR-MEANING before TRANS-SUB is the load-bearing pair (hard edge); EVAL-NEGATIVE last is the
    // tier tie-break, not an edge.
    failedOrderIsTopological:
      same(p.failedOrder, ["ALG1-VAR-MEANING", "ALG1-TRANS-SUB", "ALG1-EVAL-NEGATIVE"]) &&
      p.failedOrder.indexOf("ALG1-VAR-MEANING") < p.failedOrder.indexOf("ALG1-TRANS-SUB"),
    blockedPairNamed: same(p.blocked["ALG1-TRANS-SUB"], ["ALG1-VAR-MEANING"]) && p.prereqNoteInDom === true,
    // a failed acquisition leaves the KP pre-acquisition, never "awaiting retention"
    failedKpsNotAcquired: p.sabotagedStatuses.every((s) => s === "IN_PROGRESS_PRE_ACQUISITION"),
    partialCertifiesNothing:
      p.gate.gatePassed === false && p.ignitedCount === 0 && anyFully(results.slatePartialLedger) === 0,
    partialLedgerHonest: auditClean(results.slatePartialLedger),

    // 15b — THE headline claim: 17/17 acquisition gates cleared, and still nothing is Mastered and
    // not one clause in any of the 13 jurisdictions is Fully Evidenced.
    acquisitionIsNotMastery:
      a.gatePassed === true &&
      a.byStatus.IN_PROGRESS_AWAITING_RETENTION === 17 &&
      !a.byStatus.MASTERED &&
      a.rank.ignitedCount === 0 &&
      a.rank.campaignCoveragePct === 0 &&
      anyFully(results.slateAcquiredLedger) === 0,
    // ...and the rank is the acquisition-pass exception, not a coverage percentage
    riserIsAcquisitionBased:
      a.rank.rank === "Riser" &&
      a.rank.basis === "first_acquisition_pass" &&
      a.rank.campaignCoveragePct === 0 &&
      a.rank.nextRankThresholdPublished === false,
    acquiredLedgerHonest: auditClean(results.slateAcquiredLedger),
    // the knowledge graph's §5 table really fired, including the conditional rows and the honest
    // "no clock to extend" skips for the out-of-slice PRE-* roots
    encompassingCreditFired: a.creditEvents > 30 && a.inferredCredits > 0 && a.creditSkipped > 0,
    compositionInference:
      same(a.inferTagProbe.additive.sort(), ["uses_add", "uses_mul"]) &&
      a.inferTagProbe.subtractive.includes("uses_sub") &&
      !a.inferTagProbe.subtractive.includes("uses_add") &&
      a.inferTagProbe.quotient.includes("uses_div"),

    // 15c — the calendar floor, and the partial state at day 3 where ≥5-day KPs are still shut
    nothingDrillableAtAcquisition: a.eligibleNow === 0 && a.nextDrill === false && a.minDaysRemaining > 0,
    floorHoldsBeforeWindow: fl.at0.eligible.length === 0 && fl.at2.eligible.length === 0,
    floorIsPerKp:
      fl.at3.eligible.length > 0 &&
      same(fl.at3.blocked, ["ALG1-EVAL-MULTIVAR", "ALG1-EVAL-NEGATIVE", "ALG1-TRANS-MULTISTEP"]),

    // 15d — ignition only via the retention check, and the §4.1 half-life re-seed, checked against
    // the spec's own arithmetic
    ignitionOnlyViaRetention: r.ignitionCount === 17 && r.byStatus.MASTERED + (r.byStatus.DUE_FOR_REVIEW || 0) === 17,
    halfLifeReseeded:
      r.reseed.length === 17 &&
      r.reseed.every((x) => x.ok && x.atOrAboveSeededFloor && x.multiplier === 4),
    // §4.1's stated failure mode, reproduced numerically: WITHOUT the re-seed every one of the 17
    // KPs would cross its own forgetting threshold in under two days of being mastered (the spec
    // works the example as "for h=3, threshold=0.85, d≈0.70 days"), and WITH it none does. The
    // re-seed is exactly a 4x stretch of that interval, per KP, with no exceptions.
    reseedActuallyFixesTheBug:
      r.reseed.every(
        (x) =>
          x.daysToDueWithoutReseed < 2 &&
          x.daysToDueWithReseed >= 1.8 &&
          Math.abs(x.daysToDueWithReseed - x.daysToDueWithoutReseed * 4) < 0.01
      ) && r.reseed.some((x) => x.creditBoostedBeforeIgnition),

    // 15e — decay happens, and Design Tension #2 holds: credit moves the clock, only a direct
    // correct response clears the amber ring
    decayProducesDue: r.dueAfterDecay.length > 0,
    creditMovesClockButNotSeal:
      r.credit.served === true &&
      r.credit.statusBefore === "DUE_FOR_REVIEW" &&
      r.credit.statusAfterCredit === "DUE_FOR_REVIEW" &&
      r.credit.clockMovedDays > 0,
    directResponseClearsSeal: r.credit.directServed === true && r.credit.statusAfterDirect === "MASTERED",

    // 15f — a miss on a Mastered KP applies GAMMA_FAIL and flips it immediately
    missAppliesGammaFail:
      !!r.miss &&
      r.miss.statusAfter === "DUE_FOR_REVIEW" &&
      Math.abs(r.miss.halfLifeAfter - r.miss.halfLifeBefore * r.miss.gammaFail) < 1e-3,

    // 15g — every jurisdiction, including the ones whose honest answer is "nothing counted"
    masteredLedgerHonest: auditClean(results.slateMasteredLedger),
    masteryCertifiesSomething: anyFully(results.slateMasteredLedger) > 0,
    unverifiedOnlyJurisdictionsCountNothing: ["NJ", "MI", "IL", "DC", "MO"].every((j) => {
      const row = results.slateMasteredLedger.rows.find((x) => x.jurisdiction === j);
      return row && row.counted === 0 && row.fully === 0 && row.unverified > 0;
    }),
    // §3.4: switching Charter re-renders the ledger and NOTHING else. All 13 jurisdictions must
    // leave the KP layer byte-identical — while the ledger itself provably differs between them,
    // and provably tracks the mastery state changing underneath it.
    kpLayerJurisdictionInvariant:
      results.slatePartialLedger.distinctKpFingerprints === 1 &&
      results.slateAcquiredLedger.distinctKpFingerprints === 1 &&
      results.slateMasteredLedger.distinctKpFingerprints === 1 &&
      results.slatePartialLedger.kpFingerprint !== results.slateAcquiredLedger.kpFingerprint &&
      results.slateAcquiredLedger.kpFingerprint !== results.slateMasteredLedger.kpFingerprint,
    ledgerDiffersByJurisdiction:
      new Set(results.slateMasteredLedger.rows.map((x) => JSON.stringify(x.codes))).size > 1,

    // localization + Guardian Mode + containment
    localizedChrome:
      results.slateLocales.en.title === "The Slate" &&
      results.slateLocales.es.title === "La Pizarra" &&
      results.slateLocales.pl.title === "Tablica" &&
      results.slateLocales.es.tabs.includes("Registro del Pacto") &&
      results.slateLocales.pl.tabs.includes("Rejestr Paktu"),
    codesNotTranslated:
      results.slateLocales.en.firstCode === results.slateLocales.es.firstCode &&
      results.slateLocales.es.firstCode === results.slateLocales.pl.firstCode &&
      !!results.slateLocales.en.firstCode,
    statusWordsLocalized:
      results.slateLocales.en.firstStatus !== results.slateLocales.es.firstStatus &&
      results.slateLocales.es.firstStatus !== results.slateLocales.pl.firstStatus,
    slateStaysOutOfApp: ["en", "es", "pl"].every(
      (l) => results.slateLocales[l].outsideApp && results.slateLocales[l].appStillRendered
    ),
    // a jurisdiction with nothing countable withholds the percentage instead of printing 0%
    withheldNotZero:
      results.slateWithheld.jurisdiction === "NJ" &&
      results.slateWithheld.noCountableShown === true &&
      !/%/.test(results.slateWithheld.headline || "") &&
      results.slateWithheld.seals.length > 0 &&
      results.slateWithheld.seals.every((s) => s === "—") &&
      same(results.slateWithheld.statuses, ["Status withheld"]) &&
      results.slateWithheld.expandedAny.opened === true &&
      !!results.slateWithheld.expandedAny.reason,
    guardianSameData:
      results.slateGuardian.guardianClass === true &&
      results.slateGuardian.clausesAfter === results.slateGuardian.clausesBefore &&
      results.slateGuardian.noteShown === true,

    // 15h — persistence, and the honest clock coming back on reload
    survivesReload:
      same(results.slatePersistence.after.statuses, results.slatePersistence.before.statuses) &&
      same(results.slatePersistence.after.halfLives, results.slatePersistence.before.halfLives) &&
      results.slatePersistence.after.testimony === results.slatePersistence.before.testimony,
    debugClockNotPersisted: results.slatePersistence.after.clockOffsetDays === 0,
  };
}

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
  Object.values(results.missVerdict).every(Boolean) &&
  Object.values(results.remedialVerdict).every(Boolean) &&
  Object.values(results.localeVerdict).every(Boolean) &&
  Object.values(results.slateVerdict).every(Boolean) &&
  // the standalone player must not have gained embed chrome or a saved run
  results.standalone.bodyEmbedClass === false &&
  results.standalone.hubLinkVisible === true &&
  results.standalone.katexNodes > 0 &&
  results.standalone.showedBootScreen === true &&
  results.standaloneMiss.completeKind === "missed" &&
  results.standaloneMiss.wardenMentioned === false &&
  results.standaloneMiss.unlocksMentioned === 0 &&
  results.standaloneMiss.awServed === 0 &&
  results.standaloneMiss.hasRemedialBtn === true &&
  results.standaloneMiss.hasReturnToGate === false &&
  results.standaloneMiss.runKeyUntouched === true &&
  results.standaloneLocale.preserved &&
  results.standaloneLocale.repainted &&
  results.standaloneLocale.runKeyUntouched &&
  results.errors.length === 0 &&
  failed.length === 0;

console.log(JSON.stringify(results, null, 1));
console.log(pass ? "\nVERIFY WIRE: PASS" : "\nVERIFY WIRE: FAIL");
await browser.close();
server.close();
if (!pass) process.exitCode = 1;
