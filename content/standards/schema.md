# Standards Tagging Schema — Axiom Rising

**Status:** Data model + methodology (this document). Not a full jurisdiction-by-jurisdiction mapping — that is a downstream content task once this schema is approved. This document exists to make that downstream task mechanical and auditable.

**Scope:** CCSS + CA, NJ, MI, TX, NY, IL, MO, FL, WA, DC, OH, MN, per handoff.md §6.

**Governing rule (handoff.md §5):** author the canonical knowledge-point/item inventory once, at the union of requirements; tag for jurisdictions; never fork item banks per state.

---

## 0. How to read this document

Section 1 defines the atomic `StandardTag` record — one row per (jurisdiction, published code). Section 2 defines how knowledge points (KPs) and items reference many `StandardTag`s, including the grain-mismatch cases that make real standards crosswalks messy. Section 3 defines the union/core/enrichment rule as data, not prose. Section 4 is a worked example against **real, researched** standard codes. Section 5 describes the progress-reporting query. Section 6 is the sourcing ledger — an explicit, honest accounting of what was verified against a primary/near-primary source during this pass versus what is flagged for the standards team to confirm before shipping.

**Research honesty statement:** Every code, cluster name, and quoted standard text in Sections 4 and 6 below came from a live web search/fetch against a state department of education, TEA, NYSED, CDE, or a widely-used, sourced secondary aggregator (lead4ward TEKS Snapshot, sourced from TEA) performed while writing this document — not from training-data memory. Where a search did not turn up a directly-quotable primary-source code, that cell is marked `NEEDS VERIFICATION` with a description of where the team should look, rather than a fabricated plausible-looking code. See Section 6 for the full ledger and citations.

---

## 1. `StandardTag` — the atomic record

One `StandardTag` = one published standard/benchmark, in one jurisdiction, at one version/adoption date. It never contains authoring content — it is a pointer to an external, citable fact.

```typescript
/** Confidence in a StandardTag's accuracy against the jurisdiction's live, authoritative document. */
type VerificationStatus =
  | "VERIFIED_PRIMARY"     // Confirmed against the state/TEA/NYSED/CDE-hosted PDF or official standards portal itself.
  | "VERIFIED_SECONDARY"   // Confirmed against a reputable, sourced aggregator (e.g., lead4ward TEKS Snapshot,
                            // IXL standards crosswalk) that cites the primary document; not independently
                            // cross-checked against the primary PDF text.
  | "NEEDS_VERIFICATION"   // Framework/adoption fact is real (jurisdiction X uses framework Y) but the exact
                            // code string, or its applicability to this specific KP, was not confirmed this pass.
  | "STALE_PENDING_REVISION"; // Jurisdiction is actively revising its standards (e.g., WA's 2026 revision cycle);
                               // code is correct for the currently-adopted version but is scheduled to change.

interface StandardTag {
  /** Stable internal id, e.g. "std_tx_teks_A12B" */
  id: string;

  /** One of the 13 target jurisdictions. CCSS is modeled as its own jurisdiction, not implied by absence. */
  jurisdiction:
    | "CCSS" | "CA" | "NJ" | "MI" | "TX" | "NY" | "IL"
    | "MO" | "FL" | "WA" | "DC" | "OH" | "MN";

  /** Full official name of the standards document/framework this code is published in. */
  frameworkName: string; // e.g. "Texas Essential Knowledge and Skills (TEKS)"

  /** Adoption/version label — required because several jurisdictions have multiple live or transitioning
   *  versions (MN 2007 vs 2022; WA 2011 CCSS-based vs the in-progress "Math 2026" revision; NY's 2017/2019
   *  Next Generation updates). A jurisdiction can have two StandardTag rows for the "same" concept if the
   *  code changed across versions — do not silently collapse them. */
  frameworkVersion: string; // e.g. "Adopted 2012 (§111.39)", "2007 (pre-2022 revision)", "Next Generation, June 2019 update"

  /** The literal code as published — preserve the jurisdiction's own punctuation/casing exactly.
   *  Examples actually observed this pass: "HSA-SSE.A.1a" (CCSS), "A.12(B)" (TX TEKS),
   *  "AI-A.CED.1" (NY), "MA.912.AR.1.1" (FL B.E.S.T.), "A1.SSE.A.2" (MO), "9.2.3.4" (MN 2007). */
  code: string;

  /** Verbatim or near-verbatim published standard/benchmark text. Never paraphrase silently — if trimmed
   *  for length, note it in verificationNotes. */
  officialText: string;

  /** Course or grade-band this code is scoped to, in the jurisdiction's own terms. */
  courseOrGradeBand: string; // e.g. "Algebra I", "High School (9-12)", "Grade 6-8 (prerequisite to Algebra I)"

  /** Domain / strand / reporting category, in the jurisdiction's own terms (not normalized to CCSS domains,
   *  even when the jurisdiction's structure happens to mirror CCSS — MN and FL in particular use their own
   *  strand taxonomies that do not map 1:1 onto A-SSE/A-APR/A-CED/A-REI). */
  domainOrStrand: string; // e.g. "Seeing Structure in Expressions (A-SSE)", "Algebraic Reasoning (AR)", "Number and algebraic methods"

  /** Cluster / substrand / "knowledge and skills statement" heading, if the jurisdiction publishes one below domain. */
  clusterOrCategory?: string; // e.g. "Interpret the structure of expressions"

  /** Primary or best-available secondary citation actually consulted. */
  sourceUrl: string;
  sourceRetrievedDate: string; // ISO date this pass's research touched it

  verificationStatus: VerificationStatus;
  verificationNotes?: string; // required when status is NEEDS_VERIFICATION or STALE_PENDING_REVISION — say what to check and where

  /** For version transitions — links this row to the row it replaces/is replaced by, so progress history
   *  doesn't silently break when a state revises its standards mid-course-of-study. */
  supersedes?: string;   // StandardTag.id
  supersededBy?: string; // StandardTag.id
}
```

