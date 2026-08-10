# Where this is, and how to pick it up

Last updated: 2026-08-10. Read this first, then `progress.md` for the full round-by-round history.

## Live right now

- **https://robglnn.github.io/aacmath/** — Lesson 1 player (EN/ES/PL) + The Slate (Axiom Chart, Compact Ledger, Retention Drills)
- **https://robglnn.github.io/aacmath/game/** — the 3D hub world, with Lesson 1 wired in at the District Gate and the district beyond it

Publishing is automatic: `.github/workflows/pages.yml` deploys `docs/` on every push to `main`. Confirm a deploy with `gh run list --limit 3` and then `curl -sI https://robglnn.github.io/aacmath/game/`.

## The two source layouts that matter

- `docs/js/*` and `docs/data/*` are served **directly** by Pages and are **iframed by the in-world terminal**. Player-side fixes ship without rebuilding the game bundle. There must be exactly **one** copy of the lesson renderer — never fork it.
- `game/` is a separate Vite app. `npx vite build` from `game/` writes `docs/game/`. Never build while another agent is mid-edit in `game/src` — a broken bundle has shipped that way before.
- The lesson exists as **two copies per locale**: `content/lessons/algebra-1/lesson-01/{en,es,pl}.json` (authoring) and `docs/data/{en,es,pl}.json` (served). Nothing in the build enforces that they agree, and `pipeline/build-player-data.mjs` reads the *served* copy as its input. `game/scratch/content_text.mjs` now asserts the identity by hash — it caught a fix that had landed only in the authoring copy and therefore changed nothing a student saw.

## Check-before-you-commit sequence

```
node pipeline/build-player-data.mjs --check
node game/scratch/content_text.mjs        # $-delimiter pairing + content/docs hash identity
node game/scratch/answer_matcher.mjs      # no authored misconception graded correct, and no correct form graded wrong
node game/scratch/ledger_countable.mjs    # no jurisdiction claims anything off an uncountable code
node game/scratch/corrective.mjs          # every wrong answer shows the correct answer, 3 locales
node game/scratch/missscreen.mjs          # the failure screen, driven by a run that fails everything
node game/scratch/smoke_slate.mjs         # full standalone run + retention drills (minutes)
cd game && npx vite build && cd ..
node game/scratch/verify_build.mjs        # the BUILT game boots at /game/, 0 console errors
node game/scratch/verify_wire.mjs         # the authoritative end-to-end harness (many minutes)
node game/scratch/dcritic_fall.mjs
node game/scratch/district_walk.mjs
```

All of the above were green at the commit this file ships in EXCEPT `verify_wire.mjs` and `district_walk.mjs` — see "Not yet re-run" below.

## What landed in this commit

Three fresh-context adversarial critics (exploit / player experience / data integrity) all returned FAIL, and all three were right. Fixing them turned up three more defects nobody had reported.

