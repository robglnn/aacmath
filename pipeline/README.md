# Content Generation Pipeline — Axiom Rising

**Status:** Pipeline documentation + worked stage-1→2 example (piece 9 of the project, per `progress.md`).
**Owns:** handoff.md §9 ("Content Generation Pipeline (Required for Scale)") and the pipeline-related half of
acceptance criterion §12 ("Content pipeline documentation + working example that demonstrates how Lesson 2 (and
later courses) will be produced").
**Grounds every format claim in already-approved, already-Gauntlet-passed artifacts** — this document invents no
schema that a builder hasn't already produced and a critic hasn't already passed. Where no approved precedent
existed and a first call had to be made, it is flagged explicitly in §8.

**Reference artifacts this document is built from (all Gauntlet-passed, see `progress.md`):**
- `content/knowledge-graph/algebra-1-opening.md` — KP-detail format, DAG conventions, encompassing-credit table.
- `content/lessons/algebra-1/lesson-01/en.json` — lesson script + item schema (stages 3–4's concrete output shape).
- `content/standards/schema.md` + `content/standards/algebra-1-opening-mapping.json` — standards-tagging data
  model (stage 4's tagging sub-step).
- `design/adaptive-engine.md` — what a KP spec must supply for the mastery/IRT engine to consume it.
- `design/in-world-integration.md` — the shape of stage 7 (Integration) output.
- `progress.md` — the Gauntlet Loop as actually practiced on this project (reference implementation for §3 below).

---

## 0. How to read this document

§1 documents each of handoff §9's seven pipeline stages: what it consumes, what it produces, the concrete format
(citing the real file/schema that already defines that format), and the handoff contract to the next stage. §2
addresses localization in more depth, since handoff frames it as its own stage but en.json's structure carries
most of the real design weight. §3 documents the Gauntlet Loop as this project's own recurring builder+critic
process — not aspirational, but a description of what happened on every one of the nine pieces logged in
`progress.md`. §4 stores versioning/format guidance per handoff §9's closing requirement. §5–§6 are the worked
example: stage 1 (Curriculum Architect) run for real on the "Combining, Distributing, and Solving" cluster, and
stage 2 (Knowledge Point Spec) run for real on `ALG2-COMBINE-LIKE-TERMS`. §7 covers what a Lesson 2 build would
still need before shipping (explicitly out of scope per the task). §8 is the honest list of first-design-call
decisions.

---

## 1. The Seven Pipeline Stages

### 1.1 Stage 1 — Curriculum Architect

**Consumes:** course goals (handoff §1–§2), the existing knowledge graph's frontier (its own downstream stub
list — e.g. `content/knowledge-graph/algebra-1-opening.md` §6.2), and standards constraints (handoff §6, the
union-authoring rule in `content/standards/schema.md` §3).

**Produces:** an ordered list of upcoming lessons, each with a working title and a *provisional* list of the
knowledge points it will cover — atomic enough to keep one lesson's guided+independent arc completable in one
sitting (the same size discipline `algebra-1-opening.md` §1 argues for: "12 is too coarse... 17 still small
enough"), but not yet full KP specs (that's stage 2's job).

**Format:** the existing knowledge graph's own §2 "KP Index" table format (`ID | Title | Tier | Prerequisites`)
plus a one-line per-lesson grouping note, run against downstream stub IDs that already exist in the prior
slice's §6.2. There is no separate Curriculum-Architect-specific file format — its output *is* an early, partial
draft of the next knowledge-graph slice's §1–§2, because the knowledge graph is explicitly "the single source of
truth for curriculum structure" (handoff §4.2) and lessons are "ordered views over the graph, not independent
silos." Treating stage 1's output as a distinct artifact type from the graph itself would violate that principle.

**Hands off to Stage 2 by:** delivering the KP-index table (ids, titles, tiers, prerequisite edges back into the
prior slice) as the skeleton stage 2 fills in. Stage 2 must not invent new KPs the architect didn't scope, and
must not silently drop or merge one the architect scoped, without flagging the discrepancy back up (this
mirrors how `algebra-1-opening.md` §6.2's stub list and `algebra-1-lesson-01/en.json`'s 17 KPs match exactly).

### 1.2 Stage 2 — Knowledge Point Spec

**Consumes:** one KP-index row from stage 1 (id, title, tier, prerequisite ids), plus the full detail of every
upstream KP it depends on (needed to write an accurate `Definition` and to avoid re-teaching a prerequisite's
own content).

**Produces:** a full KP-detail entry: `Definition`, `Prerequisites`, `Tier`, `Success criteria` (acquisition +
retention, both with exact numeric thresholds and any composition/novelty requirements), `Common misconceptions`
(concrete, named, each phrased so an Item Author can write a distractor directly from it), and `Example items`
at 2–3 tiers. This is not a new format to invent — it is exactly the structure of every `### \`ALG1-*\`` entry
in `content/knowledge-graph/algebra-1-opening.md` §3 (see §6 below for a full worked instance).

**Format:** Markdown KP-detail block, identical field order and heading level to the approved slice document.
The *numeric* success-criteria fields (acquisition item count/correct threshold, retention window/accuracy) are
exactly the fields `design/adaptive-engine.md` §6.1 reads "verbatim from the knowledge-graph doc — no invented
numbers" into its per-KP threshold table. This is the load-bearing handoff: **a KP spec is not complete until
its numbers are precise enough that the adaptive engine's threshold table can be copied out of it without
interpretation.** A spec that says "several items" or "high accuracy" is not stage-2-complete.

**Hands off to Stage 3/4 by:** the KP-detail block itself is the shared contract both the Lesson Designer
(objective/success-criteria copy, sequencing) and the Item Author (misconception list → distractors, example
items → seed items) read from directly, the same way `en.json`'s `successCriteria` array and every guided/
independent item's `distractors[].misconception` field trace straight back to `algebra-1-opening.md`'s KP
entries (verifiable in en.json's own `designNotes.itemPoolTradeoff`, which cites the KG doc's misconception list
as the source for every distractor).

### 1.3 Stage 3 — Lesson Designer

**Consumes:** the full set of KP-detail specs for one lesson's cluster (stage 2 output), plus the pedagogical
sequence conventions of handoff §4.1 (I do / We do / You do) and §10.

**Produces:** the lesson's `sequence` skeleton and non-item content — objective, `successCriteria` (one bullet
per KP, in the student-facing voice modeled in en.json), cluster groupings, `explicit_teach` modeling arrays
(concrete → pictorial → abstract → worked example → non-example → think-aloud, per KP), cognitive-load notes,
and the retrieval-step placement for any prerequisite arithmetic that needs a warm-up immediately before a
dependent cluster (en.json `step-05-retrieval`'s justification: "run immediately before the Evaluation cluster
since ALG1-EVAL-* items depend directly on these skills" is the pattern to repeat wherever a new cluster leans
on an upstream `PRE-*` or prior-lesson skill).

**Format:** exactly `en.json`'s top-level shape and its `explicit_teach`/`guided_practice` step objects —
`stepId`, `type`, `cluster`, `kpIds`, `modeling[]` (with `mode`/`kpId`/`text`/`math` fields), `title`. The Lesson
Designer does not yet author the fully-tagged, fully-distractored independent-practice item bank (that is stage
4), but does author the initial illustrative items inside `guided_practice.items[]` — en.json's guided-practice
items double as the worked "We Do" demonstration set the KP spec's own `Example items` field seeded.

**Hands off to Stage 4 by:** a lesson skeleton with every step present except a fully-populated
`step-*-independent-practice.itemsByKp`, and a `masteryGates.byKp` block whose numbers are copied verbatim from
each KP's stage-2 spec (never re-derived or rounded).

### 1.4 Stage 4 — Item Author

**Consumes:** the lesson skeleton (stage 3) plus, per KP, the stage-2 spec's misconception list, success-
criteria composition/novelty requirements (e.g. "≥half order-reversing phrasing"), and tier levels.

**Produces:** the full item pool for every KP, sized to exactly meet that KP's `masteryGates.byKp.itemsRequired`
count (per en.json's own documented policy in `designNotes.itemPoolTradeoff`), with:
- a distinct surface form per item (no repeated phrasing/expression/context) — this is enforced structurally at
  selection time too (`design/adaptive-engine.md` §3.1's `surface_form_id not in ... seen_this_attempt` filter),
  so the author-time discipline and the runtime filter are the same rule stated twice, once as an authoring
  constraint and once as a selection constraint;
- one distractor per item that cites a **specific, named misconception** from the KP spec, with feedback that
  addresses that misconception directly (never generic "incorrect, try again" feedback);
- a `tier` field per item (used only for the adaptive engine's tier-proxy difficulty seeding, `design/
  adaptive-engine.md` §1.3 — never a calibrated IRT `b` at authoring time).

Item Author also runs the **standards-tagging sub-step** here (handoff places "tag (standards...)" inside stage
4): each KP gets `KnowledgePointStandardMapping` rows per `content/standards/schema.md` §2, researched (not
invented) against real jurisdiction documents, following the exact worked methodology and honesty conventions of
`content/standards/algebra-1-opening-mapping.json` (every code either `VERIFIED_PRIMARY`/`VERIFIED_SECONDARY`
with a real source URL, or explicitly `NEEDS_VERIFICATION`/`SUPPORTS_NO_DIRECT_CODE` — never a fabricated
plausible-looking code).

**Format:** `en.json`'s item object shape — `id`, `kpIds`, `tier`, `responseType`, `prompt`, `correctAnswer`,
`distractors[]` (`response`, `misconception`, `feedback`), `feedback.correct` — plus a standards-mapping JSON
file in the exact shape of `algebra-1-opening-mapping.json`'s `standardTags[]` and (in the full mapping file,
truncated in this repo's current excerpt but defined in `schema.md` §2) `knowledgePointStandardMappings[]`.

**Hands off to Stage 5 by:** a complete, internally-consistent lesson JSON (`kpCoverageTrace` fully populated,
same as en.json's closing block, so a critic can mechanically verify every KP has explicit-teach + guided +
independent coverage) plus the standards-mapping JSON, both status `draft-pending-gauntlet`.

### 1.5 Stage 5 — Pedagogy Critic / Gauntlet

Documented as its own concrete process in §3 below (this is where handoff §9's stage 5 and handoff §11's Gauntlet
Loop instructions are the same mechanism, not two separate things). Consumes the stage-4 draft; produces either
a pass (status flips to whatever the next lifecycle state is, e.g. `approved`) or a numbered list of concrete
failures the builder must fix, with the single largest gap called out first (handoff §11 step 5).

### 1.6 Stage 6 — Localization

Documented in depth in §2 below. Consumes an approved (post-Gauntlet) `en.json`; produces `es.json`/`pl.json`
siblings that are structurally identical and mathematically identical, differing only in natural-language string
fields.

### 1.7 Stage 7 — Integration

**Consumes:** the approved, localized lesson JSON set, the KP specs, the standards mapping, and the world/
narrative framing documents (`design/world.md`, `design/progress-visualization.md`).

**Produces:** an integration-notes document mapping every lesson step to a world trigger, delivery surface, and
unlock consequence, plus the explicit engineering event contract (e.g. what event name the lesson-delivery system
emits on mastery-gate completion, and what world-layer system consumes it). This is not a new format to design —
it is exactly the shape of the already-approved `design/in-world-integration.md`: a spatial placement section, a
step-by-step trigger table, a diegetic-framing-per-step-type section, and an exact-unlocks table with citations
back to the world doc and the lesson JSON, plus an explicit "flagged, not invented" section for anything the
world doc leaves open (in-world-integration.md §1's Ring-layout note and §4's Null-touched-threshold note are the
pattern: an integration doc surfaces real open questions rather than inventing answers to them).

**Hands off to the game engine by:** the event-contract language in `in-world-integration.md` §4's closing
paragraph — a `lesson-N-acquisition-passed`-style event name the lesson-delivery system fires, consumed by a
separate world-layer system. Integration is the only stage whose "next stage" is runtime code, not another
content builder, so this handoff is deliberately more explicit about event names/timing than the others.

---

## 2. Localization (Stage 6) in depth

en.json's structure makes the preserve-vs-translate line mechanical, not judgment-heavy, once you look at which
fields carry meaning versus which carry natural language:

**Preserve byte-for-byte across `en.json` → `es.json` / `pl.json`:**
- Every identifier: `lessonId`, `courseId`, `unitId`, `kpSliceRef`, all `stepId`s, all item `id`s, every `kpIds`
  array and every per-item `kpIds` reference.
- Every `tier` integer, every `responseType` enum value, every `correctAnswer` value that is mathematical (a
  number, an expression string meant for KaTeX/answer-matching), every `math` field inside `modeling[]`.
- The entire `masteryGates` block's structure and numbers (`itemsRequired`, `correctRequired`, `hintsAllowed`) —
  these are pedagogical/statistical facts, not language, and must be identical across locales so a student's
  mastery gate means the same thing regardless of language selected.
- The `kpCoverageTrace` block (a structural cross-check, not player-facing content).
- `version` should track the **English source** version it was translated from (see §4's versioning note) —
  localization does not get its own independent version lineage; it follows the source lesson.

**Translate (never machine-gloss — handoff §8 requires "cultural/linguistic appropriateness... while preserving
mathematical structure," and `progress.md`'s reference bar for piece 6 explicitly names "full translation, not
machine-gloss"):**
- Every natural-language string field: `title`, `objective.studentFacing`, `successCriteria[]`, all `modeling[].
  text`, all item `prompt`/`worldPrompt`/`feedback.correct`/`distractors[].feedback` strings, `worldIntegration`
  narrative copy, `designNotes` (internal, but should still be readable by a non-English-speaking builder on the
  localization team — translate or at minimum gloss).
- Any names/contexts embedded in word-problem-style prompts (handoff §8: "cultural/linguistic appropriateness of
  word problems... while preserving mathematical structure") — Lesson 1 has few of these since it's mostly
  bare-symbol translation/evaluation, but Lesson 2's `ALG2-WRITE-EXPR-CONTEXT` stub (context word problems) will
  need this applied for real; note any name/currency/unit localized this way in a translation-notes field so a
  critic can verify mathematical structure was preserved despite surface changes.

**Needs specific care (neither pure-preserve nor pure-translate):**
- `correctAnswer` arrays that currently list *English phrase* alternates as acceptable free-response answers
  (e.g. `ALG1-TRANS-REVERSE`'s `["5 less than a number", "a number decreased by 5", "5 less than x"]`) must be
  **regenerated in the target language**, not translated word-for-word — the acceptable-phrasing set for "5 less
  than $x$" in Spanish or Polish is a different, language-native set of phrases with its own order-reversal
  idioms (Spanish and Polish both have order-sensitive subtraction phrasing, but the idioms don't map 1:1 onto
  English "less than"), so this is a **re-authoring step against the same underlying misconception**, done by a
  translator who understands the pedagogy, not a literal string translation. This is the single highest-risk
  localization step in the whole pipeline and should get its own Gauntlet round (mathematical-fidelity check
  distinct from the general translation-quality check), per §3's per-piece round-tracking convention.
- KaTeX decimal/grouping conventions differ by locale (e.g. Polish uses a comma as a decimal separator in
  standard usage) — flag rather than silently apply, since the target audience is US state standards / SAT-ACT
  prep and the assessed convention may need to stay US-style regardless of UI language; this project has not
  yet made that call (see §8).

**Format:** `content/lessons/algebra-1/lesson-01/{es,pl}.json`, same schema, `locale` field changed
(`"es"`/`"pl"`), everything else per the rules above.

---

## 3. The Gauntlet Loop as a concrete, repeatable pipeline stage

Handoff §11 describes the Gauntlet Loop in the abstract; `progress.md` is the reference implementation, because
every one of the nine pieces logged there actually went through it. The process, stated as a runnable procedure
rather than a principle:

1. **Lead** states the piece, the concrete reference bar(s) it will be judged against (`progress.md`'s own
   "Reference bars (for critics)" section is exactly this — five named bars: Fortnite feel, Math Academy/Skycak
   atomicity, Groshell explicit teaching, real standards, KaTeX+EN/ES/PL fidelity), and the artifact path the
   piece will live at.
2. **Builder** produces a full draft at that path and marks it, in the progress board, as round 1, status 🔶
   ("builder in progress").
3. **Critic** is spun up with **fresh context** — this project's actual practice, verified in the log, is that
   critics independently re-derive facts rather than trust the builder's claims: piece 2's critic "independently
   verified 5 cited codes (incl. fetching live NYSED PDF)"; piece 5's round-4 critic "independently arithmetic-
   audited 10 fresh items across 5 KPs (none previously checked)"; piece 7's critic "independently verified 4
   codes via web search." **The critic must be able to falsify the builder's specific claims, not just react to
   overall quality** — this is what separates a real Gauntlet round from a vibes-based review.
4. **Critic** reports the single largest concrete gap (handoff §11 step 5) — not a generic quality score. Look
   at how piece 5's log records failures: "pool size (2→90 items), trivial-variant items (9 rewritten), one live
   arithmetic error in a distractor" — each is a specific, fixable, falsifiable defect, not "needs more polish."
5. **Builder** fixes exactly that gap (and only that gap — scope creep into unrelated rewrites is itself a
   Gauntlet failure mode this project's log does not exhibit) and the round number increments in the progress
   board.
6. **Repeat** until a critic pass is clean. This project's actual round counts vary meaningfully by piece
   (1 round for schema/mapping pieces that were mostly research-verification; 4–9 rounds for pieces with dense
   internal-consistency surface area — lesson content, world narrative, progress-viz, adaptive engine) — round
   count is not a target to hit, it is evidence of how much real surface area a piece had.
7. **Cross-document conflicts surfaced mid-build are not silently patched away** — this project's log records
   at least two real examples (piece 8's rank-timing conflict between docs 3/4/10; the adaptive-engine's post-
   mastery half-life bug found while building piece 8) where a later piece's construction exposed a defect in an
   *already-passed* earlier piece, and the fix was a small, explicitly-noted, non-regressive patch to the earlier
   doc rather than either ignoring the conflict or doing an undisciplined full rewrite. **A pipeline that treats
   "already Gauntlet-passed" as immutable will accumulate exactly this kind of undetected cross-document rot** —
   the process must allow (and log) narrow patches to earlier pieces when a later piece's build proves them wrong.
8. **The progress board itself is the audit trail** — every piece's row names its artifact path, round count,
   and current single biggest gap. A new session (human or LLM) can resume any piece from that row alone. Any
   pipeline run producing Lesson 2+ should append rows to this same board rather than starting a parallel
   tracking document.

**What makes this a pipeline stage and not just "have someone check the work":** it has a defined input contract
(a draft + a named reference bar), a defined output contract (pass, or a single ranked defect), fresh-context
independence enforced structurally (a new critic instance, not the builder self-grading), and a persistent,
inspectable log. Any of the seven content stages (1–4, 6–7) can be run through this exact loop; §1's per-stage
"Produces" sections are each Gauntlet-able artifacts in the same sense en.json, the KG doc, and the standards
files already were.

---

## 4. Structured, versioned storage (handoff §9's closing requirement)

| Artifact type | Format that already exists (approved) | Where new schemas are still needed |
|---|---|---|
| Knowledge graph slice | Markdown with a fixed section structure (Overview, KP Index table, Full KP Detail, DAG adjacency list, Encompassing table, Stubs) — `content/knowledge-graph/algebra-1-opening.md`. No JSON Schema exists for this yet; it is hand-authored Markdown consumed by humans/LLM builders, not by the runtime engine directly. | A machine-readable JSON export of the KP graph (id, title, tier, prerequisites, success criteria, encompassing credits) so the adaptive engine doesn't have to parse Markdown at runtime — `design/adaptive-engine.md`'s data model (§5, `ItemParams`/`EncompassingCredit`/`StudentKPState`) already assumes this data is available in structured form; nothing currently emits it. **This is the single largest structural gap in the pipeline as it stands** — see §8. |
| Lesson script + items | `en.json`'s de facto schema (`$schema: "axiom-rising/lesson-schema/v1"` is declared in the file itself, `lessonId`/`courseId`/`unitId`/`sequence[]`/`masteryGates`/`kpCoverageTrace`). Fully game-engine-consumable already; versioned via semver `version` field + `status` lifecycle field (`draft-pending-gauntlet` → …). | A formal JSON Schema file (e.g. `content/lessons/lesson-schema.v1.json`) has not actually been written yet — the `$schema` string is a declared identifier, not yet a resolvable/validatable schema document. Should be authored once Lesson 2 is complete, generalizing from two real instances instead of one. |
| Standards tags + mappings | Full JSON Schema already exists and is enforced: `content/standards/schema.md` §1's `StandardTag` JSON Schema block, plus the `KnowledgePointStandardMapping`/`JurisdictionRelevance` TypeScript interfaces in §2–§3 (schema-equivalent, not yet transcribed to JSON Schema format but fully specified). | Transcribe §2/§3's TypeScript interfaces into the same JSON-Schema-block format §1 uses, for CI-lint parity with `StandardTag`. |
| Adaptive/mastery config | `design/adaptive-engine.md` §5's Python-dataclass-style stub (`ItemParams`, `StudentKPState`, etc.) plus §6.1's per-KP threshold table. Not yet JSON. | A per-KP JSON config file generated mechanically *from* the knowledge-graph doc's Success Criteria fields (item counts, thresholds, composition rules) — this is exactly the file the KP-graph JSON export above should also feed, so the two gaps are really one gap: **the knowledge graph needs one canonical structured (JSON) export that the lesson schema, the standards mapping, and the adaptive engine's threshold table all derive from**, rather than three documents independently re-transcribing numbers out of the same Markdown prose. |
| Integration/world-trigger notes | Markdown with a fixed section structure (`design/in-world-integration.md`) — spatial placement, trigger table, framing-per-step-type, unlocks table, event-contract paragraph. Human/engineer-readable, not yet machine-parsed. | An event-manifest JSON (event name → payload shape → consuming system) extracted from the "Exact Unlock Consequences" table, so the game engine's event-wiring can be generated/validated rather than hand-transcribed from prose. |

**Versioning convention already established and to be reused:** semver (`"1.0.0"`) plus an explicit `status`
lifecycle string on lesson JSON files; `verificationStatus` enums on every standards row; `supersedes`/
`supersededBy` links on standards rows for framework revisions. New artifact types introduced by this pipeline
(the KP-graph JSON export, the adaptive-config JSON, the event manifest) should each get the same treatment: a
version field and, where the source content can change independently of the artifact's shape, a status field.

---

## 5. Worked example — Stage 1: Curriculum Architect for "Combining, Distributing, and Solving"

Run against the real downstream stub list in `content/knowledge-graph/algebra-1-opening.md` §6.2 (8 stub KPs,
`ALG2-*` prefix, titled "Combining, Distributing, and Solving"). This section is the Curriculum Architect's real
output: an ordered KP-index slice, sized and layered the same way the Lesson 1 slice was.

### 5.1 Layering rationale

The 8 stub titles decompose into three layers with real prerequisite structure, mirroring
`algebra-1-opening.md` §1's own three-layer pattern:

1. **Structural manipulation (3 KPs)** — combining like terms, distributing, and evaluating with exponents. All
   three operate *on* an expression's structure and all three depend directly on Lesson 1's symbolic-foundations
   and evaluation layers (`ALG1-TERM-ID`, `ALG1-COEFF-CONST-ID`, `ALG1-EVAL-MULTIOP`).
2. **Extended classification and modeling (2 KPs)** — inequality-vs-equation-vs-expression (extends
   `ALG1-EXPR-VS-EQN` to a third category) and context-based expression-writing (extends
   `ALG1-TRANS-MULTISTEP`/`ALG1-TRANS-REVERSE` to multi-sentence real-world contexts).
3. **Equation-solving (3 KPs)** — the two one-step inverse-operation KPs and the two-step composite, the first
   real "solving" content in the course (everything in Lesson 1 was deliberately expression-only, per
   `ALG1-EXPR-VS-EQN`'s own framing that solving is "a skill for the next lesson").

### 5.2 KP Index (Curriculum Architect output — same table format as `algebra-1-opening.md` §2)

| ID | Title | Tier | Prerequisites |
|---|---|---|---|
| `ALG2-COMBINE-LIKE-TERMS` | Combine like terms in an expression | 1 | `ALG1-COEFF-CONST-ID` |
| `ALG2-DISTRIB-PROP` | Apply the distributive property to expand $a(b+c)$-form expressions | 2 | `ALG1-TERM-ID`, `ALG1-EVAL-MULTIOP` |
| `ALG2-EVAL-EXPONENTS` | Evaluate algebraic expressions involving integer exponents | 2 | `ALG1-EVAL-MULTIOP`, `PRE-ARITH-EXPONENT` |
| `ALG2-INEQ-VS-EQN` | Distinguish an inequality from an equation and an expression | 1 | `ALG1-EXPR-VS-EQN` |
| `ALG2-WRITE-EXPR-CONTEXT` | Write an algebraic expression to model a multi-sentence real-world context | 3 | `ALG1-TRANS-MULTISTEP`, `ALG1-TRANS-REVERSE` |
| `ALG2-SOLVE-1STEP-ADDSUB` | Solve a one-step equation using the addition/subtraction inverse property | 2 | `ALG1-EXPR-VS-EQN`, `ALG1-TRANS-ADD`, `ALG1-TRANS-SUB`, `ALG1-EVAL-1OP` |
| `ALG2-SOLVE-1STEP-MULDIV` | Solve a one-step equation using the multiplication/division inverse property | 2 | `ALG1-EXPR-VS-EQN`, `ALG1-TRANS-MUL`, `ALG1-TRANS-DIV`, `ALG1-EVAL-1OP` |
| `ALG2-SOLVE-2STEP` | Solve a two-step linear equation | 4 | `ALG2-SOLVE-1STEP-ADDSUB`, `ALG2-SOLVE-1STEP-MULDIV`, `ALG2-COMBINE-LIKE-TERMS` |

Every prerequisite edge above is already drawn, verbatim, in `algebra-1-opening.md` §4's own DAG — that document's
downstream-stub section already sketches the full out-edge structure for every `ALG2-*` node (e.g.
`ALG1-COEFF-CONST-ID → ALG2-COMBINE-LIKE-TERMS`, `ALG1-TERM-ID/ALG1-EVAL-MULTIOP → ALG2-DISTRIB-PROP`,
`ALG1-EVAL-MULTIOP/PRE-ARITH-EXPONENT → ALG2-EVAL-EXPONENTS`, `ALG1-TRANS-ADD/SUB/MUL/DIV/ALG1-EVAL-1OP →
ALG2-SOLVE-1STEP-ADDSUB/MULDIV`, `ALG2-SOLVE-1STEP-ADDSUB/MULDIV/COMBINE-LIKE-TERMS → ALG2-SOLVE-2STEP`). Stage 1's
actual work in this worked example is not inventing new edges — it's *reproducing and formalizing* those
already-implied stub edges into a proper by-KP index with titles and tiers, which is exactly what
`algebra-1-opening.md`'s own closing instruction asks for: "expand `ALG2-*` stubs into the next lesson's fully-
specified KPs, preserving every edge listed here." No edge in this table was authored fresh by this pipeline
pass, and no edge here references a KP id that doesn't already exist somewhere in the approved graph.

**Lesson-grouping recommendation (Curriculum Architect's actual deliverable — which lessons, not just which
KPs):** these 8 KPs are too much for one lesson at Lesson-1's density (17 KPs already sits at the top of the
"one lesson's guided+independent arc" range per `algebra-1-opening.md` §1's own reasoning). Recommend splitting
into **Lesson 2** (`ALG2-COMBINE-LIKE-TERMS`, `ALG2-DISTRIB-PROP`, `ALG2-EVAL-EXPONENTS`, `ALG2-INEQ-VS-EQN` — 4
KPs, structural-manipulation-and-classification theme) and **Lesson 3** (`ALG2-WRITE-EXPR-CONTEXT`,
`ALG2-SOLVE-1STEP-ADDSUB`, `ALG2-SOLVE-1STEP-MULDIV`, `ALG2-SOLVE-2STEP` — 4 KPs, modeling-and-solving theme,
gated behind Lesson 2 since `ALG2-SOLVE-2STEP` needs `ALG2-COMBINE-LIKE-TERMS`). This document does not build
Lesson 3's slice — flagged as future work, not invented here.

---

## 6. Worked example — Stage 2: full KP Spec for `ALG2-COMBINE-LIKE-TERMS`

Same section structure, heading level, and field set as every entry in `content/knowledge-graph/algebra-1-
opening.md` §3, so this can be inserted into a Lesson-2 knowledge-graph slice document with no format
translation.

#### `ALG2-COMBINE-LIKE-TERMS` — Combine like terms in an expression
**Prerequisites:** `ALG1-COEFF-CONST-ID` (which itself hard-gates on `ALG1-TERM-ID` per algebra-1-opening.md §2 —
`ALG1-TERM-ID` is therefore already a transitive ancestor and is correctly NOT re-listed here as a second direct
edge, matching the approved KG doc's own convention of never drawing a transitively-redundant edge. `ALG1-TERM-ID`
does separately receive 35% encompassing/fractional spaced-retrieval credit from `ALG2-COMBINE-LIKE-TERMS`
practice per that document's §5 row 19 — a distinct, non-gating mechanism, not a second prerequisite.)
**Tier:** 1

**Definition:** Given an algebraic expression containing two or more terms, identify which terms are "like"
(same variable(s) raised to the same power — restricted to same single variable, no exponents beyond 1, for this
introductory KP; exponents are `ALG2-EVAL-EXPONENTS`'s scope, not this one's) and combine each like-term group
into a single term by adding/subtracting their coefficients, leaving unlike terms and the constant term
unchanged.

**Success criteria:**
- *Acquisition:* Given 6 expressions of increasing term count (3–5 terms, mixed signs, at least one expression
  with no combinable terms at all — a "trap" item verifying the student doesn't force-combine unlike terms),
  student correctly combines like terms in 5/6 items with no hints.
- *Retention:* ≥85% accuracy on like-term-combination items ≥3 days later, embedded inside harder items once
  `ALG2-DISTRIB-PROP` and `ALG2-SOLVE-2STEP` exist (per the encompassing-relation pattern established in
  `algebra-1-opening.md` §5).

**Common misconceptions:**
- Combines unlike terms by their surface similarity rather than checking the variable matches exactly (e.g.,
  treats $3x$ and $3y$ as combinable because both have coefficient 3, or combines $x$ and $x^2$ as "the same
  variable" — the exponent distinction is out of this KP's scope but the *error* of ignoring it belongs here).
- Drops a term's sign when regrouping (e.g., combines $5x - 3x + 2$ as $8x + 2$ instead of $2x + 2$, treating the
  $-3x$ as if it were $+3x$ once terms are reordered) — the identical signature error `ALG1-TERM-ID`'s own
  misconception list already named for term-splitting, now recurring at the combination step.
- Combines a variable term with the constant term (e.g., simplifies $4x + 7$ to "$11x$" or "$11$"), failing to
  recognize a constant is never "like" a variable term regardless of shared numeral appearance.
- Adds coefficients but also multiplies the variable's implicit exponent, producing $3x + 2x = 6x^2$ instead of
  $5x$ — imports a multiplication-of-exponents rule from a different (not-yet-taught) skill into a context where
  it doesn't apply.
- On the "trap" no-combinable-terms item, force-combines something anyway rather than reporting the expression
  is already fully simplified — over-applies the instruction "combine like terms" as "you must change something."

**Example items:**
- Tier 1: "Combine like terms: $3x + 5x$"
- Tier 2: "Combine like terms: $7x - 2x + 4$"
- Tier 3: "Combine like terms: $5x - 3x + 2y - y$"
- Tier 4: "Combine like terms: $8 + 3x - 5 - x$" *(constant terms are separated by a variable term in between,
  forcing the student to scan the whole expression rather than combine only adjacent terms)*
- Tier 4 (trap item): "Combine like terms: $4x + 3y - 2$" *(no like terms present; correct answer is that the
  expression is already fully simplified — tests the misconception above directly)*

**Encompassing relation:** practicing this KP gives partial credit back to `ALG1-TERM-ID` (35%) and
`ALG1-COEFF-CONST-ID` (30%) — both rows already exist verbatim in `algebra-1-opening.md` §5, rows 19–20 (that
table anticipated this KP by id even before this spec existed, which is exactly the kind of forward-consistency
the Curriculum Architect stage is responsible for preserving). Once `ALG2-SOLVE-2STEP` exists, add a new §5-style
row: `ALG2-SOLVE-2STEP → ALG2-COMBINE-LIKE-TERMS`, since a two-step equation with like terms on one side
re-exercises this skill as a sub-step of solving — that row is not authored here since it belongs to the
Lesson-3-scoped KP.

---

## 7. What Lesson 2 still needs (explicitly out of scope for this document)

Per the task boundary, this document stops after one fully-specified KP. Producing Lesson 2 for real would still
require, in order: (a) full stage-2 specs for the other 3 Lesson-2 KPs (`ALG2-DISTRIB-PROP`,
`ALG2-EVAL-EXPONENTS`, `ALG2-INEQ-VS-EQN`); (b) a stage-3 lesson skeleton in `en.json`'s exact shape; (c) a
stage-4 fully-tagged, fully-distractored 4-KP item bank plus a real standards-mapping pass (not reusing Lesson
1's, since these are new KPs); (d) at least one full Gauntlet round per §3 above; (e) stage-6 `es.json`/
`pl.json` siblings; (f) a stage-7 integration-notes update describing where the Lesson 2 District Gate sits and
what it unlocks. None of that is built here — only stage 1 (§5) and one stage-2 spec (§6) are, per the task's
explicit instruction not to write full Lesson 2 content.

---

## 8. First-design-call flags (where existing artifacts didn't cleanly dictate the answer)

Documented honestly, per this project's own sourcing-honesty convention (`content/standards/schema.md`'s
`verificationStatus` pattern) — these are calls this document made, not conventions it found already established:

1. **No canonical machine-readable (JSON) export of the knowledge graph exists yet.** The KG is authored and
   approved as Markdown for humans/LLM builders; `design/adaptive-engine.md` assumes structured data is
   available but nothing currently emits it. §4 names this as the single largest structural gap and proposes
   (but does not build) a JSON export that the lesson schema, standards mapping, and adaptive-engine threshold
   table would all derive from, rather than three independent prose-to-number transcriptions. This is a
   recommendation, not yet a built or approved artifact.
2. **Treating Stage 1's output as a partial knowledge-graph-slice draft, rather than inventing a distinct
   "Curriculum Architect document" format,** was a deliberate reading of handoff §4.2's "the graph is the single
   source of truth... lessons are ordered views over the graph" — but handoff §9 does list Curriculum Architect
   as a numbered stage with its own bullet, which could also be read as wanting its own artifact type. This
   document chose graph-continuity over stage-format-independence; flagged in case a future reviewer wants a
   separate lightweight "lesson roadmap" artifact distinct from the graph slice itself.
3. **The Lesson 2/3 split (§5.2's grouping recommendation)** is this document's own judgment call about
   cognitive load per lesson, calibrated against Lesson 1's 17-KP precedent — no prior document specifies how
   many KPs is "too many" for one lesson beyond `algebra-1-opening.md` §1's own informal remark about 17 being
   near the top of a workable range. A future Gauntlet round should treat this split itself as critic-checkable,
   not just the KPs' content.
4. **Localization's decimal/grouping-convention question (§2)** — whether Polish-locale content should use
   Polish decimal-comma conventions or hold to US-standard notation given the SAT/ACT/state-standards audience —
   is flagged, not resolved, since no existing approved artifact states a position either way.
5. **The KP-detail Markdown format (stage 2) has no JSON Schema equivalent**, unlike the lesson schema and the
   standards schema, both of which do. This document's §6 worked example is Markdown-only, matching
   `algebra-1-opening.md`'s own un-schema'd format; whether the KP graph should get a formal JSON Schema (as
   recommended in §4) or remain intentionally prose-first (since its main consumers so far have been human/LLM
   builders reading definitions and misconceptions, not runtime code) is an open call this document surfaces
   rather than settles.
