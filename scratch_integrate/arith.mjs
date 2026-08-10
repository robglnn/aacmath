// INDEPENDENT arithmetic re-verification of every new pool item.
//
// Two engines, deliberately not the authors':
//  A. EQUATION SCANNER — every "A = B" / "A \approx B" claim that appears inside a $...$ math span
//     anywhere in any string of any new item (prompt, feedback, distractor feedback) is parsed and
//     both sides evaluated numerically. A mismatch is a live arithmetic error.
//  B. EVALUATION SOLVER — for every EVAL item, the expression and the variable values are lifted
//     out of the PROMPT (not the answer), the expression is evaluated from scratch, and the result
//     is compared with the authored correctAnswer.
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const LOC = ["en", "es", "pl"];
const CLUSTERS = ["var", "expr", "transBasic", "transMulDiv", "eval"];

const add = {};
for (const l of LOC) {
  add[l] = [];
  for (const c of CLUSTERS)
    for (const it of JSON.parse(fs.readFileSync(path.join(ROOT, `content/lessons/algebra-1/lesson-01/pool-additions/${c}.${l}.json`), "utf8")))
      add[l].push({ ...it, _cluster: c });
}

// ---------------------------------------------------------------------------------------------
// A tiny, total arithmetic evaluator. No eval(), no JS operator precedence surprises: a real
// recursive-descent parser over +,-,*,/ , unary minus, parentheses, and implicit multiplication.
// ---------------------------------------------------------------------------------------------
function tex2plain(s) {
  return String(s)
    .replace(/\\d?frac\{([^{}]*)\}\{([^{}]*)\}/g, (m, a, b) => `((${a})/(${b}))`)
    .replace(/\\tfrac\{([^{}]*)\}\{([^{}]*)\}/g, (m, a, b) => `((${a})/(${b}))`)
    .replace(/\\times|\\cdot|×|·/g, "*")
    .replace(/\\div|÷/g, "/")
    .replace(/[−‒–—]/g, "-")
    .replace(/\\left|\\right/g, "")
    .replace(/\\!|\\,|\\;|\\ /g, "")
    .replace(/\s+/g, "");
}

class Parser {
  constructor(s) { this.s = s; this.i = 0; }
  peek() { return this.s[this.i]; }
  expr() {
    let v = this.term();
    for (;;) {
      const c = this.peek();
      if (c === "+") { this.i++; v += this.term(); }
      else if (c === "-") { this.i++; v -= this.term(); }
      else return v;
    }
  }
  term() {
    let v = this.unary();
    for (;;) {
      const c = this.peek();
      if (c === "*") { this.i++; v *= this.unary(); }
      else if (c === "/") { this.i++; v /= this.unary(); }
      else if (c === "(") { v *= this.unary(); }            // implicit multiplication 3(4)
      else return v;
    }
  }
  unary() {
    if (this.peek() === "-") { this.i++; return -this.unary(); }
    if (this.peek() === "+") { this.i++; return this.unary(); }
    return this.atom();
  }
  atom() {
    if (this.peek() === "(") {
      this.i++;
      const v = this.expr();
      if (this.peek() !== ")") throw new Error("expected )");
      this.i++;
      // exponent right after a group
      return this.maybePow(v);
    }
    const m = /^\d+(\.\d+)?/.exec(this.s.slice(this.i));
    if (!m) throw new Error(`number expected at ${this.i} in ${this.s}`);
    this.i += m[0].length;
    return this.maybePow(Number(m[0]));
  }
  maybePow(v) {
    if (this.peek() === "^") {
      this.i++;
      let e;
      if (this.peek() === "{") { const j = this.s.indexOf("}", this.i); e = Number(this.s.slice(this.i + 1, j)); this.i = j + 1; }
      else { const m = /^-?\d+/.exec(this.s.slice(this.i)); e = Number(m[0]); this.i += m[0].length; }
      return Math.pow(v, e);
    }
    return v;
  }
}
function calc(s) {
  const p = new Parser(tex2plain(s));
  const v = p.expr();
  if (p.i !== p.s.length) throw new Error(`trailing "${p.s.slice(p.i)}" in ${p.s}`);
  return v;
}
const isNumericOnly = (s) => {
  const t = tex2plain(s);
  return t.length > 0 && /^[-+*/().\d^{}]+$/.test(t) && /\d/.test(t) && /[-+*/^]/.test(t);
};

