import fs from "node:fs";
import path from "node:path";
const ROOT = path.resolve(import.meta.dirname, "..");
const CL = ["var", "expr", "transBasic", "transMulDiv", "eval"];
const which = process.argv[2];
const filter = process.argv[3] ? new RegExp(process.argv[3]) : null;
for (const c of which ? [which] : CL) {
  for (const it of JSON.parse(fs.readFileSync(path.join(ROOT, `content/lessons/algebra-1/lesson-01/pool-additions/${c}.en.json`), "utf8"))) {
    if (filter && !filter.test(it.id)) continue;
    console.log(`\n### ${it.id}  [t${it.tier} ${it.responseType}] kp=${it.kpIds.join("+")}${it.answerMode ? " answerMode=" + it.answerMode : ""}`);
    console.log(`  Q: ${it.prompt}`);
    if (it.options) for (const o of it.options) console.log(`     (${o.id}) ${o.text}`);
    console.log(`  A: ${JSON.stringify(it.correctAnswer)}`);
    for (const d of it.distractors || []) console.log(`  X ${JSON.stringify(d.response)} :: ${d.feedback}`);
    console.log(`  + ${it.feedback.correct}`);
  }
}
