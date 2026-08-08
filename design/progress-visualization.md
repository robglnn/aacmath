# Progress Visualization Concept — "Axiom Rising"

**Status:** Design concept (Gauntlet target per handoff.md §11)
**Owner:** Builder — Progress Visualization
**Serves:** handoff.md §7 (Progress Visualization), §6 (Standards Alignment Strategy), §4.5 (Spaced Repetition + Mastery)

---

## 0. Design Thesis

Two screens, one shared data source, zero visual lies.

1. **The Axiom Chart** — a personal star map of the knowledge graph. Answers "where am I, and what's left?"
2. **The Compact Ledger** — a standards-certification dashboard. Answers "does my progress satisfy [jurisdiction]?"

Both are reached from a single in-world device, **the Slate** — a wrist/forearm holo-projector every Riser carries. Opening the Slate is diegetic: it's the same object a player checks in a mission-briefing cutscene, not a menu that breaks the fiction.

**The one rule that overrides every aesthetic decision below:** a node, a bar, a seal never shows more completion than the backend mastery/evidence state actually contains. Where a AAA game would normally round up, ease a meter forward for "feel," or let cosmetics imply achievement, this system refuses. Section 8 below enumerates the specific guardrails. Everything else — the constellation metaphor, the rank insignia, the charter-seal iconography — is skin on top of that discipline, never a substitute for it.

---

## 1. World Metaphor Key

| Real-world concept | In-world name | Visual object |
|---|---|---|
| Knowledge graph | **The Axiom Chart** | Personal star map, holo-projected |
| Knowledge point (node) | **Axiom-star** | Individual star with a state-encoded core |
| Prerequisite edge | **Conduit** (or "ley-line") | Line of light connecting two stars |
| Lesson (cluster of KPs) | **Constellation** | Named, fixed-shape grouping of stars |
| Course | **Campaign** | e.g. "Algebra I Campaign" |
| Mastery gate passed | **Ignition** | Star fully lit, sealed |
| Spaced-repetition decay | **Decay ring / Beacon** | Pulsing amber ring around an ignited star |
| Jurisdiction / state standards | **Dominion Charter** | A sector's legal requirement document |
| Standard | **Charter Clause** | One row/requirement in a Charter |
| Evidence of mastery | **Testimony** | Logged performance entries under a clause |
| Overall course completion → rank | **Riser Rank** | Insignia in the HUD corner |
| Cosmetic/social standing | **House Standing** | A *separate*, clearly-labeled meter — never conflated with rank |

The constellation metaphor is literal, not decorative: each lesson is authored with a **fixed, memorizable star-shape** (like Orion or the Big Dipper) so players build spatial memory of "the Factoring constellation" the way they'd learn a mission map. Layout is not force-directed chaos — designers hand-tune each constellation's shape once; the graph engine only decides *state*, not position.

---

## 2. Screen 1 — The Axiom Chart (Course + Knowledge Graph View)

### 2.1 Purpose
Show course position, remaining path, and per-node mastery state, at a legibility level that holds up past 20–50 nodes.

### 2.2 Zoom levels (this is how 30–50 nodes stay legible)

- **Level 0 — Campaign View (galaxy-scale):** the whole course. Each lesson renders as one **constellation silhouette** (its fixed shape), not individual stars. A constellation's overall glow/fill = % of its stars ignited. Conduits *between* constellations collapse into a small number of **bridge conduits** (aggregated cross-cluster prerequisite bundles) so the screen never shows more than ~1-2 lines between any two constellations, regardless of how many individual KP-to-KP edges they represent underneath.
- **Level 1 — Constellation View (zoom into one lesson):** individual axiom-stars and their real conduits appear, positioned in the lesson's fixed shape. Conduits leaving the frame toward neighboring constellations remain visible as short dimmed stubs pointing off-screen (so prerequisite context is never lost at this zoom level) with a small label ("→ Linear Equations Constellation").
- **Level 2 — Star Inspector (click/focus a single star):** a side panel opens (not a modal — the chart stays visible behind it) with: KP name and one-line definition, current state, prerequisite stars (mini thumbnails, clickable to jump), standards tags, last 5 Testimony entries (date, correct/incorrect, item snippet), and a single "Next Best Action" button (e.g., "Launch Retrieval Drill," "Continue Lesson 6").

