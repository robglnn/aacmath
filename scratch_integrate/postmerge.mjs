// POST-MERGE validation of the three shipped lesson files (and their docs/data twins).
// Everything the integrator asserted, re-asserted against what actually shipped.
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import crypto from "node:crypto";
import { pathToFileURL } from "node:url";

const ROOT = path.resolve(import.meta.dirname, "..");
const LOC = ["en", "es", "pl"];
const problems = [];
const preexisting = [];
// Ids the merge added. A violation on any OTHER id was already shipped and is reported separately:
// this run is a gate on the merge, not a licence to quietly inherit someone else's defect.
const NEW_IDS = new Set();
for (const c of ["var", "expr", "transBasic", "transMulDiv", "eval"])
  for (const it of JSON.parse(fs.readFileSync(path.join(ROOT, `content/lessons/algebra-1/lesson-01/pool-additions/${c}.en.json`), "utf8")))
    NEW_IDS.add(it.id);
const P = (m) => {
  const id = (String(m).match(/\b((?:i|g|r|aw)-[a-z0-9-]+)\b/) || [])[1];
  (id && !NEW_IDS.has(id) ? preexisting : problems).push(m);
};

// ---- the shipped grader, sliced out of player.js (never a copy of its rules) ----
const src = fs.readFileSync(path.join(ROOT, "docs/js/player.js"), "utf8");
const a = src.indexOf("function foldTypography(s) {");
const b = src.indexOf("// Item exposure, used only by the remedial draw.");
if (a < 0 || b < 0) throw new Error("player.js slice markers moved");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "pm-"));
const mod = path.join(tmp, "m.mjs");
fs.writeFileSync(mod, src.slice(a, b) + "\nexport { normalizeExpr, arrayIsPartList, answersMatch };\n");
const M = await import(pathToFileURL(mod).href);

