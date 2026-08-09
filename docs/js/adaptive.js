// The adaptive engine — design/adaptive-engine.md, made executable.
//
// Scope actually implemented here (the spec's own "complete contract" is its §4 and §6 functions
// plus the §6.1 table):
//   §1.3  b seeded from KG tiers (`b_source: "tier_proxy"`)
//   §2    online Gauss-Newton ability update + hard-prerequisite warm start
//   §3    information-maximising item choice, and the §3.2 weighted practice queue
//   §4.1  forgetting curve, h0 seeding at acquisition, THE h0 RE-SEED AT MASTERY, decay sweep,
//         direct-response half-life update
//   §4.2  encompassing / fractional credit, driven by the KG §5 table as data
//   §6    the two-part mastery gate state machine and §6.4's honest fill percentage
//
// One hard rule runs through all of it, from §6.3 and progress-visualization.md §5: **a star only
// goes gold in `onRetentionResult(PASS)`**. Acquisition alone is `IN_PROGRESS_AWAITING_RETENTION`,
// which every readout in this project renders as In Progress, not Mastered. That is why a fresh
// perfect run of Lesson 1 shows the Compact Ledger's clauses as *partially* evidenced rather than
// certified: the retention check genuinely has not happened yet, and saying otherwise would be the
// exact visual lie progress-visualization.md §0 forbids.

export const STATUS = {
  NOT_YET_INTRODUCED: "NOT_YET_INTRODUCED",
  IN_PROGRESS_PRE_ACQUISITION: "IN_PROGRESS_PRE_ACQUISITION",
  IN_PROGRESS_AWAITING_RETENTION: "IN_PROGRESS_AWAITING_RETENTION",
  MASTERED: "MASTERED",
  DUE_FOR_REVIEW: "DUE_FOR_REVIEW",
};

export const DAY_MS = 86400000;

// ---------------------------------------------------------------------------------------------
// CLOCK.
//
// Everything below reads `now()` rather than Date.now() for one reason: the retention window is a
// HARD calendar floor (§7 — "returns PENDING unconditionally until real calendar time has elapsed,
// no matter how confident theta is"), so the only way to exercise the retention half of the state
// machine in a test is to move the clock, not the rules. `__axiomPlayerDebug.advanceDays()` is the
// only writer, it is a debug seam exactly like `window.__axiomDebug` in the 3D client, it is never
// wired to a control the player can reach, and it is deliberately NOT persisted — reload and the
// clock is honest again.
// ---------------------------------------------------------------------------------------------
let clockOffsetMs = 0;
export function now() {
  return Date.now() + clockOffsetMs;
}
export function advanceDays(days) {
  clockOffsetMs += days * DAY_MS;
  return clockOffsetMs / DAY_MS;
}
export function clockOffsetDays() {
  return clockOffsetMs / DAY_MS;
}
export function resetClock() {
  clockOffsetMs = 0;
}

const daysBetween = (a, b) => (b - a) / DAY_MS;

// ---------------------------------------------------------------------------------------------
// §5 data model
// ---------------------------------------------------------------------------------------------
export function newKpState(kpId) {
  return {
    kpId,
    status: STATUS.NOT_YET_INTRODUCED,
    theta: 0,
    thetaVar: 1,
    thetaSource: "flat_prior",
    acquisitionPassedAt: null,
    acquisitionFailures: 0,
    retentionLog: [],
    retentionFailures: 0,
    masteredAt: null,
    halfLifeDays: null,
    lastPracticedAt: null,
    recentItemIds: [],
    creditEvents: 0,
  };
}

// §2: one Laplace/Gauss-Newton step per response.
export function updateAbility(theta, variance, bItem, correct) {
  const p = 1 / (1 + Math.exp(-(theta - bItem)));
  const info = p * (1 - p);
  const varNew = 1 / (1 / variance + info);
  return { theta: theta + varNew * ((correct ? 1 : 0) - p), thetaVar: varNew };
}

// §1.3: difficulty proxy from the KG's own Tier ranking. Explicitly a proxy to be replaced by real
// calibration (§9); `bSource` travels with it so nothing downstream can mistake it for measured.
export function bProxy(graph, kpId, itemTier) {
  const c = graph.constants;
  const kpTier = graph.nodes[kpId]?.tier ?? 2;
  return {
    b: (c.KP_TIER_BASE[kpTier] ?? 0) + (c.ITEM_TIER_OFFSET[itemTier] ?? 0),
    bSource: "tier_proxy",
  };
}

