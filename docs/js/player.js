const LOCALE_FILES = {
  en: "./data/en.json",
  es: "./data/es.json",
  pl: "./data/pl.json",
};

// ---------------------------------------------------------------------------------------------
// EMBEDDED MODE (?embed=1)
//
// This page is also the lesson surface inside the 3D hub: the game opens it in an iframe as the
// Lumen mentor's in-world Axion terminal (game/src/LessonTerminal.js). Everything below is
// ADDITIVE and gated on `EMBED` — the standalone player's boot flow, rendering, answer matching,
// feedback and mastery tally are untouched, because that behaviour passed its own critic gauntlet
// and the game must not fork it.
//
// What embedded mode adds: (a) a saved run so closing the terminal and walking away doesn't lose
// progress, (b) a postMessage feed so the world can seal/unseal the District Gate off the lesson's
// own masteryGates.byKp, (c) small chrome trims so the page reads as a terminal rather than a site.
// ---------------------------------------------------------------------------------------------
const QUERY = new URLSearchParams(location.search);
const EMBED = QUERY.get("embed") === "1";
const RUN_KEY = "axiom-run-v1";

function postToHost(type, payload) {
  if (!EMBED || window.parent === window) return;
  try {
    window.parent.postMessage({ type, ...payload }, window.location.origin);
  } catch {
    /* host went away; the lesson keeps working standalone */
  }
}

const STEP_LABELS = {
  objective_intro: "Objective",
  explicit_teach: "I Do",
  guided_practice: "We Do",
  retrieval: "Retrieval",
  independent_practice: "You Do",
  in_world_application: "Certification",
};

const state = {
  // Embedded, the host seeds the language the world is already speaking; standalone this is
  // exactly the previous behaviour.
  locale:
    (EMBED && LOCALE_FILES[QUERY.get("locale")] ? QUERY.get("locale") : null) ||
    localStorage.getItem("axiom-locale") ||
    "en",
  lesson: null,
  stepIndex: 0,
  itemIndex: 0,
  items: [],
  answered: false,
  lastFeedback: null,
  mastery: {},
  // KPs on which the model answer was revealed. masteryGates.byKp[...].hintsAllowed is false for
  // every KP in this lesson, and design/adaptive-engine.md is explicit that "no hints" is a hard
  // requirement rather than a scoring weight — so a revealed KP cannot clear its world gate even
  // if the remaining items are answered correctly.
  hinted: {},
  history: [],
  completeEmitted: false,
};

const app = document.getElementById("app");
const localeSelect = document.getElementById("locale");
const startBtn = document.getElementById("start-btn");
const bootStatus = document.getElementById("boot-status");

localeSelect.value = state.locale;

function renderMath(root = document) {
  if (typeof renderMathInElement !== "function") return;
  renderMathInElement(root, {
    delimiters: [
      { left: "$$", right: "$$", display: true },
      { left: "$", right: "$", display: false },
      { left: "\\(", right: "\\)", display: false },
      { left: "\\[", right: "\\]", display: true },
    ],
    throwOnError: false,
  });
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function normalizeExpr(raw) {
  let s = String(raw ?? "").trim().toLowerCase();
  s = s.replaceAll("$", "");
  s = s.replace(/\\tfrac\{([^{}]+)\}\{([^{}]+)\}/g, "($1)/($2)");
  s = s.replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, "($1)/($2)");
  s = s.replace(/\\pi/g, "pi");
  s = s.replace(/\\times|×|·/g, "*");
  s = s.replace(/\\left|\\right/g, "");
  s = s.replace(/[{}\\]/g, "");
  s = s.replace(/\s+/g, "");
  s = s.replace(/^\(+|\)+$/g, (m) => m); // keep parens but we'll strip paired later
  // Remove redundant outer parens repeatedly
  while (s.startsWith("(") && s.endsWith(")") && balanced(s.slice(1, -1))) {
    s = s.slice(1, -1);
  }
  // Canonicalize commutative simple sums like 12+n / n+12 already listed in answers
  return s;
}

function balanced(s) {
  let depth = 0;
  for (const ch of s) {
    if (ch === "(") depth += 1;
    if (ch === ")") depth -= 1;
    if (depth < 0) return false;
  }
  return depth === 0;
}