// ---------------------------------------------------------------------------------------------
// ENGINE A — equation scanner
// ---------------------------------------------------------------------------------------------
const strings = (o, at, out = []) => {
  if (typeof o === "string") { out.push([at, o]); return out; }
  if (!o || typeof o !== "object") return out;
  for (const [k, v] of Object.entries(o)) strings(v, `${at}.${k}`, out);
  return out;
};

let claims = 0;
const errors = [];
const skipped = [];
const ASSIGN = /^\s*[a-zA-Z]\s*=\s*-?\d+(\.\d+)?\s*$/;
for (const l of LOC) for (const it of add[l]) {
  for (const [at, s] of strings(it, `${l}:${it.id}`)) {
    // Assignments stated ANYWHERE in this same string bind the letters in its other claims:
    // "If $n=2$, ... $13n=26$" is one argument, and 13*2=26 is the thing to re-derive.
    // Only spans that are NOTHING BUT a declaration bind. "$13n=26$" is a claim to check, not a
    // binding of n; letting it bind was the first false alarm this engine produced.
    const env = {};
    for (const mm of s.matchAll(/\$([^$]+)\$/g)) {
      for (const decl of mm[1].split(",")) {
        const a = /^\s*([a-zA-Z])\s*=\s*(-?\d+(?:\.\d+)?)\s*$/.exec(decl);
        if (a) env[a[1]] = Number(a[2]);
      }
    }

    for (const m of s.matchAll(/\$([^$]+)\$/g)) {
      const inner = m[1];
      if (ASSIGN.test(inner)) continue;                     // a value declaration; nothing to check
      if (/^[^=]*,\s*[a-zA-Z]\s*=\s*-?\d/.test(inner) && (inner.match(/=/g) || []).length === inner.split(",").length) continue;
      const parts = inner.split(/\\approx|=/).map((x) => x.trim()).filter(Boolean);
      if (parts.length < 2) continue;
      const subbed = parts.map((p) => {
        let e = explicitMul(tex2plain(p));
        for (const [k, v] of Object.entries(env)) e = e.split(k).join(`(${v})`);
        return e;
      });
      if (!subbed.every((p) => /^[-+*/().\d^]+$/.test(p) && /\d/.test(p))) { skipped.push(`${at}: ${inner}`); continue; }
      let vals;
      try { vals = subbed.map(calc); } catch (e) { skipped.push(`${at}: ${inner} (${e.message})`); continue; }
      claims++;
      const approx = /\\approx/.test(inner);
      for (let i = 1; i < vals.length; i++) {
        const ok = Math.abs(vals[i] - vals[0]) < (approx ? 0.02 : 1e-9);
        if (!ok) errors.push(`${at}: CLAIM "${inner}"${Object.keys(env).length ? ` with ${JSON.stringify(env)}` : ""} -> ${parts.map((p, k) => `${p} = ${vals[k]}`).join("  vs  ")}`);
      }
    }
  }
}

console.log(`ENGINE A (equation scanner): ${claims} numeric equality claims evaluated`);
console.log(`  mismatches: ${errors.length}`);
for (const e of errors) console.log("   X " + e);
if (process.env.VERBOSE) for (const s of skipped) console.log("   ~ skipped " + s);

// ---------------------------------------------------------------------------------------------
// ENGINE B — evaluation solver for EVAL items
// Lift "expr" and "var = value" pairs out of the PROMPT, evaluate independently.
// ---------------------------------------------------------------------------------------------
// Make EVERY juxtaposition explicit BEFORE substituting, so "4n" becomes 4*n and never 46.
function explicitMul(s) {
  let prev;
  do {
    prev = s;
    s = s
      .replace(/(\d|\)|[a-zA-Z])\s*\(/g, "$1*(")     // 3( , )( , x(
      .replace(/\)\s*(\d|[a-zA-Z])/g, ")*$1")        // )3 , )x
      .replace(/(\d)\s*([a-zA-Z])/g, "$1*$2")        // 4n
      .replace(/([a-zA-Z])\s*(\d)/g, "$1*$2")        // n4
      .replace(/([a-zA-Z])\s*([a-zA-Z])/g, "$1*$2"); // xy
  } while (s !== prev);
  return s.replace(/\*\*/g, "*").replace(/([a-zA-Z])\*\^/g, "$1^");
}