// §2 cold start: warm-start from HARD prerequisites only, inverse-variance weighted, inflated.
// A selection accelerant and nothing else — no gate function below ever reads theta.
export function warmStart(graph, store, kpId) {
  const prereqs = (graph.nodes[kpId]?.hardPrereqs || []).filter(
    (p) => store.kp[p] && store.kp[p].status !== STATUS.NOT_YET_INTRODUCED
  );
  if (!prereqs.length) return { theta: 0, thetaVar: 1, thetaSource: "flat_prior" };
  let wsum = 0;
  let acc = 0;
  let varSum = 0;
  for (const p of prereqs) {
    const s = store.kp[p];
    const w = 1 / Math.max(s.thetaVar, 1e-6);
    acc += w * s.theta;
    wsum += w;
    varSum += s.thetaVar;
  }
  return {
    theta: acc / wsum,
    thetaVar: Math.max(1.0, varSum / prereqs.length + 0.5),
    thetaSource: `warm_start:${prereqs.join(",")}`,
  };
}

// ---------------------------------------------------------------------------------------------
// §4.1 forgetting curve
// ---------------------------------------------------------------------------------------------
export function pRecall(st, at) {
  if (!st.halfLifeDays || !st.lastPracticedAt) return 1;
  return Math.pow(2, -daysBetween(st.lastPracticedAt, at) / st.halfLifeDays);
}

export function forgettingThreshold(cfg) {
  return cfg.retentionAccuracy;
}

export function urgency(st, cfg, at) {
  return Math.max(0, forgettingThreshold(cfg) - pRecall(st, at));
}

// §4.1's due trigger, run on load / on opening the Slate / after every drill answer rather than
// literally nightly, because this player is a single session rather than a server with a cron.
export function decaySweep(store, cfgOf, at, log) {
  const flipped = [];
  for (const st of Object.values(store.kp)) {
    const cfg = cfgOf(st.kpId);
    if (!cfg) continue;
    if (st.status === STATUS.MASTERED && pRecall(st, at) < forgettingThreshold(cfg)) {
      st.status = STATUS.DUE_FOR_REVIEW;
      flipped.push(st.kpId);
      log?.({ kp: st.kpId, at, kind: "event", event: "kp_due_for_review", pRecall: +pRecall(st, at).toFixed(3) });
    }
  }
  return flipped;
}

// ---------------------------------------------------------------------------------------------
// §6.2 state transitions
// ---------------------------------------------------------------------------------------------

// The acquisition VERDICT is not recomputed here. docs/js/player.js already owns it in
// `worldGateState()` — the single source of truth the District Gate, the completion headline and
// the per-KP pills are all wired to — so this engine is handed that verdict and only performs the
// §6.2 side effects. Re-deriving "did they pass" in a second place is precisely how a project ends
// up with a green pill over a sealed gate.
export function onAcquisitionResult(graph, store, kpId, cfg, result, at, log) {
  const st = store.kp[kpId] || (store.kp[kpId] = newKpState(kpId));
  if (result === "PASS") {
    if (st.status === STATUS.IN_PROGRESS_AWAITING_RETENTION || st.status === STATUS.MASTERED ||
        st.status === STATUS.DUE_FOR_REVIEW) {
      return null; // already past acquisition; a later re-pass must not restart the retention clock
    }
    st.status = STATUS.IN_PROGRESS_AWAITING_RETENTION;
    st.acquisitionPassedAt = at;
    st.halfLifeDays = cfg.retentionWindowDays; // §4.1 h0 seeding
    st.lastPracticedAt = at;
    log?.({ kp: kpId, at, kind: "event", event: "acquisition_pass", halfLifeDays: st.halfLifeDays });
    return unlockDependentsProvisionally(graph, store, kpId, at, log);
  }
  if (result === "FAIL") {
    st.status = STATUS.IN_PROGRESS_PRE_ACQUISITION;
    st.acquisitionFailures += 1;
    log?.({ kp: kpId, at, kind: "event", event: "acquisition_fail" });
  }
  return null;
}