function normalizeLoose(raw) {
  return String(raw ?? "")
    .toLowerCase()
    .replace(/[“”"']/g, "")
    .replace(/[^a-z0-9+\-*/=<>πpi\s.,]/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function flattenItems(step) {
  if (!step) return [];
  if (Array.isArray(step.items)) return step.items;
  if (Array.isArray(step.itemsByKp)) {
    return step.itemsByKp.flatMap((group) =>
      (group.items || []).map((item) => ({ ...item, _kpGroup: group.kpId }))
    );
  }
  return [];
}

function acceptList(correctAnswer) {
  if (correctAnswer == null) return [];
  if (Array.isArray(correctAnswer)) return correctAnswer;
  if (typeof correctAnswer === "object") {
    return Object.values(correctAnswer).map(String);
  }
  return [correctAnswer];
}

function answersMatch(item, userRaw) {
  const type = item.responseType;
  const correct = item.correctAnswer;

  if (type === "multiple_choice") {
    return String(userRaw) === String(correct);
  }

  if (type === "classification") {
    const user = typeof userRaw === "object" ? userRaw : {};
    const expected = correct || {};
    return Object.keys(expected).every(
      (key) => normalizeLoose(user[key]) === normalizeLoose(expected[key])
    );
  }

  if (typeof correct === "object" && !Array.isArray(correct)) {
    const values = Object.values(correct).map((v) => normalizeExpr(v));
    const userNorm = normalizeExpr(userRaw);
    const userLoose = normalizeLoose(userRaw);
    // All object values should appear in the user answer (order flexible)
    const allPresent = values.every(
      (v) => userNorm.includes(v) || userLoose.includes(normalizeLoose(v))
    );
    if (allPresent) return true;
  }

  const candidates = acceptList(correct);
  const userExpr = normalizeExpr(userRaw);
  const userLoose = normalizeLoose(userRaw);

  for (const c of candidates) {
    if (normalizeExpr(c) === userExpr) return true;
    if (normalizeLoose(c) === userLoose) return true;
    // Free-response: require substantial overlap for long explanatory answers
    if (type === "free_response" || String(c).length > 40) {
      const tokens = normalizeLoose(c)
        .split(" ")
        .filter((t) => t.length > 3);
      if (tokens.length >= 4) {
        const hits = tokens.filter((t) => userLoose.includes(t)).length;
        if (hits / tokens.length >= 0.55) return true;
      }
    }
  }

  // Comma/semicolon list answers like "7, -2x, y"
  if (Array.isArray(correct)) {
    const parts = String(userRaw)
      .split(/[,;]+/)
      .map((p) => normalizeExpr(p))
      .filter(Boolean)
      .sort();
    const expected = correct.map((p) => normalizeExpr(p)).sort();
    if (
      parts.length === expected.length &&
      parts.every((p, i) => p === expected[i])
    ) {
      return true;
    }
  }

  return false;
}

function findDistractorFeedback(item, userRaw) {
  const distractors = item.distractors || [];
  const userExpr = normalizeExpr(userRaw);
  const userLoose = normalizeLoose(userRaw);
  for (const d of distractors) {
    const resp = d.response;
    if (resp == null) continue;
    if (typeof resp === "string" || typeof resp === "number") {
      if (
        normalizeExpr(resp) === userExpr ||
        normalizeLoose(resp) === userLoose ||
        userLoose.includes(normalizeLoose(resp))
      ) {
        return d.feedback;
      }
    }
  }
  return null;
}

function recordMastery(item, ok) {
  const kpIds = item.kpIds || (item._kpGroup ? [item._kpGroup] : []);
  for (const kp of kpIds) {
    if (!state.mastery[kp]) state.mastery[kp] = { correct: 0, total: 0 };
    state.mastery[kp].total += 1;
    if (ok) state.mastery[kp].correct += 1;
  }
}

function kpPassed(kpId) {
  const gate = state.lesson?.masteryGates?.byKp?.[kpId];
  const stats = state.mastery[kpId] || { correct: 0, total: 0 };
  if (!gate) return stats.correct > 0;
  return (
    stats.total >= gate.itemsRequired &&
    stats.correct >= gate.correctRequired
  );
}

// The world-facing view of the same tally kpPassed() renders, with the one extra condition the
// world gate has to honour: hintsAllowed:false. Kept separate from kpPassed() on purpose — the
// in-page mastery pills keep rendering exactly what they always rendered.
function worldGateState() {
  const gates = Object.entries(state.lesson?.masteryGates?.byKp || {});
  const kps = gates.map(([kp, gate]) => {
    const stats = state.mastery[kp] || { correct: 0, total: 0 };
    const hinted = !!state.hinted[kp];
    return {
      kp,
      correct: stats.correct,
      total: stats.total,
      itemsRequired: gate.itemsRequired,
      correctRequired: gate.correctRequired,
      hinted,
      passed:
        stats.total >= gate.itemsRequired &&
        stats.correct >= gate.correctRequired &&
        (gate.hintsAllowed === false ? !hinted : true),
    };
  });
  const passedCount = kps.filter((k) => k.passed).length;
  return {
    kps,
    passedCount,
    total: kps.length,
    // The lesson-level gate, per masteryGates.policy: every KP's acquisition gate must be met.
    gatePassed: kps.length > 0 && passedCount === kps.length,
    locale: state.locale,
  };
}

function saveRun() {
  if (!EMBED) return;
  try {
    localStorage.setItem(
      RUN_KEY,
      JSON.stringify({
        v: 1,
        locale: state.locale,
        stepIndex: state.stepIndex,
        itemIndex: state.itemIndex,
        mastery: state.mastery,
        hinted: state.hinted,
        history: state.history,
        completeEmitted: state.completeEmitted,
      })
    );
  } catch {
    /* quota/private mode — the run just won't survive a reload */
  }
}

function loadRun() {
  if (!EMBED) return null;
  try {
    const raw = localStorage.getItem(RUN_KEY);
    const saved = raw ? JSON.parse(raw) : null;
    return saved && saved.v === 1 ? saved : null;
  } catch {
    return null;
  }
}

async function loadLesson(locale) {
  const url = LOCALE_FILES[locale] || LOCALE_FILES.en;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to load ${url}`);
  return res.json();
}

function resetRun() {
  state.stepIndex = 0;
  state.itemIndex = 0;
  state.items = [];
  state.answered = false;
  state.lastFeedback = null;
  state.mastery = {};
  state.hinted = {};
  state.history = [];
  state.completeEmitted = false;
  saveRun();
}

function currentStep() {
  return state.lesson.sequence[state.stepIndex];
}

function progressPct() {
  const totalSteps = state.lesson.sequence.length;
  const step = currentStep();
  const items = flattenItems(step);
  if (!items.length) return ((state.stepIndex) / totalSteps) * 100;
  const within = state.itemIndex / Math.max(items.length, 1);
  return ((state.stepIndex + within) / totalSteps) * 100;
}

function shell(inner) {
  const step = currentStep();
  const label = STEP_LABELS[step.type] || step.type;
  return `
    <section class="panel">
      <div class="progress-wrap">
        <div class="progress-meta">
          <span>Step ${state.stepIndex + 1} of ${state.lesson.sequence.length}</span>
          <span>${escapeHtml(state.lesson.title)}</span>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${progressPct()}%"></div></div>
      </div>
      <div class="step-chip">${escapeHtml(label)}</div>
      ${inner}
    </section>
  `;
}

function renderObjective(step) {
  const criteria = (step.content?.successCriteria || [])
    .map((c) => `<li>${escapeHtml(c)}</li>`)
    .join("");
  return shell(`
    <h2>${escapeHtml(step.title)}</h2>
    <p class="prompt">${escapeHtml(step.content?.objective || "")}</p>
    <p class="meta">Success criteria</p>
    <ul class="criteria">${criteria}</ul>
    <div class="actions">
      <button class="btn primary" data-action="next-step">Continue</button>
    </div>
  `);
}

function renderTeach(step) {
  const cards = (step.modeling || [])
    .map(
      (m) => `
      <li class="modeling-card">
        <div class="mode">${escapeHtml(m.mode)}${m.kpId ? ` · ${escapeHtml(m.kpId)}` : ""}</div>
        <div>${escapeHtml(m.text)}</div>
      </li>`
    )
    .join("");
  return shell(`
    <h2>${escapeHtml(step.title)}</h2>
    <ul class="modeling">${cards}</ul>
    <div class="actions">
      <button class="btn primary" data-action="next-step">Continue to practice</button>
    </div>
  `);
}

function renderItemUI(item) {
  const world = item.worldPrompt
    ? `<p class="world-line">${escapeHtml(item.worldPrompt)}</p>`
    : "";
  const prompt = `<p class="prompt">${escapeHtml(item.prompt || "")}</p>`;

  if (item.responseType === "multiple_choice") {
    const opts = (item.options || [])
      .map(
        (o) => `
        <label class="option">
          <input type="radio" name="answer" value="${escapeHtml(o.id)}" />
          <span>${escapeHtml(o.text)}</span>
        </label>`
      )
      .join("");
    return `${world}${prompt}<div class="options">${opts}</div>`;
  }

  if (item.responseType === "classification") {
    const labels = Object.keys(item.correctAnswer || {});
    const choices = item.options || ["expression", "equation", "inequality"];
    const rows = labels
      .map((label) => {
        const opts = choices
          .map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`)
          .join("");
        return `
          <div class="classify-row">
            <div>$${escapeHtml(label)}$</div>
            <select data-classify-key="${escapeHtml(label)}">
              <option value="">Choose…</option>
              ${opts}
            </select>
          </div>`;
      })
      .join("");
    return `${world}${prompt}<div class="classify-grid">${rows}</div>`;
  }

  const placeholder =
    item.responseType === "free_response"
      ? "Write your explanation…"
      : "Type your answer…";
  const control =
    item.responseType === "free_response"
      ? `<textarea id="answer-input" rows="4" placeholder="${placeholder}"></textarea>`
      : `<input id="answer-input" type="text" autocomplete="off" placeholder="${placeholder}" />`;

  return `${world}${prompt}<div class="answer-row">${control}</div>`;
}