### 2.3 Navigation aids on top of zoom
- **Filter by lesson:** selecting a constellation in the right-rail Flight Plan pans/zooms to it and dims all others to ~20% opacity.
- **Filter by state:** toggle chips — Not Introduced / In Progress / Mastered / Due for Review — dim non-matching stars chart-wide, at any zoom level. This is the primary tool for "show me everything at risk" or "show me everything left to start."
- **Search:** typing a KP name or a standard code flies the camera to the matching star and opens its inspector.
- **Review Queue tab:** a flat, non-map list of every star currently Due for Review, sorted by decay urgency (see §2.5), each with a one-click "Launch Retrieval Drill" — for players who just want the queue, not the map.

### 2.4 Wireframe — Campaign View (Level 0)

```
┌─ THE SLATE ─────────────────────────────────────────────────────────────────┐
│ [Campaign: Algebra I ▾]     Riser Rank: VECTOR   House: Vantage (73) ⓘ        │
├───────────────────────────────────────────────────────────────────────────┤
│ Filters: [ ] Not Introduced  [x] In Progress  [x] Mastered  [ ] Due (⚠3)     │
│ Search: [___________________]                     Campaign Coverage: 41%    │
├──────────────────────────────────────────┬──────────────────────────────────┤
│  LEVEL 0 — silhouettes only, no          │  FLIGHT PLAN (Lessons)           │
│  individual stars (zoom in for those)     │  01 ✺ Variables & Expressions    │
│                                            │  02 ✺ Order of Operations        │
│   ✺════✺  Variables & Expr  100% ⚠due(2)  │  03 ✧ Solving Linear Eq.  ← you  │
│      ‖                                    │  04 ○ Linear Inequalities        │
│   ✺───✺  Order of Operations  100% ⚠due(1)│  05 ○ Graphing Lines             │
│      ‖                                    │  06 ○ Systems of Equations       │
│   ✧───✧  Solving Linear Eq.  62% ← you    │  ...                              │
│      ‖                                    │  next unlocked: Lesson 04        │
│   ○┄┄┄○  Linear Inequalities  0%          │                                   │
│      ‖                                    │  [Review Queue (3) ⚠]            │
│   ○┄┄┄○┄┄┄○  Graphing Lines  0%           │                                   │
├──────────────────────────────────────────┴──────────────────────────────────┤
│ Legend: ✺ = fully ignited (100%, Mastered-equivalent) · ✧ = partially       │
│ ignited (In-Progress-equivalent, % shown) · ○ (dashed) = 0% ignited (Not    │
│ Introduced-equivalent) — same three glyphs and same meanings as §2.5's      │
│ per-star states, intentionally, just applied at constellation scale (see   │
│ note below) · ⚠(n) = n stars inside are flagged Due for Review, used       │
│ identically here, in the filter chip, and in the Review Queue count — one  │
│ due-glyph everywhere in this screen · only possible on a constellation     │
│ with ignited stars, so it can never appear on a 0% constellation like      │
│ "Linear Inequalities" above. Click any constellation to zoom to Level 1    │
│ and reveal its individual stars and their own per-star state (§2.5).      │
└───────────────────────────────────────────────────────────────────────────┘
```

