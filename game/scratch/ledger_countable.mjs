// Adversarial check on ledger.js's countability whitelist.
//
// The defect this exists to catch: `isCountable` used to blacklist exactly one status
// (NEEDS_VERIFICATION), so any status nobody had thought about counted by default. The dataset
// carries STALE_PENDING_REVISION on std_wa_hsaced1 — WA's ONLY course-grain row — so WA reported
// "100% of the WA Algebra I Charter fully evidenced" off a code literally named "HSA-CED.A.1
// (expected)". The check below is deliberately run in the STRONGEST student state (every KP
// MASTERED), because that is the only state in which an over-claim can appear at all: with nothing
// mastered every clause reads MISSING and the bug is invisible. Testing the arrangement in which
// the bug cannot appear is exactly how this one shipped.
//
// Run: node game/scratch/ledger_countable.mjs
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { pathToFileURL } from "node:url";

const ROOT = path.resolve(import.meta.dirname, "..", "..");

// docs/js/*.js are ES modules served straight to the browser, but the repo has no root
// package.json, so node would parse a bare .js import as CommonJS. Import a byte-identical temp
// copy under a .mjs name — the module under test is unmodified.
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "ledgercheck-"));
const copy = path.join(tmp, "ledger.mjs");
fs.copyFileSync(path.join(ROOT, "docs", "js", "ledger.js"), copy);
const L = await import(pathToFileURL(copy).href);

const map = JSON.parse(fs.readFileSync(path.join(ROOT, "docs", "data", "standards-map.json"), "utf8"));

const ALLOWED = new Set(["VERIFIED_PRIMARY", "VERIFIED_SECONDARY"]);
const statuses = [...new Set(map.standardTags.map((t) => t.verificationStatus))].sort();

// Strongest possible student: every knowledge point in the dataset fully MASTERED.
const allKpIds = [...new Set(map.knowledgePointStandardMappings.map((m) => m.knowledgePointId))];
const mastered = (id) => (allKpIds.includes(id) ? { status: "MASTERED", fillPercent: 100 } : null);
// And the state one step below it, where acquisition passed but retention has not.
const acquired = (id) => (allKpIds.includes(id) ? { status: "ACQUIRED", fillPercent: 90 } : null);

const failures = [];
const rows = [];

for (const j of L.JURISDICTIONS) {
  for (const [label, view] of [["MASTERED", mastered], ["ACQUIRED", acquired]]) {
    const led = L.buildLedger(map, j, view);
    const tot = led.totals;

    for (const c of [...led.charter, ...led.prerequisiteRecap]) {
      if (!ALLOWED.has(c.tag.verificationStatus)) {
        failures.push(`${j}/${label}: counted clause ${c.tag.id} has status ${c.tag.verificationStatus}`);
      }
    }
    for (const c of led.unverified) {
      if (c.claimedStatus !== null) {
        failures.push(`${j}/${label}: excluded clause ${c.tag.id} still claims ${c.claimedStatus}`);
      }
      if (!c.withheldReason) failures.push(`${j}/${label}: excluded clause ${c.tag.id} has no withheldReason`);
    }
    // The headline is only rendered when totals.counted > 0 (slate.js:481). A jurisdiction whose
    // whole denominator was excluded must withhold, not print a number.
    if (tot.counted === 0 && tot.pct !== 0) {
      failures.push(`${j}/${label}: counted=0 but pct=${tot.pct}`);
    }
    if (label === "MASTERED") {
      rows.push(
        `${j.padEnd(5)} counted=${String(tot.counted).padStart(2)} full=${String(tot.fully).padStart(2)} ` +
          `pct=${tot.counted ? tot.pct + "%" : "WITHHELD"} excluded=${tot.excludedUnverified} ` +
          `prereq=${tot.prerequisiteRows}`
      );
    }
  }
}

// The specific row that produced the false 100%.
const wa = L.buildLedger(map, "WA", mastered);
const stale = map.standardTags.find((t) => t.verificationStatus === "STALE_PENDING_REVISION");
const staleCounted = [...wa.charter, ...wa.prerequisiteRecap].some((c) => c.tag.id === stale.id);
if (staleCounted) failures.push(`REGRESSION: ${stale.id} (${stale.code}) is back in a counted set`);
if (wa.totals.counted !== 0) failures.push(`WA counted=${wa.totals.counted}, expected 0 (all four codes unconfirmed)`);

console.log("statuses in dataset:", statuses.join(", "));
console.log("countable whitelist:", [...ALLOWED].join(", "));
console.log(rows.join("\n"));
console.log(
  `\nWA: counted=${wa.totals.counted} excluded=${wa.totals.excludedUnverified} ` +
    `headline=${wa.totals.counted ? wa.totals.pct + "%" : "WITHHELD"} · ${stale.code} routed to: ` +
    (wa.unverified.some((c) => c.tag.id === stale.id) ? "unverified panel, claimedStatus=null" : "?!")
);

fs.rmSync(tmp, { recursive: true, force: true });

if (failures.length) {
  console.log("\nLEDGER COUNTABLE: FAIL\n" + failures.map((f) => " - " + f).join("\n"));
  process.exit(1);
}
console.log("\nLEDGER COUNTABLE: PASS");