function renderPractice(step) {
  const items = flattenItems(step);
  state.items = items;
  const item = items[state.itemIndex];
  if (!item) {
    return shell(`
      <h2>${escapeHtml(step.title)}</h2>
      <p class="lede">No items in this step.</p>
      <div class="actions"><button class="btn primary" data-action="next-step">Continue</button></div>
    `);
  }

  const feedback = state.lastFeedback
    ? `<div class="feedback ${state.lastFeedback.kind}">${escapeHtml(state.lastFeedback.text)}</div>`
    : "";

  const masteryHtml =
    step.type === "independent_practice"
      ? `<div class="mastery">${(step.kpIds || [])
          .map((kp) => {
            const stats = state.mastery[kp] || { correct: 0, total: 0 };
            const gate = state.lesson.masteryGates.byKp[kp];
            const cls = kpPassed(kp) ? "pass" : stats.total ? "fail" : "";
            return `<div class="mastery-pill ${cls}">${escapeHtml(kp)} ${stats.correct}/${gate?.correctRequired ?? "?"}</div>`;
          })
          .join("")}</div>`
      : "";

  return shell(`
    <h2>${escapeHtml(step.title)}</h2>
    <p class="meta">Item ${state.itemIndex + 1} of ${items.length}${item.kpIds ? ` · ${item.kpIds.join(", ")}` : ""}</p>
    ${masteryHtml}
    <div class="item-card">
      ${renderItemUI(item)}
      ${feedback}
      <div class="actions">
        ${
          state.answered
            ? `<button class="btn primary" data-action="next-item">Next</button>`
            : `<button class="btn primary" data-action="check">Check</button>`
        }
        ${
          item.responseType === "free_response" && !state.answered
            ? `<button class="btn ghost" data-action="reveal">Show model answer</button>`
            : ""
        }
      </div>
    </div>
  `);
}

