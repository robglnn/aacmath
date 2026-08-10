import fs from "node:fs";
import path from "node:path";
const ROOT = path.resolve(import.meta.dirname, "..");
const CL = ["var", "expr", "transBasic", "transMulDiv", "eval"];
const id = process.argv[2];
for (const c of CL) {
  for (const l of ["en", "es", "pl"]) {
    const arr = JSON.parse(fs.readFileSync(path.join(ROOT, `content/lessons/algebra-1/lesson-01/pool-additions/${c}.${l}.json`), "utf8"));
    const it = arr.find((x) => x.id === id);
    if (!it) continue;
    console.log(`\n--- ${l} ---`);
    console.log(`Q: ${it.prompt}`);
    if (it.options) for (const o of it.options) console.log(`   ${typeof o === "string" ? o : `(${o.id}) ${o.text}`}`);
    console.log(`A: ${JSON.stringify(it.correctAnswer)}`);
    for (const d of it.distractors || []) console.log(`X ${JSON.stringify(d.response)} :: ${d.feedback}`);
    console.log(`+ ${it.feedback.correct}`);
  }
}