Notes on the wireframe:
- **This intentionally reuses §2.5's exact per-star glyph vocabulary (✺/✧/○) at constellation scale, on purpose, rather than inventing a fourth set of symbols.** A constellation's aggregate state genuinely *is* the same three-way state (fully/partially/not-yet ignited) as a star's, just measured across many stars instead of one — reusing the identical glyph-and-meaning pair keeps the visual language consistent as a player zooms in and out, and avoids the exact multiplying-glyph-sets problem that caused earlier inconsistencies in this document. What Level 0 does NOT do is draw individual stars or per-star rings/badges inside a constellation silhouette — that finer-grained view is Level 1/2 only, per §2.2's actual legibility mechanism. The one Level-0-only addition is the `⚠(n)` due-badge, which has no per-star Level-0 equivalent shown here (a due star is still a Level-1/2 concept) and is visually distinct from ✺/✧/○ so it can layer on top of any of them without collision. A background decorative starfield (small, dim, unringed, non-interactive) may still render behind the silhouettes for atmosphere, but it carries zero state and is never confused with a real node.
- The Compact Ledger (§3.3) uses its own, deliberately disjoint glyph set (●/◐/◌) for clause status — a clause is a different kind of object from a knowledge point or constellation, and none of its three characters is shared with the ✺/✧/○/⚠ vocabulary used here, in either direction.
- Each label next to a silhouette is the constellation (lesson) name.
- `‖` marks a bridge conduit between constellations (aggregated prerequisite bundle).
- The right rail (Flight Plan) is the literal, ordered lesson list required by §7.1 — it's not replaced by the map, it runs alongside it, so a player who wants a plain checklist always has one.

### 2.5 Node state encoding (the core deliverable)

Every state has **three independent signals** stacked (fill/shape, icon glyph, and — where relevant — motion), so no state depends on color alone. The **Compact glyph** column below is this document's one formal, canonical assignment of single-character shorthand to per-star state — every other place in either screen that needs a per-star-state shorthand (e.g. KP chips inside the Compact Ledger, §3.3) must reuse these exact characters with these exact meanings, never assign them a different meaning, and never reuse them for an unrelated concept (see §3.3's own glyph set, which is deliberately disjoint from this one for exactly that reason).

| State | Compact glyph | Core fill | Ring | Icon badge | Motion | Meaning encoded |
|---|---|---|---|---|---|---|
| **Not Yet Introduced** | ○ (dashed) | Empty / unlit, charcoal silhouette | **Dashed** outline | none | Static (deliberately inert) | Player hasn't reached this KP yet. Visible so the path is honest about what's ahead, but visually "dead" — no partial credit implied. |
| **In Progress** | ✧ | Radial charge fill, 0–99%, cool blue-white gradient (like a reactor spinning up) | Solid thin ring | Small chevron badge (bottom-right) | Slow "breathing" pulse (~4s cycle) | Fill % = actual measured progress toward the mastery-gate criteria (IRT-based ability estimate / streak-to-date under retrieval conditions). **Fill is hard-capped below 100% until the real gate criterion fires** — it cannot cosmetically round up to look finished. |
| **Mastered** | ✺ | Full solid fill, warm white-gold "ignited" core | Solid ring, soft steady bloom | Stamped angular seal glyph ("Q.E.D. mark") | **No pulse.** Calm and steady — stillness itself signals "settled, done." | Backend mastery gate has fired under retrieval conditions (§4.5). This is never granted for streaks, XP, or cosmetic currency. |
| **Due for Review** | ✺ + amber ring (never a distinct base character — see rationale below) | *Retains* its gold ignited core (it WAS mastered — never demote the fill, that would be its own kind of lie) | Additional **rotating amber ring** layered outside the gold ring, like an orbital decay/warning beacon | Small shrinking-arc "decay" icon + overdue-day counter | Faster, attention-getting pulse on the amber ring only (core stays steady) | Spaced-repetition scheduler flagged this skill as due/overdue for retrieval. Distinct and actionable: clicking it launches a retrieval drill directly. |

Design rationale for **Due for Review** specifically: it is modeled as a state *layered on top of* Mastered, not a fifth unrelated color. This is the honest choice — the player did master it, so stripping the gold core to "look unmastered" would misrepresent history and would also make the map indistinguishable from "In Progress," destroying the very information a parent/teacher needs (has this ever been learned, or not yet?). The amber decay ring is the actionable, spaced-repetition-specific signal layered on that honest base.