function renderComplete() {
  const gates = Object.entries(state.lesson.masteryGates?.byKp || {});
  const passed = gates.filter(([kp]) => kpPassed(kp)).length;
  return `
    <section class="panel complete-hero">
      <p class="eyebrow">Gate Warden</p>
      <p class="big">Certification accepted.</p>
      <p class="lede">Passage granted. The Lattice is recomputing you — Fluency Rating up, Axion Boost unlocked, progress toward Riser.</p>
      <p class="meta">Mastery gates cleared in this run: ${passed} / ${gates.length}</p>
      <div class="mastery" style="text-align:left;margin-top:1.25rem">
        ${gates
          .map(([kp]) => {
            const stats = state.mastery[kp] || { correct: 0, total: 0 };
            const gate = state.lesson.masteryGates.byKp[kp];
            return `<div class="mastery-pill ${kpPassed(kp) ? "pass" : "fail"}">${escapeHtml(kp)} ${stats.correct}/${gate.correctRequired}</div>`;
          })
          .join("")}
      </div>
      <div class="actions" style="justify-content:center">
        <button class="btn primary" data-action="restart">Play again</button>
        ${EMBED ? `<button class="btn ghost" data-action="return-to-gate">Return to the Gate</button>` : ""}
      </div>
    </section>
  `;
}

