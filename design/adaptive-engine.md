# Adaptive Engine — IRT Item Selection, Spaced Repetition, and Mastery Gates

**Status:** Design + stub specification (Gauntlet target per handoff.md §11, acceptance item §12 "Adaptive / spaced / mastery logic")
**Owner:** Builder — Adaptive Engine
**Serves:** handoff.md §4.4 (IRT), §4.5 (Spaced Repetition + Mastery), §13 (start simple, harden with data)
**Consumes:** `content/knowledge-graph/algebra-1-opening.md` (KP definitions, mastery criteria, §5 encompassing table)
**Feeds:** `design/progress-visualization.md` (the four mastery states rendered on the Axiom Chart, §2.5)

---

## 0. Design Thesis

This document is the arithmetic behind two promises other documents already made:

1. The knowledge-graph doc promised every KP a **two-part mastery criterion** (acquisition check, then retention
   check) with exact numeric thresholds, and a **fractional-credit mechanism** where downstream practice keeps
   upstream KPs "warm" without separate items.
2. The progress-visualization doc promised that the fill percentage, the Mastered seal, and the Due-for-Review
   ring are never eased, rounded, or granted for activity — they reflect "real IRT ability estimates" and "a
   real gate" firing "under retrieval conditions."

Everything below is the mechanism that makes both promises literally true rather than aspirational: one ability
estimate per student per KP, one difficulty estimate per item, one forgetting-curve half-life per mastered KP,
and one state machine that reads only from real response logs — never from time-on-task, streaks, or XP.

**Scope boundary:** this document owns *selection, estimation, scheduling, and gating*. It does not own lesson
sequencing, explicit-teaching delivery, or remedial-reteach content (pedagogy engine, out of scope here) — it
only specifies the hooks (`trigger_remedial_reteach`, `unlock_dependents_provisionally`) those systems consume.

---

## 1. IRT Model Choice: 1PL (Rasch), Not Yet 2PL

### 1.1 Justification

Handoff §4.4 requires "at minimum 1PL/Rasch," and §13 explicitly permits starting simple and hardening with
data. Three concrete reasons 1PL is the right *starting* model for this content, not just the lazy one:

- **Item banks are deliberately small.** Every KP in the knowledge-graph doc runs its acquisition check on 5–6
  items (e.g. `ALG1-VAR-ID`: 5 items; `ALG1-TRANS-SUB`: 6 items). A 2PL discrimination parameter (`a`) needs
  tens of responses *per item* before its estimate is stable; with a 5–6 item bank per KP at launch, there is
  no student population yet to estimate `a` from, and a poorly-identified `a` is actively worse than assuming
  `a=1` uniformly (it can invert item ordering under noise). 1PL only needs a difficulty (`b`) per item, which
  degrades gracefully to a reasonable order-of-difficulty proxy even before real data exists (§1.3).
- **Specific objectivity.** Rasch models have the property that a student's ability estimate is comparable
  across any subset of items regardless of which ones they happened to see, and item difficulty is comparable
  regardless of which students happened to answer it. That separability is exactly what's needed to let a
  KP-level θ mean the same thing whether a student saw items {1,3,5} or {2,4,6} in their fixed-length
  acquisition set — 2PL does not preserve this property as cleanly, and it matters here because the
  acquisition check's item *set* is partly determined by surface-form-novelty constraints (§3.2), not by a
  fixed canonical set.
- **Upgrade path is explicit, not hand-waved (§9).** 1PL is a checkpoint, not a ceiling: once items accumulate
  enough exposures to compute real item statistics, this spec defines exactly when to recalibrate `b` and when
  to consider `a` at all.

### 1.2 Formal definition

- **Ability parameter θ**: one real-valued estimate per *(student, knowledge point)* pair, on the logit scale,
  representing the student's current mastery-in-progress of that atomic KP. KPs are atomic and independently
  gated (per the knowledge-graph doc), so θ is tracked per KP rather than as one course-wide ability — this
  matches the graph's own atomicity and lets each KP's gate read a number that means only one thing.
- **Item difficulty parameter b**: one real value per item, logit scale, shared scale with θ.
- **Probability of a correct response:**

```
P(correct | θ, b) = 1 / (1 + exp(-(θ - b)))
```

- Fisher information contributed by an item at a given θ: `I(θ, b) = P(θ,b) * (1 - P(θ,b))`, maximized at
  `b = θ` (this is what "maximize information" means concretely in §3).

### 1.3 Seeding initial difficulty from the knowledge-graph's Tier ranking