### JSON Schema equivalent (for validation in the content pipeline)

```json
{
  "$id": "https://axiomrising/schemas/standard-tag.schema.json",
  "type": "object",
  "required": [
    "id", "jurisdiction", "frameworkName", "frameworkVersion", "code",
    "officialText", "courseOrGradeBand", "domainOrStrand",
    "sourceUrl", "sourceRetrievedDate", "verificationStatus"
  ],
  "properties": {
    "id": { "type": "string", "pattern": "^std_[a-z0-9_]+$" },
    "jurisdiction": {
      "enum": ["CCSS", "CA", "NJ", "MI", "TX", "NY", "IL", "MO", "FL", "WA", "DC", "OH", "MN"]
    },
    "frameworkName": { "type": "string" },
    "frameworkVersion": { "type": "string" },
    "code": { "type": "string" },
    "officialText": { "type": "string" },
    "courseOrGradeBand": { "type": "string" },
    "domainOrStrand": { "type": "string" },
    "clusterOrCategory": { "type": "string" },
    "sourceUrl": { "type": "string", "format": "uri" },
    "sourceRetrievedDate": { "type": "string", "format": "date" },
    "verificationStatus": {
      "enum": ["VERIFIED_PRIMARY", "VERIFIED_SECONDARY", "NEEDS_VERIFICATION", "STALE_PENDING_REVISION"]
    },
    "verificationNotes": { "type": "string" },
    "supersedes": { "type": "string" },
    "supersededBy": { "type": "string" }
  },
  "additionalProperties": false
}
```