1. **A 100% headline off an unconfirmed code.** `isCountable()` in `docs/js/ledger.js` blacklisted one status, so the fourth — `STALE_PENDING_REVISION`, on WA's *only* course-grain row, a code literally named `"HSA-CED.A.1 (expected)"` — counted by default. Now a whitelist (`VERIFIED_PRIMARY`, `VERIFIED_SECONDARY`); 7 jurisdictions correctly withhold their percentage.
2. **A wrong answer was a dead end.** 113 of 128 items are free-typed and carry ~1 authored distractor, so any unanticipated wrong answer got a generic banner offering a retry the code refuses, and never showed the correct answer. A student could lose 5 knowledge points across the 90-item gate and never once see a right answer. Every miss now carries the correct answer, the authored diagnosis when the mistake was anticipated, and an optional `feedback.reasoning`.
3. **The matcher graded authored misconceptions as correct** — 3 items × 3 locales, three separate causes (a list answer accepting one part; an object answer substring-matched so the word *variable* supplied the letter `r`). Fixed with a strict distractor veto, whole-token object matching, and list-vs-alternates classification.
4. **An unanswerable item was live in the mastery gate** — `i-trans-multistep-4` (EN) broke KaTeX `$` pairing and rendered prose as math.
5. **Item pools roughly doubled** (task #18) so a remedial re-check draws genuinely unseen items — which is what makes revealing the correct answer at the gate sound rather than an answer key.
6. **Copy and load fixes:** the drill queue no longer prints `w=0.0 · h=3d · p=100%` at students; Esc closes The Slate; the miss-screen headline is grammatical at 0/1/n in all three languages; the miss screen no longer stacks 16 near-verbatim prerequisite paragraphs.

## Task #18 is DONE and measured

`game/scratch/freshdraw.mjs` drives a real partial-miss run (fail 4 knowledge points, pass the rest — the only state that produces a remedial plan at all) and reads the runtime's **own** accounting back out of `state.remedial.plan.draw`. Before the pools were deepened, `unseenAvailable` and `drawnUnseen` were 0 for every failed KP. Now:

| KP | pool | required | unseen available | drawn unseen |
|---|---|---|---|---|
| ALG1-TERM-ID | 11 | 5 | 6 | 5 |
| ALG1-TRANS-SUB | 13 | 6 | 7 | 6 |
| ALG1-TRANS-DIV | 11 | 5 | 6 | 5 |

Every failed KP fills its entire re-check from items the student has never seen, with a spare left over. That is what makes revealing the correct answer after a wrong one — shipped this round — sound teaching rather than an answer key. The lesson went 128 → 229 items per locale (101 new, 303 objects across EN/ES/PL).

## KNOWN GAP, found in the last minutes and deliberately left failing

`content_text.mjs` now FAILS on **ALG1-EXPR-VS-EQN**: its gate pool is still 5 for `itemsRequired` 5, so a remedial re-check for that one knowledge point has zero unseen items and can only repeat — which, now that a wrong answer reveals the correct one, means re-showing items whose answers the student was already given. The other sixteen KPs were deepened to 11-13.

The cause is mine, not the authors: the five-cluster decomposition I fanned the authoring out over did not include this KP, so nobody owned it. `freshdraw.mjs` did not catch it because it can only sabotage a handful of KPs per run and structurally cannot see a shortfall in one it did not fail — the same trap this project keeps hitting, which is why the new check is STATIC and covers all 17.

**The check is left red on purpose.** Fix = author ~6 new items for ALG1-EXPR-VS-EQN in EN/ES/PL following the shape of `i-expr-vs-eqn-1..5`, merge into all three lesson files, `cp` to `docs/data/`, then `content_text.mjs` goes green on its own. Nothing else is blocked by it, and the other sixteen KPs are genuinely fixed.

## Not yet re-run — do this first when resuming

Only **`verify_wire.mjs`** is still outstanding against the district builder's changes to `game/src/{World,Player,BuildSystem,main}.js`. Everything else has now passed on that source: `verify_build.mjs` (190 colliders, 0 console errors, 0 failed requests), `dcritic_fall.mjs` (**216 runs, 0 falls, 0 lifts**), and `district_walk.mjs` (**`fell: []`, pass, walked out to r=79.9 and back to r=58.7 holding y=1.85 throughout**). `district_walk` exceeds a 10-minute foreground cap on a loaded machine — run it detached.

One unexplained detail worth a glance, not yet chased: `district_walk` reports **189** colliders where `verify_build` reports **190**. The likely benign explanation is that the two harnesses observe the scene in different gate states and the District Gate seal collider (`DistrictGate.js`) is present in one and not the other — but that is a guess, not a measurement.

The district builder terminated on a session limit before reporting; its changes are in the tree and its probes are in `game/scratch/bfix_*.mjs`. The workflow's final Verify phase (runtime verifier + fresh content critic on the ~90 new items) was also still running — its transcript is under `.claude/projects/…/subagents/workflows/wf_f38b37fb-5e3/`, and `journal.jsonl` there records every agent's actual return value.

## Open items

- ~~Task #18 verification~~ — DONE, see above. (was: confirm the runtime's own draw accounting now reports non-zero `unseenAvailable` per failed knowledge point during a remedial cycle. The pools are deep enough on paper (e.g. the multiply/divide cluster went 5 → 11 per KP); the runtime number is the proof.)
- **The district build-piece exploit.** `assertRingSafe()` proves its invariant over the *static* world at build time; `BuildSystem` pushes player-placed pieces into `world.colliders` at runtime and nothing re-checks. The design call is made and does not need relitigating: **building stays unrestricted** — it is a core verb, and a player who builds a tower and jumps off is exercising agency. The invariant is re-scoped instead: the static world guarantees *prevention*, player-built geometry guarantees *recovery*, and recovery must be proven adversarially rather than assumed.
- `pool-additions/` under the lesson folder is the authors' raw output, kept as provenance after the integrator merged it. Safe to delete once the content critic's verdict is in.

## The lesson this project keeps re-learning

**A builder's own harness tests the arrangement in which its bug cannot appear.** Six times now: the lesson failure path only asserted the all-correct run; the locale-wipe survived because every locale hop happened *before* the run; the district walk asserted `fell:[]` on seven legs that never mantled a prop; the parapet proof assumed the grounded mantle ceiling while `Player.update` also probes airborne; `assertRingSafe` runs before any player-placed collider exists; and this round's own corrective-feedback harness could not reach the mastery gate at all in its first version. Drive FAILURE, PARTIAL, MID-RUN and ADVERSARIAL states, and if a new harness passes first try, assume it is testing the wrong arrangement and make it fail on purpose first.

## Hard constraints

- Never restyle the HUD in `game/index.html` — twelve blind judges preferred it to the reference.
- Never fork the lesson renderer.
- Visual invariants: head/crown 0.00% near-clipped; sun `intensity × sin(elevation) ≈ 1.610`; hero cast-shadow screen aspect ≈ 2.8.
- Collider gotcha, which has bitten three times: call `group.updateMatrixWorld(true)` **before** registering colliders for a Group's children — including subtrees one and two levels down — and after `parent.add`.