The knowledge-graph doc is explicit that its Tier 1–4 ranking is "a sequencing aid, not an IRT b-parameter" and
that real calibration happens once items are live. Until that data exists, item difficulty is seeded from two
tier signals already authored in the graph: the KP's own Tier (1–4, KP-level difficulty within the slice) and
the individual example item's Tier (1–4, within that KP's own item set):

```
KP_TIER_BASE   = {1: -1.5, 2: -0.5, 3: 0.5, 4: 1.5}   # logits, from KP-level Tier
ITEM_TIER_OFFSET = {1: -0.5, 2: 0.0, 3: 0.5, 4: 1.0}   # logits, from item-level Tier within the KP

b_proxy(item) = KP_TIER_BASE[kp.tier] + ITEM_TIER_OFFSET[item.tier]
```

Every item is stored with `b_source ∈ {"tier_proxy", "calibrated"}`. This is explicitly a **proxy to be
replaced**: it only encodes an ordinal ranking the KP authors already committed to, not a measured probability
of a real student answering correctly. §9 defines the recalibration trigger that flips `b_source` to
`"calibrated"` and discards the proxy value.

---

## 2. Ability Estimation — Online Update Rule

A full joint MLE re-fit after every response is unnecessary and too slow for real-time item selection. Instead,
each *(student, KP)* pair carries a Gaussian belief `(θ, σ²)` updated via a single Laplace/Gauss-Newton step
per response — a standard sequential Bayesian approximation for logistic (Rasch) response models:

```
# state: theta (mean), var (posterior variance), both logit-scale
def update_ability(theta, var, b_item, correct: bool) -> (theta_new, var_new):
    p = 1 / (1 + exp(-(theta - b_item)))
    info = p * (1 - p)                      # Fisher information of this observation
    var_new = 1 / (1 / var + info)          # precision accumulates with each response
    u = 1.0 if correct else 0.0
    theta_new = theta + var_new * (u - p)   # posterior mean shift, shrinks as var shrinks
    return theta_new, var_new
```

**Cold start.** Rather than seeding every new KP at a flat `θ=0, var=1`, a new KP's prior is warm-started from
the student's already-estimated θ on its **hard prerequisite** KPs (soft prerequisites are excluded — per the
knowledge-graph doc's own hard/soft convention, a soft edge is fluency support, not a load-bearing skill
relationship, so it should not bias the difficulty at which we start probing):

```
theta0 = weighted_mean(theta[p] for p in hard_prereqs(kp))     # weight = 1 / var[p], inverse-variance weighting
var0   = max(1.0, mean(var[p] for p in hard_prereqs(kp)) + 0.5) # inflate: prereq mastery doesn't guarantee this KP
```

This is purely a **selection accelerant** (§3, §7) — it only changes which item is shown first. It never
substitutes for a response on the KP itself; the mastery-gate functions in §6 read exclusively from that KP's
own direct response log, never from θ or from a prerequisite's history.

---

## 3. Item Selection Algorithm

Two selection modes exist, and they resolve the "maximize information" goal differently because they operate
under different constraints.

### 3.1 Mode A — Acquisition-check session (a KP currently `IN_PROGRESS_PRE_ACQUISITION`)

The knowledge-graph doc fixes the item **count** and **pass threshold** per KP (e.g. 5 items / 4 correct for
`ALG1-VAR-ID`; 6 items / 5 correct with ≥half order-reversing phrasing for `ALG1-TRANS-SUB`). That count is a
**pedagogical floor**, not a statistical stopping rule — IRT does not get to shorten it. What IRT *does* control
is which items, among the ones satisfying the KP's own composition and novelty rules, get shown:

```
def select_acquisition_item(kp_state, kp_config, item_bank):
    candidates = [
        i for i in item_bank[kp_state.kp_id]
        if i.surface_form_id not in kp_state.surface_forms_seen_this_attempt
    ]
    candidates = enforce_unmet_composition_quota(candidates, kp_state, kp_config)
    # e.g. ALG1-TRANS-SUB requires >= 3 of 6 items to carry the "reversing_phrase" tag;
    # if the attempt-so-far has used < required count with only enough slots left to hit it,
    # candidates are filtered down to reversing_phrase items only.
    if not candidates:
        log_content_bank_warning(kp_state.kp_id)   # bank too shallow for the novelty constraint; author more items
        candidates = item_bank[kp_state.kp_id]      # relax as last resort, never silently fail the session

    target_b = kp_state.theta
    return min(candidates, key=lambda i: abs(i.b - target_b))   # closest-to-theta = max Fisher information
```

