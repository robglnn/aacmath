// MERGE the validated pool additions into the three shipped lesson files.
//
// Text-splice, not re-serialize. The lesson files are hand-formatted (compact per-item blocks, blank
// lines between top-level sections); a JSON.stringify round-trip would rewrite all 1288 lines and
// bury the twelve-line change in a whole-file diff, which is the opposite of "existing items
// untouched". So each new item is rendered in the same house format and spliced in immediately
// before its KP group's closing `]`. The script then PROVES the splice was surgical: parse the new
// file, remove exactly the new item ids, re-serialize both, and require deep equality with the old.
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert";

const ROOT = path.resolve(import.meta.dirname, "..");
const LOC = ["en", "es", "pl"];
const CLUSTERS = ["var", "expr", "transBasic", "transMulDiv", "eval"];
const APPLY = process.argv.includes("--apply");

// ---------------------------------------------------------------------------------------------
// REPAIR 1 — unsanctioned cross-tags.
// `kpIds` is the ACQUISITION tally key: recordMastery() credits every entry toward that KP's
// masteryGates gate. Cross-tagging is used in the shipped lesson only where knowledge-graph §5
// sanctions encompassing credit (rows 12-16: MULTISTEP -> ADD/SUB/MUL/DIV, REVERSE -> the matching
// operation). §5 has NO ALG1-VAR-ID <-> ALG1-VAR-MEANING row and every shipped VAR item is
// single-tagged, so these two cross-tags would have moved a gate tally on a KP the item was not
// authored as an acquisition attempt for. Owning KP (kpIds[0]) is kept; the second tag is dropped.
const STRIP_SECOND_KP = new Set(["i-var-id-6", "i-var-meaning-7"]);

// ---------------------------------------------------------------------------------------------
// House-format serializer
// ---------------------------------------------------------------------------------------------
const j = (v) => JSON.stringify(v);
const FIRST_LINE_KEYS = ["id", "kpIds", "tier", "responseType", "answerMode"];

function renderItem(item, indent) {
  const pad = " ".repeat(indent);
  const pad2 = " ".repeat(indent + 2);
  const head = FIRST_LINE_KEYS.filter((k) => item[k] !== undefined).map((k) => `${j(k)}: ${j(item[k])}`).join(", ");
  const lines = [`${pad}{ ${head},`];

  lines.push(`${pad2}${j("prompt")}: ${j(item.prompt)},`);

  if (item.options !== undefined) {
    const compact =
      typeof item.options[0] === "string"
        ? `[${item.options.map(j).join(", ")}]`
        : `[ ${item.options.map((o) => `{ ${Object.entries(o).map(([k, v]) => `${j(k)}: ${j(v)}`).join(", ")} }`).join(", ")} ]`;
    lines.push(`${pad2}${j("options")}: ${compact},`);
  }

  const ca = item.correctAnswer;
  let caStr;
  if (Array.isArray(ca)) caStr = `[${ca.map(j).join(", ")}]`;
  else if (ca && typeof ca === "object") caStr = `{ ${Object.entries(ca).map(([k, v]) => `${j(k)}: ${j(v)}`).join(", ")} }`;
  else caStr = j(ca);
  lines.push(`${pad2}${j("correctAnswer")}: ${caStr},`);

  const ds = item.distractors || [];
  const dStr = (d) => `{ ${Object.entries(d).map(([k, v]) => `${j(k)}: ${j(v)}`).join(", ")} }`;
  if (ds.length === 1) {
    lines.push(`${pad2}${j("distractors")}: [ ${dStr(ds[0])} ],`);
  } else if (ds.length > 1) {
    lines.push(`${pad2}${j("distractors")}: [`);
    ds.forEach((d, i) => lines.push(`${pad2}  ${dStr(d)}${i < ds.length - 1 ? "," : ""}`));
    lines.push(`${pad2}],`);
  }

  lines.push(`${pad2}${j("feedback")}: { ${Object.entries(item.feedback).map(([k, v]) => `${j(k)}: ${j(v)}`).join(", ")} } }`);
  return lines.join("\n");
}

// ---------------------------------------------------------------------------------------------
// Load additions, grouped by owning KP, in cluster order
// ---------------------------------------------------------------------------------------------
function additionsFor(loc) {
  const byKp = new Map();
  const order = [];
  for (const c of CLUSTERS) {
    for (const raw of JSON.parse(fs.readFileSync(path.join(ROOT, `content/lessons/algebra-1/lesson-01/pool-additions/${c}.${loc}.json`), "utf8"))) {
      const item = { ...raw };
      if (STRIP_SECOND_KP.has(item.id)) item.kpIds = [item.kpIds[0]];
      const kp = item.kpIds[0];
      if (!byKp.has(kp)) { byKp.set(kp, []); order.push(kp); }
      byKp.get(kp).push(item);
    }
  }
  return byKp;
}

