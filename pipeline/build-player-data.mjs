// Turns the three critic-passed DOCUMENTS into the two runtime data files the player reads.
//
//   content/knowledge-graph/algebra-1-opening.md   ──┐
//   design/adaptive-engine.md            (§6.1 table) ├─→  docs/data/knowledge-graph.json
//                                                    ─┘
//   content/standards/algebra-1-opening-mapping.json ──→  docs/data/standards-map.json  (verbatim)
//
// WHY PARSE RATHER THAN RETYPE. The KP ids, tiers, prerequisite edges, encompassing fractions and
// retention thresholds already exist, reviewed, in prose+table form. Hand-copying them into a JSON
// file creates a second source of truth that silently drifts the first time someone edits the
// markdown. This script instead reads the markdown tables/DAG block directly, so a change to the
// approved documents either flows through or fails the build loudly. Run it and commit the output:
//
//   node pipeline/build-player-data.mjs
//   node pipeline/build-player-data.mjs --check    # CI mode: fail if the committed output is stale
//
// The standards file is copied BYTE-FOR-BYTE, not transformed. Every honesty-critical field in it
// (verificationStatus, verificationNotes, coverageType, coverageWeight, the negative
// SUPPORTS_NO_DIRECT_CODE findings) is consumed at render time by docs/js/ledger.js. A build-time
// "simplification" pass is exactly where an unverified code would quietly lose its warning label.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const ROOT = path.resolve(import.meta.dirname, "..");
const KG_MD = path.join(ROOT, "content/knowledge-graph/algebra-1-opening.md");
const AE_MD = path.join(ROOT, "design/adaptive-engine.md");
const MAP_JSON = path.join(ROOT, "content/standards/algebra-1-opening-mapping.json");
const LESSON_EN = path.join(ROOT, "docs/data/en.json");
const OUT_GRAPH = path.join(ROOT, "docs/data/knowledge-graph.json");
const OUT_MAP = path.join(ROOT, "docs/data/standards-map.json");

const CHECK = process.argv.includes("--check");
const problems = [];
const fail = (m) => problems.push(m);

const kgSrc = fs.readFileSync(KG_MD, "utf8");
const aeSrc = fs.readFileSync(AE_MD, "utf8");

// ---------------------------------------------------------------------------------------------
// helpers
// ---------------------------------------------------------------------------------------------
const ids = (cell) => [...String(cell).matchAll(/`((?:ALG1|ALG2|PRE)-[A-Z0-9-]+)`/g)].map((m) => m[1]);
const cells = (line) =>
  line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((c) => c.trim());