function substitute(exprTex, env) {
  let s = explicitMul(tex2plain(exprTex));
  for (const [k, v] of Object.entries(env)) {
    const rep = `(${v})`;
    s = s.split(k).join(rep);
  }
  return s;
}

function fixJuxt(s) { return s; }

let evalChecked = 0;
const evalErrors = [];
const evalManual = [];
for (const it of add.en) {
  if (!it.id.startsWith("i-eval-")) continue;
  const p = it.prompt;
  // pattern: Evaluate $EXPR$ when $x = 5$ [and $y = -3$]
  const mathSpans = [...p.matchAll(/\$([^$]+)\$/g)].map((m) => m[1]);
  const env = {};
  const assigns = [];
  for (const sp of mathSpans) {
    for (const a of sp.matchAll(/([a-zA-Z])\s*=\s*(-?\d+(?:\.\d+)?)/g)) { env[a[1]] = Number(a[2]); assigns.push(a[0]); }
  }
  const exprCands = mathSpans.filter((sp) => !/=/.test(sp) && /[a-zA-Z]/.test(sp) && !/^\s*[a-zA-Z]\s*$/.test(sp));
  if (!Object.keys(env).length || !exprCands.length) { evalManual.push(it.id); continue; }
  const expr = exprCands[0];
  const vars = new Set([...expr.matchAll(/[a-zA-Z]/g)].map((m) => m[0]));
  if (![...vars].every((v) => v in env)) { evalManual.push(it.id); continue; }
  let val;
  try { val = calc(fixJuxt(substitute(expr, env))); } catch (e) { evalManual.push(it.id + " (parse:" + e.message + ")"); continue; }
  evalChecked++;
  let accepted;
  if (it.responseType === "multiple_choice") {
    const opt = (it.options || []).find((o) => String(o.id) === String(it.correctAnswer));
    accepted = opt ? [String(opt.text)] : [];
  } else {
    accepted = (Array.isArray(it.correctAnswer) ? it.correctAnswer : [it.correctAnswer]).map(String);
  }
  // Every accepted spelling must DENOTE the value — including substitution items whose answer is an
  // unevaluated arithmetic string like "6+4(6)".
  const numeric = accepted.map((a) => { try { return calc(explicitMul(a)); } catch { return NaN; } });
  const hit = numeric.some((n) => Math.abs(n - val) < 1e-9);
  const line = `${it.id}: ${expr} with ${JSON.stringify(env)} -> ${val}   authored=${JSON.stringify(it.correctAnswer)}${it.responseType === "multiple_choice" ? ` (option ${it.correctAnswer} = ${JSON.stringify(accepted[0])})` : ""}`;
  if (!hit && numeric.every(Number.isNaN)) evalManual.push(it.id + " (non-numeric answer)");
  else if (!hit) evalErrors.push(line);
  else if (process.env.VERBOSE) console.log("   ok " + line);
  // every accepted spelling must denote the SAME number
  for (let k = 0; k < accepted.length; k++) {
    if (!Number.isNaN(numeric[k]) && Math.abs(numeric[k] - val) > 1e-9)
      evalErrors.push(`${it.id}: accepted spelling ${JSON.stringify(accepted[k])} = ${numeric[k]} != true value ${val}`);
  }
  // distractors must NOT equal the true value
  for (const d of it.distractors || []) {
    if (typeof d.response !== "string" && typeof d.response !== "number") continue;
    let dv;
    try { dv = calc(String(d.response)); } catch { continue; }
    if (Math.abs(dv - val) < 1e-9) evalErrors.push(`${it.id}: DISTRACTOR ${JSON.stringify(d.response)} equals the CORRECT value ${val}`);
  }
}
console.log(`\nENGINE B (independent evaluation): ${evalChecked} EVAL items solved from the prompt`);
console.log(`  mismatches: ${evalErrors.length}`);
for (const e of evalErrors) console.log("   X " + e);
console.log(`  needs manual reading (${evalManual.length}): ${evalManual.join(", ")}`);

process.exit(errors.length + evalErrors.length ? 1 : 0);
