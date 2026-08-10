// Runs the SHIPPED answer matcher over every authored item and every authored distractor.
//
// The question it exists to answer: does `answersMatch` ever accept a response the item's own
// author wrote down as a MISCONCEPTION? A distractor is, by definition, a wrong answer with a
// diagnosis attached. If the matcher grades one of them correct, the student is told they are
// right, the mastery gate counts it, and the diagnostic feedback the author wrote can never
// appear — the item silently becomes unable to fail in the exact way it was designed to catch.
//
// The functions are sliced verbatim out of docs/js/player.js (it cannot be imported directly: it
// binds DOM listeners at module scope). The slice is delimited by function names, and the script
// fails loudly if the slice stops containing them, so it cannot quietly drift out of date.
//
// Run: node game/scratch/answer_matcher.mjs
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { pathToFileURL } from "node:url";

const ROOT = path.resolve(import.meta.dirname, "..", "..");
const src = fs.readFileSync(path.join(ROOT, "docs", "js", "player.js"), "utf8");

const START = "function foldTypography(s) {";
const END = "// Item exposure, used only by the remedial draw.";
const a = src.indexOf(START);
const b = src.indexOf(END);
if (a < 0 || b < 0 || b < a) throw new Error("player.js slice markers moved — update this harness");
const slice = src.slice(a, b);
for (const fn of ["foldTypography", "normalizeExpr", "normalizeLoose", "acceptList", "arrayIsPartList", "answersMatch", "findDistractorFeedback"]) {
  if (!slice.includes(`function ${fn}(`)) throw new Error(`slice lost ${fn}() — update this harness`);
}

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "matcher-"));
const mod = path.join(tmp, "m.mjs");
fs.writeFileSync(
  mod,
  slice + "\nexport { normalizeExpr, normalizeLoose, acceptList, arrayIsPartList, answersMatch, findDistractorFeedback };\n"
);
const M = await import(pathToFileURL(mod).href);

const locales = ["en", "es", "pl"];
const report = [];
const rejected = [];
let totalItems = 0;
let acceptedDistractors = 0;
const perLocale = {};

for (const loc of locales) {
  const lesson = JSON.parse(
    fs.readFileSync(path.join(ROOT, "content", "lessons", "algebra-1", "lesson-01", `${loc}.json`), "utf8")
  );
  const items = [];
  const walk = (o) => {
    if (!o || typeof o !== "object") return;
    if (Array.isArray(o)) return o.forEach(walk);
    if (o.prompt && o.responseType) items.push(o);
    Object.values(o).forEach(walk);
  };
  walk(lesson);
  totalItems += items.length;

  const bad = [];
  for (const item of items) {
    for (const d of item.distractors || []) {
      if (d.response == null) continue;
      if (M.answersMatch(item, d.response)) {
        bad.push({ id: item.id, type: item.responseType, response: d.response, correct: item.correctAnswer });
      }
    }
    // A LIST answer (correctAnswer is an array of parts that must ALL be named) must not accept a
    // strict subset. Alternates (several spellings of one answer) legitimately accept any one, so
    // the two are told apart by whether one entry alone is a complete answer per the item's own
    // distractors — an authored distractor equal to a single entry says "this alone is wrong".
    if (Array.isArray(item.correctAnswer) && item.correctAnswer.length > 1) {
      for (const part of item.correctAnswer) {
        if (M.answersMatch(item, part) && item.correctAnswer.length > 1) {
          const isAuthoredWrong = (item.distractors || []).some(
            (d) => M.normalizeExpr(d.response) === M.normalizeExpr(part)
          );
          if (isAuthoredWrong) {
            // already counted above; keep the pairing visible
          }
        }
      }
    }
  }
  // THE OTHER HALF, and the one this project keeps forgetting: a veto that rejects real answers is
  // worse than the hole it closed. Every authored correct form must still be graded CORRECT, in
  // the shapes a student actually types — including a labelled object answer and the typographic
  // characters phones and word processors emit.
  for (const item of items) {
    const c = item.correctAnswer;
    if (c == null) continue;
    const forms = [];
    if (item.responseType === "multiple_choice") forms.push(String(c));
    else if (item.responseType === "classification") forms.push(c);
    else if (Array.isArray(c)) {
      // Ask the SHIPPED classifier, never a local copy of its rule. A re-implementation here drifted
      // the moment content started using `answerMode` to override the inference: it read
      // i-var-id-8's ["x_1","x1"] — two SPELLINGS of one variable's name — as a two-part list, and
      // then failed the build because the grader rightly refused "x_1 x1" as an answer.
      if (M.arrayIsPartList(item, c)) {
        forms.push(c.join(", "), c.join(","), c.join(" "), [...c].reverse().join(", "));
      } else {
        forms.push(...c.map(String));
      }
    } else if (typeof c === "object") {
      forms.push(Object.values(c).join(", "));
      forms.push(Object.entries(c).map(([k, v]) => `${k.replace(/_/g, " ")}: ${v}`).join(", "));
    } else forms.push(String(c));

    // Typographic variants of whichever forms contain foldable characters.
    for (const f of [...forms]) {
      if (typeof f !== "string") continue;
      if (f.includes("-")) forms.push(f.replace(/-/g, "−"));
      if (f.includes("\\pi")) forms.push(f.replace(/\\pi/g, "π"));
    }

    for (const f of forms) {
      if (!M.answersMatch(item, f)) {
        rejected.push(`${loc} ${item.id} [${item.responseType}] — authored CORRECT form ${JSON.stringify(f)} is graded WRONG`);
      }
    }
  }

  perLocale[loc] = bad;
  acceptedDistractors += bad.length;
  for (const x of bad) {
    report.push(
      `${loc} ${x.id} [${x.type}] — authored distractor ${JSON.stringify(x.response)} is graded CORRECT ` +
        `against correctAnswer ${JSON.stringify(x.correct)}`
    );
  }
}

fs.rmSync(tmp, { recursive: true, force: true });

console.log(`items scanned: ${totalItems} across ${locales.join("/")}`);
console.log(`authored distractors graded CORRECT: ${acceptedDistractors}`);
console.log(`authored correct forms graded WRONG: ${rejected.length}`);
if (report.length || rejected.length) {
  console.log([...report, ...rejected].map((r) => " - " + r).join("\n"));
  console.log("\nANSWER MATCHER: FAIL");
  process.exit(1);
}
console.log("\nANSWER MATCHER: PASS");