// ---------------------------------------------------------------------------------------------
// Splice
// ---------------------------------------------------------------------------------------------
const summary = [];
for (const loc of LOC) {
  const file = path.join(ROOT, `content/lessons/algebra-1/lesson-01/${loc}.json`);
  const original = fs.readFileSync(file, "utf8");
  const before = JSON.parse(original);
  const adds = additionsFor(loc);

  let lines = original.split("\n");
  // Walk the file once; for each `"kpId": "<KP>",` inside itemsByKp, find the closing `          ]`
  // of its items array and remember the insertion line. Collect first, splice in reverse so earlier
  // indices stay valid.
  const inserts = [];
  for (let i = 0; i < lines.length; i++) {
    const m = /^          "kpId": "(ALG1-[A-Z0-9-]+)",$/.exec(lines[i]);
    if (!m) continue;
    const kp = m[1];
    if (!adds.has(kp)) continue;
    assert.strictEqual(lines[i + 1], '          "items": [', `${loc} ${kp}: unexpected line after kpId`);
    let close = -1;
    for (let k = i + 2; k < lines.length; k++) {
      if (lines[k] === "          ]") { close = k; break; }
      if (/^          "kpId":/.test(lines[k])) break;
    }
    assert.ok(close > 0, `${loc} ${kp}: could not find the items array close`);
    inserts.push({ kp, close });
  }
  assert.strictEqual(inserts.length, adds.size, `${loc}: found ${inserts.length} groups, expected ${adds.size}`);

  for (const ins of [...inserts].reverse()) {
    const items = adds.get(ins.kp);
    // the last existing item line ends with ` },` or ` }` — the group's final item has no comma
    const lastIdx = ins.close - 1;
    assert.ok(lines[lastIdx].endsWith("}"), `${loc} ${ins.kp}: last item line does not end with }`);
    lines[lastIdx] = lines[lastIdx] + ",";
    const block = items.map((it, k) => renderItem(it, 12) + (k < items.length - 1 ? "," : ""));
    lines.splice(ins.close, 0, ...block.join("\n").split("\n"));
  }

  let out = lines.join("\n");

  // ---- kpCoverageTrace: independentPractice lists the items each KP OWNS -------------------
  for (const [kp, items] of adds) {
    const re = new RegExp(`("${kp}":\\s*\\{[^\\n]*?"independentPractice": \\[)([^\\]]*)(\\])`);
    const m = re.exec(out);
    assert.ok(m, `${loc}: kpCoverageTrace entry for ${kp} not found`);
    const added = items.map((it) => `, "${it.id}"`).join("");
    out = out.slice(0, m.index) + m[1] + m[2] + added + m[3] + out.slice(m.index + m[0].length);
  }

  // ---- verify the splice was surgical -------------------------------------------------------
  const after = JSON.parse(out);
  const newIds = new Set([...adds.values()].flat().map((i) => i.id));
  const stripped = JSON.parse(JSON.stringify(after));
  const s8 = stripped.sequence.find((s) => s.stepId === "step-08-independent-practice");
  for (const g of s8.itemsByKp) g.items = g.items.filter((it) => !newIds.has(it.id));
  for (const v of Object.values(stripped.kpCoverageTrace)) {
    if (v.independentPractice) v.independentPractice = v.independentPractice.filter((id) => !newIds.has(id));
  }
  assert.deepStrictEqual(stripped, before, `${loc}: splice altered something other than the new items`);

  // ---- per-KP counts ------------------------------------------------------------------------
  const s8after = after.sequence.find((s) => s.stepId === "step-08-independent-practice");
  const s8before = before.sequence.find((s) => s.stepId === "step-08-independent-practice");
  if (loc === "en") {
    for (let i = 0; i < s8after.itemsByKp.length; i++) {
      const g = s8after.itemsByKp[i];
      const req = after.masteryGates.byKp[g.kpId].itemsRequired;
      summary.push(`${g.kpId.padEnd(22)} ${String(s8before.itemsByKp[i].items.length).padStart(2)} -> ${String(g.items.length).padStart(2)}   (itemsRequired ${req}, reserve ${g.items.length - req})`);
    }
  }

  if (APPLY) {
    fs.writeFileSync(file, out);
    fs.writeFileSync(path.join(ROOT, `docs/data/${loc}.json`), out);
    console.log(`WROTE ${loc}: content + docs/data (${out.split("\n").length} lines)`);
  } else {
    console.log(`DRY RUN ${loc}: would write ${out.split("\n").length} lines (was ${original.split("\n").length})`);
  }
}
console.log("\n=== step-08 pool sizes ===");
console.log(summary.join("\n"));
