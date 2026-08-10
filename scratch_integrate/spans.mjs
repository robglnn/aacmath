import fs from "node:fs";
import path from "node:path";
const ROOT = path.resolve(import.meta.dirname, "..");
const CL = ["var", "expr", "transBasic", "transMulDiv", "eval"];
const loc = process.argv[2] || "en";
let spans = 0;
const eqs = [];
for (const c of CL)
  for (const it of JSON.parse(fs.readFileSync(path.join(ROOT, `content/lessons/algebra-1/lesson-01/pool-additions/${c}.${loc}.json`), "utf8"))) {
    const walk = (o, at) => {
      if (typeof o === "string") {
        for (const m of o.matchAll(/\$([^$]+)\$/g)) { spans++; if (/=|\\approx/.test(m[1])) eqs.push(`${it.id} ${at} :: ${m[1]}`); }
        return;
      }
      if (!o || typeof o !== "object") return;
      for (const [k, v] of Object.entries(o)) walk(v, at ? `${at}.${k}` : k);
    };
    walk(it, "");
  }
console.log(`total math spans (${loc}): ${spans}   containing = or \\approx: ${eqs.length}`);
console.log(eqs.join("\n"));