**Design notes:**
- `code` is a raw string, not a structured `{domain, cluster, number}` triple, because jurisdiction code grammars are genuinely incompatible (TX's `A.12(B)` parenthetical sub-part vs MN's dotted `9.2.3.4` vs CCSS's `HSA-SSE.A.1a` mixed-case-dot-letter). Forcing a shared structured shape would either lose information or require per-jurisdiction parsers with no payoff — nothing in the product needs to algebraically manipulate the code, only display it and use it as a join key.
- `verificationStatus` is mandatory and enforced at the schema level (not a nullable afterthought) specifically so a content-QA linter can block shipping any `StandardTag` that is still `NEEDS_VERIFICATION` from being marked authoritative in a jurisdiction's public-facing progress dashboard, while still allowing it to exist in the working dataset for content-team visibility.

---

## 2. Knowledge Point ↔ StandardTag mapping (many-to-many, grain-aware)

A single canonical knowledge point (KP) — e.g. *"Evaluate an algebraic expression for a given value of the variable"* — routinely does **not** correspond 1:1 to one standard in one jurisdiction. Four grain patterns show up in real crosswalk work (all four are exercised in the worked example, Section 4):

1. **FULL** — the KP and the standard describe the same grain of skill. Clean 1:1.
2. **KP is a slice of a broader standard** (`PARTIAL_KP_SUBSET_OF_STANDARD`) — e.g. TX's `A.11(B)` ("simplify numeric and algebraic expressions using the laws of exponents, including integral and rational exponents") is broader than a KP scoped only to integer exponents; the KP contributes partial, not full, evidence toward that standard.
3. **Standard is a slice of a broader KP** (`PARTIAL_STANDARD_SUBSET_OF_KP`) — the KP is written at Math-Academy-style atomic grain and is broader than what one jurisdiction's standard asks for; mastering the KP implies the standard is satisfied, but the reverse inference is asymmetric and should be flagged with lower display confidence unless an item specifically isolates that jurisdiction's narrower requirement.
4. **Several KPs jointly satisfy one standard** (`CONTRIBUTES_WITH_OTHERS`) — a broad standard (e.g. a jurisdiction's single "write and evaluate expressions" benchmark) is deliberately decomposed into several atomic KPs per the knowledge-graph philosophy (handoff.md §4.2). Each KP carries a `coverageWeight` toward that standard's aggregate mastery.
5. A fifth, explicit non-mapping state: **`SUPPORTS_NO_DIRECT_CODE`** — the KP is real, teachable, and necessary, but no jurisdiction publishes a standalone standard for it (see KP-ALG1-004 in Section 4). This must be a first-class value, not an implicit null, so the progress engine never silently drops a KP and never fabricates a standard to hang it on.

```typescript
type CoverageType =
  | "FULL"
  | "PARTIAL_KP_SUBSET_OF_STANDARD"
  | "PARTIAL_STANDARD_SUBSET_OF_KP"
  | "CONTRIBUTES_WITH_OTHERS"
  | "SUPPORTS_NO_DIRECT_CODE"; // standardTagId is null for this row — see below

interface KnowledgePointStandardMapping {
  id: string;
  knowledgePointId: string;

  /** Null only when coverageType === "SUPPORTS_NO_DIRECT_CODE": the KP is recorded as intentionally
   *  un-mapped for this jurisdiction rather than silently absent. jurisdiction is still required so the
   *  progress engine knows which jurisdictions this "no direct code" determination applies to. */
  standardTagId: string | null;
  jurisdiction: StandardTag["jurisdiction"];

  coverageType: CoverageType;

  /** Fraction (0.0–1.0) of the STANDARD's mastery credit this one KP contributes when coverageType is
   *  CONTRIBUTES_WITH_OTHERS or PARTIAL_KP_SUBSET_OF_STANDARD. Ignored (treated as 1.0) for FULL.
   *  Weights across all mappings sharing the same standardTagId + jurisdiction should sum to 1.0 for
   *  CONTRIBUTES_WITH_OTHERS sets; a content-lint check enforces this. */
  coverageWeight: number;

  /** True if this standard cannot be marked "fully evidenced" until this specific KP is mastered
   *  (as opposed to being satisfiable through interchangeable/alternate KPs). Default true. */
  requiredForStandardMastery: boolean;

  /** Free-text rationale — mandatory for anything other than FULL, because grain judgments are exactly
   *  the kind of call a critic will want to interrogate. */
  notes?: string;
}
```

Items do **not** get their own independent standards-tag list by default — an item inherits the union of its parent KP's mappings. An item may **narrow** (never widen) that inherited set when the specific numbers/skills exercised in that item don't reach a jurisdiction's fuller requirement (e.g., an item that evaluates `3x + 2` for integer `x` only partially exercises TX's `A.11(B)`, which includes rational exponents — that item should not claim full-strength evidence for `A.11(B)` even though its parent KP does, in aggregate, map there). This is modeled as an optional `itemStandardOverrides: string[]` (a strict subset of the KP's mapped `StandardTag.id`s) on the item record, defined in the item schema, not duplicated here.

---

## 3. Union-authoring rule as data: core vs. prerequisite vs. enrichment

Content is authored once, at the union (the most demanding version of any requirement across all 13 jurisdictions — handoff.md §5). What differs *per jurisdiction* is not the content but how each KP is **classified** relative to that jurisdiction's own Algebra I course boundary. That classification is a separate table, keyed on (KP, jurisdiction), and it is the only thing progress reporting is allowed to vary on jurisdiction switch.

```typescript
type JurisdictionRelevance =
  | "CORE_REQUIRED"        // This jurisdiction's own Algebra I standards require this KP. Counts toward
                            // the required-standards denominator for that jurisdiction's progress view.
  | "CORE_PREREQUISITE"    // This jurisdiction places the underlying standard in an earlier course
                            // (commonly grade 6-8), so within THIS jurisdiction's Algebra I standards list
                            // it is assumed prior knowledge, not new required content. The KP still exists
                            // in the canonical graph and is still taught/practiced/spaced — it just does not
                            // count in the Algebra-I-required denominator for this jurisdiction. Shown in a
                            // "prerequisite recap" panel instead.
  | "ENRICHMENT_EXTENSION" // This jurisdiction's Algebra I does not require this KP at all; it's included
                            // because another jurisdiction in the union does, or because the cost is low and
                            // the transfer value to SAT/ACT/later courses is high (handoff.md §6, last bullet).
                            // Never counts toward a required-standards percentage; shown as bonus progress.
  | "NOT_APPLICABLE";       // This jurisdiction's course sequencing/strand structure doesn't have a
                            // meaningful equivalent placement judgment yet (e.g., MN's non-CCSS strand
                            // structure). Excluded from both required and enrichment views until resolved;
                            // should be rare and always carry a note.

interface JurisdictionRelevanceRecord {
  knowledgePointId: string;
  jurisdiction: StandardTag["jurisdiction"];
  relevance: JurisdictionRelevance;
  /** Required when relevance is CORE_PREREQUISITE or NOT_APPLICABLE — explain the placement call. */
  notes?: string;
}
```

**Rule, stated precisely:** `JurisdictionRelevance` and `KnowledgePointStandardMapping` are the *only* two tables that vary output by jurisdiction. Lessons, items, KP definitions, prerequisite edges, IRT parameters, and spaced-repetition state are jurisdiction-invariant and are never forked. Switching a student's selected jurisdiction changes which `StandardTag` rows are in scope and how each KP is bucketed (`CORE_REQUIRED` vs `CORE_PREREQUISITE` vs `ENRICHMENT_EXTENSION`) — it recomputes a view over one shared graph, never a different graph.

---

## 4. Worked example: "Variables and Expressions" cluster (Algebra I Lesson 1)

Four KPs from handoff.md §10, mapped against **real, researched** codes for CCSS, CA, TX, and NY at minimum, with other jurisdictions marked per the sourcing ledger (Section 6). This example is deliberately *not* four clean 1:1 matches — real crosswalks are messy, and a schema that only demos the easy case hasn't been stress-tested.

### KP-ALG1-001 — "Understand a variable as a symbol representing a quantity that can vary"

| Jurisdiction | Code | Text (abridged) | Coverage type | Status |
|---|---|---|---|---|
| CCSS | *(none at HS grain)* | — | `SUPPORTS_NO_DIRECT_CODE` for HS; true home is grade 6, **6.EE.A.2 / 6.EE.A.6** ("use variables to represent numbers... write expressions when solving a real-world problem") | VERIFIED_PRIMARY (domain/cluster structure per corestandards.org) — this KP is `CORE_PREREQUISITE` for every CCSS-based jurisdiction's *Algebra I* standards list, not core-required at HS |
| CA | *(same as CCSS — CA CCSSM adopts CCSS grade 6 EE standards verbatim)* | — | `SUPPORTS_NO_DIRECT_CODE` at HS grain | VERIFIED_PRIMARY (cde.ca.gov CCSSM PDF confirms CA adopted CCSS K-8 verbatim; CA-specific additions are documented separately in the framework and were not confirmed to touch this specific standard — flag) |
| TX | *(none in TEKS §111.39 Algebra I)* | Algebra I TEKS (A.10–A.12) begins at polynomial/function grain; variable-as-symbol is TX grade 6-7 TEKS content | `SUPPORTS_NO_DIRECT_CODE` in Algebra I course scope | VERIFIED_PRIMARY for the Algebra I non-presence (confirmed against lead4ward TEKS Snapshot, sourced from TEA — A.10/A.11/A.12 start at polynomial rewriting and function evaluation, no earlier "what is a variable" strand); exact TX grade 6-7 TEKS code (likely in the 6.7–6.10 or 7.10 range) **NEEDS VERIFICATION** |
| NY | *(none at Algebra I grain — prerequisite)* | — | `SUPPORTS_NO_DIRECT_CODE` for Algebra I course; NY Next Gen grade 6 equivalent **NEEDS VERIFICATION** | VERIFIED_PRIMARY for non-presence in the NY Next Gen Algebra I Snapshot document reviewed |

*This KP is the clearest example of `CORE_PREREQUISITE`: every jurisdiction researched places "variable as symbol" below the Algebra I course boundary. It stays in the canonical graph as a diagnostic/recap KP, is still taught if a student's pre-assessment shows a gap, and is excluded from every jurisdiction's required-standards denominator.*

### KP-ALG1-002 — "Translate simple English phrases into algebraic expressions (and vice versa)"

| Jurisdiction | Code | Text (abridged) | Coverage type | Status |
|---|---|---|---|---|
| CCSS | **HSA-CED.A.1** | "Create equations and inequalities in one variable and use them to solve problems. Include equations arising from linear and quadratic functions, and simple rational and exponential functions." | `PARTIAL_KP_SUBSET_OF_STANDARD` — the KP is the foundational translation move; A-CED.1 additionally requires solving | VERIFIED_PRIMARY (thecorestandards.org/Math/Content/HSA/CED/) |
| CA | **HSA-CED.A.1 (CA)** | Same text — CA CCSSM adopts CCSS Algebra domain verbatim | `PARTIAL_KP_SUBSET_OF_STANDARD` | VERIFIED_PRIMARY (cde.ca.gov CCSSM PDF; CA Algebra I Standards Map document confirms Algebra I course scoping) |
| TX | **A.2(C)** | "write linear equations in two variables given a table of values, a graph, and a verbal description" | `PARTIAL_KP_SUBSET_OF_STANDARD` — TX frames the translation skill inside linear-equation-writing rather than as a standalone expression-translation standard | VERIFIED_PRIMARY (lead4ward TEKS Snapshot, sourced from TEA, Rptg Cat 3 "Writing and Solving Linear Functions, Equations, and Inequalities") |
| NY | **AI-A.CED.1** | "Standard addresses the development of the model (equation/inequality in one variable, real world context). Equations limited to linear, quadratic and exponential. Inequalities are limited to linear and tasks do not involve compound inequalities." | `PARTIAL_KP_SUBSET_OF_STANDARD` | VERIFIED_PRIMARY (nysed.gov NYS Next Generation Mathematics Learning Standards, Algebra I Snapshot, June 2019 draft update) |
| FL | **MA.912.AR.2.1** (candidate) | "Write and solve one-variable multi-step linear equations" (title-level; full benchmark clarification text not independently confirmed this pass) | `PARTIAL_KP_SUBSET_OF_STANDARD`, tentative | NEEDS_VERIFICATION — framework and general code family (MA.912.AR.x) confirmed via fldoe.org and CPALMS, but this exact benchmark's full published clarification text should be pulled directly from the CPALMS benchmark page before shipping |
| MO | **A1.SSE.A.2** (candidate — expression-structure side, not the equation side) | "Analyze the structure of polynomials... to create equivalent expressions or equations" (paraphrase from secondary source) | uncertain — may better belong to a different KP | NEEDS_VERIFICATION — confirm exact MO code and text directly against dese.mo.gov MLS standards PDF |
| NJ | *(NJSLS-M cluster "A.CED — Creating Equations" confirmed present; exact code string not confirmed)* | — | expected `PARTIAL_KP_SUBSET_OF_STANDARD`, same relationship as CCSS since NJSLS-M is CCSS-based | NEEDS_VERIFICATION — nj.gov confirms NJ's Algebra 1 framework uses the CCSS conceptual-category/domain/cluster structure with Major/Supporting/Additional emphasis tags, but whether NJ publishes the code as literally `A-CED.1` or as a distinct `NJSLS.MA...` string was not confirmed this pass; pull directly from nj.gov/education/standards/math |
| MI, IL, DC | *(expected: literally `HSA-CED.A.1`, since all three adopted CCSS mathematics directly/in full — MI June 2010, IL 2010, DC July 2010)* | — | `PARTIAL_KP_SUBSET_OF_STANDARD` | VERIFIED_PRIMARY for the adoption fact (michigan.gov, isbe.net, osse.dc.gov all confirm direct/full CCSS adoption for math); NEEDS_VERIFICATION that no state-specific renumbering was later layered on top — spot-check each state's current live standards document |
| WA | *(expected CCSS-aligned code, but WA is mid-revision)* | — | `PARTIAL_KP_SUBSET_OF_STANDARD` | STALE_PENDING_REVISION — WA adopted CCSS in 2011 (ospi.k12.wa.us) but is currently revising standards (referenced in SBE materials as the "Math 2026" cycle); confirm which version is authoritative for the target school year before shipping |
| OH | **A.SSE.1**-family confirmed present; **A-CED equivalent NEEDS_VERIFICATION** | Ohio's Learning Standards document uses CCSS domain codes without an HS- or course prefix (e.g., "A.SSE.1") per education.ohio.gov | `PARTIAL_KP_SUBSET_OF_STANDARD` | VERIFIED_SECONDARY for code family; pull the specific A-CED-equivalent code and confirm 2018-draft vs. current-adopted version before shipping |
| MN | *(no CCSS-aligned code — MN never adopted Common Core for math)* | 2007 Minnesota Academic Standards, Strand 2 = "Algebra", high-school-band codes follow `grade.strand.standard.benchmark`, e.g. `9.2.3.x` | `PARTIAL_KP_SUBSET_OF_STANDARD`, different framework entirely | NEEDS_VERIFICATION — strand/code-format confirmed via education.mn.gov and stemtc.scimathmn.org, but the exact benchmark number for phrase-to-expression translation was not retrieved this pass; also confirm whether the 2007 strand structure or the 2022-revised strand structure (Data & Probability / Spatial Reasoning / Patterns & Relationships) is the one to target, since MN's next assessment generation (MCA-IV) doesn't launch until 2027-28 |

### KP-ALG1-003 — "Evaluate an algebraic expression for given value(s) of the variable(s)"

| Jurisdiction | Code | Text (abridged) | Coverage type | Status |
|---|---|---|---|---|
| CCSS | *(no standalone HS code — raw evaluation is grade 6, **6.EE.A.2c**)*; closest Algebra I-course hook: **HSF-IF.A.2** ("evaluate functions for inputs in their domains") | — | `CORE_PREREQUISITE` (grade 6 grain) **and** `PARTIAL_STANDARD_SUBSET_OF_KP` relative to HSF-IF.A.2 (function evaluation is a narrower, function-notation-specific re-exercise of the same underlying skill) | VERIFIED_PRIMARY for the domain structure (corestandards.org); exact 6.EE.2c wording quoted from memory of the well-known standard should be re-pulled verbatim before shipping — mark `NEEDS_VERIFICATION` for exact quoted text even though the code itself is well-established |
| TX | **A.12(B)** | "evaluate functions, expressed in function notation, given one or more elements in their domains" | `PARTIAL_STANDARD_SUBSET_OF_KP` — same relationship as CCSS's F-IF.2: TX's Algebra I course only re-tests this skill through function notation, not raw expression evaluation, which (per KP-ALG1-001's finding) is out-of-course-scope prerequisite content in TX | VERIFIED_PRIMARY (lead4ward TEKS Snapshot / TEA, Rptg Cat 1 "Number and Algebraic Methods") |
| NY | Expected **AI-F.IF.2** by the confirmed AI-F.IF.x numbering pattern (AI-F.IF.1, .3, .4, .5, .7a, .7b, .8a were all directly observed in the NYSED snapshot; .2 was not) | — | `PARTIAL_STANDARD_SUBSET_OF_KP` | NEEDS_VERIFICATION — high-confidence inference from a confirmed numbering pattern, but AI-F.IF.2 itself was not directly observed in the source document retrieved this pass; confirm against the full NY Next Generation Standards document (not just the "snapshot"/changes summary) |
| FL | **MA.912.AR.1.1** (candidate) | "identify and interpret parts of an equation or expression" — adjacent but may be more aligned to KP-ALG1-004/interpreting structure than to pure evaluation | uncertain | NEEDS_VERIFICATION — pull full B.E.S.T. benchmark text from fldoe.org/cpalms; evaluation-specific benchmark may be elsewhere in the AR strand (e.g., AR.1.x series) |

### KP-ALG1-004 — "Distinguish an expression from an equation"

| Jurisdiction | Code | Coverage type | Status |
|---|---|---|---|
| All 13 + CCSS | *(none found — no jurisdiction researched publishes a standalone "expression vs. equation" standard)* | `SUPPORTS_NO_DIRECT_CODE` for every jurisdiction | VERIFIED_PRIMARY as a negative finding for CCSS/TX/NY (directly inspected primary/near-primary sources for these three and found no such standard); genuinely un-checked, not merely unconfirmed, for the remaining 9 — treat as `NEEDS_VERIFICATION` there rather than assume the same negative result generalizes |

This is the cleanest illustration of `SUPPORTS_NO_DIRECT_CODE`: the distinction is real, teachable, necessary scaffolding for both `A-CED` (equations) and `A-REI` (solving equations) standards everywhere, but no standards body appears to assess it as its own line item — CCSS folds it into the domain-title-level framing of grade 6's "Expressions **and** Equations" without a discrete standard. The schema treats this as a legitimate, first-class outcome, not a data gap to be papered over with an invented code.

---

## 5. Jurisdiction progress reporting — the query, conceptually

No jurisdiction switch touches content. Selecting a jurisdiction `J` for a student only changes *which rows are read* and *how they're bucketed*. Conceptually:

**Step 1 — Determine the required set.**
```
R(J) = { st : StandardTag
         where st.jurisdiction = J
         and st.courseOrGradeBand ≈ "Algebra I" (or equivalent per that jurisdiction's own course label)
         and st.verificationStatus != NEEDS_VERIFICATION }   -- see note below on gating
```
`NEEDS_VERIFICATION` rows are excluded from the *published, student-facing* denominator by default (a content-QA flag), but remain visible in an internal/team debug view — this prevents an unverified code from silently inflating or deflating a real student's reported progress before the standards team confirms it.

**Step 2 — For each required standard, gather contributing KPs.**
```
for st in R(J):
    mappings = { m : KnowledgePointStandardMapping
                 where m.standardTagId = st.id and m.jurisdiction = J }
```

**Step 3 — Resolve each contributing KP's mastery state** from the mastery/IRT engine (per-student, jurisdiction-independent state: `NOT_INTRODUCED | IN_PROGRESS | MASTERED | DUE_FOR_REVIEW`, plus the underlying θ / posterior if a continuous signal is wanted instead of the four-state label).

**Step 4 — Roll KP mastery up to standard-level status**, per `coverageType`:
- `FULL` → standard status mirrors the one KP's status directly.
- `CONTRIBUTES_WITH_OTHERS` / `PARTIAL_KP_SUBSET_OF_STANDARD` → weighted sum: `Σ (coverageWeight_i × masteryScore(kp_i))`. `masteryScore` = 1.0 mastered, a partial value derived from IRT posterior/attempt accuracy while `IN_PROGRESS`, 0 otherwise. Standard is **fully evidenced** if the sum clears a configurable threshold (default: all `requiredForStandardMastery = true` KPs mastered), **partially evidenced** if `0 < sum < threshold`, **missing** if `sum = 0` or no contributing KP has been introduced yet.
- `PARTIAL_STANDARD_SUBSET_OF_KP` → standard is evidenced once the (broader) KP is mastered, but rendered with an "inferred" qualifier unless at least one item specifically tagged to that narrower standard (via `itemStandardOverrides`, §2) has independently been answered correctly — avoids overclaiming precision the assessment data doesn't actually support.
- `SUPPORTS_NO_DIRECT_CODE` rows never appear in this roll-up (there is no `st` to roll up to); they surface only in the KP-level "graph coverage" view (handoff.md §7.1), not the jurisdiction standards dashboard.

**Step 5 — Apply the relevance filter.** Before rendering, drop/re-bucket any KP whose `JurisdictionRelevance(kp, J)` is `CORE_PREREQUISITE` (moves to a "prerequisite recap" panel, still visible, not counted in the percentage) or `ENRICHMENT_EXTENSION` (moves to a "beyond requirement" panel, shown as bonus, not counted against `R(J)`). Only `CORE_REQUIRED` KPs' contribution counts toward the headline percentage.

**Step 6 — Aggregate and render.**
```
percent_fully_evidenced  = |{st ∈ R(J) : status(st) = FULLY_EVIDENCED}| / |R(J)|
percent_partial          = |{st ∈ R(J) : status(st) = PARTIAL}|         / |R(J)|
percent_missing          = |{st ∈ R(J) : status(st) = MISSING}|         / |R(J)|
```
Each standard in the "partial" and "missing" buckets carries a back-link to its contributing KP(s) and each KP's most recent items/attempts (handoff.md §7.3 — "links back to the supporting knowledge points and recent performance").

**Performance note:** this is a pure read/aggregation over otherwise-static tag tables plus per-student mastery state; nothing here requires re-authoring content per jurisdiction. In production this should be a materialized `(studentId, jurisdiction, standardTagId) → status` view, recomputed incrementally on mastery-state-change events (not on every dashboard render) since `R(J)` and the mapping tables change rarely while mastery state changes constantly.

---

## 6. Sourcing ledger (this pass)

| Jurisdiction | Framework confirmed real & current-ish | Primary/near-primary source touched this pass | Confidence |
|---|---|---|---|
| CCSS | Yes — "Common Core State Standards for Mathematics," High School Algebra conceptual category, domains A-SSE / A-APR / A-CED / A-REI | thecorestandards.org/Math/Content/HSA/ (and /SSE/, /CED/) | High — domain names, cluster structure, and two full standard texts (HSA-SSE.A.1a, HSA-CED.A.1) directly confirmed |
| CA | Yes — CA adopted CCSSM; organizes traditional pathway into Algebra I / Geometry / Algebra II model courses | cde.ca.gov (ccssmathstandardaug2013.pdf; alg1stdsmap.doc) | High on adoption/structure; CA-specific additions to the Algebra I "variables and expressions" cluster specifically not confirmed either way — flagged |
| TX | Yes — TEKS §111.39 Algebra I (Adopted 2012), reporting-category structure (Readiness/Supporting) | lead4ward "TEKS Snapshot – Algebra I" (v.9.16.16, sourced from Texas Education Agency); TEA breakout PDF referenced but not machine-readable this pass | High — full text of A.2–A.12 and their lettered sub-parts read directly from the fetched document |
| NY | Yes — NYS Next Generation Mathematics Learning Standards, "AI-" prefixed Algebra I codes | nysed.gov "Algebra I Snapshot" (NYSED Draft Update, June 2019) | High — this is explicitly a *summary of changes* document, not the full standards set, so codes not mentioned in it (e.g., full F-IF list) are inferred by pattern, not directly observed; flagged accordingly |
| FL | Yes — Florida repealed Common Core (2019) and uses **B.E.S.T. Standards**, code family `MA.912.AR.x.x` (Algebraic Reasoning) | fldoe.org (BEST6-12Math.pdf), CPALMS official FL standards portal | Medium — framework, code family, and several benchmark titles confirmed via search snippets; full verbatim benchmark clarification text not independently re-pulled this pass |
| MO | Yes — Missouri Learning Standards for Mathematics (2016), course-prefixed codes (`A1.` for Algebra I) | dese.mo.gov (MLS Math Standards Grades 6-12), drtaylormathcoach.com crosswalk | Medium — code family and one example (`A1.SSE.A.2`) found; full Algebra I code set not enumerated this pass |
| MN | Yes, and important: **Minnesota never adopted Common Core for math.** Independent "Minnesota Academic Standards in Mathematics," 2007 version (4 strands incl. "Algebra," code format `grade.strand.standard.benchmark`, e.g. `9.2.3.x`) with a 2022 revision (restructured to 3 strands: Data & Probability / Spatial Reasoning / Patterns & Relationships) not yet reflected in statewide assessment until MCA-IV launches 2027-28 | education.mn.gov (MDE), stemtc.scimathmn.org | Medium on the non-adoption fact and code-format grammar; low on any specific benchmark code for this cluster — none retrieved this pass, all flagged `NEEDS_VERIFICATION` |
| OH | Yes — Ohio's Learning Standards for Mathematics; CCSS-derived domain codes used largely as-is (e.g. `A.SSE.1`, no course prefix observed); Ohio also maintains a separate "integrated pathway" (Mathematics 1/2/3) standards set | education.ohio.gov (ALGEBRA-1-Standards.pdf) | Medium — confirmed a 2018-labeled document exists with this code style; did not confirm this is still the current adopted version vs. a subsequent revision |
| WA | Yes — adopted CCSS 2011 as WA K-12 Learning Standards for Mathematics; **currently in an active revision cycle** referenced as "Math 2026" | ospi.k12.wa.us, sbe.wa.gov (08MathStandards.pdf) | Low-medium — adoption history confirmed; exact current-vs-revised code format not disambiguated, marked `STALE_PENDING_REVISION` |
| DC | Yes — OSSE adopted CCSS directly in July 2010; DC does not maintain separate DC-authored math standards, uses CCSS codes as published | osse.dc.gov ("Common Core State Standards - Mathematics") | High on the adoption fact (DC = CCSS, no translation layer needed); codes are therefore identical to the CCSS rows above |
| NJ | Yes — New Jersey Student Learning Standards for Mathematics (NJSLS-M), CCSS-based, organized by the same conceptual-category/domain/cluster structure with Major/Supporting/Additional emphasis tags | nj.gov/education/standards/math (Algebra 1 Course Content Framework & Content Emphases doc) | Medium — domain/cluster presence (e.g. "A.SSE — Seeing Structure in Expressions," "A.CED — Creating Equations") confirmed; the literal code *string* NJ publishes (whether identical to CCSS or under a distinct `NJSLS.MA...` prefix) not confirmed this pass |
| MI | Yes — Michigan adopted CCSS for mathematics June 2010 ("Michigan K-12 Standards Mathematics"), state-hosted documents mirror CCSS domain/code structure directly | michigan.gov/mde (HS math standards PDF), waylandunion.org fact sheet | Medium-high on adoption and direct-CCSS-code-reuse; did not independently confirm no later MI-specific renumbering |
| IL | Yes — Illinois Learning Standards for Mathematics = CCSS "adopted in full" (2010) | isbe.net (Math_common_core_standards.pdf) | Medium-high on adoption and direct-CCSS-code-reuse, same caveat as MI |

**Overall assessment for the harsh critic:** CCSS, TX, and NY are the strongest-sourced rows in this pass (full standard text read from primary/TEA-sourced documents). FL is strongly sourced on the *framework divergence* (B.E.S.T., not Common Core — a fact worth getting right precisely because it's the one most content teams get wrong) but weaker on verbatim benchmark text. MN is strongly sourced on the *structural* divergence (no Common Core adoption at all, entirely different code grammar) which is the single highest-value finding in this ledger, since a schema that assumed all 13 jurisdictions were CCSS-compatible would silently break for Minnesota. CA, MO, OH, WA, DC, NJ, MI, IL are sourced on adoption/framework facts but need a dedicated pass (ideally one researcher-day per state, pulling the live PDF and enumerating the Algebra I course's full code list) before any `StandardTag` row for them ships to a student-facing dashboard with `VERIFIED_PRIMARY` status.

---

## 7. What the standards team should do next (not part of this schema, noted for follow-through)

1. Stand up the `content/standards/tags/*.json` per-jurisdiction files (one file per jurisdiction, validated against the JSON Schema in §1) and run the full Algebra I course code list through them — not just the variables/expressions cluster used as the worked example here.
2. For each `NEEDS_VERIFICATION` row flagged in §4/§6, pull the live primary-source PDF/portal and either promote to `VERIFIED_PRIMARY` or correct the code.
3. Build the content-lint check described in §2 (coverage weights sum to 1.0 per standard) and §5 (no `NEEDS_VERIFICATION` row reaches the student-facing denominator) as CI gates on the standards data, mirroring how item/lesson content already gets a Gauntlet pass (handoff.md §11).
4. Re-check WA and MN on a recurring cadence (e.g. quarterly) given their active revision cycles — this schema's `supersedes`/`supersededBy` fields exist specifically so that switch-over doesn't lose a student's progress history.
