// Every number a locale states must be the SAME number the other locales state. Currency names and
// nouns may localize; the mathematics may not. Compares the multiset of numeric literals per item.
import fs from "node:fs";
import path from "node:path";
const ROOT = path.resolve(import.meta.dirname, "..");
const CL = ["var", "expr", "transBasic", "transMulDiv", "eval"];
const LOC = ["en", "es", "pl"];
const load = (c, l) => JSON.parse(fs.readFileSync(path.join(ROOT, `content/lessons/algebra-1/lesson-01/pool-additions/${c}.${l}.json`), "utf8"));

const nums = (o, out = []) => {
  if (typeof o === "string") {
    // "1,25" (es/pl decimal comma) is folded to "1.25" so a legitimate locale convention is not
    // reported as a different number.
    const s = o.replace(/(\d),(\d)/g, "$1.$2");
    for (const m of s.matchAll(/-?\d+(?:\.\d+)?/g)) out.push(m[0].replace(/^(-?)0+(\d)/, "$1$2"));
    return out;
  }
  if (!o || typeof o !== "object") return out;
  for (const v of Object.values(o)) nums(v, out);
  return out;
};

let bad = 0, checked = 0;
for (const c of CL) {
  const en = load(c, "en");
  for (const l of ["es", "pl"]) {
    const other = load(c, l);
    for (let i = 0; i < en.length; i++) {
      const a = nums(en[i]).sort(), b = nums(other[i]).sort();
      checked++;
      if (a.join("|") !== b.join("|")) {
        bad++;
        const only = (x, y) => { const c2 = [...y]; return x.filter((v) => { const k = c2.indexOf(v); if (k < 0) return true; c2.splice(k, 1); return false; }); };
        console.log(`DIFF ${en[i].id} en/${l}:  only-en=[${only(a, b)}]  only-${l}=[${only(b, a)}]`);
      }
    }
  }
}
console.log(`\nitem-pairs compared: ${checked}   numeric-literal mismatches: ${bad}`);