### 2.6 Rank insignia & House Standing (kept visually separate from mastery, on purpose)

- **Riser Rank** (top-left of HUD) uses the canonical 8-rank ladder defined in world.md §2.3: **Null-Candidate → Riser → Solvent → Vector → Proof-Warden → Magnitude → Prime → Axiom**. **Solvent through Axiom** (ranks 3-8) are each a strict, transparent function of **Campaign Coverage %** (the aggregate of *Ignited* — fully Mastered, retention-check-passed — stars across the current course graph). Hovering the insignia shows the exact formula, e.g. "Vector requires 40% of Algebra I core stars ignited — you are at 41%." **Riser** (rank 2) is the one explicit exception, by design: per world.md §2.3 it fires on a player's *first knowledge point passing its acquisition check* (i.e., reaching `IN_PROGRESS_AWAITING_RETENTION` per design/adaptive-engine.md, not full Ignition/Mastery) — an onboarding milestone reachable within a single first session, not a coverage percentage. This is a deliberate, narrow carve-out for the very first rank only, resolving a real timing conflict: full retention-tested Mastery takes multiple days (adaptive-engine.md §4.1), so if Riser required true Campaign Coverage % like every later rank, the "RISER — Rank 1 of 8" beat in world.md §4's first-ten-minutes walkthrough would be mechanically unreachable that fast. No other rank gets this exception, no hidden weighting anywhere, no purchasable rank, no sub-tiers beyond these eight — a rank name is never invented or subdivided independent of world.md's ladder.
- **House Standing** (top-right, smaller, different iconography — a banner/crest, not a star) is explicitly cosmetic/social: earned through build challenges, combat events, seasonal participation, for whichever of the six canonical Houses (Cardinal, Vantage, Ferrous, Aurex, Convergent, Lumen — world.md §2.4) the player belongs to. It is labeled inline with a small (ⓘ) tooltip: *"House Standing reflects participation and seasonal events. It is not a measure of mastery."* This separation is the direct implementation of the handoff's non-negotiable that no mechanic may visually disguise non-mastery as progress — rank cannot be farmed by House activity, and House Standing cannot be mistaken for a mastery credential because it never appears inside the Axiom Chart itself, only in the persistent HUD chrome around it.

---

## 3. Screen 2 — The Compact Ledger (Standards Dashboard)

### 3.1 Purpose
When a jurisdiction is selected, show which required Charter Clauses (standards) are fully evidenced, partially evidenced, or missing — sourced from the *same* mastery data as the Axiom Chart, re-rendered against a different requirement set. Content and mastery data never change; only which clauses apply, and how they're labeled, changes.

