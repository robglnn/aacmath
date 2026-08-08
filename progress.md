# Axiom Rising — First Milestone Progress

Source of truth: `design/handoff.md`. This file is the live status board so any session can resume cleanly.

Legend: ⬜ not started · 🔶 builder in progress · 🟡 in critic loop (round N) · ✅ critic-passed · ⛔ blocked

## Pieces

| # | Piece | Status | Round | Owner artifact path | Biggest remaining gap |
|---|-------|--------|-------|----------------------|------------------------|
| 1 | Knowledge-point graph slice + prereqs (Algebra I opening) | ✅ | 5 | `content/knowledge-graph/algebra-1-opening.md` | **PASSED** — round 5 critic did exhaustive transitive-closure check on all 45 edges (not sampled), confirmed fully acyclic, zero redundancy, full 3-way index/detail/DAG consistency, stub tables complete. |
| 2 | Standards tagging schema (12 states + CCSS) | ✅ | 1 | `content/standards/schema.md` | PASSED round 1 — critic independently verified 5 cited codes (incl. fetching live NYSED PDF) + MN non-CCSS claim; all accurate |
| 3 | World / narrative + working titles + core loop mechanics | ✅ | 8 | `design/world.md` | **PASSED** — 8 rounds (see log). *Post-pass patch:* renamed "First Ignition"→"First Compile"/"Recompile" and clarified Riser rank's acquisition-only trigger, to resolve cross-document conflicts surfaced while building piece 8. Narrow, non-regressive edits. |
| 4 | Progress visualization concept | ✅ | 9 | `design/progress-visualization.md` | **PASSED** — 9 rounds (see log). *Post-pass patch:* added explicit Riser-rank exception (acquisition-pass, not Campaign Coverage %) to resolve a timing conflict with adaptive-engine.md's retention-gated Mastery, surfaced while building piece 8. Narrow, non-regressive edit — ranks 3-8's formula unchanged. |
| 5 | Lesson 1 full script + item set (EN) | ✅ | 4 | `content/lessons/algebra-1/lesson-01/en.json` | **PASSED** — 4 rounds: pool size (2→90 items), trivial-variant items (9 rewritten), one live arithmetic error in a distractor. Round 4 critic independently arithmetic-audited 10 fresh items across 5 KPs (none previously checked) — all correct, zero false claims found. 90 items, all 17 KPs covered, JSON valid, no regressions. |
| 6 | Lesson 1 localization (ES, PL) | ✅ | 3 | `content/lessons/algebra-1/lesson-01/{es,pl}.json` | **PASSED** — 3 rounds: 30 untranslated diagnostic-matching fields, then 6 more mis-categorized as "structural." Round 3 critic ran a maximally suspicious final sweep (domain-word regex + correctAnswer-key cross-reference for every remaining hit) plus a full Node structural diff (160 ids, 32 KaTeX fields, all identical across en/es/pl) and independently confirmed the ES/PL "less than"-reversal-trap preservation. Zero remaining issues. |
| 7 | Standards mapping applied to Lesson 1 knowledge points | ✅ | 1 | `content/standards/algebra-1-opening-mapping.json` | **PASSED** round 1 — critic independently verified 4 codes via web search incl. two corrections to schema.md's own earlier research (TX TEKS 6.7(B), FL MA.912.AR.1.1), confirmed row-count math and honest NEEDS_VERIFICATION usage. |
| 8 | In-world integration notes (Lesson 1 in the game world) | ✅ | 6 | `design/in-world-integration.md` | **PASSED** — 6 rounds: substance (spatial placement, triggers, diegetic framing, unlocks, retry state, progress-viz tie-in) passed clean rounds 1-2; rounds 3-6 were narrow, mechanical quote-transcription fixes on one recurring string, now resolved with a no-splice quoting convention. Also correctly surfaced (not invented away) 2 real conflicts between already-passed docs 3/4/10, both resolved with targeted patches. |
| 9 | Content pipeline skeleton + docs + worked example | ✅ | 3 | `pipeline/README.md` | **PASSED** — 3 rounds: transitively-redundant edge, then a self-consistency error about which edges were "new" vs. reproduced. Round 3 critic independently re-verified all 8 KP-index edges against the KG doc one final time (all present, none invented, none omitted) plus a broad sanity pass across all 7 pipeline stages, Gauntlet Loop description, and every quoted claim — all held up. |
| 10 | Adaptive/IRT/spaced-repetition/mastery-gate spec (stub) | ✅ | 5 | `design/adaptive-engine.md` | **PASSED** — 5 rounds, the last 4 all hand-traced arithmetic/design bugs in the worked example (credit-status guard, retention %, ability-update floor, and a real spaced-repetition design flaw where post-mastery half-life was never re-seeded). Round 5 critic independently verified the fix generalizes across the KP table's full 3-5 day/80-90% range, not just the one worked-example KP. |