// §6.2: NOT_YET_INTRODUCED -> IN_PROGRESS_PRE_ACQUISITION once EVERY hard prerequisite has at
// least passed its own acquisition check. Soft prerequisites never gate this (the KG's own
// `PRE-ARITH-FRACDEC ⇢ ALG1-TRANS-DIV` example). `PRE-*` roots are out-of-slice stubs with no
// acquisition check in this lesson, so they are treated as satisfied and said so out loud in the
// Slate rather than silently — otherwise the whole evaluation cluster would never unlock.
export function unlockDependentsProvisionally(graph, store, kpId, at, log) {
  const unlocked = [];
  for (const dep of graph.nodes[kpId]?.dependents || []) {
    const depNode = graph.nodes[dep];
    if (!depNode || depNode.stub) continue;
    const st = store.kp[dep] || (store.kp[dep] = newKpState(dep));
    if (st.status !== STATUS.NOT_YET_INTRODUCED) continue;
    const unmet = depNode.hardPrereqs.filter((p) => {
      const pn = graph.nodes[p];
      if (!pn || pn.stub) return false;
      return !acquired(store.kp[p]);
    });
    if (unmet.length) continue;
    st.status = STATUS.IN_PROGRESS_PRE_ACQUISITION;
    Object.assign(st, warmStart(graph, store, dep));
    unlocked.push(dep);
    log?.({ kp: dep, at, kind: "event", event: "provisional_unlock", via: kpId });
  }
  return unlocked;
}

export function acquired(st) {
  return (
    !!st &&
    (st.status === STATUS.IN_PROGRESS_AWAITING_RETENTION ||
      st.status === STATUS.MASTERED ||
      st.status === STATUS.DUE_FOR_REVIEW)
  );
}

// How many retention items a KP's window should serve before a verdict is taken.
//
// §6.1 fixes MIN_RETENTION_ITEMS at 5 as a floor. §8's worked example then serves 7, explaining
// why: "a tight 5-item window leaves no margin against ALG1-TRANS-SUB's 85% threshold" — at 5
// items, 85% demands 5/5, so the floor alone would turn the retention check into a perfect-score
// check. This is that sentence as arithmetic: the smallest n at or above the floor where a single
// miss is still survivable. 0.85 -> 7 (exactly §8's number), 0.90 -> 10, 0.80 -> 5.
export function retentionTargetItems(graph, cfg) {
  const min = graph.constants.MIN_RETENTION_ITEMS;
  for (let n = min; n <= min + 20; n += 1) {
    if (Math.ceil(n * cfg.retentionAccuracy - 1e-9) <= n - 1) return n;
  }
  return min;
}

export function retentionEligible(st, cfg, at) {
  return (
    st.status === STATUS.IN_PROGRESS_AWAITING_RETENTION &&
    st.acquisitionPassedAt != null &&
    at >= st.acquisitionPassedAt + cfg.retentionWindowDays * DAY_MS
  );
}

export function retentionDaysRemaining(st, cfg, at) {
  if (st.acquisitionPassedAt == null) return null;
  return Math.max(0, daysBetween(at, st.acquisitionPassedAt + cfg.retentionWindowDays * DAY_MS));
}

export function evaluateRetentionWindow(graph, st, cfg, at) {
  if (st.acquisitionPassedAt == null) return "PENDING";
  if (at < st.acquisitionPassedAt + cfg.retentionWindowDays * DAY_MS) return "PENDING"; // hard floor
  const target = retentionTargetItems(graph, cfg);
  if (st.retentionLog.length < target) return "PENDING";
  const accuracy = st.retentionLog.filter((r) => r.correct).length / st.retentionLog.length;
  return accuracy >= cfg.retentionAccuracy ? "PASS" : "FAIL";
}

// §4.1's re-seeding fix lives here, and it is the one line this milestone was specifically asked
// for: reusing `retention_window_days` as the post-mastery half-life would put p_recall under an
// 85% threshold in ~0.7 days, flipping every freshly-ignited star straight to Due for Review and
// defeating spacing entirely. The multiplier is a flat, uncalibrated stub (§9) and is named as one
// in the data file it comes from.
export function onRetentionResult(graph, store, kpId, cfg, result, at, log) {
  const st = store.kp[kpId];
  if (!st) return;
  if (result === "PASS") {
    st.status = STATUS.MASTERED;
    st.masteredAt = at;
    st.lastPracticedAt = at;
    // Logged either side of the multiplication. `halfLifeBefore` is NOT always
    // `retentionWindowDays`: a KP that received encompassing credit while its retention window was
    // open has already had its half-life boosted by §4.2, and the re-seed multiplies whatever the
    // clock actually says rather than resetting it to the seed value.
    const halfLifeBefore = st.halfLifeDays;
    st.halfLifeDays *= graph.constants.INITIAL_POST_MASTERY_HALF_LIFE_MULTIPLIER;
    log?.({
      kp: kpId,
      at,
      kind: "event",
      event: "ignition",
      halfLifeBefore,
      multiplier: graph.constants.INITIAL_POST_MASTERY_HALF_LIFE_MULTIPLIER,
      halfLifeDays: st.halfLifeDays,
      accuracy: +(st.retentionLog.filter((r) => r.correct).length / st.retentionLog.length).toFixed(3),
      items: st.retentionLog.length,
    });
  } else if (result === "FAIL") {
    const accuracy = st.retentionLog.length
      ? st.retentionLog.filter((r) => r.correct).length / st.retentionLog.length
      : 0;
    st.retentionLog = [];
    st.retentionFailures += 1;
    log?.({ kp: kpId, at, kind: "event", event: "retention_fail", accuracy: +accuracy.toFixed(3) });
  }
}