No-repeated-surface-form is enforced structurally (filter, not a soft preference) because the knowledge-graph
doc states it as a hard property of the acquisition item set, not a scoring nicety.

### 3.2 Mode B — Practice / review selection (outside an active acquisition session)

This is where spaced retrieval and interleaving (handoff §4.5) actually happen. A weighted queue mixes three
sources every time the engine needs to hand the student a practice item:

```
def build_practice_queue(student):
    due = [ (kp, urgency(kp)) for kp in student.kps if kp.status == DUE_FOR_REVIEW ]
    awaiting_retention = [ kp for kp in student.kps
                            if kp.status == IN_PROGRESS_AWAITING_RETENTION and retention_eligible(kp) ]
    interleave_pool = [ kp for kp in student.kps if kp.status == MASTERED ]  # not yet due, still cycled in

    weighted = (
        [(kp, W_DUE * (1 + u))            for kp, u in due] +
        [(kp, W_RETENTION)                for kp in awaiting_retention] +
        [(kp, W_INTERLEAVE)               for kp in interleave_pool]
    )
    return weighted

def urgency(kp_state) -> float:
    # how far past the forgetting threshold this KP already is; feeds queue priority, not the gate itself
    return max(0.0, FORGETTING_THRESHOLD[kp_state.kp_id] - p_recall(kp_state, now())) 

def select_practice_item(student):
    kp = weighted_sample(build_practice_queue(student))
    candidates = [i for i in item_bank[kp.kp_id] if i.surface_form_id not in kp.recent_surface_forms(window=10)]
    return min(candidates, key=lambda i: abs(i.b - kp.theta))
```

`W_DUE > W_RETENTION > W_INTERLEAVE` by design default (e.g. 5 : 3 : 1) — overdue retrieval always wins over
pure variety, matching handoff §4.5's "mandatory and efficient" language for spaced retrieval, while still
guaranteeing mastered material keeps recirculating (interleaving) even when nothing is technically due.

---

## 4. Spaced-Repetition Scheduling: Forgetting Curve + Encompassing Credit

### 4.1 Forgetting-curve model

A simplified half-life regression model (Ebbinghaus-style exponential decay, à la Settles & Meeder's Duolingo
half-life regression, kept intentionally simple per handoff §13):

```
p_recall(kp_state, now) = 2 ** ( -days_between(kp_state.last_practiced_at, now) / kp_state.half_life_days )
```

**Seeding h₀ at acquisition.** At the moment a KP passes its acquisition check, its half-life is seeded from
the knowledge graph's *own* retention window for that KP (3 days for most KPs, 5 for the higher-complexity ones)
— this short value is intentional here, since it only has to survive until the retention check itself:

```
kp_state.half_life_days = kp_config.retention_window_days
```

**Re-seeding h₀ at true mastery.** Passing the retention check is materially stronger evidence than raw
acquisition — it was tested after a time floor, under a stricter interleaved-with-other-KPs condition, at the
KG's own tighter accuracy bar. Reusing the same short `retention_window_days` value as the ongoing post-mastery
decay half-life would be a modeling error: at an 85-90% forgetting threshold, a 3-5 day half-life crosses that
threshold within 1-3 days of mastery (`p_recall = 2^(-d/h)`, so `d = h · (-log2(threshold))` — e.g. for
`h=3, threshold=0.85`, `d≈0.70 days`), flipping nearly every freshly-mastered KP to Due for Review almost
immediately and defeating the entire point of "spaced" repetition. `on_retention_result` (§6.2) therefore
re-seeds the clock on the `PASS` transition:

```
kp_state.half_life_days *= INITIAL_POST_MASTERY_HALF_LIFE_MULTIPLIER   # stub default: 4, see §9 hardening path
```

`INITIAL_POST_MASTERY_HALF_LIFE_MULTIPLIER` is a flat, uncalibrated stub (per handoff §13: start simple, harden
with data) standing in for what should eventually be a per-KP or per-student empirical forgetting-curve fit;
its only job for this milestone is to keep the post-mastery interval from being absurdly short by construction.

**Due-for-Review trigger.** A Mastered KP flips to Due when the model predicts the student would now fail the
KP's *own* retention-check accuracy bar — reusing the KG's own number as the decay threshold instead of an
arbitrary constant:

```
FORGETTING_THRESHOLD[kp_id] = kp_config.retention_accuracy_threshold   # 0.85, 0.90, or 0.80 per KP (§6.1 table)

def nightly_decay_sweep(all_kp_states, now):
    for state in all_kp_states:
        if state.status == MASTERED and p_recall(state, now) < FORGETTING_THRESHOLD[state.kp_id]:
            state.status = DUE_FOR_REVIEW
            emit_event("kp_due_for_review", state)
```

**Half-life update on direct response** (testing-effect-informed: a successful recall after a longer gap
strengthens memory more than an easy, early one):

```
def apply_direct_response(kp_state, correct, now):
    if kp_state.status == MASTERED and not correct:
        # a real failure is stronger evidence than the decay curve's estimate; act immediately, don't wait
        # for tonight's sweep
        kp_state.half_life_days *= GAMMA_FAIL          # e.g. 0.5 — memory judged weaker than modeled
        kp_state.status = DUE_FOR_REVIEW
        return

    if correct and kp_state.status in (MASTERED, DUE_FOR_REVIEW):
        elapsed = days_between(kp_state.last_practiced_at, now)
        overdue_ratio = elapsed / kp_state.half_life_days
        boost = 1 + BETA * max(0, overdue_ratio - 1)   # bigger boost the more overdue the successful recall was
        kp_state.half_life_days *= boost
        kp_state.last_practiced_at = now
        if kp_state.status == DUE_FOR_REVIEW:
            kp_state.status = MASTERED                  # only a direct correct response clears Due (§6.3)
```

### 4.2 Encompassing / fractional-credit mechanism (knowledge-graph §5, made concrete)

The knowledge-graph doc's own rule: *"a 50% credit event is worth half as much review-interval extension as a
direct correct answer... [and] only applies on a correct downstream response."* That sentence is implemented
literally, not just logged, as a partial forward-shift of the upstream KP's decay clock plus a scaled half-life
boost:

```
def apply_encompassing_credit(student, downstream_item, correct, now):
    if not correct:
        return   # KG §5: incorrect downstream response never penalizes the upstream KP

    for credit in downstream_item.encompassing_credits:
        if credit.condition_tags and not credit.condition_tags.issubset(downstream_item.composition_tags):
            continue   # conditional row (e.g. MULTISTEP -> TRANS-SUB only if this item used subtraction)

        upstream = student.kp_state[credit.upstream_kp_id]
        if upstream.status not in (IN_PROGRESS_AWAITING_RETENTION, MASTERED, DUE_FOR_REVIEW):
            continue   # requires an upstream KP that has already passed its OWN acquisition check and
                       # therefore already has a real half_life_days/last_practiced_at decay clock running
                       # (set by on_acquisition_result -- see step 4 of the worked example, §8). A KP that's
                       # NOT_YET_INTRODUCED or still mid-acquisition (plain IN_PROGRESS, pre-pass) has no such
                       # clock to extend. Crucially this function only ever shifts an EXISTING clock -- per
                       # Design Tension #2 below, credit never itself changes a KP's status (never promotes
                       # IN_PROGRESS_AWAITING_RETENTION to MASTERED, and never flips DUE_FOR_REVIEW back to
                       # MASTERED) -- only a direct item response on the KP itself can do that.

        elapsed_gap = days_between(upstream.last_practiced_at, now)
        # move the clock forward by `fraction` of the elapsed gap: at fraction=0.5 this is exactly
        # "half as much review-interval extension as a direct correct answer" (a direct answer = fraction 1.0,
        # i.e. a full reset of last_practiced_at to now)
        upstream.last_practiced_at += credit.fraction * elapsed_gap

        overdue_ratio = elapsed_gap / upstream.half_life_days
        boost = 1 + credit.fraction * BETA * max(0, overdue_ratio - 1)
        upstream.half_life_days *= boost

        log_testimony(upstream.kp_id, source="encompassing_credit",
                       downstream_item=downstream_item.item_id, fraction=credit.fraction, at=now)
        # NOTE: this can delay/prevent Due-for-Review, and can reduce overdue severity once already Due,
        # but never flips DUE_FOR_REVIEW -> MASTERED by itself. See Design Tension #2.
```

Every row of the knowledge-graph's §5 table (all 24 entries, including the four conditional `TRANS-MULTISTEP`
rows and the `TRANS-REVERSE` "whichever operation matches" row) is data — `(downstream_kp_id, upstream_kp_id,
fraction, condition_tags)` — consumed by this one function, not special-cased per row.

---

## 5. Data Model (stub)

