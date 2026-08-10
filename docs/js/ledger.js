// The Compact Ledger's arithmetic — design/progress-visualization.md §3, executed as
// content/standards/schema.md §5's six-step query.
//
// Pure functions over (a) the verbatim standards dataset and (b) one jurisdiction-INVARIANT map of
// per-KP mastery state. No content, no lesson, no item bank is consulted, and switching
// jurisdiction re-runs only this file — which is the mechanical form of §3.4's promise that "the
// Axiom Chart underneath does not change at all... Only the Ledger re-renders."
//
// THE FOUR HONESTY RULES ENCODED HERE, each traceable to a clause:
//
//  1. Only codes confirmed against a source — `VERIFIED_PRIMARY` or `VERIFIED_SECONDARY` — are
//     counted. Everything else (`NEEDS_VERIFICATION`, `STALE_PENDING_REVISION`) is excluded from
//     the denominator and never given a status seal (schema.md §5 step 1: "prevents an unverified
//     code from silently inflating or deflating a real student's reported progress"). They are not
//     hidden either — they get their own panel, with their `verificationNotes` shown verbatim,
//     because a dashboard that quietly drops four of a state's five codes is its own kind of lie.
//  2. A clause is Fully Evidenced only when every `requiredForStandardMastery` KP behind it is
//     genuinely MASTERED — i.e. has passed BOTH halves of adaptive-engine.md's gate. Acquisition
//     alone leaves the clause Partially Evidenced (progress-viz guardrail #2).
//  3. `PARTIAL_STANDARD_SUBSET_OF_KP` evidence is labelled `inferred` (schema.md §5 step 4:
//     "rendered with an 'inferred' qualifier unless at least one item specifically tagged to that
//     narrower standard has independently been answered correctly"). Lesson 1 authors no
//     `itemStandardOverrides`, so that qualifier is currently always on, and the UI says so.
//  4. `SUPPORTS_NO_DIRECT_CODE` rows never enter the roll-up (schema.md §5 step 4, last bullet).
//     They surface as their own negative-finding panel so the KP is neither dropped nor hung on a
//     fabricated code.

export const JURISDICTIONS = ["CCSS", "CA", "NJ", "MI", "TX", "NY", "IL", "MO", "FL", "WA", "DC", "OH", "MN"];

export const CLAUSE = { FULL: "FULLY_EVIDENCED", PARTIAL: "PARTIALLY_EVIDENCED", MISSING: "MISSING" };

// §3.3's clause glyph set, deliberately disjoint from §2.5's per-star ✺/✧/○ — a clause and a
// knowledge point are different kinds of object and never share a character in this project.
export const CLAUSE_GLYPH = { FULLY_EVIDENCED: "●", PARTIALLY_EVIDENCED: "◐", MISSING: "◌" };
export const AGGREGATE_GLYPH = "◎";

let cached = null;

export async function loadStandards() {
  if (cached) return cached;
  const res = await fetch("./data/standards-map.json");
  if (!res.ok) throw new Error(`standards-map.json: HTTP ${res.status}`);
  cached = await res.json();
  return cached;
}

// A tag is in the Algebra I *course* set, versus the prerequisite recap, by its own
// `courseOrGradeBand` wording — the jurisdiction's own placement call, not ours. "Grade 6
// (prerequisite to Algebra I)" is a recap row; "Algebra I", "Algebra I (or equivalent MN HS
// course)" are course rows.
export function isCourseGrain(tag) {
  return !/^grade\s/i.test(String(tag.courseOrGradeBand || ""));
}

// A WHITELIST, not a blacklist. The first version of this function read
// `verificationStatus !== "NEEDS_VERIFICATION"`, which silently counted every status nobody had
// thought about yet. The dataset has four: VERIFIED_PRIMARY (8), VERIFIED_SECONDARY (14),
// NEEDS_VERIFICATION (27) and STALE_PENDING_REVISION (1) — and that last one, `std_wa_hsaced1`,
// is WA's ONLY course-grain row. Under the blacklist it was WA's entire denominator, so a mastered
// student read "100% of the WA Algebra I Charter fully evidenced" off a code whose own `code`
// string is "HSA-CED.A.1 (expected)", whose officialText ends "[Expected identical to CCSS text
// pending confirmation.]", and whose notes say to confirm the authoritative version before
// shipping. Exactly the inflation rule 1 exists to forbid, arriving through the door the rule left
// open. Adding a status to the dataset must now be an explicit decision to count it, never a
// default — a new status is uncounted until someone verifies it and says so here.
const COUNTABLE_STATUSES = new Set(["VERIFIED_PRIMARY", "VERIFIED_SECONDARY"]);

export function isCountable(tag) {
  return COUNTABLE_STATUSES.has(tag.verificationStatus);
}

// masteryScore per schema.md §5 step 4. MASTERED and DUE_FOR_REVIEW both score 1.0: the student
// genuinely did clear the gate, and progress-viz §2.5 is explicit that demoting a decayed star's
// core "would misrepresent history". The amber ring is carried through as a flag instead.
export function masteryScore(kp) {
  if (!kp) return 0;
  if (kp.status === "MASTERED" || kp.status === "DUE_FOR_REVIEW") return 1;
  return Math.min(0.99, (kp.fillPercent || 0) / 100);
}