// §4.1 half-life update on a direct, on-KP response.
export function applyDirectResponse(store, kpId, cfg, correct, at, log, beta, gammaFail) {
  const st = store.kp[kpId];
  if (!st) return;
  if (st.status === STATUS.MASTERED && !correct) {
    st.halfLifeDays *= gammaFail;
    st.status = STATUS.DUE_FOR_REVIEW;
    st.lastPracticedAt = at;
    log?.({ kp: kpId, at, kind: "event", event: "mastered_miss", halfLifeDays: st.halfLifeDays });
    return;
  }
  if (correct && (st.status === STATUS.MASTERED || st.status === STATUS.DUE_FOR_REVIEW)) {
    const elapsed = daysBetween(st.lastPracticedAt, at);
    const overdue = elapsed / st.halfLifeDays;
    st.halfLifeDays *= 1 + beta * Math.max(0, overdue - 1);
    st.lastPracticedAt = at;
    // §6.3 / progress-viz guardrail #3: only a direct correct response clears the amber ring.
    if (st.status === STATUS.DUE_FOR_REVIEW) {
      st.status = STATUS.MASTERED;
      log?.({ kp: kpId, at, kind: "event", event: "review_cleared", halfLifeDays: st.halfLifeDays });
    }
  }
}

// §4.2, driven entirely by the KG §5 rows as data.
//
// Two properties this function must have, both stated as Design Tensions in the spec:
//   * it only ever SHIFTS AN EXISTING CLOCK — a KP with no clock (NOT_YET_INTRODUCED, or still
//     mid-acquisition) is skipped, and the skip is logged rather than swallowed;
//   * it NEVER changes a status. It can delay Due-for-Review and soften overdue severity, but
//     DUE_FOR_REVIEW -> MASTERED belongs to `applyDirectResponse` alone.
export function applyEncompassingCredit(graph, store, credits, itemTags, at, log, beta) {
  const applied = [];
  for (const credit of credits) {
    if (credit.conditionTag && !itemTags.tags.has(credit.conditionTag)) continue;
    const up = store.kp[credit.upstreamKpId];
    const upNode = graph.nodes[credit.upstreamKpId];
    if (!up || !acquired(up)) {
      log?.({
        kp: credit.upstreamKpId,
        at,
        kind: "credit_skipped",
        from: credit.downstreamKpId,
        fraction: credit.fraction,
        reason: upNode?.stub
          ? "out-of-slice prerequisite stub — no acquisition check in this lesson, so no decay clock to extend"
          : "upstream has not passed its own acquisition check yet, so it has no decay clock",
      });
      continue;
    }
    const elapsedGap = daysBetween(up.lastPracticedAt, at);
    up.lastPracticedAt += credit.fraction * elapsedGap * DAY_MS;
    const overdue = elapsedGap / up.halfLifeDays;
    up.halfLifeDays *= 1 + credit.fraction * beta * Math.max(0, overdue - 1);
    up.creditEvents += 1;
    applied.push(credit.upstreamKpId);
    log?.({
      kp: credit.upstreamKpId,
      at,
      kind: "credit",
      from: credit.downstreamKpId,
      itemId: itemTags.itemId,
      fraction: credit.fraction,
      conditionTag: credit.conditionTag,
      // The honest caveat: the item bank has no composition_tags, so a conditional row fired on a
      // tag read out of the item's own maths. Stamped here, shown in the Slate, auditable.
      inferred: !!credit.conditionTag,
      shiftedDays: +(credit.fraction * elapsedGap).toFixed(3),
      halfLifeDays: +up.halfLifeDays.toFixed(3),
    });
  }
  return applied;
}

