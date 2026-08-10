// Renders EVERY math span of every NEW pool item through the SHIPPED KaTeX build, with
// throwOnError:true so nothing is swallowed into silent red text the way the player's
// throwOnError:false auto-render would. This is the check all five authors reported they could not
// run (KaTeX loads from a CDN and is not installed locally); it is runnable headlessly after all.
//
// It also renders the classification KEYS, which the player interpolates as `$${label}$` — a bucket
// label that is not valid maths would break the item's whole UI, not just its prompt.
import { chromium } from "playwright";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..", "..");
const root = path.join(ROOT, "docs");
const port = 4843;
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json" };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]);
  if (p.endsWith("/")) p += "index.html";
  const file = path.join(root, p);
  if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); return res.end("nf"); }
  res.writeHead(200, { "Content-Type": types[path.extname(file)] || "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(port, r));

// Collect every math span the new items contain, tagged with where it came from.
const CL = ["var", "expr", "transBasic", "transMulDiv", "eval"];
const spans = [];
for (const loc of ["en", "es", "pl"]) {
  for (const c of CL) {
    for (const it of JSON.parse(fs.readFileSync(path.join(ROOT, `content/lessons/algebra-1/lesson-01/pool-additions/${c}.${loc}.json`), "utf8"))) {
      const walk = (o, at) => {
        if (typeof o === "string") {
          for (const m of o.matchAll(/\$([^$]+)\$/g)) spans.push({ at: `${loc}:${it.id}.${at}`, tex: m[1] });
          return;
        }
        if (!o || typeof o !== "object") return;
        for (const [k, v] of Object.entries(o)) walk(v, at ? `${at}.${k}` : k);
      };
      walk(it, "");
      if (it.responseType === "classification") {
        for (const key of Object.keys(it.correctAnswer)) spans.push({ at: `${loc}:${it.id}.classifyKey`, tex: key });
      }
    }
  }
}

const b = await chromium.launch();
const pg = await b.newPage();
await pg.goto(`http://127.0.0.1:${port}/index.html?embed=1&locale=en`);
await pg.waitForFunction(() => typeof window.katex === "object", null, { timeout: 20000 });
const version = await pg.evaluate(() => window.katex.version);

const bad = await pg.evaluate((list) => {
  const out = [];
  for (const s of list) {
    try {
      window.katex.renderToString(s.tex, { throwOnError: true, displayMode: false });
    } catch (e) {
      out.push({ at: s.at, tex: s.tex, err: String(e.message || e).slice(0, 160) });
    }
  }
  return out;
}, spans);

await b.close();
server.close();
console.log(`KaTeX ${version}: rendered ${spans.length} math spans from the new items (en/es/pl)`);
console.log(`spans KaTeX refused: ${bad.length}`);
for (const x of bad) console.log(`  X ${x.at}  ${JSON.stringify(x.tex)}\n      ${x.err}`);
console.log(bad.length ? "\nKATEX: FAIL" : "\nKATEX: PASS");
process.exit(bad.length ? 1 : 0);
