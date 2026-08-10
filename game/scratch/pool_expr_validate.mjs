// Throwaway validator for the pool-additions files. Extracts the REAL grading functions
// out of docs/js/player.js (no fork: text-extracted, then eval'd) and runs every new item's
// model answer and every distractor response through them.
import fs from "node:fs";
import path from "node:path";

const root = process.argv[2] || "C:/dev/math/aacmath";
const src = fs.readFileSync(path.join(root, "docs/js/player.js"), "utf8");

function grab(name) {
  const i = src.indexOf(`function ${name}(`);
  if (i < 0) throw new Error("missing " + name);
  let depth = 0, started = false, j = i;
  for (; j < src.length; j++) {
    const c = src[j];
    if (c === "{") { depth++; started = true; }
    else if (c === "}") { depth--; if (started && depth === 0) { j++; break; } }
  }
  return src.slice(i, j);
}
const code = ["foldTypography", "normalizeExpr", "balanced", "normalizeLoose", "acceptList", "authoredDistractorFor", "answerTokens", "isAtomicPart", "arrayIsPartList", "answersMatch", "findDistractorFeedback"]
  .map(grab).join("\n\n");
const mod = new Function(code + "\nreturn { normalizeExpr, normalizeLoose, answersMatch, findDistractorFeedback };")();

const locales = ["en", "es", "pl"];
const add = {}, ship = {};
for (const l of locales) {
  add[l] = JSON.parse(fs.readFileSync(path.join(root, `content/lessons/algebra-1/lesson-01/pool-additions/expr.${l}.json`), "utf8"));
  ship[l] = JSON.parse(fs.readFileSync(path.join(root, `content/lessons/algebra-1/lesson-01/${l}.json`), "utf8"));
}
const problems = [];
const note = (m) => problems.push(m);

// --- shipped ids, to guarantee no collision ---
const shippedIds = new Set();
for (const s of ship.en.sequence) {
  (s.items || []).forEach((i) => shippedIds.add(i.id));
  (s.itemsByKp || []).forEach((g) => g.items.forEach((i) => shippedIds.add(i.id)));
}
const validKps = new Set(Object.keys(ship.en.masteryGates.byKp));
const myKps = ["ALG1-EXPR-RECOGNIZE", "ALG1-TERM-ID", "ALG1-COEFF-CONST-ID"];

// --- structural parity across locales ---
const shape = (it) => JSON.stringify({
  id: it.id, kpIds: it.kpIds, tier: it.tier, responseType: it.responseType,
  optionIds: Array.isArray(it.options)
    ? it.options.map((o) => (typeof o === "object" ? o.id : "STR")) : null,
  optionCount: (it.options || []).length,
  ca: typeof it.correctAnswer === "object"
    ? (Array.isArray(it.correctAnswer) ? ["ARR", it.correctAnswer.length] : Object.keys(it.correctAnswer))
    : it.correctAnswer,
  dcount: (it.distractors || []).length,
});
for (let n = 0; n < add.en.length; n++) {
  for (const l of ["es", "pl"]) {
    if (add[l].length !== add.en.length) { note(`${l}: item count ${add[l].length} != en ${add.en.length}`); break; }
    if (shape(add[l][n]) !== shape(add.en[n])) {
      note(`shape mismatch ${add.en[n].id} (${l}):\n  en=${shape(add.en[n])}\n  ${l}=${shape(add[l][n])}`);
    }
  }
}

const answerText = (ca) =>
  Array.isArray(ca) ? ca.join(", ") : ca && typeof ca === "object" ? Object.values(ca).join(", ") : String(ca);