```python
class ItemParams:
    item_id: str
    kp_id: str
    b: float                                  # 1PL difficulty, logit scale
    b_source: Literal["tier_proxy", "calibrated"]
    tier: int                                 # 1-4, KG-authored, used only for b_proxy seeding
    surface_form_id: str                      # groups near-duplicate phrasing/structure
    composition_tags: set[str]                # e.g. {"reversing_phrase"}, {"grouped"}, {"negative_value"}
    encompassing_credits: list[EncompassingCredit]

class EncompassingCredit:
    upstream_kp_id: str
    fraction: float
    condition_tags: Optional[set[str]]        # None = unconditional

class StudentKPState:
    student_id: str
    kp_id: str
    status: Literal["NOT_YET_INTRODUCED", "IN_PROGRESS_PRE_ACQUISITION",
                     "IN_PROGRESS_AWAITING_RETENTION", "MASTERED", "DUE_FOR_REVIEW"]
    theta: float
    theta_var: float
    acquisition_attempt_log: list[ItemResponse]     # cleared each new attempt
    surface_forms_seen_this_attempt: set[str]
    acquisition_passed_at: Optional[datetime]
    retention_window_log: list[ItemResponse]        # cleared on retention FAIL, kept on PASS
    mastered_at: Optional[datetime]
    half_life_days: Optional[float]
    last_practiced_at: Optional[datetime]

class ItemResponse:
    item_id: str
    correct: bool
    hint_used: bool
    timestamp: datetime
    context: Literal["acquisition", "retention", "review_drill", "practice"]
```

---

## 6. Mastery Gate — Two-Part State Machine

### 6.1 Per-KP threshold table (read verbatim from the knowledge-graph doc — no invented numbers)

| KP | Acq. items | Acq. correct | Acq. composition requirement | Retention window | Retention accuracy | Retention composition requirement |
|---|---|---|---|---|---|---|
| `ALG1-VAR-ID` | 5 | 4/5 | none beyond mixed 1/2-variable, no repeat surface form | ≥3 days | ≥85% | embedded in harder items |
| `ALG1-VAR-MEANING` | 5 | 4/5 | + one-sentence justification | ≥3 days | ≥85% | — |
| `ALG1-EXPR-RECOGNIZE` | 6 | 5/6 | mixed expr/eqn/ineq/non-math | ≥3 days | ≥85% | — |
| `ALG1-EXPR-VS-EQN` | 5 | 4/5 | + justification referencing "=" | ≥3 days | ≥85% | probes solve-vs-evaluate consequence, not rote |
| `ALG1-TERM-ID` | 5 | 4/5 | 2–4 terms, mixed signs | ≥3 days | ≥85% | ≥1 leading-negative-term item |
| `ALG1-COEFF-CONST-ID` | 5 | 4/5 | — | ≥3 days | ≥85% | ≥1 implicit-coefficient (1 or −1) item |
| `ALG1-TRANS-ADD` | 5 | 4/5 | no repeated vocab/structure | ≥3 days | ≥85% | interleaved with other translation KPs |
| `ALG1-TRANS-SUB` | 6 | 5/6 | ≥half reversing-phrase items | ≥3 days | ≥85% | reversing phrasing specifically re-tested |
| `ALG1-TRANS-MUL` | 5 | 4/5 | — | ≥3 days | ≥85% | — |
| `ALG1-TRANS-DIV` | 5 | 4/5 | ≥2 dividend/divisor-order items | ≥3 days | ≥85% | — |
| `ALG1-TRANS-MULTISTEP` | 5 | 4/5 | ≥3 distinct operation-pairings, correct parens | ≥5 days | ≥80% | — |
| `ALG1-TRANS-REVERSE` | 5 | 4/5 | round-trip-check grading | ≥3 days | ≥85% | — |
| `ALG1-EVAL-SUBST` | 5 | 5/5 | near-ceiling, no simplification | ≥3 days | ≥90% | embedded in `ALG1-EVAL-*` items |
| `ALG1-EVAL-1OP` | 6 | 5/6 | spans all 4 operations | ≥3 days | ≥85% | — |
| `ALG1-EVAL-MULTIOP` | 6 | 5/6 | distributed/non-distributed, grouped/ungrouped | ≥3 days | ≥85% | — |
| `ALG1-EVAL-NEGATIVE` | 6 | 5/6 | varied structures, negative inputs | ≥5 days | ≥80% | — |
| `ALG1-EVAL-MULTIVAR` | 5 | 4/5 | ≥1 negative-value item | ≥5 days | ≥80% | — |

