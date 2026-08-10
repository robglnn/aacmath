// Guards the authored lesson text against the failure mode that put an UNANSWERABLE item into the
// live 90-item mastery gate.
//
// `i-trans-multistep-4` (EN) read "...receives a flat $3 bonus from a sponsor. If $n$ is the total
// amount raised...". KaTeX auto-render pairs `$` delimiters left to right, so it took `$3 bonus
// from a sponsor. If $` as one math span and rendered
//     "a flat 3bonusfromasponsor.Ifn$ is the total amount raised"
// — prose typeset as an expression, a dangling delimiter, and MathML that reads as gibberish to a
// screen reader. The item was still scored. The Spanish and Polish translators had already avoided
// it by naming the currency in words ("3 dólares", "3 złotych"); only the English kept the symbol.
//
// Two checks, because either alone misses the case: an ODD count of `$` in a string is always
// broken, and an EVEN count can still be broken when a span swallows prose.
//
// Run: node game/scratch/content_text.mjs
import fs from "node:fs";
import crypto from "node:crypto";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..", "..");
const LOCALES = ["en", "es", "pl"];
const problems = [];
let strings = 0;
let spans = 0;

// Words that legitimately appear inside math via \text{} are exempt; everything else that looks
// like a sentence inside a math span is a mis-paired delimiter.
const PROSE = /\s[\p{L}]{3,}\s/u;

for (const loc of LOCALES) {
  const file = path.join(ROOT, "content", "lessons", "algebra-1", "lesson-01", `${loc}.json`);
  const data = JSON.parse(fs.readFileSync(file, "utf8"));

  const walk = (node, at) => {
    if (node == null) return;
    if (typeof node === "string") {
      strings += 1;
      const count = (node.match(/\$/g) || []).length;
      if (count % 2 === 1) {
        problems.push(`${loc} ${at}: ODD number of '$' (${count}) — KaTeX will pair them wrongly\n      ${node.slice(0, 160)}`);
        return;
      }
      const parts = node.split("$");
      // Odd indices are the math spans.
      for (let i = 1; i < parts.length; i += 2) {
        spans += 1;
        const span = parts[i];
        if (span.includes("\\text") || span.includes("\\mbox")) continue;
        if (PROSE.test(span) || /\.\s/.test(span)) {
          problems.push(`${loc} ${at}: math span contains prose — delimiters are mis-paired\n      $${span.slice(0, 140)}$`);
        }
      }
      return;
    }
    if (typeof node !== "object") return;
    for (const [k, v] of Object.entries(node)) walk(v, `${at}.${k}`);
  };

  walk(data, loc);
}

// The lesson exists as TWO files per locale: content/lessons/... is where it is authored, and
// docs/data/... is the copy GitHub Pages actually serves and the in-world terminal iframes. Nothing
// in the build enforces that they agree — build-player-data.mjs even reads docs/data/en.json as its
// lesson input, so an edit made only to the authoring copy is invisible to every check AND to
// every player. Fixing a broken item in content/ and shipping the broken one is a single `cp` away,
// so the identity is asserted here the same way the standards map's is: by hash.
const sha = (p) => crypto.createHash("sha256").update(fs.readFileSync(p)).digest("hex").slice(0, 16);
for (const loc of LOCALES) {
  const authored = path.join(ROOT, "content", "lessons", "algebra-1", "lesson-01", `${loc}.json`);
  const served = path.join(ROOT, "docs", "data", `${loc}.json`);
  const a = sha(authored);
  const b = sha(served);
  if (a !== b) {
    problems.push(
      `${loc}: authoring copy and served copy have DRIFTED (content/… ${a} vs docs/data/… ${b}). ` +
        `The player serves docs/data — an edit to content/ alone changes nothing a student sees.`
    );
  }
}

console.log(`strings scanned: ${strings}  ·  math spans: ${spans}  ·  locales: ${LOCALES.join("/")}`);
if (problems.length) {
  console.log(problems.map((p) => " - " + p).join("\n"));
  console.log(`\nCONTENT TEXT: FAIL (${problems.length})`);
  process.exit(1);
}
console.log("\nCONTENT TEXT: PASS");