// §6.4 — the fill percentage progress-visualization.md's guardrail #1 binds to truth. Capped below
// 100 everywhere except a genuinely ignited star.
export function fillPercent(graph, st, cfg, tally, at) {
  if (!st || st.status === STATUS.NOT_YET_INTRODUCED) return 0;
  if (st.status === STATUS.MASTERED || st.status === STATUS.DUE_FOR_REVIEW) return 100;
  if (st.status === STATUS.IN_PROGRESS_AWAITING_RETENTION) {
    return Math.min(99, 90 + 9 * retentionProgressFraction(graph, st, cfg, at));
  }
  const correct = tally?.correct || 0;
  return Math.min(99, Math.round((100 * correct) / cfg.acquisitionCorrect));
}

// Half time-floor, half sample-floor: both have to be satisfied and neither can be rushed, so a
// student who has waited three days but answered nothing sits at 94.5, not 99.
export function retentionProgressFraction(graph, st, cfg, at) {
  if (st.acquisitionPassedAt == null) return 0;
  const elapsed = daysBetween(st.acquisitionPassedAt, at);
  const timePart = Math.min(1, elapsed / cfg.retentionWindowDays);
  const target = retentionTargetItems(graph, cfg);
  const itemPart = Math.min(1, st.retentionLog.length / target);
  return 0.5 * timePart + 0.5 * itemPart;
}

// §3.2's weighted practice queue. W_DUE > W_RETENTION > W_INTERLEAVE, and overdue urgency scales
// the due weight, so an overdue star always outranks pure variety.
export function buildPracticeQueue(graph, store, cfgOf, at) {
  const c = graph.constants;
  const q = [];
  for (const st of Object.values(store.kp)) {
    const cfg = cfgOf(st.kpId);
    if (!cfg) continue;
    if (st.status === STATUS.DUE_FOR_REVIEW) {
      q.push({ kpId: st.kpId, weight: c.W_DUE * (1 + urgency(st, cfg, at)), source: "due" });
    } else if (retentionEligible(st, cfg, at)) {
      q.push({ kpId: st.kpId, weight: c.W_RETENTION, source: "retention" });
    } else if (st.status === STATUS.MASTERED) {
      q.push({ kpId: st.kpId, weight: c.W_INTERLEAVE, source: "interleave" });
    }
  }
  return q.sort((a, b) => b.weight - a.weight || a.kpId.localeCompare(b.kpId));
}

// §3's "closest b to theta = maximum Fisher information", under §3.1's structural novelty filter.
// The content bank has no `surface_form_id`, so the item id stands in for it — near-duplicate
// phrasings are separate authored items here — and when the filter empties the pool the spec's own
// fallback applies: warn, relax, never fail the session silently.
export function selectItem(graph, st, pool, warn) {
  const window = graph.constants.RECENT_SURFACE_FORM_WINDOW;
  const recent = new Set(st.recentItemIds.slice(-window));
  let candidates = pool.filter((i) => !recent.has(i.id));
  if (!candidates.length) {
    warn?.(st.kpId, pool.length);
    candidates = pool;
  }
  if (!candidates.length) return null;
  let best = candidates[0];
  let bestD = Infinity;
  for (const item of candidates) {
    const { b } = bProxy(graph, st.kpId, item.tier || 2);
    const d = Math.abs(b - st.theta);
    if (d < bestD) {
      bestD = d;
      best = item;
    }
  }
  return best;
}

// progress-visualization.md §2.5's four rendered states, from §6.3's mapping table.
export function vizState(st) {
  switch (st?.status) {
    case STATUS.MASTERED:
      return "MASTERED";
    case STATUS.DUE_FOR_REVIEW:
      return "DUE";
    case STATUS.IN_PROGRESS_PRE_ACQUISITION:
    case STATUS.IN_PROGRESS_AWAITING_RETENTION:
      return "IN_PROGRESS";
    default:
      return "NOT_INTRODUCED";
  }
}

// §2.5's canonical per-star glyphs. Due for Review is deliberately NOT a fourth character: it is
// "✺ + amber ring", modelled as a state layered on Mastered.
export const STAR_GLYPH = { NOT_INTRODUCED: "○", IN_PROGRESS: "✧", MASTERED: "✺", DUE: "✺" };