function paint() {
  if (!state.lesson) return;
  if (state.stepIndex >= state.lesson.sequence.length) {
    app.innerHTML = renderComplete();
    renderMath(app);
    // Completing the sequence means step-09 (in_world_application) is finished, which
    // design/in-world-integration.md §4 names as the moment the world-layer unlocks fire — gated
    // on step-08's per-KP acquisition gates, which is what `gatePassed` reports. Emitted once per
    // completion so a repaint can't re-fire the ceremony.
    const gate = worldGateState();
    if (!state.completeEmitted) {
      state.completeEmitted = true;
      postToHost("axiom-lesson-complete", gate);
    }
    postToHost("axiom-lesson-progress", { stepIndex: state.stepIndex, stepType: "complete", ...gate });
    saveRun();
    return;
  }
  const step = currentStep();
  if (step.type === "objective_intro") app.innerHTML = renderObjective(step);
  else if (step.type === "explicit_teach") app.innerHTML = renderTeach(step);
  else app.innerHTML = renderPractice(step);
  renderMath(app);

  app.querySelectorAll(".option").forEach((el) => {
    el.addEventListener("click", () => {
      app.querySelectorAll(".option").forEach((o) => o.classList.remove("selected"));
      el.classList.add("selected");
      el.querySelector("input").checked = true;
    });
  });

  postToHost("axiom-lesson-progress", {
    stepIndex: state.stepIndex,
    stepType: step.type,
    ...worldGateState(),
  });
  saveRun();
}

function readUserAnswer(item) {
  if (item.responseType === "multiple_choice") {
    const checked = app.querySelector('input[name="answer"]:checked');
    return checked ? checked.value : "";
  }
  if (item.responseType === "classification") {
    const out = {};
    app.querySelectorAll("[data-classify-key]").forEach((sel) => {
      out[sel.getAttribute("data-classify-key")] = sel.value;
    });
    return out;
  }
  const input = app.querySelector("#answer-input");
  return input ? input.value : "";
}

function checkCurrent() {
  const step = currentStep();
  const items = flattenItems(step);
  const item = items[state.itemIndex];
  if (!item || state.answered) return;

  const user = readUserAnswer(item);
  const empty =
    user === "" ||
    (typeof user === "object" && Object.values(user).some((v) => !v));
  if (empty) {
    state.lastFeedback = {
      kind: "info",
      text: "Enter an answer before checking.",
    };
    paint();
    return;
  }

  const ok = answersMatch(item, user);
  if (step.type === "independent_practice") recordMastery(item, ok);

  let text;
  if (ok) {
    text = item.feedback?.correct || "Correct.";
  } else {
    text =
      findDistractorFeedback(item, user) ||
      "Not quite — try again, or continue and revisit this idea in the next items.";
  }

  state.answered = true;
  state.lastFeedback = { kind: ok ? "ok" : "bad", text };
  state.history.push({ id: item.id, ok, user });
  paint();
}