## Acceptance criteria tracking (handoff §12) — ALL MET

- [x] Lesson 1 structured, EN/ES/PL, KaTeX, explicit-teaching sequence, mastery gate, immediate feedback — pieces 5, 6
- [x] Knowledge points defined, prereq-linked, tagged to target standards + CCSS — pieces 1, 7
- [x] Jurisdiction-accurate progress reporting for covered material — pieces 4 (Compact Ledger design), 7 (real mapping data)
- [x] Adaptive/spaced/mastery logic specified & stubbed — piece 10
- [x] Pipeline docs + working example (Lesson 2 producibility demonstrated) — piece 9
- [x] All major pieces passed ≥1 full Gauntlet Loop — all 10 pieces passed (rounds ranged 1-9)
- [x] Setting/mechanics recognizably Fortnite-like — piece 3, independently fact-checked against real Fortnite mechanics

## Status: FIRST MILESTONE COMPLETE — all 10 pieces critic-passed, all 7 acceptance criteria met.

## Reference bars (for critics)

- **Fortnite feel**: real third-person movement/building/approachability (sprint, jump, mantle, slide, build-edit, low-friction onboarding)
- **Math Academy / Skycak**: atomic knowledge points, explicit prereq DAG, encompassing/fractional credit, efficient sequencing
- **Zach Groshell explicit teaching**: I do/We do/You do, stated success criteria, worked + non-examples, brisk pace, low extraneous load
- **Real standards**: actual CA/NJ/MI/TX/NY + CCSS Algebra I document language (not invented codes)
- **KaTeX + EN/ES/PL fidelity**: clean renderable math, full translation (not machine-gloss), preserved math structure

## Log

- 2026-08-08: Handoff + reference image reviewed. Scaffold created. Progress board initialized. Beginning Round 1 builders for pieces 1–4 (parallel, independent).
- 2026-08-08 (resume): Verified builder drafts for pieces 1-4 exist and are substantial (not stale ⬜ as board previously showed). Launched fresh-context harsh critics on all four in parallel, plus started Lesson 1 (piece 5) builder concurrently since it's the highest-leverage deliverable and drafts 1-3 are usable inputs even pre-critic-pass.
- 2026-08-08 (completion): All 10 pieces reached critic-pass. Total gauntlet rounds across the run: piece 1 (5), piece 2 (1), piece 3 (8), piece 4 (9), piece 5 (4), piece 6 (3), piece 7 (1), piece 8 (6), piece 9 (3), piece 10 (5) — 45 rounds total. Real defect classes caught and fixed across the run: spurious/transitively-redundant DAG edges (pieces 1, 9, recurring), factual Fortnite-mechanics errors (piece 3, 2 instances), a pedagogy-law loophole around un-mastering (piece 3), a flattened narrative-influence gap requiring real content addition not just wording (piece 3, Valerian + Red Rising), glyph/numeric cross-reference drift across a single document (piece 4, 9 rounds), a non-functional mastery gate from an undersized item pool (piece 5), trivial-variant items undermining diagnostic validity (piece 5), a live arithmetic error in a shipped item (piece 5), a genuine spaced-repetition design flaw where the decay clock was never re-seeded (piece 10), cross-document conflicts between independently-authored approved docs (piece 8, surfaced not invented away), repeated quote-transcription drift (piece 8), and untranslated diagnostic-matching text hiding inside otherwise-complete localization (piece 6, 2 rounds). Two already-passed docs (world.md, progress-visualization.md) received small, targeted post-pass patches to resolve conflicts surfaced by later pieces — noted in their own rows above for traceability. Nothing was accepted on a builder's or critic's first pass at face value; every piece was independently re-verified via fresh-context critics, and several rounds involved active verification (web search against primary sources, hand-traced arithmetic, full structural diffs) rather than inspection alone.