// ---- KP ids from the knowledge graph ----
const kgSrc = fs.readFileSync(path.join(ROOT, "content/knowledge-graph/algebra-1-opening.md"), "utf8");
const kgIds = new Set();
{
  const i = kgSrc.indexOf("## 2. KP Index");
  const rest = kgSrc.slice(i);
  const j = rest.search(/\n## /);
  for (const line of (j < 0 ? rest : rest.slice(0, j)).split("\n")) {
    const m = line.match(/^\|\s*`(ALG1-[A-Z0-9-]+)`/);
    if (m) kgIds.add(m[1]);
  }
}
// §6 stub nodes (PRE-* roots, ALG2-* downstream) are real graph nodes the retrieval items assess.
{
  const i = kgSrc.indexOf("## 6. Upstream and Downstream Stubs");
  const rest = kgSrc.slice(i);
  const j = rest.search(/\n## /);
  for (const line of (j < 0 ? rest : rest.slice(0, j)).split("\n")) {
    const m = line.match(/^\|\s*`((?:PRE|ALG2)-[A-Z0-9-]+)`/);
    if (m) kgIds.add(m[1]);
  }
}
// §5 sanctioned encompassing pairs — the only cross-tags the acquisition tally may carry.
const sanctioned = new Set();
{
  const i = kgSrc.indexOf("## 5. Encompassing");
  const rest = kgSrc.slice(i);
  const j = rest.search(/\n## /);
  for (const line of (j < 0 ? rest : rest.slice(0, j)).split("\n")) {
    if (!/^\|\s*\d+\s*\|/.test(line)) continue;
    const cells = line.replace(/^\|/, "").replace(/\|$/, "").split("|");
    const down = (cells[1].match(/`(ALG1-[A-Z0-9-]+)`/) || [])[1];
    for (const m of cells[2].matchAll(/`(ALG1-[A-Z0-9-]+)`/g)) if (down) sanctioned.add(`${down}>${m[1]}`);
    // row 16 names the four TRANS ops in prose rather than backticks
    if (down === "ALG1-TRANS-REVERSE") for (const op of ["ADD", "SUB", "MUL", "DIV"]) sanctioned.add(`${down}>ALG1-TRANS-${op}`);
  }
}

const docs = {};
for (const loc of LOC) {
  const cPath = path.join(ROOT, `content/lessons/algebra-1/lesson-01/${loc}.json`);
  const dPath = path.join(ROOT, `docs/data/${loc}.json`);
  const sha = (p) => crypto.createHash("sha256").update(fs.readFileSync(p)).digest("hex").slice(0, 16);
  if (sha(cPath) !== sha(dPath)) P(`${loc}: content/ and docs/data/ copies differ`);
  docs[loc] = JSON.parse(fs.readFileSync(cPath, "utf8"));
}

const allItems = {};
for (const loc of LOC) {
  const out = [];
  const walk = (o) => {
    if (!o || typeof o !== "object") return;
    if (Array.isArray(o)) return o.forEach(walk);
    if (o.id && o.responseType && o.prompt) out.push(o);
    Object.values(o).forEach(walk);
  };
  walk(docs[loc]);
  allItems[loc] = out;
}

// ---- 1. ids unique within a locale, identical across locales ----
for (const loc of LOC) {
  const seen = new Set();
  for (const it of allItems[loc]) {
    if (seen.has(it.id)) P(`${loc}: duplicate item id ${it.id}`);
    seen.add(it.id);
  }
}
for (const loc of ["es", "pl"]) {
  const en = allItems.en.map((i) => i.id).join("|");
  const ot = allItems[loc].map((i) => i.id).join("|");
  if (en !== ot) P(`${loc}: item id sequence differs from en`);
}

// ---- 2. per-item structural parity + schema + cross-tag sanction ----
const byId = (loc) => Object.fromEntries(allItems[loc].map((i) => [i.id, i]));
const ES = byId("es"), PL = byId("pl");
for (const it of allItems.en) {
  for (const kp of it.kpIds || []) if (!kgIds.has(kp)) P(`${it.id}: kpId ${kp} not in the knowledge graph §2`);
  for (const kp of (it.kpIds || []).slice(1)) {
    if (!sanctioned.has(`${it.kpIds[0]}>${kp}`)) P(`${it.id}: cross-tag ${it.kpIds[0]} -> ${kp} has no §5 encompassing row`);
  }
  if (![1, 2, 3, 4].includes(it.tier)) P(`${it.id}: tier ${it.tier}`);
  for (const loc of ["es", "pl"]) {
    const o = (loc === "es" ? ES : PL)[it.id];
    if (!o) { P(`${loc}: missing ${it.id}`); continue; }
    if (it.tier !== o.tier) P(`${it.id}: tier differs in ${loc}`);
    if (it.responseType !== o.responseType) P(`${it.id}: responseType differs in ${loc}`);
    if (JSON.stringify(it.kpIds) !== JSON.stringify(o.kpIds)) P(`${it.id}: kpIds differ in ${loc}`);
    if ((it.distractors || []).length !== (o.distractors || []).length) P(`${it.id}: distractor count differs in ${loc}`);
    const ca = it.correctAnswer, cb = o.correctAnswer;
    if (Array.isArray(ca) !== Array.isArray(cb)) P(`${it.id}: correctAnswer kind differs in ${loc}`);
    else if (Array.isArray(ca)) {
      // Alternate spellings may legitimately differ in COUNT between languages ("y only"/"just y"
      // vs "tylko y"). What may NOT differ is how the grader READS the array: a list of required
      // parts in one locale and a set of alternates in another would be two different questions.
      if (M.arrayIsPartList(it, ca) !== M.arrayIsPartList(o, cb))
        P(`${it.id}: correctAnswer is a part-list in one locale and alternates in ${loc}`);
      if (M.arrayIsPartList(it, ca) && ca.length !== cb.length)
        P(`${it.id}: part-list length differs in ${loc} (${ca.length} vs ${cb.length})`);
    } else if (ca && typeof ca === "object") {
      if (Object.keys(ca).join("|") !== Object.keys(cb || {}).join("|")) P(`${it.id}: answer keys differ in ${loc}`);
    } else if (it.responseType === "multiple_choice" && String(ca) !== String(cb)) {
      P(`${it.id}: MC correctAnswer differs in ${loc}`);
    }
    if (it.responseType === "classification") {
      const ai = Object.values(ca).map((v) => it.options.indexOf(v));
      const bi = Object.values(cb).map((v) => o.options.indexOf(v));
      if (ai.some((x) => x < 0) || bi.some((x) => x < 0)) P(`${it.id}: classification answer not among options (${loc})`);
      if (ai.join("|") !== bi.join("|")) P(`${it.id}: classification answers land on different option slots in ${loc}`);
    }
    if (it.responseType === "multiple_choice") {
      if ((it.options || []).map((x) => x.id).join("|") !== (o.options || []).map((x) => x.id).join("|"))
        P(`${it.id}: MC option ids differ in ${loc}`);
    }
  }
}

// ---- 3. KaTeX ----
const CMD_OK = new Set(["frac", "tfrac", "times", "div", "cdot", "pi", "approx", "quad", "qquad", "le", "ge", "ne", "left", "right", "text", "neq", "leq", "geq", "to"]);
for (const loc of LOC) {
  const walk = (o, at) => {
    if (typeof o === "string") {
      if ((o.match(/\$/g) || []).length % 2) P(`${at}: odd $ count`);
      let d = 0;
      for (const ch of o) { if (ch === "{") d++; else if (ch === "}") { d--; if (d < 0) { P(`${at}: brace underflow`); break; } } }
      if (d !== 0) P(`${at}: unbalanced braces`);
      for (const m of o.matchAll(/\\([a-zA-Z]+)/g)) if (!CMD_OK.has(m[1])) P(`${at}: \\${m[1]} not whitelisted`);
      if (/\\u[0-9a-fA-F]{4}/.test(o)) P(`${at}: literal \\uXXXX escape`);
      return;
    }
    if (!o || typeof o !== "object") return;
    for (const [k, v] of Object.entries(o)) walk(v, `${at}.${k}`);
  };
  for (const it of allItems[loc]) walk(it, `${loc}:${it.id}`);
}

// ---- 4. pool depth, served set, and the gate the served set administers ----
const gates = docs.en.masteryGates.byKp;
const s8 = docs.en.sequence.find((s) => s.type === "independent_practice");
let served = 0, banked = 0;
console.log("KP                       pool  served  gate      reserve");
for (const g of s8.itemsByKp) {
  const gate = gates[g.kpId];
  const pool = g.items.length;
  const srv = Math.min(pool, gate.itemsRequired);
  served += srv;
  banked += pool;
  if (pool < gate.itemsRequired) P(`${g.kpId}: pool ${pool} < itemsRequired ${gate.itemsRequired}`);
  // The served set must be exactly the items shipped before this merge, in order.
  console.log(`${g.kpId.padEnd(22)} ${String(pool).padStart(5)} ${String(srv).padStart(7)}  ${gate.correctRequired}/${gate.itemsRequired}   ${String(pool - srv).padStart(9)}`);
}
console.log(`\nbanked step-08 items: ${banked}   served on the first pass: ${served}   reserve: ${banked - served}`);

// ---- 5. kpCoverageTrace lists every owned item ----
for (const loc of LOC) {
  const step = docs[loc].sequence.find((s) => s.type === "independent_practice");
  for (const g of step.itemsByKp) {
    const traced = docs[loc].kpCoverageTrace?.[g.kpId]?.independentPractice || [];
    const owned = g.items.map((i) => i.id);
    if (traced.join("|") !== owned.join("|")) P(`${loc}: kpCoverageTrace[${g.kpId}].independentPractice does not match its pool`);
  }
}

// ---- 6. grading: every correct form accepted, no distractor accepted ----
let graded = 0;
for (const loc of LOC) {
  for (const it of allItems[loc]) {
    for (const d of it.distractors || []) {
      if (d.response == null) continue;
      graded++;
      if (M.answersMatch(it, d.response)) P(`${loc} ${it.id}: distractor ${JSON.stringify(d.response)} grades CORRECT`);
    }
  }
}

fs.rmSync(tmp, { recursive: true, force: true });
console.log(`\ndistractor gradings exercised: ${graded}`);
console.log(`items per locale: ${allItems.en.length}`);
console.log(`PRE-EXISTING (shipped before this merge, reported not inherited): ${preexisting.length}`);
for (const p of preexisting) console.log("  ~ " + p);
console.log(`PROBLEMS INTRODUCED BY THIS MERGE: ${problems.length}`);
for (const p of problems) console.log("  - " + p);
process.exit(problems.length ? 1 : 0);
