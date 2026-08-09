// The per-student knowledge-graph state, and the one place the lesson player talks to the adaptive
// engine. Owns `StudentKPState` for all 17 KPs plus the Testimony log; knows nothing about how any
// of it is drawn (docs/js/slate.js) and nothing about how items are graded (docs/js/player.js).
//
// The division of labour that matters: **this module never decides whether an acquisition check
// passed.** `worldGateState()` in player.js already is that verdict — the District Gate, the
// completion headline and the per-KP pills are all wired to it — so `syncAcquisition` is *handed*
// the verdict and only performs adaptive-engine.md §6.2's side effects. Anything else would be a
// second opinion on mastery, and this project has already been bitten once by two readouts of the
// same fact disagreeing.

import * as G from "./graph.js";
import * as A from "./adaptive.js";

export const progress = {
  graph: null,
  ready: false,
  loadError: null,
  store: { kp: {}, testimony: [] },
  warnings: [],

  async init() {
    if (this.ready) return true;
    try {
      this.graph = await G.loadGraph();
      this.ready = true;
    } catch (err) {
      this.loadError = err.message;
      this.ready = false;
    }
    return this.ready;
  },

  reset() {
    this.store = { kp: {}, testimony: [] };
    this.warnings = [];
    A.resetClock();
  },

  cfg(kpId) {
    return this.graph?.nodes?.[kpId]?.gate || null;
  },

  gatedKpIds() {
    return Object.keys(this.graph?.nodes || {}).filter((k) => this.graph.nodes[k].gate);
  },

  log(entry) {
    this.store.testimony.push(entry);
    // A single lesson produces ~130 item entries plus credit entries; the cap keeps the saved run
    // inside localStorage while leaving far more history than the "last 5 Testimony entries" the
    // Star Inspector (progress-viz §2.2) and the clause rows (§3.3) actually display.
    if (this.store.testimony.length > 1200) this.store.testimony.splice(0, this.store.testimony.length - 1200);
  },

  ensure(kpId) {
    let st = this.store.kp[kpId];
    if (!st) st = this.store.kp[kpId] = A.newKpState(kpId);
    if (st.status === A.STATUS.NOT_YET_INTRODUCED) {
      // Reaching a KP's items IS its introduction. The provisional-unlock path (§6.2) does the same
      // thing ahead of time when every hard prerequisite has passed; this covers the lesson's own
      // authored order, which introduces the entry-point KP nobody unlocked.
      st.status = A.STATUS.IN_PROGRESS_PRE_ACQUISITION;
      Object.assign(st, A.warmStart(this.graph, this.store, kpId));
    }
    return st;
  },

  // One graded response on an item, in any context. Returns what the encompassing table did with
  // it, so the caller can surface it.
  recordItemResponse({ item, assessedKp, correct, hintUsed, context }) {
    if (!this.ready || !assessedKp || !this.graph.nodes[assessedKp]) return null;
    const at = A.now();
    const st = this.ensure(assessedKp);
    const { b, bSource } = A.bProxy(this.graph, assessedKp, item?.tier || 2);
    Object.assign(st, A.updateAbility(st.theta, st.thetaVar, b, correct));
    st.thetaSource = "response";
    st.recentItemIds.push(item?.id);
    if (st.recentItemIds.length > 40) st.recentItemIds.shift();

    this.log({
      kp: assessedKp,
      at,
      kind: "item",
      itemId: item?.id ?? null,
      correct: !!correct,
      hintUsed: !!hintUsed,
      context,
      b: +b.toFixed(2),
      bSource,
    });

    // §4.2: credit only on a CORRECT downstream response, never a penalty on an incorrect one.
    let credited = [];
    if (correct) {
      const credits = G.creditsFrom(this.graph, assessedKp);
      if (credits.length) {
        const tags = G.inferOpTags(G.compositionSourceText(assessedKp, item));
        credited = A.applyEncompassingCredit(
          this.graph,
          this.store,
          credits,
          { tags, itemId: item?.id ?? null },
          at,
          (e) => this.log(e),
          this.graph.constants.BETA
        );
      }
      // A direct correct response on a KP that is already Mastered / Due is the ONLY thing that can
      // clear the amber ring (§6.3, progress-viz guardrail #3).
      A.applyDirectResponse(
        this.store,
        assessedKp,
        this.cfg(assessedKp),
        true,
        at,
        (e) => this.log(e),
        this.graph.constants.BETA,
        this.graph.constants.GAMMA_FAIL
      );
    } else {
      A.applyDirectResponse(
        this.store,
        assessedKp,
        this.cfg(assessedKp),
        false,
        at,
        (e) => this.log(e),
        this.graph.constants.BETA,
        this.graph.constants.GAMMA_FAIL
      );
    }
    return { credited, at };
  },

  // Handed worldGateState().kps. A KP that has reached its item quota gets §6.2's PASS or FAIL side
  // effects applied, using that function's own verdict (which already accounts for hintsAllowed).
  syncAcquisition(gateKps) {
    if (!this.ready) return [];
    const at = A.now();
    const unlocked = [];
    for (const k of gateKps) {
      const cfg = this.cfg(k.kp);
      if (!cfg) continue;
      const st = this.ensure(k.kp);
      if (k.total < k.itemsRequired) continue;
      if (A.acquired(st)) continue;
      const result = k.passed ? "PASS" : "FAIL";
      const got = A.onAcquisitionResult(this.graph, this.store, k.kp, cfg, result, at, (e) => this.log(e));
      if (got) unlocked.push(...got);
    }
    return unlocked;
  },

  sweep() {
    if (!this.ready) return [];
    return A.decaySweep(this.store, (k) => this.cfg(k), A.now(), (e) => this.log(e));
  },

  // ---- retention drills ------------------------------------------------------------------------

  // §3.2's weighted queue, annotated with everything the Slate needs to be honest about WHY a KP is
  // or is not drillable right now — most importantly the calendar floor, which nothing accelerates.
  drillQueue() {
    if (!this.ready) return [];
    const at = A.now();
    const rows = [];
    for (const kpId of this.gatedKpIds()) {
      const st = this.store.kp[kpId];
      const cfg = this.cfg(kpId);
      if (!st || st.status === A.STATUS.NOT_YET_INTRODUCED || st.status === A.STATUS.IN_PROGRESS_PRE_ACQUISITION) {
        continue;
      }
      const eligible = A.retentionEligible(st, cfg, at);
      const target = A.retentionTargetItems(this.graph, cfg);
      rows.push({
        kpId,
        status: st.status,
        eligible,
        due: st.status === A.STATUS.DUE_FOR_REVIEW,
        daysRemaining: A.retentionDaysRemaining(st, cfg, at),
        answered: st.retentionLog.length,
        correct: st.retentionLog.filter((r) => r.correct).length,
        target,
        accuracyBar: cfg.retentionAccuracy,
        windowDays: cfg.retentionWindowDays,
        composition: cfg.retentionComposition,
        pRecall: +A.pRecall(st, at).toFixed(3),
        halfLifeDays: st.halfLifeDays ? +st.halfLifeDays.toFixed(2) : null,
        urgency: +A.urgency(st, cfg, at).toFixed(3),
        creditEvents: st.creditEvents,
      });
    }
    const q = A.buildPracticeQueue(this.graph, this.store, (k) => this.cfg(k), at);
    const weightOf = Object.fromEntries(q.map((e) => [e.kpId, e]));
    return rows
      .map((r) => ({ ...r, weight: weightOf[r.kpId]?.weight ?? 0, source: weightOf[r.kpId]?.source ?? "none" }))
      .sort((a, b) => b.weight - a.weight || a.kpId.localeCompare(b.kpId));
  },

  // Which KP the queue would serve next, and which item within it (§3's information-maximising
  // pick under §3.1's novelty filter).
  nextDrill(poolOf) {
    if (!this.ready) return null;
    const row = this.drillQueue().find((r) => r.due || r.eligible);
    if (!row) return null;
    const st = this.store.kp[row.kpId];
    const item = A.selectItem(this.graph, st, poolOf(row.kpId) || [], (kp, size) => {
      this.warnings.push({ kp, size, at: A.now(), warning: "content_bank_too_shallow_for_novelty_filter" });
    });
    return item ? { kpId: row.kpId, item, row } : null;
  },

  // A graded drill answer. Retention-window responses accumulate into the KP's own
  // `retention_window_log` and are evaluated after every one (§6.2), which is where MASTERED — the
  // only place a star may go gold — is finally reached.
  recordDrillResponse({ kpId, item, correct }) {
    if (!this.ready) return null;
    const at = A.now();
    const st = this.store.kp[kpId];
    const cfg = this.cfg(kpId);
    if (!st || !cfg) return null;

    const inRetentionWindow = st.status === A.STATUS.IN_PROGRESS_AWAITING_RETENTION;
    if (inRetentionWindow) {
      st.retentionLog.push({ itemId: item?.id ?? null, correct: !!correct, at, context: "retention" });
    }
    this.recordItemResponse({
      item,
      assessedKp: kpId,
      correct,
      hintUsed: false,
      context: inRetentionWindow ? "retention" : "review_drill",
    });

    let verdict = null;
    if (inRetentionWindow) {
      verdict = A.evaluateRetentionWindow(this.graph, st, cfg, at);
      if (verdict !== "PENDING") {
        A.onRetentionResult(this.graph, this.store, kpId, cfg, verdict, at, (e) => this.log(e));
      }
    }
    this.sweep();
    return { verdict, status: st.status };
  },

  // ---- views -----------------------------------------------------------------------------------

  // The jurisdiction-INVARIANT per-KP view every screen reads: the Axiom Chart, the Compact Ledger,
  // and the drill queue all render this same object. §3.4's "same source data" is this function.
  kpView(kpId, tally) {
    const st = this.store.kp[kpId];
    const cfg = this.cfg(kpId);
    if (!cfg) return null;
    const at = A.now();
    const node = this.graph.nodes[kpId];
    return {
      kpId,
      title: node?.title || kpId,
      tier: node?.tier ?? null,
      status: st?.status || A.STATUS.NOT_YET_INTRODUCED,
      viz: A.vizState(st),
      glyph: A.STAR_GLYPH[A.vizState(st)],
      fillPercent: st ? Math.round(A.fillPercent(this.graph, st, cfg, tally, at)) : 0,
      theta: st ? +st.theta.toFixed(2) : null,
      thetaVar: st ? +st.thetaVar.toFixed(2) : null,
      halfLifeDays: st?.halfLifeDays ? +st.halfLifeDays.toFixed(2) : null,
      pRecall: st ? +A.pRecall(st, at).toFixed(3) : null,
      daysToRetention: st && cfg ? A.retentionDaysRemaining(st, cfg, at) : null,
      retentionAnswered: st?.retentionLog.length ?? 0,
      retentionCorrect: st?.retentionLog.filter((r) => r.correct).length ?? 0,
      retentionTarget: A.retentionTargetItems(this.graph, cfg),
      creditEvents: st?.creditEvents ?? 0,
      cfg,
      hardPrereqs: G.hardPrereqs(this.graph, kpId),
      softPrereqs: G.softPrereqs(this.graph, kpId),
      dependents: G.dependents(this.graph, kpId),
      creditsOut: G.creditsFrom(this.graph, kpId),
      creditsIn: G.creditsInto(this.graph, kpId),
      tally: tally || { correct: 0, total: 0 },
    };
  },

  testimonyFor(kpId, limit = 5) {
    const out = [];
    for (let i = this.store.testimony.length - 1; i >= 0 && out.length < limit; i -= 1) {
      if (this.store.testimony[i].kp === kpId) out.push(this.store.testimony[i]);
    }
    return out;
  },

  // progress-visualization.md §2.6 / §5 guardrail 5, implemented exactly and no further.
  //
  // Riser (rank 2) is the ladder's ONE named exception: it fires on the first knowledge point
  // passing its ACQUISITION check, not on a coverage percentage. That is implemented here.
  // Ranks 3-8 (Solvent..Axiom) are "a strict function of Campaign Coverage %" — but world.md §2.3
  // publishes no threshold for any of them, and progress-viz §2.4's "Vector requires 40%" is
  // explicitly an "e.g." inside a wireframe. So this returns the coverage number and refuses to
  // award a rank on a threshold nobody has written down. An invented threshold would be a rank
  // handed out for a number this project made up, which is the precise thing guardrail 5 forbids.
  riserRank() {
    const gated = this.gatedKpIds();
    const acquired = gated.filter((k) => A.acquired(this.store.kp[k]));
    const ignited = gated.filter((k) => {
      const s = this.store.kp[k]?.status;
      return s === A.STATUS.MASTERED || s === A.STATUS.DUE_FOR_REVIEW;
    });
    return {
      rank: acquired.length > 0 ? "Riser" : "Null-Candidate",
      rankIndex: acquired.length > 0 ? 2 : 1,
      basis: acquired.length > 0 ? "first_acquisition_pass" : "none",
      firstAcquiredKp: acquired[0] || null,
      acquiredCount: acquired.length,
      ignitedCount: ignited.length,
      coreStars: gated.length,
      campaignCoveragePct: gated.length ? Math.round((100 * ignited.length) / gated.length) : 0,
      nextRank: "Solvent",
      nextRankThresholdPublished: false,
    };
  },

  // ---- persistence -----------------------------------------------------------------------------
  serialize() {
    return { kp: this.store.kp, testimony: this.store.testimony, warnings: this.warnings };
  },

  restore(saved) {
    if (!saved || typeof saved !== "object") return false;
    this.store = { kp: saved.kp || {}, testimony: saved.testimony || [] };
    this.warnings = saved.warnings || [];
    for (const [id, st] of Object.entries(this.store.kp)) {
      this.store.kp[id] = { ...A.newKpState(id), ...st };
    }
    return true;
  },
};