const perKp = {};
for (const l of locales) {
  const seen = new Set();
  for (const it of add[l]) {
    if (seen.has(it.id)) note(`${l}: duplicate id ${it.id}`);
    seen.add(it.id);
    if (shippedIds.has(it.id)) note(`${l}: id ${it.id} collides with a shipped item`);
    for (const kp of it.kpIds || []) {
      if (!validKps.has(kp)) note(`${l}: ${it.id} unknown kp ${kp}`);
      if (!myKps.includes(kp)) note(`${l}: ${it.id} kp ${kp} outside cluster`);
    }
    if (![1, 2, 3, 4].includes(it.tier)) note(`${l}: ${it.id} bad tier`);
    if (!["short_answer", "multiple_choice", "classification", "free_response"].includes(it.responseType))
      note(`${l}: ${it.id} bad responseType`);
    for (const k of Object.keys(it)) {
      if (!["id", "kpIds", "tier", "responseType", "prompt", "options", "correctAnswer", "distractors", "feedback"].includes(k))
        note(`${l}: ${it.id} unexpected field ${k}`);
    }
    if (!it.feedback || !it.feedback.correct) note(`${l}: ${it.id} missing feedback.correct`);
    for (const d of it.distractors || []) {
      if (!d.response || !d.misconception || !d.feedback) note(`${l}: ${it.id} incomplete distractor`);
    }
    if (l === "en") (perKp[it.kpIds[0]] = perKp[it.kpIds[0]] || []).push(it.id);

    // ---- option / correctAnswer coherence ----
    if (it.responseType === "multiple_choice") {
      const ids = it.options.map((o) => o.id);
      if (!ids.includes(it.correctAnswer)) note(`${l}: ${it.id} correctAnswer not an option id`);
      if (new Set(ids).size !== ids.length) note(`${l}: ${it.id} duplicate option ids`);
      for (const d of it.distractors || []) {
        if (!ids.includes(d.response)) note(`${l}: ${it.id} distractor response ${d.response} is not an option id`);
        if (d.response === it.correctAnswer) note(`${l}: ${it.id} distractor points at the correct option`);
      }
      if ((it.distractors || []).length !== ids.length - 1)
        note(`${l}: ${it.id} has ${it.distractors.length} distractors for ${ids.length - 1} wrong options`);
    }
    if (it.responseType === "classification") {
      for (const [k, v] of Object.entries(it.correctAnswer)) {
        if (!it.options.includes(v)) note(`${l}: ${it.id} key ${k} -> "${v}" not in options`);
        if (/\\/.test(k)) note(`${l}: ${it.id} classification key contains a backslash: ${k}`);
      }
      // keys must be identical across locales (code-like tokens)
      if (l !== "en") {
        const en = add.en.find((x) => x.id === it.id);
        if (JSON.stringify(Object.keys(en.correctAnswer)) !== JSON.stringify(Object.keys(it.correctAnswer)))
          note(`${l}: ${it.id} classification keys differ from en`);
      }
    }

    // ---- the real grader: model answer must grade CORRECT ----
    let user;
    if (it.responseType === "multiple_choice") user = it.correctAnswer;
    else if (it.responseType === "classification") user = { ...it.correctAnswer };
    else user = answerText(it.correctAnswer);
    if (!mod.answersMatch(it, user)) note(`${l}: ${it.id} model answer graded WRONG (${JSON.stringify(user)})`);

    // ---- distractor responses must grade WRONG, and must surface their own feedback ----
    for (const d of it.distractors || []) {
      if (it.responseType === "classification") continue; // renderer can't match object answers to distractors
      const u = it.responseType === "multiple_choice" ? d.response : d.response;
      if (mod.answersMatch(it, u)) note(`${l}: ${it.id} distractor "${d.response}" grades CORRECT`);
      const fb = mod.findDistractorFeedback(it, u);
      if (fb !== d.feedback) {
        note(`${l}: ${it.id} distractor "${d.response}" -> ${fb === undefined || fb === null ? "NO feedback" : "the WRONG distractor's feedback"}`);
      }
    }
  }
}

// KaTeX-ish sanity: balanced $ delimiters in every human-readable string
const walk = (o, id, l) => {
  if (typeof o === "string") {
    const n = (o.match(/\$/g) || []).length;
    if (n % 2) note(`${l}: ${id} odd number of $ in: ${o.slice(0, 70)}`);
    if (/\\[a-z]+\{/.test(o) && !/\$/.test(o)) note(`${l}: ${id} latex outside math delimiters: ${o.slice(0, 60)}`);
  } else if (o && typeof o === "object") for (const v of Object.values(o)) walk(v, id, l);
};
for (const l of locales) for (const it of add[l]) walk(it, it.id, l);

console.log("new items per KP:", perKp);
console.log("counts:", Object.fromEntries(Object.entries(perKp).map(([k, v]) => [k, v.length])));
console.log(problems.length ? "PROBLEMS:\n" + problems.join("\n") : "ALL CHECKS PASSED");