### 3.2 World framing
In the Galactic Compact, a Riser's competencies must be **certified under a sector's Dominion Charter** to unlock travel/work permissions there (a light narrative reason for "state standards" that fits the Red Rising/Valerian bureaucracy-with-teeth tone, per the Hitchhiker's Guide influence — a touch of cosmic bureaucratic absurdity, e.g., flavor text: *"The Tycho Compact requires notarized proof you can, in fact, solve for x."*). Selecting a jurisdiction = requesting certification review under that sector's Charter.

### 3.3 Wireframe — Compact Ledger

```
┌─ THE SLATE — COMPACT LEDGER ─────────────────────────────────────────────────┐
│ Charter: [CA ▾]  CA · NJ · MI · TX · NY · IL · MO · FL · WA · DC · OH · MN · CCSS │
├───────────────────────────────────────────────────────────────────────────┤
│   ◎ 78% of California Algebra I Charter Fully Evidenced                     │
│      Fully Evidenced: 14      Partially Evidenced: 3      Missing: 1        │
│      "Content never changes with jurisdiction — only this ledger does." ⓘ    │
├───────────────────────────────────────────────────────────────────────────┤
│  ▾ Cluster: Seeing Structure in Expressions                                 │
│  ┌─────────────────────────────────────────────────────────────────────┐  │
│  │ ● A-SSE.1a  Interpret parts of an expression                         │  │
│  │   FULLY EVIDENCED  ✓seal                                              │  │
│  │   Knowledge points: [Variable Meaning] [Term/Coefficient ID]          │  │
│  │   Testimony: 8/2 ✓ evaluate, 8/3 ✓ evaluate, 8/5 ✓ retrieval drill    │  │
│  ├─────────────────────────────────────────────────────────────────────┤  │
│  │ ◐ A-SSE.1b  Interpret compound expressions by viewing parts as units  │  │
│  │   PARTIALLY EVIDENCED  ◐seal                                          │  │
│  │   Knowledge points: [Nested Expression Structure ✧in-progress]        │  │
│  │   Testimony: 8/4 ✓, 8/6 ✗ (error: term/factor confusion)              │  │
│  ├─────────────────────────────────────────────────────────────────────┤  │
│  │ ◌ A-SSE.1c  Consistency of units within an expression (CA add'l)      │  │
│  │   MISSING  ◌seal (dashed)                                             │  │
│  │   Knowledge points: [Unit Consistency Check — Not Yet Introduced]     │  │
│  │   Testimony: none yet                                                 │  │
│  └─────────────────────────────────────────────────────────────────────┘  │
│  ▸ Cluster: Reasoning with Equations                                        │
│  ▸ Cluster: Relationships Between Quantities                                │
├───────────────────────────────────────────────────────────────────────────┤
│ [Guardian Mode — parent/teacher view, no chrome, exportable]                │
└───────────────────────────────────────────────────────────────────────────┘
```

Status pill iconography (again, never color-only) — this is the Compact Ledger's own glyph set for **clause** status, deliberately disjoint from §2.5's per-**star** glyph set above (a clause and a knowledge point are different kinds of object and must never share a symbol with a different meaning):
- **Fully Evidenced:** filled circular seal (●) + solid checkmark glyph, green-gold.
- **Partially Evidenced:** half-filled seal (◐) + a distinct half-tone hatch pattern, amber.
- **Missing:** empty seal with **dashed outline** (◌, dashed), gray, no fill — deliberately NOT `○`, which is reserved exclusively for the Axiom Chart's "Not Yet Introduced" per-star state (§2.5); a clause being unassessed is not the same concept as a knowledge point not yet introduced, and the two screens must never share that character.
- **✓ / ✗ (checkmark / cross)** are used at two intentionally different granularities, both scoped entirely within the Ledger and never reused by the Chart: (1) as part of the Fully Evidenced seal itself ("✓seal," a clause-level certification mark, always paired with ● and never appearing alone), and (2) inside an individual Testimony log entry ("8/2 ✓ evaluate," "8/6 ✗ (error: term/factor confusion)") to mark whether that one logged item attempt was correct — a per-attempt outcome, not a certification. The two uses are distinguishable by context (attached to a seal vs. attached to a dated log line) but both mean "correct"/"incorrect" at their respective scope, the same dual-granularity-reuse pattern §2.5 uses for ✺/✧/○ at star vs. constellation scale.
- **◎ (header aggregate glyph)** is a fourth, distinct circle-family symbol used exactly once, in the Ledger's top summary line ("◎ 78% of California Algebra I Charter Fully Evidenced"). It is intentionally NOT a fourth per-clause seal state — it marks the Charter-wide aggregate percentage across all clauses, one level up from the per-clause ●/◐/◌ seals below it, the same way §2.4's Campaign Coverage % sits one level above individual constellation states on the Chart side. It never appears attached to an individual clause row.

Each clause row is expandable to show:
1. The specific **knowledge points** backing it (chips, clickable — jumps straight to that star in the Axiom Chart, Level 2 Inspector).
2. A **Testimony log** — the actual recent performance evidence (date, item outcome, and for wrong answers, the diagnosed error type), not just an aggregate score. This is what makes "fully evidenced" checkable/falsifiable by a skeptical parent or teacher rather than a black-box claim.

### 3.4 Concrete jurisdiction-switch walkthrough (CA → TX)

Same student, same underlying mastery state. Only the Charter changes.

1. **Student is viewing CA.** Row `A-SSE.1a "Interpret parts of an expression"` (Common Core-aligned) shows **Fully Evidenced** — backed by knowledge points *Variable Meaning* and *Term/Coefficient ID*, both Mastered, with 3 Testimony entries.
2. **Student switches Charter to TX** via the dropdown. The Axiom Chart underneath does not change at all — no stars move, no state changes, nothing is re-taught or re-tested. Only the Ledger re-renders:
   - The same clause reappears, now labeled with its **TX TEKS code** (e.g., `A.11A`, illustrative) instead of the CCSS code, but still **Fully Evidenced**, still pointing at the *same two knowledge points* and the *same Testimony log* — because the evidence didn't change, only which label/requirement it's being checked against.
   - The CA-only row `A-SSE.1c "Consistency of units within an expression"` **disappears entirely** from the TX list — TX's Charter doesn't require that clause, so it isn't shown as missing or as anything; it's simply not part of this jurisdiction's certification and would only reappear if the student switches back to CA.
   - A **TX-only clause** not present in the CA list appears, e.g. `A.12 "Evaluate functional models represented in tabular, graphical, and algebraic form"` (illustrative), shown as **Missing** because no knowledge point currently maps to it — this becomes visible only because TX Charter is now selected, immediately telling the student/parent "this jurisdiction wants something CA didn't."
3. The header stat recalculates independently per Charter: CA showed *78% Fully Evidenced (14/18 clauses)*; TX might show *71% (12/17 clauses)* — different denominators, same source data, because each Charter defines its own clause set (per handoff §6: content is authored once to the *union* of state requirements; the Ledger is simply a filtered/relabeled *view* over one shared mastery graph, never a separate content track).

This is the concrete mechanism required by §6: jurisdiction selection changes *reporting and emphasis only*; the knowledge graph, lessons, and items underneath are identical regardless of which Charter is active.

### 3.5 Guardian Mode
A toggle (bottom of both screens) strips cosmetic chrome (constellation art, insignia, House Standing, ambient motion) and renders the identical underlying data as a plain, large-text, high-contrast list with the same status iconography, exportable as PDF/CSV. This exists so a parent or teacher — who has zero interest in the sci-fi skin — can get the same truth without translating game metaphor first. It is not a "lesser" view; it reads from the exact same state as the game-native view, satisfying the informational-clarity half of the quality bar directly.

---

## 4. Accessibility (color is never the only signal, anywhere in either screen)

- **Redundant coding everywhere:** every mastery state and every clause status is encoded by *shape + icon + (where relevant) motion*, not hue alone — dashed vs. solid outlines, empty vs. half-filled vs. full seals, chevron/seal/decay-arc glyphs. A grayscale screenshot of either screen must remain fully readable; this is a build acceptance check, not a suggestion.
- **Colorblind-safe palette:** avoid red/green as the sole distinguishing pair; use blue → amber → gold-white progression (protanopia/deuteranopia/tritanopia-safe combinations), validated against a simulator before ship.
- **Pattern/texture mode:** an accessibility toggle overlays hatch/texture fills on status pills and node cores (diagonal hatch = partial, dot-fill = missing, solid = full) for users who need non-color differentiation even beyond icon shape.
- **Screen reader support:** every star and clause row exposes an ARIA label with full state in words, e.g. *"Knowledge point: Evaluating Algebraic Expressions. Status: Mastered. Last practiced 3 days ago. Not currently due for review."* For the worked A-SSE.1b example in §3.3 specifically, the label reads *"Standard A-SSE.1b, California Charter. Status: Partially evidenced. One supporting knowledge point, Nested Expression Structure, currently in progress and not yet mastered."* — generated directly from the same clause data shown visually in §3.3, never a separately-authored or illustrative figure, so the spoken and visual claims can never drift apart. Tab order follows graph/reading order, not visual position.
- **Motion-reduction setting:** all pulsing (breathing In-Progress core, rotating Due-for-Review beacon) can be replaced by a static badge plus a numeric readout (e.g., "62% to gate," "3 days overdue") for users sensitive to motion, and to satisfy `prefers-reduced-motion`.
- **High-contrast / text-scale modes:** both screens support a high-contrast theme and independent text scaling without breaking the constellation layout (Guardian Mode is the extreme end of this spectrum).
- **Input flexibility:** full keyboard navigation (tab through stars in graph order, arrow keys to move along conduits, enter to open Inspector) and controller navigation (D-pad panning, matching the game's console-first control scheme) — no interaction is mouse/touch-only.
- **Audio cues (optional, toggleable):** a soft ascending chime on Ignition (mastery achieved), a distinct low alert tone when a star newly enters Due for Review — reinforcement for low-vision players, off by default outside of settings-driven discovery.

---

## 5. Anti-Gamification Guardrails (explicit, non-negotiable per §7)

These are the specific mechanisms that make the "clear and honest" requirement enforceable rather than aspirational:

1. **Fill caps at truth.** The In-Progress radial fill is bound to the actual measured progress toward the mastery-gate threshold (IRT ability estimate / retrieval-condition streak per §4.4–4.5). It is never eased, rounded, or animated ahead of the real value for "juice."
2. **Ignition requires the gate, not activity.** A star only becomes Mastered when the backend mastery gate fires under retrieval conditions. Time spent, attempts made, or XP earned cannot ignite a star on their own.
3. **Due for Review cannot be dismissed cosmetically.** The amber decay ring can only be cleared by actually passing a retrieval drill on that knowledge point — not by a purchase, a streak elsewhere, or a "mark as reviewed" button.
4. **No gamified layer bleeds into these two screens.** Battle-pass tiers, cosmetic currency, streak counters, and daily-login rewards are never rendered inside the Axiom Chart or Compact Ledger. Those live in other game surfaces entirely, so these two screens stay legible as pure instruments of truth.
5. **Rank is a read-only function of Campaign Coverage, with one named exception.** Ranks 3-8 (Solvent through Axiom) are a strict function of Campaign Coverage % of Ignited stars, full stop — never boostable independent of graph mastery. Riser (rank 2) is the sole, explicitly-scoped exception (§2.6): it fires on a first acquisition-pass, not a coverage percentage, as a deliberate one-time onboarding milestone — this is a named carve-out for exactly one rank, not a loophole, and no other rank ever reads anything but true Ignited-star coverage. House Standing is visually and semantically walled off from rank entirely (§2.6).
6. **Ledger clause status is falsifiable.** Every "Fully/Partially Evidenced" claim expands to the literal Testimony entries behind it — dated, item-linked, outcome-shown — so a skeptical parent, teacher, or auditor can check the claim rather than trust a badge.
7. **Guardian Mode always available.** A no-chrome, identical-data view exists specifically so the honesty of the system can be checked without the sci-fi presentation layer in the way.

---

## 6. Data dependencies (pointer only — not this doc's scope)

Both screens are pure presentations over data specified elsewhere in the handoff and owned by other builders:
- Node state (§2.5) reads: IRT ability estimate + mastery-gate status (§4.4–4.5) and spaced-repetition due/overdue state (§4.5).
- Bridge conduits and constellation membership read: the prerequisite/encompassing graph (§4.2).
- Ledger clause status (§3) reads: the standards-tagging schema mapping knowledge points/items to jurisdiction codes (§6), evaluated per-jurisdiction at render time, never baked into content.
- Testimony entries read: the item-response/event log (student attempt history), the same store IRT parameter updates draw from.

No new backend concepts are introduced by this design; it only specifies how existing planned data is surfaced honestly and in a way that is native to the Axiom Rising world.
