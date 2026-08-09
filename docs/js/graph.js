// The knowledge-point DAG, at runtime.
//
// Source: content/knowledge-graph/algebra-1-opening.md, compiled to docs/data/knowledge-graph.json
// by pipeline/build-player-data.mjs (which also fails the build if §2's Prerequisites column, §4's
// DAG and adaptive-engine.md §6.1 disagree with each other or with the lesson's masteryGates).
//
// This module is queries only — no state, no rendering. Its three consumers are:
//   * docs/js/adaptive.js   — §4.2 encompassing credit, §6.2 `unlock_dependents_provisionally`
//   * docs/js/player.js     — prerequisite-ordered remedial re-teach, blocked-prerequisite notices
//   * docs/js/slate.js      — the Axiom Chart's stars and conduits

let cached = null;

export async function loadGraph() {
  if (cached) return cached;
  const res = await fetch("./data/knowledge-graph.json");
  if (!res.ok) throw new Error(`knowledge-graph.json: HTTP ${res.status}`);
  cached = await res.json();
  return cached;
}

export function node(graph, kpId) {
  return graph?.nodes?.[kpId] || null;
}

export function hardPrereqs(graph, kpId) {
  return node(graph, kpId)?.hardPrereqs || [];
}

export function softPrereqs(graph, kpId) {
  return node(graph, kpId)?.softPrereqs || [];
}

export function dependents(graph, kpId) {
  return node(graph, kpId)?.dependents || [];
}

// The KG's hard/soft convention, applied: a soft edge "marks fluency support that measurably helps
// but does not block", so it is deliberately absent here. adaptive-engine.md §6.2 restates the same
// rule for `unlock_dependents_provisionally` ("soft prerequisites never gate this transition").
export function prereqsUnmet(graph, kpId, isAcquired) {
  return hardPrereqs(graph, kpId).filter((p) => graph.nodes[p] && !graph.nodes[p].stub && !isAcquired(p));
}

// Kahn's algorithm over the hard-edge subgraph induced by `kpIds`, tie-broken by KG Tier then by
// the caller's own order — so the result is deterministic and reproducible across reloads (a
// remedial cycle is persisted by the ids it drew, and a non-deterministic order would resume as a
// different lesson). The graph is verified acyclic at build time; the `guard` is belt-and-braces
// against a hand-edited data file, and degrades to "append the rest in input order" rather than
// hanging the player.
export function topoOrder(graph, kpIds) {
  const want = new Set(kpIds);
  const rank = new Map(kpIds.map((k, i) => [k, i]));
  const remaining = new Set(kpIds);
  const out = [];
  let guard = 0;
  // One node per pass rather than one whole "ready level" per pass: emitting a level at a time
  // would put a Tier-4 node with no in-set prerequisite ahead of a Tier-2 node that was merely
  // waiting on its prerequisite, which is topologically legal but pedagogically backwards for a
  // re-teach. Picking the lowest-tier ready node each time keeps easy-before-hard as well as
  // prerequisite-before-dependent.
  while (remaining.size && guard++ < 1000) {
    const ready = [...remaining].filter(
      (k) => !hardPrereqs(graph, k).some((p) => want.has(p) && remaining.has(p))
    );
    if (!ready.length) break;
    ready.sort((a, b) => (node(graph, a)?.tier ?? 9) - (node(graph, b)?.tier ?? 9) || rank.get(a) - rank.get(b));
    out.push(ready[0]);
    remaining.delete(ready[0]);
  }
  return out.concat([...remaining]);
}

// §5's table, indexed by the KP whose item was just answered.
export function creditsFrom(graph, downstreamKpId) {
  return (graph?.encompassingCredits || []).filter((c) => c.downstreamKpId === downstreamKpId);
}

export function creditsInto(graph, upstreamKpId) {
  return (graph?.encompassingCredits || []).filter((c) => c.upstreamKpId === upstreamKpId);
}

// ---------------------------------------------------------------------------------------------
// COMPOSITION TAGS THE CONTENT BANK DOES NOT CARRY.
//
// adaptive-engine.md §4.2 gates the four conditional TRANS-MULTISTEP rows and the TRANS-REVERSE
// "whichever operation matches" row on `downstream_item.composition_tags`. The authored Lesson 1
// items have no such field. Rather than (a) firing conditional credit unconditionally, which would
// hand ALG1-TRANS-DIV credit for a purely additive item, or (b) dropping five of the twenty-four
// §5 relations on the floor, the tag is INFERRED from the item's own mathematical content — the
// model answer it is graded against for forward translation, the given expression for reverse
// translation — and every testimony entry produced this way is stamped `inferred: true` so the
// Slate can say so out loud and a reviewer can audit it.
// ---------------------------------------------------------------------------------------------
export function inferOpTags(text) {
  const s = String(text ?? "");
  const tags = new Set();
  if (/\\t?frac|\//.test(s)) tags.add("uses_div");
  // A leading minus is a negative literal, not a subtraction; require an operand before it.
  if (/[\w)}\]]\s*-/.test(s)) tags.add("uses_sub");
  if (/[\w)}\]]\s*\+/.test(s)) tags.add("uses_add");
  // Implied multiplication: a digit against a letter or an open paren (3x, 2(n+5)), or an explicit
  // symbol. `\cdot`/`\times` are the LaTeX forms the content actually uses.
  if (/\\cdot|\\times|\*|\d\s*[a-z(]|\)\s*\(/i.test(s)) tags.add("uses_mul");
  return tags;
}

// Which text a downstream item's composition should be read off. Forward translation is judged by
// what the student had to PRODUCE; reverse translation by what they were GIVEN.
export function compositionSourceText(kpId, item) {
  if (kpId === "ALG1-TRANS-REVERSE") return item?.prompt ?? "";
  const ca = item?.correctAnswer;
  if (Array.isArray(ca)) return ca.join(" ");
  if (ca && typeof ca === "object") return Object.values(ca).join(" ");
  return String(ca ?? "");
}