function rollUp(mappings, kpViewOf) {
  const contributions = mappings.map((m) => {
    const kp = kpViewOf(m.knowledgePointId);
    const weight = m.coverageType === "FULL" ? 1 : m.coverageWeight;
    return { mapping: m, kp, weight, score: masteryScore(kp), evidence: weight * masteryScore(kp) };
  });
  const required = contributions.filter((c) => c.mapping.requiredForStandardMastery);
  const isMastered = (c) => c.kp && (c.kp.status === "MASTERED" || c.kp.status === "DUE_FOR_REVIEW");
  const sum = contributions.reduce((a, c) => a + c.evidence, 0);
  // The "fully evidenced" test counts ONLY genuinely mastered contributions. Summing partial
  // per-KP scores toward the threshold is how a clause backed by five KPs at 0.99 (acquisition
  // passed, retention pending) reached 4.95 and certified itself — which is exactly the arithmetic
  // rounding-up progress-visualization.md §0 forbids. Partial evidence can reach PARTIAL and no
  // further; only mastery can close a clause.
  const masteredSum = contributions.filter(isMastered).reduce((a, c) => a + c.weight, 0);

  let status;
  if (required.length ? required.every(isMastered) : masteredSum >= 1 - 1e-9) status = CLAUSE.FULL;
  else if (sum > 0) status = CLAUSE.PARTIAL;
  else status = CLAUSE.MISSING;

  // Rule 3: no item in Lesson 1 carries an `itemStandardOverrides` list, so a clause evidenced only
  // through a broader KP can never have direct item-level evidence for its narrower requirement.
  const evidencing = contributions.filter((c) => c.score > 0);
  const inferred =
    status !== CLAUSE.MISSING &&
    evidencing.length > 0 &&
    evidencing.every(
      (c) => c.mapping.coverageType === "PARTIAL_STANDARD_SUBSET_OF_KP" && !c.mapping.itemStandardOverrides
    );

  return {
    status,
    inferred,
    evidenceSum: +sum.toFixed(3),
    contributions,
    dueContributors: contributions.filter((c) => c.kp?.status === "DUE_FOR_REVIEW").map((c) => c.mapping.knowledgePointId),
  };
}

/**
 * @param map        the verbatim content/standards/algebra-1-opening-mapping.json
 * @param jurisdiction one of JURISDICTIONS
 * @param kpViewOf   (kpId) => { status, fillPercent, ... } | null   — jurisdiction-invariant
 */
export function buildLedger(map, jurisdiction, kpViewOf) {
  const tags = map.standardTags.filter((t) => t.jurisdiction === jurisdiction);
  const maps = map.knowledgePointStandardMappings.filter((m) => m.jurisdiction === jurisdiction);
  const relevance = Object.fromEntries(
    map.jurisdictionRelevance.filter((r) => r.jurisdiction === jurisdiction).map((r) => [r.knowledgePointId, r])
  );

  const clauses = tags.map((tag) => {
    const mine = maps.filter((m) => m.standardTagId === tag.id);
    return {
      tag,
      mappings: mine,
      relevance,
      countable: isCountable(tag),
      courseGrain: isCourseGrain(tag),
      ...rollUp(mine, kpViewOf),
    };
  });

  // A NEEDS_VERIFICATION clause carries NO status seal at all. Blanking it here rather than in the
  // renderer is deliberate: a future second renderer (Guardian Mode, an export) cannot accidentally
  // re-introduce the claim, because the field it would read is already null.
  for (const c of clauses) {
    if (!c.countable) {
      c.claimedStatus = null;
      c.withheldReason = tag_withheldReason(c.tag);
    } else {
      c.claimedStatus = c.status;
    }
  }

  const charter = clauses.filter((c) => c.courseGrain && c.countable);
  const prerequisiteRecap = clauses.filter((c) => !c.courseGrain && c.countable);
  const unverified = clauses.filter((c) => !c.countable);

  const count = (list, s) => list.filter((c) => c.status === s).length;
  const fully = count(charter, CLAUSE.FULL);
  const partial = count(charter, CLAUSE.PARTIAL);
  const missing = count(charter, CLAUSE.MISSING);

  // The negative findings, kept first-class (schema.md §2's fifth coverage state).
  const noDirectCode = maps
    .filter((m) => m.coverageType === "SUPPORTS_NO_DIRECT_CODE")
    .map((m) => ({ kpId: m.knowledgePointId, notes: m.notes, kp: kpViewOf(m.knowledgePointId) }));

  const relevanceSummary = { CORE_REQUIRED: [], CORE_PREREQUISITE: [], ENRICHMENT_EXTENSION: [], NOT_APPLICABLE: [] };
  for (const r of Object.values(relevance)) {
    (relevanceSummary[r.relevance] || (relevanceSummary[r.relevance] = [])).push(r.knowledgePointId);
  }

  return {
    jurisdiction,
    charter,
    prerequisiteRecap,
    unverified,
    noDirectCode,
    relevance,
    relevanceSummary,
    totals: {
      counted: charter.length,
      fully,
      partial,
      missing,
      // Percentage over the COUNTED denominator only, and the excluded count travels beside it so
      // the headline can never read as "78% of California" when a quarter of the rows were dropped.
      pct: charter.length ? Math.round((100 * fully) / charter.length) : 0,
      excludedUnverified: unverified.length,
      prerequisiteRows: prerequisiteRecap.length,
      noDirectCodeKps: noDirectCode.length,
    },
  };
}

function tag_withheldReason(tag) {
  return tag.verificationNotes || "This code was not confirmed against a primary source this pass.";
}

// Everything a jurisdiction switch is allowed to change, in one object — used by the harness to
// prove §3.4: the KP layer is byte-identical across jurisdictions, only the ledger differs.
export function ledgerFingerprint(l) {
  return {
    jurisdiction: l.jurisdiction,
    ...l.totals,
    codes: l.charter.map((c) => `${c.tag.code}:${c.status}${c.inferred ? "*" : ""}`),
  };
}