function section(src, heading) {
  const i = src.indexOf(heading);
  if (i < 0) throw new Error(`section not found: ${heading}`);
  const rest = src.slice(i + heading.length);
  const j = rest.search(/\n## /);
  return j < 0 ? rest : rest.slice(0, j);
}

// ---------------------------------------------------------------------------------------------
// 1. §2 KP Index -> id, title, tier, hard prerequisites
// ---------------------------------------------------------------------------------------------
const kps = {};
for (const line of section(kgSrc, "## 2. KP Index").split("\n")) {
  if (!line.startsWith("| `ALG1-")) continue;
  const c = cells(line);
  const id = ids(c[0])[0];
  if (!id) continue;
  kps[id] = {
    id,
    title: c[1],
    tier: Number(c[2]),
    hardPrereqs: ids(c[3]),
    softPrereqs: [],
    dependents: [],
    stub: false,
  };
}
if (Object.keys(kps).length !== 17) fail(`expected 17 ALG1 KPs from §2, got ${Object.keys(kps).length}`);

// ---------------------------------------------------------------------------------------------
// 2. §6 stub tables -> PRE-* roots and ALG2-* downstream nodes (id + title only, by their own
//    "these are stubs" convention). They are real graph nodes: the Axiom Chart draws the conduits
//    into and out of the slice, and §4.2's credit function has to be able to *refuse* credit to a
//    PRE-* node that has no decay clock rather than silently skipping an unknown id.
// ---------------------------------------------------------------------------------------------
const stubs = {};
for (const line of section(kgSrc, "## 6. Upstream and Downstream Stubs").split("\n")) {
  if (!line.startsWith("| `")) continue;
  const c = cells(line);
  const id = ids(c[0])[0];
  if (!id) continue;
  stubs[id] = { id, title: c[1], tier: null, hardPrereqs: [], softPrereqs: [], dependents: [], stub: true };
}

const nodes = { ...kps, ...stubs };

// ---------------------------------------------------------------------------------------------
// 3. §4 DAG adjacency block -> hard (→) and soft (⇢) edges.
//    The §2 Prerequisites column and this block are two independent statements of the same edge
//    set; they are cross-checked below rather than merged, because a disagreement between them is
//    exactly the kind of drift this file exists to catch.
// ---------------------------------------------------------------------------------------------
const dagBlock = section(kgSrc, "## 4. DAG — Adjacency List").match(/```([\s\S]*?)```/)[1];
// The block wraps long right-hand sides onto indented continuation lines (ALG1-VAR-MEANING's six
// dependents span two lines). Rejoin them before parsing, or half that node's out-edges vanish —
// and, worse, vanish silently into a "§2 and §4 disagree" false alarm.
const dagLines = [];
for (const raw of dagBlock.split("\n")) {
  if (/^\s+\S/.test(raw) && dagLines.length) dagLines[dagLines.length - 1] += " " + raw.trim();
  else dagLines.push(raw);
}
const hardEdges = [];
const softEdges = [];
for (const raw of dagLines) {
  const line = raw.replace(/\(.*$/s, ""); // drop the parenthetical prose on the soft-edge line
  const soft = line.includes("⇢");
  const arrow = soft ? "⇢" : "→";
  if (!line.includes(arrow)) continue;
  const [lhs, rhs] = line.split(arrow);
  const from = (lhs.match(/(?:ALG1|ALG2|PRE)-[A-Z0-9-]+/) || [])[0];
  if (!from) continue;
  for (const to of rhs.match(/(?:ALG1|ALG2|PRE)-[A-Z0-9-]+/g) || []) {
    (soft ? softEdges : hardEdges).push({ from, to });
  }
}

for (const { from, to } of hardEdges) {
  if (!nodes[from]) fail(`DAG edge from unknown node ${from}`);
  if (!nodes[to]) fail(`DAG edge to unknown node ${to}`);
  if (nodes[to] && !nodes[to].hardPrereqs.includes(from)) {
    if (nodes[to].stub) nodes[to].hardPrereqs.push(from);
    else fail(`§4 lists ${from} → ${to} but §2's Prerequisites column for ${to} does not`);
  }
  if (nodes[from]) nodes[from].dependents.push(to);
}
for (const { from, to } of softEdges) {
  if (nodes[to]) nodes[to].softPrereqs.push(from);
  if (nodes[from]) nodes[from].dependents.push(to);
}
// ...and the reverse direction: every §2 prerequisite must appear in §4.
for (const kp of Object.values(kps)) {
  for (const p of kp.hardPrereqs) {
    if (!hardEdges.some((e) => e.from === p && e.to === kp.id)) {
      fail(`§2 lists ${p} as a prerequisite of ${kp.id} but §4's DAG does not`);
    }
  }
}

// Acyclicity, re-proved here rather than trusted: the graph now drives ordering and gating at
// runtime, and a cycle would hang the topological sort in docs/js/graph.js.
{
  const color = {};
  const visit = (id, trail) => {
    if (color[id] === 2) return;
    if (color[id] === 1) return fail(`CYCLE: ${[...trail, id].join(" → ")}`);
    color[id] = 1;
    for (const d of nodes[id]?.dependents || []) visit(d, [...trail, id]);
    color[id] = 2;
  };
  for (const id of Object.keys(nodes)) visit(id, []);
}

// ---------------------------------------------------------------------------------------------
// 4. §5 Encompassing / fractional-credit table -> (downstream, upstream, fraction, condition)
//    tuples, consumed as DATA by one function (adaptive-engine.md §4.2's explicit requirement:
//    "all 24 entries ... consumed by this one function, not special-cased per row").
// ---------------------------------------------------------------------------------------------
const credits = [];
for (const line of section(kgSrc, "## 5. Encompassing / Fractional-Credit Relations").split("\n")) {
  if (!/^\|\s*\d+\s*\|/.test(line)) continue;
  const c = cells(line);
  const down = ids(c[1])[0];
  const ups = ids(c[2]);
  const pct = (c[3].match(/(\d+)%/) || [])[1];
  if (!down || !ups.length || !pct) {
    fail(`§5 row ${c[0]} did not parse: ${line.slice(0, 90)}`);
    continue;
  }
  const conditional = /conditional/i.test(c[3]) || /whichever/i.test(c[2]);
  for (const up of ups) {
    credits.push({
      row: Number(c[0]),
      downstreamKpId: down,
      upstreamKpId: up,
      fraction: Number(pct) / 100,
      // Conditional rows (§5 rows 12-15 and 16) only fire when the specific item exercised that
      // operation. The authored item bank carries no `composition_tags`, so the runtime infers the
      // tag from the item's own model answer / given expression and LABELS the resulting testimony
      // entry as inferred — see docs/js/graph.js `inferOpTags`. Unconditional rows need none of it.
      conditionTag: conditional ? opTagFor(up) : null,
      note: c[4],
    });
  }
}
function opTagFor(upstreamKpId) {
  const m = upstreamKpId.match(/TRANS-(ADD|SUB|MUL|DIV)$/);
  return m ? `uses_${m[1].toLowerCase()}` : null;
}
if (credits.length !== 24) fail(`expected 24 §5 credit relations, got ${credits.length}`);

// ---------------------------------------------------------------------------------------------
// 5. adaptive-engine.md §6.1 -> the per-KP gate + retention thresholds.
//    §6.1 says of itself: "This table ... is the only place thresholds live; the state-machine
//    functions below never hardcode a number." So the runtime reads these, and this build cross-
//    checks them against the shipped lesson's own masteryGates.byKp — two documents that must agree.
// ---------------------------------------------------------------------------------------------
const gateRows = {};
for (const line of section(aeSrc, "### 6.1 Per-KP threshold table").split("\n")) {
  if (!line.startsWith("| `ALG1-")) continue;
  const c = cells(line);
  const id = ids(c[0])[0];
  const acqItems = Number(c[1]);
  const acqCorrect = Number((c[2].match(/^(\d+)\s*\/\s*(\d+)/) || [])[1]);
  const windowDays = Number((c[4].match(/(\d+)/) || [])[1]);
  const accuracy = Number((c[5].match(/(\d+)/) || [])[1]) / 100;
  if (!id || !acqItems || !acqCorrect || !windowDays || !accuracy) {
    fail(`§6.1 row did not parse: ${line.slice(0, 80)}`);
    continue;
  }
  gateRows[id] = {
    acquisitionItems: acqItems,
    acquisitionCorrect: acqCorrect,
    acquisitionComposition: c[3],
    retentionWindowDays: windowDays,
    retentionAccuracy: accuracy,
    retentionComposition: c[6],
  };
}
if (Object.keys(gateRows).length !== 17) fail(`expected 17 §6.1 rows, got ${Object.keys(gateRows).length}`);

const lesson = JSON.parse(fs.readFileSync(LESSON_EN, "utf8"));
for (const [id, g] of Object.entries(lesson.masteryGates.byKp)) {
  const row = gateRows[id];
  if (!row) {
    fail(`lesson gates a KP that adaptive-engine §6.1 does not list: ${id}`);
    continue;
  }
  if (row.acquisitionItems !== g.itemsRequired) {
    fail(`${id}: §6.1 acquisition items ${row.acquisitionItems} != lesson itemsRequired ${g.itemsRequired}`);
  }
  if (row.acquisitionCorrect !== g.correctRequired) {
    fail(`${id}: §6.1 acquisition correct ${row.acquisitionCorrect} != lesson correctRequired ${g.correctRequired}`);
  }
  // The retention criterion the lesson prints to the player and the numbers the scheduler enforces
  // are two statements of one rule; a mismatch would let the UI promise a bar the engine isn't
  // holding. Both numbers are re-read out of the lesson's own free-text criterion.
  const crit = g.retentionCriterion || "";
  const critDays = Number((crit.match(/>=\s*(\d+)\s*days?/) || [])[1]);
  const critPct = Number((crit.match(/>=\s*(\d+)\s*%/) || [])[1]) / 100;
  if (critDays !== row.retentionWindowDays) {
    fail(`${id}: lesson retentionCriterion says ${critDays}d, §6.1 says ${row.retentionWindowDays}d`);
  }
  if (critPct !== row.retentionAccuracy) {
    fail(`${id}: lesson retentionCriterion says ${critPct}, §6.1 says ${row.retentionAccuracy}`);
  }
}

// ---------------------------------------------------------------------------------------------
// 5b. THE ITEM-POOL INVARIANT: pool >= itemsRequired, for every KP, in every locale.
//
// Deliberately an inequality, and worth saying why, because the obvious assertion is the wrong one.
// v1.0.0 authored every pool at exactly itemsRequired and designNotes.itemPoolTradeoff wrote that
// down as a feature ("sized to meet that KP's own itemsRequired count exactly"). It was a defect:
// in-world-integration.md §5 promises a failed KP's remedial re-check draws items the player has not
// seen, and a pool with no surplus has nothing unseen left after a full step-08 pass. So equality is
// the failure mode, not the contract. What must never happen is the other direction — a pool too
// shallow to administer its own gate — and that is what this checks.
//
// The complementary half of the invariant lives in docs/js/player.js servedItems(): the first pass
// serves exactly itemsRequired per KP, so a deeper pool adds reserve without ever restating the gate
// as "4 correct out of 11". Depth and the bar are independent; this file guards depth.
//
// All three locales, not just the one the graph build reads: a pool that lost an item in translation
// would be a gate that cannot be administered in that language, and nothing else checks it.
for (const loc of ["en", "es", "pl"]) {
  const src = path.join(ROOT, "docs/data", `${loc}.json`);
  const doc = loc === "en" ? lesson : JSON.parse(fs.readFileSync(src, "utf8"));
  const step = (doc.sequence || []).find((s) => s.type === "independent_practice");
  if (!step) {
    fail(`${loc}: no independent_practice step to check item pools against`);
    continue;
  }
  const seen = new Set();
  for (const group of step.itemsByKp || []) {
    seen.add(group.kpId);
    const gate = doc.masteryGates?.byKp?.[group.kpId];
    if (!gate) {
      fail(`${loc}: ${group.kpId} has an item pool but no masteryGates.byKp entry`);
      continue;
    }
    const pool = (group.items || []).length;
    if (pool < gate.itemsRequired) {
      fail(`${loc}: ${group.kpId} pool has ${pool} items, below its gate's itemsRequired ${gate.itemsRequired}`);
    }
  }
  for (const id of Object.keys(doc.masteryGates?.byKp || {})) {
    if (!seen.has(id)) fail(`${loc}: ${id} is gated but has no item pool in ${step.stepId}`);
  }
}

// ---------------------------------------------------------------------------------------------
// 6. Emit
// ---------------------------------------------------------------------------------------------
const graph = {
  _generatedBy: "pipeline/build-player-data.mjs",
  _sources: {
    knowledgeGraph: "content/knowledge-graph/algebra-1-opening.md",
    thresholds: "design/adaptive-engine.md §6.1",
  },
  _note:
    "Generated. Edit the markdown sources and re-run the pipeline; do not hand-edit this file. " +
    "Every field here is parsed out of an approved document, and the build fails if §2's " +
    "Prerequisites column, §4's DAG and adaptive-engine §6.1 disagree with each other or with " +
    "the shipped lesson's masteryGates.byKp.",
  // adaptive-engine.md §9: engine-level constants the KG does not specify. Named here rather than
  // inlined in the engine so their stub status stays visible.
  constants: {
    MIN_RETENTION_ITEMS: 5,
    INITIAL_POST_MASTERY_HALF_LIFE_MULTIPLIER: 4,
    GAMMA_FAIL: 0.5,
    BETA: 0.5,
    W_DUE: 5,
    W_RETENTION: 3,
    W_INTERLEAVE: 1,
    KP_TIER_BASE: { 1: -1.5, 2: -0.5, 3: 0.5, 4: 1.5 },
    ITEM_TIER_OFFSET: { 1: -0.5, 2: 0.0, 3: 0.5, 4: 1.0 },
    RECENT_SURFACE_FORM_WINDOW: 10,
  },
  nodes: Object.fromEntries(
    Object.entries(nodes).map(([id, n]) => [
      id,
      { ...n, dependents: [...new Set(n.dependents)].sort(), gate: gateRows[id] || null },
    ])
  ),
  hardEdges,
  softEdges,
  encompassingCredits: credits,
};

const mapSrc = fs.readFileSync(MAP_JSON);
const sha = (b) => crypto.createHash("sha256").update(b).digest("hex").slice(0, 16);

if (problems.length) {
  console.error("BUILD-PLAYER-DATA FAILED:\n" + problems.map((p) => "  - " + p).join("\n"));
  process.exit(1);
}

const graphOut = JSON.stringify(graph, null, 1) + "\n";
if (CHECK) {
  const stale = [];
  if (!fs.existsSync(OUT_GRAPH) || fs.readFileSync(OUT_GRAPH, "utf8") !== graphOut) stale.push(OUT_GRAPH);
  if (!fs.existsSync(OUT_MAP) || sha(fs.readFileSync(OUT_MAP)) !== sha(mapSrc)) stale.push(OUT_MAP);
  if (stale.length) {
    console.error("STALE (re-run `node pipeline/build-player-data.mjs`):\n  " + stale.join("\n  "));
    process.exit(1);
  }
  console.log("player data up to date");
} else {
  fs.writeFileSync(OUT_GRAPH, graphOut);
  fs.writeFileSync(OUT_MAP, mapSrc);
  console.log(
    JSON.stringify(
      {
        nodes: Object.keys(graph.nodes).length,
        alg1: Object.keys(kps).length,
        hardEdges: hardEdges.length,
        softEdges: softEdges.length,
        credits: credits.length,
        gateRows: Object.keys(gateRows).length,
        standardsCopiedVerbatim: { bytes: mapSrc.length, sha256_16: sha(mapSrc) },
      },
      null,
      1
    )
  );
}