This table (plus `MIN_RETENTION_ITEMS`, an engine-level stub default of 5 — the knowledge-graph doc specifies
an accuracy bar for retention but not a sample-size floor, so this spec adds one to avoid a single-item pass/
fail decision) is the only place thresholds live; the state-machine functions below never hardcode a number.

### 6.2 State transition functions

```python
def evaluate_acquisition_attempt(kp_state, kp_config) -> Literal["PENDING","PASS","FAIL"]:
    responses = kp_state.acquisition_attempt_log
    if len(responses) < kp_config.acquisition_item_count:
        return "PENDING"
    if any(r.hint_used for r in responses):
        return "FAIL"                          # "no hints" is a hard requirement, not a scoring weight
    correct_count = sum(r.correct for r in responses)
    if correct_count >= kp_config.acquisition_correct_threshold \
       and composition_quota_met(responses, kp_config.acquisition_composition):
        return "PASS"
    return "FAIL"

def on_acquisition_result(kp_state, kp_config, result, now):
    if result == "PASS":
        kp_state.status = "IN_PROGRESS_AWAITING_RETENTION"
        kp_state.acquisition_passed_at = now
        kp_state.half_life_days = kp_config.retention_window_days
        kp_state.last_practiced_at = now
        unlock_dependents_provisionally(kp_state.kp_id)   # hard-prereqs only; see knowledge-graph doc's own rule
    elif result == "FAIL":
        kp_state.acquisition_attempt_log = []
        trigger_remedial_reteach(kp_state.kp_id)          # pedagogy-engine hook, out of scope here

def evaluate_retention_window(kp_state, kp_config, now) -> Literal["PENDING","PASS","FAIL"]:
    if now < kp_state.acquisition_passed_at + timedelta(days=kp_config.retention_window_days):
        return "PENDING"                        # hard time floor -- not accelerable by ability, ever
    responses = kp_state.retention_window_log
    if len(responses) < MIN_RETENTION_ITEMS:
        return "PENDING"
    accuracy = mean(r.correct for r in responses)
    if accuracy >= kp_config.retention_accuracy_threshold \
       and composition_quota_met(responses, kp_config.retention_composition):
        return "PASS"
    return "FAIL"

def on_retention_result(kp_state, result, now):
    if result == "PASS":
        kp_state.status = "MASTERED"
        kp_state.mastered_at = now
        kp_state.last_practiced_at = now
        kp_state.half_life_days *= INITIAL_POST_MASTERY_HALF_LIFE_MULTIPLIER  # see §4.1 re-seeding rationale
        emit_event("ignition", kp_state)         # this is the only place a star may go gold — see §6.3
    elif result == "FAIL":
        kp_state.retention_window_log = []
        trigger_remedial_reteach(kp_state.kp_id)
```

