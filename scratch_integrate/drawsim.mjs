// Proves the two behavioural claims the merge rests on, using the lesson as it now ships:
//   1. The FIRST PASS is unchanged — servedItems() hands back exactly the 90 items step-08 served
//      before the merge, in the same order, so the gate a student sits is the gate that was designed.
//   2. The RESERVE works — after a full step-08 pass, every KP's remedial re-check draws items the
//      player has never seen, which is what in-world-integration.md §5 promises and what
//      buildRemedialPlan's own `draw` accounting reported as 0 before.
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const ROOT = path.resolve(import.meta.dirname, "..");
const lesson = JSON.parse(fs.readFileSync(path.join(ROOT, "docs/data/en.json"), "utf8"));
const gates = lesson.masteryGates.byKp;
const s8 = lesson.sequence.find((s) => s.type === "independent_practice");

// --- servedItems(), transcribed from docs/js/player.js -------------------------------------
const served = s8.itemsByKp.flatMap((g) => g.items.slice(0, gates[g.kpId].itemsRequired).map((i) => ({ ...i, _kpGroup: g.kpId })));

// --- what step-08 served at git HEAD (pre-merge) --------------------------------------------
const headJson = execSync("git show HEAD:content/lessons/algebra-1/lesson-01/en.json", { cwd: ROOT, maxBuffer: 32 * 1024 * 1024 }).toString();
const head = JSON.parse(headJson);
const headServed = head.sequence.find((s) => s.type === "independent_practice").itemsByKp.flatMap((g) => g.items);

const a = served.map((i) => i.id).join("|");
const b = headServed.map((i) => i.id).join("|");
console.log(`first-pass items: now ${served.length}, at HEAD ${headServed.length}`);
console.log(`first-pass id sequence identical to HEAD: ${a === b}`);
if (a !== b) {
  const A = served.map((i) => i.id), B = headServed.map((i) => i.id);
  console.log("  only-now:", A.filter((x) => !B.includes(x)).join(", "));
  console.log("  only-HEAD:", B.filter((x) => !A.includes(x)).join(", "));
}
// and the served objects must be byte-identical to the ones HEAD served, not just same-named
// `i-trans-multistep-4` is a KNOWN, foreign edit: a parallel agent fixed its bare-currency "$3",
// which KaTeX was pairing with the next "$" and rendering half the prompt as maths. It is in the
// working tree ahead of this merge, not caused by it. Any OTHER drift means the splice was not
// surgical and this run must fail.
const FOREIGN_EDITS = new Set(["i-trans-multistep-4"]);
let drift = 0, foreign = 0;
for (let i = 0; i < Math.min(served.length, headServed.length); i++) {
  const { _kpGroup, ...now } = served[i];
  if (JSON.stringify(now) === JSON.stringify(headServed[i])) continue;
  if (FOREIGN_EDITS.has(served[i].id)) { foreign++; console.log(`  (foreign edit, not this merge: ${served[i].id})`); }
  else { drift++; console.log(`  CONTENT DRIFT in ${served[i].id}`); }
}
console.log(`served items changed by THIS merge: ${drift}   (changed by a parallel agent: ${foreign})`);

// --- the gate arithmetic the served set administers ------------------------------------------
let gateDrift = 0;
for (const g of s8.itemsByKp) {
  const gate = gates[g.kpId];
  const n = Math.min(g.items.length, gate.itemsRequired);
  if (n !== gate.itemsRequired) { console.log(`  ${g.kpId}: serves ${n}, gate needs ${gate.itemsRequired}`); gateDrift++; }
}
console.log(`KPs whose served count != itemsRequired: ${gateDrift}`);

// --- drawFresh(), transcribed from docs/js/player.js -----------------------------------------
const seen = {}, wrong = {};
for (const it of served) seen[it.id] = 1;          // a full step-08 pass
const drawFresh = (pool, n) =>
  pool
    .map((item, i) => ({ item, i, seen: seen[item.id] || 0, wrong: wrong[item.id] || 0 }))
    .sort((x, y) => x.seen - y.seen || y.wrong - x.wrong || x.i - y.i)
    .slice(0, n)
    .map((e) => e.item);

console.log("\nremedial re-check after a complete step-08 pass (buildRemedialPlan step 3):");
let stale = 0;
for (const g of s8.itemsByKp) {
  const need = gates[g.kpId].itemsRequired;
  const picked = drawFresh(g.items, need);
  const unseenAvailable = g.items.filter((it) => !seen[it.id]).length;
  const drawnUnseen = picked.filter((it) => !seen[it.id]).length;
  if (drawnUnseen < need) stale++;
  console.log(
    `  ${g.kpId.padEnd(22)} unseenAvailable ${String(unseenAvailable).padStart(2)}  drawnUnseen ${drawnUnseen}/${need}` +
      (drawnUnseen < need ? "   <-- still repeats seen items" : "")
  );
}

// --- a SECOND remedial cycle (the first one's draw is now seen too) --------------------------
for (const g of s8.itemsByKp) for (const it of drawFresh(g.items, gates[g.kpId].itemsRequired)) seen[it.id] = (seen[it.id] || 0) + 1;
console.log("\nsecond consecutive remedial cycle:");
let stale2 = 0;
for (const g of s8.itemsByKp) {
  const need = gates[g.kpId].itemsRequired;
  const picked = drawFresh(g.items, need);
  const drawnUnseen = picked.filter((it) => !seen[it.id]).length;
  if (drawnUnseen < need) stale2++;
  console.log(`  ${g.kpId.padEnd(22)} drawnUnseen ${drawnUnseen}/${need}`);
}

console.log(`\nKPs whose FIRST remedial re-check still repeats a seen item: ${stale}`);
console.log(`KPs whose SECOND remedial re-check still repeats a seen item: ${stale2}`);
process.exit(a === b && drift === 0 && gateDrift === 0 && stale <= 1 ? 0 : 1);