function nextItemOrStep() {
  const step = currentStep();
  const items = flattenItems(step);
  state.answered = false;
  state.lastFeedback = null;
  if (state.itemIndex + 1 < items.length) {
    state.itemIndex += 1;
    paint();
    return;
  }
  state.itemIndex = 0;
  state.stepIndex += 1;
  paint();
}

function nextStep() {
  state.stepIndex += 1;
  state.itemIndex = 0;
  state.answered = false;
  state.lastFeedback = null;
  paint();
}

app.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-action]");
  if (!btn) return;
  const action = btn.getAttribute("data-action");
  if (action === "next-step") nextStep();
  if (action === "check") checkCurrent();
  if (action === "next-item") nextItemOrStep();
  if (action === "restart") {
    resetRun();
    paint();
  }
  if (action === "return-to-gate") postToHost("axiom-lesson-close", {});
  if (action === "reveal") {
    const item = flattenItems(currentStep())[state.itemIndex];
    const model = acceptList(item.correctAnswer).join(" · ");
    state.lastFeedback = {
      kind: "info",
      text: `Model answer: ${model}`,
    };
    state.answered = true;
    if (currentStep().type === "independent_practice") {
      // Reveal does not count as correct for mastery
      recordMastery(item, false);
      // ...and, for the WORLD gate only, it is a hint: hintsAllowed is false on every KP here.
      for (const kp of item.kpIds || (item._kpGroup ? [item._kpGroup] : [])) state.hinted[kp] = true;
    }
    paint();
  }
});

app.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && e.target.id === "answer-input" && !e.shiftKey) {
    e.preventDefault();
    if (state.answered) nextItemOrStep();
    else checkCurrent();
  }
});

async function boot() {
  try {
    state.lesson = await loadLesson(state.locale);
    bootStatus.textContent = `${state.lesson.title} · ${state.lesson.sequence.length} steps loaded.`;
    startBtn.disabled = false;
    postToHost("axiom-lesson-ready", { locale: state.locale, title: state.lesson.title });
  } catch (err) {
    bootStatus.textContent = `Could not load lesson: ${err.message}`;
    startBtn.disabled = true;
  }
}

// Embedded, the terminal is an in-world object the player walks away from and comes back to, so a
// run has to survive being closed. Standalone, loadRun() returns null and this is a no-op.
function resumeSavedRun() {
  const saved = loadRun();
  if (!saved || saved.locale !== state.locale) return false;
  if (!saved.stepIndex && !saved.itemIndex && !saved.history?.length) return false;
  state.stepIndex = saved.stepIndex || 0;
  state.itemIndex = saved.itemIndex || 0;
  state.mastery = saved.mastery || {};
  state.hinted = saved.hinted || {};
  state.history = saved.history || [];
  state.completeEmitted = !!saved.completeEmitted;
  // Deliberately not restored: `answered` / `lastFeedback`. Re-entering the terminal should
  // re-present the current item cleanly, not resurrect a feedback banner from another session.
  state.answered = false;
  state.lastFeedback = null;
  return true;
}

startBtn.addEventListener("click", () => {
  resetRun();
  paint();
});

localeSelect.addEventListener("change", async () => {
  state.locale = localeSelect.value;
  localStorage.setItem("axiom-locale", state.locale);
  postToHost("axiom-lesson-locale", { locale: state.locale });
  bootStatus.textContent = "Loading…";
  startBtn.disabled = true;
  await boot();
  if (state.lesson && !app.querySelector("#boot")) {
    resetRun();
    paint();
  }
});

// Esc inside the iframe belongs to the host: the player expects it to close the in-world terminal,
// and a keydown in a nested browsing context never reaches the parent on its own.
if (EMBED) {
  document.body.classList.add("embed");
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") postToHost("axiom-lesson-close", {});
  });
}

// Test seam, mirroring window.__axiomDebug in the 3D client: lets a headless harness drive the
// full 128-item lesson from the item data instead of scraping rendered text, which is the only way
// a mastery-gate run is verifiable end to end in reasonable time. Read-only from the outside; the
// player never consults it.
window.__axiomPlayerDebug = { state, flattenItems, worldGateState, kpPassed };

startBtn.disabled = true;
boot().then(() => {
  if (state.lesson && resumeSavedRun()) paint();
});