`unlock_dependents_provisionally` only fires `NOT_YET_INTRODUCED -> IN_PROGRESS_PRE_ACQUISITION` for a
dependent KP once **every hard prerequisite** (per the knowledge-graph doc's hard/soft edge convention) has at
least passed its own acquisition check — soft prerequisites never gate this transition, matching the KG's
explicit example (`PRE-ARITH-FRACDEC ⇢ ALG1-TRANS-DIV`).

### 6.3 Mapping to progress-visualization.md's four states

| Adaptive-engine internal status | progress-visualization.md state | Notes |
|---|---|---|
| `NOT_YET_INTRODUCED` | Not Yet Introduced | — |
| `IN_PROGRESS_PRE_ACQUISITION` | In Progress | fill % = a monotonic function of θ and attempt progress (§6.4), never eased |
| `IN_PROGRESS_AWAITING_RETENTION` | In Progress | acquisition passed, still shown as In Progress — Mastered requires *both* checks (progress-viz guardrail #2) |
| `MASTERED` | Mastered | only entered via `on_retention_result(... "PASS" ...)` — never via streak, XP, or time |
| `DUE_FOR_REVIEW` | Due for Review | retains the Mastered visual core per progress-viz's own rationale; cleared only by `apply_direct_response(..., correct=True, ...)` (§4.1) |

### 6.4 Honest fill-percentage formula (feeds progress-viz's "never eased" guardrail)

```
fill_percent(kp_state, kp_config) =
    if status == IN_PROGRESS_PRE_ACQUISITION:
        # progress toward the acquisition bar itself -- count-based, not theta-based, because the gate
        # criterion IS a count (k of N correct), and theta could look "high" from very few noisy responses
        min(99, 100 * correct_so_far / kp_config.acquisition_correct_threshold)
    elif status == IN_PROGRESS_AWAITING_RETENTION:
        # acquisition is done; remaining gap is purely the retention window/accuracy, which cannot be
        # rushed, so fill sits high but explicitly capped below 100 until ignition (progress-viz guardrail #1)
        min(99, 90 + 9 * retention_progress_fraction(kp_state, kp_config))
    elif status in (MASTERED, DUE_FOR_REVIEW):
        100
```

---

## 7. Talented-Student Acceleration — Mechanism and Hard Floors

**What actually speeds a strong student up:**

1. **Information-maximizing item choice** (§3) converges θ's posterior variance faster per item — a student
   answering consistently near-ceiling gets routed straight to harder, more diagnostic items instead of
   wasting fixed slots on easy warm-ups, so the *quality* of the mandatory N items is higher.
2. **Prerequisite-informed cold start** (§2) starts θ near where it's likely to land, so early items in a new
   KP are already close to maximally informative rather than wasted on calibration.
3. **Provisional unlock on acquisition pass** (§6.2) lets a strong student range into new KPs while earlier
   KPs' retention windows are still ticking in the background — the KG's own mechanism for "skip ahead without
   actually skipping."
4. **Encompassing fractional credit** (§4.2) means a talented student doing harder downstream work keeps easier
   upstream KPs' clocks extended automatically, without spending dedicated review time re-doing easy items —
   the literal mechanism the KG describes as letting a strong student "skip ahead... while the system still
   keeps easier prerequisites warm."

**What never accelerates, regardless of θ or confidence (handoff §4.6's "no skip everything because high
score"):**

- The acquisition item **count** (`kp_config.acquisition_item_count`) — a fixed pedagogical floor, never
  shortened by early statistical confidence.
- The retention **time floor** (`kp_config.retention_window_days`) — `evaluate_retention_window` returns
  `PENDING` unconditionally until real calendar time has elapsed, no matter how confident θ is.
- The retention **sample floor** (`MIN_RETENTION_ITEMS`) — a single lucky correct answer cannot pass retention.
- Clearing **Due for Review** — always requires one real, direct, correct response under `apply_direct_response`
  (§4.1); no queue reprioritization or credit event performs this transition on its own (§6.3).

---

## 8. Worked Example (concrete trace, not aspirational)

Student S, KP `ALG1-TRANS-SUB` (acquisition: 6 items / 5 correct, ≥half reversing-phrase; retention: ≥3 days,
≥85%, reversing phrasing re-tested).

1. **Cold start:** hard prereq `ALG1-VAR-MEANING` has `θ=1.2, var=0.4` for S. Warm-started
   `θ0=1.2, var0=1.0` (inflated) for `ALG1-TRANS-SUB`.
2. **Item 1** selected near `b≈1.2` (i.e. `b≈θ0`, maximizing information for this pick) → S answers correctly.
   Hand-tracing `update_ability` with `θ=1.2, var=1.0, b=1.2, correct=True`: `p=1/(1+e^{-(1.2-1.2)})=0.5`,
   `info=p(1-p)=0.25`, `var_new=1/(1/1.0+0.25)=1/1.25=0.8`, `θ_new=1.2+0.8(1-0.5)=1.6` → **`θ=1.6, var=0.8`**
   (note `var_new≥0.8` is a hard floor of this update from `var0=1.0` regardless of item choice, since
   `info≤0.25` is maximized exactly at `b=θ`; no single response can push posterior variance below that floor).
3. Items 2–6 selected progressively closer to the rising θ, respecting the "≥3 of 6 reversing-phrase" quota
   (forced onto reversing-phrase items for slots 4–5 since only one had appeared by then). S gets 5/6 correct,
   no hints, quota met → `evaluate_acquisition_attempt` → `PASS`.
4. `on_acquisition_result`: status → `IN_PROGRESS_AWAITING_RETENTION`, `half_life_days = 3`,
   `last_practiced_at = now`, dependents (`ALG1-TRANS-MULTISTEP`, `ALG1-TRANS-REVERSE`) provisionally unlocked
   for S even though `ALG1-TRANS-SUB` itself isn't Mastered yet.
5. **Day 2:** S answers an `ALG1-TRANS-MULTISTEP` item correctly that happens to use subtraction phrasing.
   `apply_encompassing_credit` fires the `TRANS-MULTISTEP → TRANS-SUB, 30%, condition="uses_subtraction"` row:
   `last_practiced_at` shifts forward by 30% of the 2-day gap (~0.6 days). Hand-tracing the boost term with
   these numbers — `elapsed_gap=2, half_life_days=3` → `overdue_ratio≈0.667` → `max(0, overdue_ratio-1)=0` →
   `boost=1` — correctly gives *no* half-life boost here: `ALG1-TRANS-SUB` isn't overdue yet at Day 2, so
   there's no overdue severity to reduce. Credit still does real work in this case purely through the
   `last_practiced_at` shift, which is the expected behavior, not an omission.
6. **Day 5 (retention eligible from Day 3):** `evaluate_retention_window` starts admitting retention-tagged
   items once `MIN_RETENTION_ITEMS` (5) is reachable, specifically re-testing reversing phrasing. S is given 7
   such items (above the floor, since a tight 5-item window leaves no margin against `ALG1-TRANS-SUB`'s 85%
   threshold) and gets 6/7 correct (~85.7% ≥ 85%) → `PASS` → `on_retention_result` → status → `MASTERED`,
   `last_practiced_at = Day 5`, `half_life_days` re-seeds from 3 to `3 × INITIAL_POST_MASTERY_HALF_LIFE_MULTIPLIER
   (4) = 12`, ignition fires, Axiom Chart shows the gold seal.
7. **Day ~8:** solving `p_recall = 2^(-d/12) < 0.85` for `d` gives `d > 12 × (-log2(0.85)) ≈ 12 × 0.2345 ≈ 2.81
   days` past `last_practiced_at` (Day 5) — so the nightly sweep first finds `p_recall` below threshold on the
   night of Day 7 going into Day 8. Status flips to `DUE_FOR_REVIEW`, amber ring appears. (This ~3-day
   post-mastery window, not the multi-week interval a mature spaced-repetition system would eventually reach,
   is exactly the "start simple, harden with data" stub named in §9 — real calibration should lengthen it.)
8. S answers a direct retrieval drill correctly → `apply_direct_response` → half-life boosted (overdue-recall
   bonus), status → back to `MASTERED`.

---

## 9. Hardening Path (per handoff §13)

- **Item recalibration trigger:** once an item accumulates ≥30 responses across the student population,
  recompute its `b` via Rasch conditional/joint MLE (or the classical PROX method) from real response data;
  flip `b_source` to `"calibrated"` and drop the tier proxy for that item.
- **2PL upgrade trigger:** only after (a) most items in a KP are `"calibrated"`, and (b) Rasch infit/outfit fit
  statistics on those items show genuine misfit (discrimination heterogeneity), not before. This keeps 2PL a
  data-justified upgrade rather than a default, per §13.
- **MIN_RETENTION_ITEMS, GAMMA_FAIL, BETA, INITIAL_POST_MASTERY_HALF_LIFE_MULTIPLIER, W_DUE/W_RETENTION/W_INTERLEAVE** are engine-level constants not
  specified by the knowledge-graph doc; they should be tuned once real retention/decay data exists, but their
  *existence* and role are fixed by this spec now so the stub is runnable today.

---

## 10. Design Tensions Resolved

1. **Fixed acquisition item count vs. IRT's instinct to stop early.** IRT information-maximization only
   chooses *which* items fill the KG's mandated N-item slot; it never shortens N, even when θ's posterior
   variance would statistically justify stopping sooner (§3.1, §7).
2. **Encompassing credit "extends the forgetting-curve clock" (KG §5) vs. progress-viz's guardrail that Due-for-
   Review "can only be cleared by an actual passed retrieval drill."** Resolved by scope: fractional credit can
   delay or prevent entry into Due (while still Mastered) and can reduce overdue severity once already Due, but
   the `DUE_FOR_REVIEW -> MASTERED` state flip is reserved exclusively for a direct, correct, on-KP response
   (§4.2, §6.3). Credit changes the clock; only a real drill changes the seal.
3. **Prerequisite-informed cold-start priors vs. "mastery is demonstrated, not assumed" (handoff §4.5).**
   Resolved by isolating the blast radius: informative priors only steer item *selection* (§2); the acquisition
   and retention evaluation functions (§6.2) read exclusively from the KP's own direct response log and never
   from θ, so a prior can make the first item shown better-targeted but can never itself count as evidence
   toward the gate.

---

*End of spec. Implementers: the four functions in §4 and §6 plus the table in §6.1 are the complete contract —
everything else in this document is justification and worked example for why those functions look the way they
do.*
