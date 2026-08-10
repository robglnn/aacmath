import { createSlate, slateLabel } from "./slate.js";
import { progress } from "./progress.js";
import * as A from "./adaptive.js";
import * as G from "./graph.js";

const LOCALE_FILES = {
  en: "./data/en.json",
  es: "./data/es.json",
  pl: "./data/pl.json",
};

// ---------------------------------------------------------------------------------------------
// EMBEDDED MODE (?embed=1)
//
// This page is also the lesson surface inside the 3D hub: the game opens it in an iframe as the
// Lumen mentor's in-world Axion terminal (game/src/LessonTerminal.js). Everything below is
// ADDITIVE and gated on `EMBED` — the standalone player's boot flow, rendering, answer matching,
// feedback and mastery tally are untouched, because that behaviour passed its own critic gauntlet
// and the game must not fork it.
//
// What embedded mode adds: (a) a saved run so closing the terminal and walking away doesn't lose
// progress, (b) a postMessage feed so the world can seal/unseal the District Gate off the lesson's
// own masteryGates.byKp, (c) small chrome trims so the page reads as a terminal rather than a site.
// ---------------------------------------------------------------------------------------------
const QUERY = new URLSearchParams(location.search);
const EMBED = QUERY.get("embed") === "1";
const RUN_KEY = "axiom-run-v1";

function postToHost(type, payload) {
  if (!EMBED || window.parent === window) return;
  try {
    window.parent.postMessage({ type, ...payload }, window.location.origin);
  } catch {
    /* host went away; the lesson keeps working standalone */
  }
}

// ---------------------------------------------------------------------------------------------
// UI CHROME STRINGS, PER LOCALE
//
// Everything a player can READ that is not authored lesson content lives here. It used to be
// hardcoded English inline in the renderers (STEP_LABELS, the completion hero, every button), so
// the Spanish and Polish builds shipped an English shell around localized content. The lesson's own
// copy is NOT duplicated here — the Gate Warden's closing line, the unlock list, the gate readout,
// step titles and NPC names are all read out of the locale JSON at render time.
//
// The step-label wording deliberately tracks each locale's own step titles in the lesson JSON
// ("Yo hago" / "Nosotros hacemos" / "Tú lo haces"; "Ja pokazuję" / "Razem ćwiczymy" / "Ty ćwiczysz")
// so the chip above a screen reads as the same voice as the heading under it.
// ---------------------------------------------------------------------------------------------
const COPY = {
  en: {
    stepLabels: {
      objective_intro: "Objective",
      explicit_teach: "I Do",
      guided_practice: "We Do",
      retrieval: "Retrieval",
      independent_practice: "You Do",
      in_world_application: "Certification",
      remedial_teach: "I Do · again",
      remedial_guided: "We Do · again",
      remedial_independent: "You Do · weak points only",
    },
    stepOf: (a, b) => `Step ${a} of ${b}`,
    itemOf: (a, b) => `Item ${a} of ${b}`,
    successCriteria: "Success criteria",
    continue: "Continue",
    continueToPractice: "Continue to practice",
    check: "Check",
    next: "Next",
    reveal: "Show model answer",
    modelAnswer: "Model answer",
    noItems: "No items in this step.",
    enterAnswer: "Enter an answer before checking.",
    correct: "Correct.",
    // Never promises a retry. The Check button becomes Next the moment an answer is graded, so the
    // old copy ("try again, or continue and revisit this idea") described an affordance the player
    // does not have and sent them looking for a button that is no longer on screen.
    notQuite: "Not quite. Read the correct answer below and check it against what you wrote.",
    theAnswerWas: "Correct answer",
    placeholderShort: "Type your answer…",
    placeholderLong: "Write your explanation…",
    choose: "Choose…",
    gatesCleared: (a, b) => `Mastery gates cleared in this run: ${a} / ${b}`,
    unlocksTitle: "What this opens",
    playAgain: "Play again",
    returnToGate: "Return to the Gate",
    // Miss path. The voice is the Lumen mentor's terminal, never the Gate Warden.
    mentorWho: "Lumen mentor",
    // Grammatical at every count, including the two the template form got wrong: "The 1 you
    // certified stay certified", and "The 0 you certified stay certified" on a run that certified
    // nothing at all — the exact screen a struggling student is most likely to see.
    missLede: (missed, total, passed) =>
      `${missed} of ${total} knowledge points are still unproven, so the Gate stays exactly as it is. ` +
      (passed === 0
        ? "Nothing is certified yet — and nothing is lost either. Every knowledge point is still ahead of you."
        : passed === 1
          ? "The one you certified stays certified — you will not be asked for it again."
          : `The ${passed} you certified stay certified — you will not be asked for them again.`) +
      " Nothing has unlocked yet.",
    remedialBtn: "Re-teach the weak points",
    blockedLede:
      "Some of these build on others that are also unproven. The re-teach starts with the prerequisite in each pair below — a slip there makes the harder items wrong even when the harder step itself was handled correctly.",
    // The knowledge graph's hard edges, said out loud on the one screen where they change what the
    // player should do next.
    blockedNote: (kp, blockers) =>
      `${kp} builds on ${blockers}, which is also unproven. The re-teach starts with the prerequisite — a slip there makes the harder items wrong even when the harder step itself was handled correctly.`,
    // Why a pill can read 4/4 and still be red: hintsAllowed is false on every KP in this lesson.
    hintUsed: "hint used",
    remedialTeachTitle: "Again, from the top: the points still unproven",
    remedialGuidedTitle: "Guided practice on those points",
    remedialIndepTitle: "Independent check — those points only",
    bootLoaded: (title, n) => `${title} · ${n} steps loaded.`,
    bootLoading: "Loading…",
    bootFailed: (m) => `Could not load lesson: ${m}`,
    bootEyebrow: "Lattice Axion Terminal",
    bootTitle: "Lesson 1 is ready",
    bootLede:
      "Variables, expressions, and the language of algebra — taught, practiced, and certified at the District Gate.",
    bootStart: "Begin Lesson",
    langLabel: "Language",
    hubLink: "Enter the Hub World →",
  },
  es: {
    stepLabels: {
      objective_intro: "Objetivo",
      explicit_teach: "Yo hago",
      guided_practice: "Nosotros hacemos",
      retrieval: "Recuperación",
      independent_practice: "Tú lo haces",
      in_world_application: "Certificación",
      remedial_teach: "Yo hago · otra vez",
      remedial_guided: "Nosotros hacemos · otra vez",
      remedial_independent: "Tú lo haces · solo los puntos débiles",
    },
    stepOf: (a, b) => `Paso ${a} de ${b}`,
    itemOf: (a, b) => `Ejercicio ${a} de ${b}`,
    successCriteria: "Criterios de logro",
    continue: "Continuar",
    continueToPractice: "Continuar a la práctica",
    check: "Comprobar",
    next: "Siguiente",
    reveal: "Ver la respuesta modelo",
    modelAnswer: "Respuesta modelo",
    noItems: "Este paso no tiene ejercicios.",
    enterAnswer: "Escribe una respuesta antes de comprobar.",
    correct: "Correcto.",
    notQuite: "No exactamente. Lee abajo la respuesta correcta y compárala con lo que escribiste.",
    theAnswerWas: "Respuesta correcta",
    placeholderShort: "Escribe tu respuesta…",
    placeholderLong: "Escribe tu explicación…",
    choose: "Elige…",
    gatesCleared: (a, b) => `Puertas de dominio superadas en esta partida: ${a} / ${b}`,
    unlocksTitle: "Lo que esto abre",
    playAgain: "Jugar otra vez",
    returnToGate: "Volver a la Puerta",
    mentorWho: "Mentor de Lumen",
    missLede: (missed, total, passed) =>
      `${missed} de ${total} puntos de conocimiento siguen sin demostrarse, así que la Puerta se queda exactamente como está. ` +
      (passed === 0
        ? "Todavía no has certificado nada, y tampoco has perdido nada: todos los puntos siguen por delante."
        : passed === 1
          ? "El que certificaste sigue certificado: no se te volverá a pedir."
          : `Los ${passed} que certificaste siguen certificados: no se te volverán a pedir.`) +
      " Todavía no se ha desbloqueado nada.",
    remedialBtn: "Repasar los puntos débiles",
    blockedLede:
      "Algunos de estos se apoyan en otros que tampoco están demostrados. El repaso empieza por el requisito previo de cada par de abajo: un fallo ahí hace que los ejercicios más difíciles salgan mal aunque el paso difícil se haya hecho bien.",
    blockedNote: (kp, blockers) =>
      `${kp} se apoya en ${blockers}, que tampoco está demostrado. El repaso empieza por el requisito previo: un fallo ahí deja mal los ejercicios más difíciles aunque el paso difícil se haya hecho bien.`,
    hintUsed: "con pista",
    remedialTeachTitle: "Otra vez desde el principio: los puntos aún sin demostrar",
    remedialGuidedTitle: "Práctica guiada de esos puntos",
    remedialIndepTitle: "Comprobación independiente: solo esos puntos",
    bootLoaded: (title, n) => `${title} · ${n} pasos cargados.`,
    bootLoading: "Cargando…",
    bootFailed: (m) => `No se pudo cargar la lección: ${m}`,
    bootEyebrow: "Terminal Axion de la Retícula",
    bootTitle: "La lección 1 está lista",
    bootLede:
      "Variables, expresiones y el lenguaje del álgebra: se enseñan, se practican y se certifican en la Puerta del Distrito.",
    bootStart: "Empezar la lección",
    langLabel: "Idioma",
    hubLink: "Entrar al mundo central →",
  },
  pl: {
    stepLabels: {
      objective_intro: "Cel",
      explicit_teach: "Ja pokazuję",
      guided_practice: "Razem ćwiczymy",
      retrieval: "Przypomnienie",
      independent_practice: "Ty ćwiczysz",
      in_world_application: "Certyfikacja",
      remedial_teach: "Ja pokazuję · jeszcze raz",
      remedial_guided: "Razem ćwiczymy · jeszcze raz",
      remedial_independent: "Ty ćwiczysz · tylko słabe punkty",
    },
    stepOf: (a, b) => `Krok ${a} z ${b}`,
    itemOf: (a, b) => `Zadanie ${a} z ${b}`,
    successCriteria: "Kryteria sukcesu",
    continue: "Dalej",
    continueToPractice: "Przejdź do ćwiczeń",
    check: "Sprawdź",
    next: "Następne",
    reveal: "Pokaż wzorcową odpowiedź",
    modelAnswer: "Wzorcowa odpowiedź",
    noItems: "Ten krok nie ma zadań.",
    enterAnswer: "Wpisz odpowiedź przed sprawdzeniem.",
    correct: "Poprawnie.",
    notQuite: "Niezupełnie. Poniżej jest poprawna odpowiedź — porównaj ją ze swoją.",
    theAnswerWas: "Poprawna odpowiedź",
    placeholderShort: "Wpisz odpowiedź…",
    placeholderLong: "Napisz wyjaśnienie…",
    choose: "Wybierz…",
    gatesCleared: (a, b) => `Zaliczone bramy opanowania w tym podejściu: ${a} / ${b}`,
    unlocksTitle: "Co to otwiera",
    playAgain: "Zagraj jeszcze raz",
    returnToGate: "Wróć do Bramy",
    mentorWho: "Mentor z Lumen",
    missLede: (missed, total, passed) =>
      // Polish agrees the noun AND the verb with the numeral: 1 takes the singular, 2-4 (except the
      // teens) take the nominative plural, and everything else the genitive plural. A single
      // template cannot be right for more than one of those.
      `${missed} z ${total} punktów wiedzy pozostaje nieudowodnionych, więc Brama pozostaje dokładnie taka, jaka jest. ` +
      (passed === 0
        ? "Nic nie zostało jeszcze zaliczone — i nic nie przepadło. Wszystkie punkty wciąż są przed tobą."
        : passed === 1
          ? "Ten jeden już zaliczony pozostaje zaliczony — nikt cię o niego ponownie nie poprosi."
          : passed % 10 >= 2 && passed % 10 <= 4 && !(passed % 100 >= 12 && passed % 100 <= 14)
            ? `${passed} już zaliczone pozostają zaliczone — nikt cię o nie ponownie nie poprosi.`
            : `${passed} już zaliczonych pozostaje zaliczonych — nikt cię o nie ponownie nie poprosi.`) +
      " Nic jeszcze nie zostało odblokowane.",
    remedialBtn: "Powtórz słabe punkty",
    blockedLede:
      "Niektóre z nich opierają się na innych, które też pozostają nieudowodnione. Powtórka zaczyna się od wymagania wstępnego w każdej parze poniżej — potknięcie tam psuje trudniejsze zadania nawet wtedy, gdy sam trudniejszy krok został wykonany dobrze.",
    blockedNote: (kp, blockers) =>
      `${kp} opiera się na ${blockers}, który też pozostaje nieudowodniony. Powtórka zaczyna się od wymagania wstępnego — potknięcie tam psuje trudniejsze zadania nawet wtedy, gdy sam trudniejszy krok został wykonany dobrze.`,
    hintUsed: "z podpowiedzią",
    remedialTeachTitle: "Jeszcze raz od początku: punkty wciąż nieudowodnione",
    remedialGuidedTitle: "Ćwiczenia z prowadzeniem na tych punktach",
    remedialIndepTitle: "Sprawdzian samodzielny — tylko te punkty",
    bootLoaded: (title, n) => `${title} · załadowano kroków: ${n}.`,
    bootLoading: "Wczytywanie…",
    bootFailed: (m) => `Nie udało się wczytać lekcji: ${m}`,
    bootEyebrow: "Terminal Axion Kratownicy",
    bootTitle: "Lekcja 1 jest gotowa",
    bootLede:
      "Zmienne, wyrażenia i język algebry — nauczane, ćwiczone i certyfikowane przy Bramie Dystryktu.",
    bootStart: "Zacznij lekcję",
    langLabel: "Język",
    hubLink: "Wejdź do świata centralnego →",
  },
};

function t() {
  return COPY[state.locale] || COPY.en;
}

function stepLabel(step) {
  const labels = t().stepLabels;
  return labels[step._labelKey] || labels[step.type] || step.type;
}

const state = {
  // Embedded, the host seeds the language the world is already speaking; standalone this is
  // exactly the previous behaviour.
  locale:
    (EMBED && LOCALE_FILES[QUERY.get("locale")] ? QUERY.get("locale") : null) ||
    localStorage.getItem("axiom-locale") ||
    "en",
  lesson: null,
  stepIndex: 0,
  itemIndex: 0,
  items: [],
  answered: false,
  lastFeedback: null,
  mastery: {},
  // KPs on which the model answer was revealed. masteryGates.byKp[...].hintsAllowed is false for
  // every KP in this lesson, and design/adaptive-engine.md is explicit that "no hints" is a hard
  // requirement rather than a scoring weight — so a revealed KP cannot clear its world gate even
  // if the remaining items are answered correctly.
  hinted: {},
  history: [],
  completeEmitted: false,
  // How many times each item has been answered, and how many of those were wrong. Feeds the
  // remedial draw (design/adaptive-engine.md §6.2 wants FRESH items on a re-teach, not a replay),
  // so an item the player has never seen always outranks one they have.
  seen: {},
  wrong: {},
  // The live playlist. Normally the lesson's own `sequence`; during a remedial cycle it is replaced
  // by [re-teach, guided, independent(weak KPs only), certification] so the player never walks back
  // through the 14 knowledge points they already proved (design/world.md: "a player never re-proves
  // a knowledge point they've already mastered").
  playlist: null,
  remedial: null,
};

const app = document.getElementById("app");
const localeSelect = document.getElementById("locale");
const startBtn = document.getElementById("start-btn");
const bootStatus = document.getElementById("boot-status");
const slateBtn = document.getElementById("slate-btn");

localeSelect.value = state.locale;

// ---------------------------------------------------------------------------------------------
// THE SLATE (design/progress-visualization.md) — an overlay, never part of `#app`.
//
// It reads the same three things the lesson itself does — `state.mastery`, `worldGateState()` and
// the item bank — through the context below, so the Axiom Chart, the Compact Ledger and the
// retention queue are provably rendering the run that is actually happening rather than a parallel
// tally of their own. `docs/js/progress.js` owns the knowledge-graph state; this object is just the
// seam between it and the lesson renderer.
// ---------------------------------------------------------------------------------------------
const slate = createSlate({
  locale: () => state.locale,
  tallyFor: (kpId) => state.mastery[kpId] || { correct: 0, total: 0 },
  poolOf: (kpId) => practicePoolFor(kpId),
  renderItemUI: (item) => renderItemUI(item, "slate-answer"),
  readAnswer: (root, item) => readUserAnswer(item, root, "slate-answer"),
  answersMatch: (item, raw) => answersMatch(item, raw),
  enterAnswerText: () => t().enterAnswer,
  renderMath: (root) => renderMath(root),
  onProgressChanged: () => {
    saveRun();
    postToHost("axiom-lesson-progress", {
      stepIndex: state.stepIndex,
      stepType: "slate",
      ...worldGateState(),
    });
  },
});

// Every authored item that assesses this KP, minus the certification ceremony's own items (step-09
// is a scripted world beat, not a practice bank). This is the pool §3's item selection picks from
// for a retrieval drill.
function practicePoolFor(kpId) {
  const out = [];
  for (const step of state.lesson?.sequence || []) {
    if (!["guided_practice", "retrieval", "independent_practice"].includes(step.type)) continue;
    for (const item of flattenItems(step)) {
      if (item._kpGroup === kpId || (item.kpIds || []).includes(kpId)) out.push(item);
    }
  }
  const seen = new Set();
  return out.filter((i) => (seen.has(i.id) ? false : seen.add(i.id)));
}

if (slateBtn) slateBtn.addEventListener("click", () => slate.toggle());

function renderMath(root = document) {
  if (typeof renderMathInElement !== "function") return;
  renderMathInElement(root, {
    delimiters: [
      { left: "$$", right: "$$", display: true },
      { left: "$", right: "$", display: false },
      { left: "\\(", right: "\\)", display: false },
      { left: "\\[", right: "\\]", display: true },
    ],
    throwOnError: false,
  });
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

// Characters a student's keyboard, phone or word processor emits, folded onto the ASCII the answer
// keys are written in. Applied by BOTH normalizers, and that is not a detail: normalizeLoose drops
// any character outside its allow-list, so an unfolded U+2212 in "−5" was deleted rather than
// folded, leaving "5" — which then collided with the sign-error distractor authored for exactly
// that mistake, and graded a correct answer wrong. Folding in one normalizer and not the other is
// worse than folding in neither.
function foldTypography(s) {
  return String(s)
    .replace(/[−‒–—]/g, "-")
    .replace(/×/g, "*")
    .replace(/÷/g, "/")
    .replace(/π/g, "pi");
}

function normalizeExpr(raw) {
  let s = String(raw ?? "").trim().toLowerCase();
  s = s.replaceAll("$", "");
  s = foldTypography(s);
  s = s.replace(/\\tfrac\{([^{}]+)\}\{([^{}]+)\}/g, "($1)/($2)");
  s = s.replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, "($1)/($2)");
  s = s.replace(/\\pi/g, "pi");
  s = s.replace(/\\times|×|·/g, "*");
  s = s.replace(/\\left|\\right/g, "");
  s = s.replace(/[{}\\]/g, "");
  s = s.replace(/\s+/g, "");
  s = s.replace(/^\(+|\)+$/g, (m) => m); // keep parens but we'll strip paired later
  // Remove redundant outer parens repeatedly
  while (s.startsWith("(") && s.endsWith(")") && balanced(s.slice(1, -1))) {
    s = s.slice(1, -1);
  }
  // Canonicalize commutative simple sums like 12+n / n+12 already listed in answers
  return s;
}

function balanced(s) {
  let depth = 0;
  for (const ch of s) {
    if (ch === "(") depth += 1;
    if (ch === ")") depth -= 1;
    if (depth < 0) return false;
  }
  return depth === 0;
}

function normalizeLoose(raw) {
  return foldTypography(String(raw ?? ""))
    .toLowerCase()
    .replace(/[“”"']/g, "")
    .replace(/[^a-z0-9+\-*/=<>πpi\s.,]/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// EVERY item a step banks. This is the pool: the retrieval drill picks from it, and the remedial
// draw needs to see the reserve in order to hand out something unseen.
function flattenItems(step) {
  if (!step) return [];
  if (Array.isArray(step.items)) return step.items;
  if (Array.isArray(step.itemsByKp)) {
    return step.itemsByKp.flatMap((group) =>
      (group.items || []).map((item) => ({ ...item, _kpGroup: group.kpId }))
    );
  }
  return [];
}

// The items a step actually SERVES, which for step-08 is not the same thing.
//
// step-08's `itemsByKp` is a bank, not a playlist. in-world-integration.md §5 requires a failed KP's
// remedial re-check to draw items the player has not seen, which needs the pool deeper than the
// gate — the authored pools are now roughly 2x `itemsRequired`. But a KP's acquisition gate is
// `correctRequired` of `itemsRequired` and BOTH are absolute counts, so serving a whole 11-item pool
// would silently restate ALG1-VAR-ID's gate as "4 correct out of 11": a bar cleared at 36% accuracy
// instead of the 80% the knowledge graph specifies. Deepening the pool must not move the bar.
//
// So the first pass serves exactly `itemsRequired` per KP, taken in authored order. Authored order,
// not a shuffle or a freshness rank: it is deterministic, so a reload mid-gate resumes the same set
// with no extra persisted state, and it makes the served set exactly the 90 originally-shipped items
// while the additions sit in reserve for drawFresh() to reach on a remedial cycle.
//
// Remedial independent steps are already drawn to size by buildRemedialPlan(), and guided/retrieval
// steps have no gate to distort, so both pass straight through.
function servedItems(step) {
  if (!step || step._remedial || step.type !== "independent_practice") return flattenItems(step);
  if (!Array.isArray(step.itemsByKp)) return flattenItems(step);
  return step.itemsByKp.flatMap((group) => {
    const items = group.items || [];
    const need = state.lesson?.masteryGates?.byKp?.[group.kpId]?.itemsRequired ?? items.length;
    return items.slice(0, need).map((item) => ({ ...item, _kpGroup: group.kpId }));
  });
}

function acceptList(correctAnswer) {
  if (correctAnswer == null) return [];
  if (Array.isArray(correctAnswer)) return correctAnswer;
  if (typeof correctAnswer === "object") {
    return Object.values(correctAnswer).map(String);
  }
  return [correctAnswer];
}

// ---------------------------------------------------------------------------------------------
// THREE WAYS THIS MATCHER USED TO GRADE AN AUTHORED MISCONCEPTION AS CORRECT.
//
// `game/scratch/answer_matcher.mjs` runs every authored distractor in all three locales back
// through this function and asserts none of them is accepted. It found 3 items x 3 locales:
//
//  1. `g-var-id-1` "Name every variable in 3a - b + 7", correctAnswer ["a","b"]. The candidate loop
//     accepts ANY single entry, so typing just "a" was graded correct — while the item carries a
//     distractor whose whole purpose is to catch "misses a second distinct variable". The
//     diagnosis could never fire, and the mastery gate counted the miss as a pass.
//  2. `i-var-meaning-2`, correctAnswer {"variable":"r","constant":"\pi"}. The object branch asked
//     whether each expected VALUE appeared as a SUBSTRING of the user's text. Typing
//     "variable: \pi" contains "pi" — and contains "r", inside the word "variable". The label the
//     student typed supplied the letter the answer was graded on.
//  3. `i-coeff-const-id-1`, {"coefficient":"4","constant":"9"}: "constant: 4x+9" contains "4" and
//     "9" as substrings, so naming the wrong thing entirely passed.
//
// The rules below, in order: an authored misconception is never correct; object answers match on
// whole tokens, per value; and an array is read as a LIST of required parts or as ALTERNATE
// spellings of one answer, never as "any one of these will do" when it is a list.
// ---------------------------------------------------------------------------------------------

// A response the author wrote down as WRONG, matched STRICTLY. Strictness is the point: the loose
// substring test in findDistractorFeedback is right for *explaining* an answer already graded
// wrong, but as a veto it would reject the correct answer "a, b" for containing the distractor "a".
function authoredDistractorFor(item, userRaw) {
  const userExpr = normalizeExpr(userRaw);
  const userLoose = normalizeLoose(userRaw);
  for (const d of item.distractors || []) {
    const resp = d.response;
    if (typeof resp !== "string" && typeof resp !== "number") continue;
    if (normalizeExpr(resp) === userExpr || normalizeLoose(resp) === userLoose) return d;
  }
  return null;
}

// Whole-token view of a free-typed answer: "coefficient of y: -1, constant: 2" -> the tokens the
// student actually asserted, each normalized. Splitting on labels' punctuation is what stops a
// label's own letters from being read as the answer.
function answerTokens(raw) {
  return String(raw ?? "")
    .split(/[\s,;:()]+/)
    .map((s) => normalizeExpr(s))
    .filter(Boolean);
}

// Is this entry a single indivisible part of a list, or one whole spelling of a compound answer?
// Whitespace or an INFIX operator (a leading sign does not count) makes it compound. Measured
// against all 27 array-valued items in the shipped lesson, this classifies every one correctly:
// ["a","b"], ["7","-2x","y"], ["3x","5"] are lists; ["n+12","12+n"], ["\tfrac{20}{n}","20/n"],
// ["5 less than a number", ...] are alternates. `answerMode` overrides it where content wants to
// be explicit rather than inferred.
function isAtomicPart(entry) {
  if (/\s/.test(String(entry ?? ""))) return false;
  const n = normalizeExpr(entry).replace(/^[+-]/, "");
  return !/[+\-*/=]/.test(n);
}

function arrayIsPartList(item, arr) {
  if (item?.answerMode === "all") return true;
  if (item?.answerMode === "any") return false;
  return Array.isArray(arr) && arr.length > 1 && arr.every(isAtomicPart);
}

function answersMatch(item, userRaw) {
  const type = item.responseType;
  const correct = item.correctAnswer;

  if (type === "multiple_choice") {
    return String(userRaw) === String(correct);
  }

  if (type === "classification") {
    const user = typeof userRaw === "object" ? userRaw : {};
    const expected = correct || {};
    return Object.keys(expected).every(
      (key) => normalizeLoose(user[key]) === normalizeLoose(expected[key])
    );
  }

  // An answer the item itself diagnoses as a misconception is wrong, whatever the fuzzy matching
  // downstream would have made of it. If a distractor ever collides with a genuinely correct
  // response that is an AUTHORING error, and answer_matcher.mjs fails the build rather than
  // letting this veto silently mark a right answer wrong.
  if (authoredDistractorFor(item, userRaw)) return false;

  if (correct && typeof correct === "object" && !Array.isArray(correct)) {
    // Every expected value must appear as a WHOLE token. Returned, never fallen through: the
    // candidate loop below would otherwise accept a single value ("r") as the whole answer.
    const values = Object.values(correct).map((v) => normalizeExpr(v));
    const tokens = answerTokens(userRaw);
    return values.every((v) => tokens.includes(v));
  }

  if (arrayIsPartList(item, correct)) {
    // A list answer is graded on the SET the student named — no more, no less. Naming one of two
    // variables is not "a"; it is an incomplete answer, which is the whole point of the item.
    const parts = answerTokens(userRaw).sort();
    const expected = correct.map((p) => normalizeExpr(p)).sort();
    return parts.length === expected.length && parts.every((p, i) => p === expected[i]);
  }

  const candidates = acceptList(correct);
  const userExpr = normalizeExpr(userRaw);
  const userLoose = normalizeLoose(userRaw);

  for (const c of candidates) {
    if (normalizeExpr(c) === userExpr) return true;
    if (normalizeLoose(c) === userLoose) return true;
    // Free-response: require substantial overlap for long explanatory answers
    if (type === "free_response" || String(c).length > 40) {
      const tokens = normalizeLoose(c)
        .split(" ")
        .filter((t) => t.length > 3);
      if (tokens.length >= 4) {
        const hits = tokens.filter((t) => userLoose.includes(t)).length;
        if (hits / tokens.length >= 0.55) return true;
      }
    }
  }

  // Comma/semicolon list answers like "7, -2x, y"
  if (Array.isArray(correct)) {
    const parts = String(userRaw)
      .split(/[,;]+/)
      .map((p) => normalizeExpr(p))
      .filter(Boolean)
      .sort();
    const expected = correct.map((p) => normalizeExpr(p)).sort();
    if (
      parts.length === expected.length &&
      parts.every((p, i) => p === expected[i])
    ) {
      return true;
    }
  }

  return false;
}

function findDistractorFeedback(item, userRaw) {
  const distractors = item.distractors || [];
  const userExpr = normalizeExpr(userRaw);
  const userLoose = normalizeLoose(userRaw);
  for (const d of distractors) {
    const resp = d.response;
    if (resp == null) continue;
    if (typeof resp === "string" || typeof resp === "number") {
      if (
        normalizeExpr(resp) === userExpr ||
        normalizeLoose(resp) === userLoose ||
        userLoose.includes(normalizeLoose(resp))
      ) {
        return d.feedback;
      }
    }
  }
  return null;
}

// ---------------------------------------------------------------------------------------------
// CORRECTIVE FEEDBACK — handoff.md §4.6: show the correct reasoning path on EVERY incorrect
// response.
//
// What shipped instead: `findDistractorFeedback(item, user) || t().notQuite`. Every item carries
// about one authored distractor (128 items, avg 1.05) and 113 of the 128 are free-typed, so any
// wrong answer that was not the one anticipated fell through to a generic banner — which told the
// player to "try again", something checkCurrent() explicitly forbids (`if (state.answered) return`)
// and the UI removes (Check is swapped for Next). "Show model answer" is gated on `!state.answered`
// and so was never reachable after a mistake either. Net effect: a student could miss five
// knowledge points across the 90-item gate and never once be shown a correct answer.
//
// This is worst exactly where explicit teaching cares most. Groshell's We Do is DEFINED by
// immediate corrective feedback; a guided-practice item that says only "not quite" is guided
// practice with the guidance removed.
//
// So an incorrect answer now always carries the correct answer, plus the authored diagnosis when
// the student's mistake was anticipated, plus the item's reasoning when it has one. `feedback
// .reasoning` is optional and authored per locale; where it is absent the student still gets the
// answer, which is strictly more than the nothing they got before.
function incorrectFeedback(item, userRaw) {
  return {
    kind: "bad",
    text: findDistractorFeedback(item, userRaw) || t().notQuite,
    answerLine: `${t().theAnswerWas}: ${correctAnswerText(item)}`,
    reasoning: item.feedback?.reasoning || null,
  };
}

// The answer as a student should read it back — not as the answer key stores it.
//
// Each response type stores its key differently, and printing the raw field would show an option
// id ("B") for multiple choice, or one arbitrary spelling out of an alternates list. A list answer
// prints every part, because naming a subset is the mistake the item is testing for.
function correctAnswerText(item) {
  const c = item.correctAnswer;
  if (c == null) return "";
  if (item.responseType === "multiple_choice") {
    const opt = (item.options || []).find((o) => String(o.id ?? o.value) === String(c));
    return opt ? String(opt.text ?? opt.label ?? c) : String(c);
  }
  if (c && typeof c === "object" && !Array.isArray(c)) {
    return Object.entries(c)
      .map(([k, v]) => `${k.replace(/_/g, " ")}: ${v}`)
      .join(" · ");
  }
  if (Array.isArray(c)) return arrayIsPartList(item, c) ? c.join(", ") : String(c[0] ?? "");
  return String(c);
}

// Item exposure, used only by the remedial draw. Counted on the player's answer rather than on the
// render so a repaint (feedback banner, locale hop) does not inflate it.
function markSeen(item, ok) {
  if (!item?.id) return;
  state.seen[item.id] = (state.seen[item.id] || 0) + 1;
  if (!ok) state.wrong[item.id] = (state.wrong[item.id] || 0) + 1;
}

// The single knowledge point an item is being ASSESSED for.
//
// step-08 (and the remedial independent step) present items inside a per-KP group, and that
// group's kpId is the acquisition attempt the response belongs to: adaptive-engine.md §6.2 reads
// `hint_used` off `kp_state.acquisition_attempt_log`, which is the attempt log OF ONE KP. An
// item's remaining `kpIds` are encompassing credit (§5's `EncompassingCredit` — evidence that
// flows to an upstream KP), not an acquisition attempt on it. Ungrouped items fall back to their
// primary (first) tag, which is how the authored content orders them (`i-trans-reverse-1` is
// ["ALG1-TRANS-REVERSE", "ALG1-TRANS-ADD"] — a REVERSE item that also exercises ADD).
function assessedKp(item) {
  return item?._kpGroup || (item?.kpIds || [])[0] || null;
}

// ---------------------------------------------------------------------------------------------
// THE ADAPTIVE / KNOWLEDGE-GRAPH SIDE OF A GRADED RESPONSE.
//
// Additive and non-authoritative by construction. `recordMastery` above and `worldGateState()`
// below are unchanged and remain the only verdict on whether a gate opened; this function feeds the
// second, slower model design/adaptive-engine.md specifies — ability estimate, decay clock,
// encompassing credit — and then asks that model to APPLY §6.2's side effects using the verdict
// `worldGateState()` already reached. If the graph data failed to load, `progress.ready` is false
// and every call here is a no-op, so the lesson is exactly what it was before this milestone.
// ---------------------------------------------------------------------------------------------
function recordAdaptive(item, ok, step, hintUsed) {
  if (!progress.ready) return;
  const assessed = assessedKp(item);
  if (!assessed) return;
  const context =
    step.type === "independent_practice"
      ? "acquisition"
      : step.type === "retrieval"
        ? "retrieval"
        : "practice";
  progress.recordItemResponse({ item, assessedKp: assessed, correct: ok, hintUsed, context });
  if (step.type === "independent_practice") progress.syncAcquisition(worldGateState().kps);
  slate.repaint();
}

function recordMastery(item, ok) {
  const kpIds = item.kpIds || (item._kpGroup ? [item._kpGroup] : []);
  // Inside a remedial cycle only the KPs being re-taught may be scored. Several independent items
  // are authored against more than one KP (i-trans-multistep-* also carry ADD/SUB/MUL/DIV), so
  // without this filter a remedial pass on ALG1-TRANS-MULTISTEP would silently reopen the tally on
  // four knowledge points the player had already certified — exactly the re-proving design/world.md
  // rules out ("a player never re-proves a knowledge point they've already mastered").
  const scope = state.remedial?.kps || null;
  for (const kp of kpIds) {
    if (scope && !scope.includes(kp)) continue;
    if (!state.mastery[kp]) state.mastery[kp] = { correct: 0, total: 0 };
    state.mastery[kp].total += 1;
    if (ok) state.mastery[kp].correct += 1;
  }
}

// The arithmetic half of a KP's acquisition gate: quota met, threshold met. It is deliberately
// hint-BLIND, and it is not a pass on its own — worldGateState() below is the only verdict, and
// every readout in the UI reads that one.
function kpPassed(kpId) {
  const gate = state.lesson?.masteryGates?.byKp?.[kpId];
  const stats = state.mastery[kpId] || { correct: 0, total: 0 };
  if (!gate) return stats.correct > 0;
  return (
    stats.total >= gate.itemsRequired &&
    stats.correct >= gate.correctRequired
  );
}

// THE verdict on every knowledge point: kpPassed()'s quota arithmetic AND the condition the world
// gate has to honour, hintsAllowed:false (adaptive-engine.md §6.2 — "'no hints' is a hard
// requirement, not a scoring weight"). The world gate, the completion headline and the per-KP
// pills all read this, so a student can never be shown a green pill for a KP the Gate outside is
// still refusing to accept.
function worldGateState() {
  const gates = Object.entries(state.lesson?.masteryGates?.byKp || {});
  const kps = gates.map(([kp, gate]) => {
    const stats = state.mastery[kp] || { correct: 0, total: 0 };
    const hinted = !!state.hinted[kp];
    return {
      kp,
      correct: stats.correct,
      total: stats.total,
      itemsRequired: gate.itemsRequired,
      correctRequired: gate.correctRequired,
      hinted,
      passed: kpPassed(kp) && (gate.hintsAllowed === false ? !hinted : true),
    };
  });
  const passedCount = kps.filter((k) => k.passed).length;
  return {
    kps,
    passedCount,
    total: kps.length,
    // The lesson-level gate, per masteryGates.policy: every KP's acquisition gate must be met.
    gatePassed: kps.length > 0 && passedCount === kps.length,
    locale: state.locale,
  };
}

function saveRun() {
  if (!EMBED) return;
  try {
    localStorage.setItem(
      RUN_KEY,
      JSON.stringify({
        v: 1,
        locale: state.locale,
        stepIndex: state.stepIndex,
        itemIndex: state.itemIndex,
        mastery: state.mastery,
        hinted: state.hinted,
        history: state.history,
        completeEmitted: state.completeEmitted,
        seen: state.seen,
        wrong: state.wrong,
        // Item IDs only, never the item objects: the drawn set has to survive a reload byte-for-byte
        // (re-running the draw would hand the player a different set mid-pass), but 90 inlined item
        // objects would not fit comfortably in localStorage.
        remedial: state.remedial
          ? {
              cycle: state.remedial.cycle,
              kps: state.remedial.kps,
              guidedIds: state.remedial.plan.guided.map((i) => i.id),
              indepIds: Object.fromEntries(
                state.remedial.plan.indep.map((g) => [g.kpId, g.items.map((i) => i.id)])
              ),
              draw: state.remedial.plan.draw,
            }
          : null,
        // The knowledge-graph state: per-KP status, decay clocks and the Testimony log. Same
        // embed-only contract as everything else in this record — the spaced-repetition schedule
        // only means anything across sessions, and the in-world terminal is the surface a player
        // walks away from and comes back to days later.
        progress: progress.ready ? progress.serialize() : null,
      })
    );
  } catch {
    /* quota/private mode — the run just won't survive a reload */
  }
}

function loadRun() {
  if (!EMBED) return null;
  try {
    const raw = localStorage.getItem(RUN_KEY);
    const saved = raw ? JSON.parse(raw) : null;
    return saved && saved.v === 1 ? saved : null;
  } catch {
    return null;
  }
}

async function loadLesson(locale) {
  const url = LOCALE_FILES[locale] || LOCALE_FILES.en;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to load ${url}`);
  return res.json();
}

function resetRun() {
  state.stepIndex = 0;
  state.itemIndex = 0;
  state.items = [];
  state.answered = false;
  state.lastFeedback = null;
  state.mastery = {};
  state.hinted = {};
  state.history = [];
  state.completeEmitted = false;
  state.seen = {};
  state.wrong = {};
  state.playlist = null;
  state.remedial = null;
  progress.reset();
  slate.repaint();
  saveRun();
}

function activeSequence() {
  return state.playlist || state.lesson?.sequence || [];
}

function currentStep() {
  return activeSequence()[state.stepIndex];
}

function progressPct() {
  const totalSteps = activeSequence().length;
  const step = currentStep();
  const items = servedItems(step);
  if (!items.length) return ((state.stepIndex) / totalSteps) * 100;
  const within = state.itemIndex / Math.max(items.length, 1);
  return ((state.stepIndex + within) / totalSteps) * 100;
}

function shell(inner) {
  const step = currentStep();
  return `
    <section class="panel">
      <div class="progress-wrap">
        <div class="progress-meta">
          <span>${escapeHtml(t().stepOf(state.stepIndex + 1, activeSequence().length))}</span>
          <span>${escapeHtml(state.lesson.title)}</span>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${progressPct()}%"></div></div>
      </div>
      <div class="step-chip">${escapeHtml(stepLabel(step))}</div>
      ${inner}
    </section>
  `;
}

// ---------------------------------------------------------------------------------------------
// REMEDIAL RE-TEACH (design/adaptive-engine.md §6.2, design/in-world-integration.md §5)
//
// `on_acquisition_result(FAIL)` clears the FAILED KP's acquisition_attempt_log and calls
// `trigger_remedial_reteach(kp_id)` — for that KP, not for the lesson. §5 spells out what the
// pedagogy layer is supposed to do with that hook: "a fresh explicit-teach/guided-practice pass on
// the weak cluster and a freshly-drawn set of independent items", entirely inside the Lumen
// mentor's terminal, with the Gate Warden never on screen. What used to happen instead was a
// single "Play again" button wired to resetRun() — a full 32-minute replay that re-proved the KPs
// the player had already cleared, which design/world.md forbids outright.
// ---------------------------------------------------------------------------------------------

// Ranks a pool so the freshest material comes first: never-seen items beat seen ones, and among
// equally-seen items the ones the player actually got wrong come first (that is the weak surface
// form, and it is the one worth re-presenting).
function drawFresh(pool, n) {
  return pool
    .map((item, i) => ({ item, i, seen: state.seen[item.id] || 0, wrong: state.wrong[item.id] || 0 }))
    .sort((a, b) => a.seen - b.seen || b.wrong - a.wrong || a.i - b.i)
    .slice(0, n)
    .map((e) => e.item);
}

function stepsOfType(...types) {
  return (state.lesson?.sequence || []).filter((s) => types.includes(s.type));
}

// The knowledge points a remedial cycle owes the player — IN PREREQUISITE ORDER.
//
// This used to be `masteryGates.byKp` insertion order, which happens to be topologically valid for
// Lesson 1's authored KP list and so hid the problem: the moment a lesson authors its gate map in
// any other order (or a remedial cycle is planned for a subset picked by the scheduler rather than
// by the lesson), a player could be re-taught `ALG1-TRANS-MULTISTEP` before the
// `ALG1-TRANS-SUB` it is built on. `graph.topoOrder` sorts the failed set by the DAG's own hard
// edges, tie-broken by KG Tier, so the re-teach always walks prerequisites first regardless of what
// order the failures arrived in.
function failedKps() {
  const failed = worldGateState().kps.filter((k) => !k.passed).map((k) => k.kp);
  if (!progress.ready) return failed;
  return G.topoOrder(progress.graph, failed);
}

// A failed KP whose own hard prerequisite ALSO failed is not really an independent failure — the
// student may simply be compounding the upstream error (the KG names exactly this under
// ALG1-TRANS-MULTISTEP's misconceptions). Surfaced on the miss screen so the player is told which
// point to fix first instead of being handed a flat list.
function blockedByPrereq() {
  if (!progress.ready) return {};
  const failed = new Set(failedKps());
  const out = {};
  for (const kp of failed) {
    const blockers = G.hardPrereqs(progress.graph, kp).filter((p) => failed.has(p));
    if (blockers.length) out[kp] = blockers;
  }
  return out;
}

function buildRemedialPlan(kps) {
  // 1. Re-teach: only the modeling cards authored for the failed KPs. A card whose kpId already
  //    passed is left out, so the player is not re-taught what they demonstrated.
  const teach = [];
  for (const step of stepsOfType("explicit_teach")) {
    for (const m of step.modeling || []) if (kps.includes(m.kpId)) teach.push(m);
  }

  // 2. Guided: up to two guided/retrieval items per failed KP, freshest first, de-duplicated.
  const guidedPool = stepsOfType("guided_practice", "retrieval").flatMap((s) => flattenItems(s));
  const guided = [];
  const takenIds = new Set();
  for (const kp of kps) {
    const cands = guidedPool.filter((it) => (it.kpIds || []).includes(kp) && !takenIds.has(it.id));
    for (const it of drawFresh(cands, 2)) {
      takenIds.add(it.id);
      guided.push(it);
    }
  }

  // 3. Independent: a freshly-drawn set from each failed KP's own pool, sized to that KP's
  //    itemsRequired. `draw` records how much genuine freshness the authored pool could supply.
  //    Every pool except ALG1-EXPR-VS-EQN's is now roughly 2x itemsRequired and servedItems() hands
  //    the first pass only the first itemsRequired of each, so a player who worked through all of
  //    step-08 leaves a full unseen reserve behind and this draw is 100% fresh. ALG1-EXPR-VS-EQN is
  //    still authored at exactly itemsRequired (5), and its re-check therefore still repeats.
  const s8 = stepsOfType("independent_practice")[0];
  const indep = [];
  const draw = [];
  for (const kp of kps) {
    const group = (s8?.itemsByKp || []).find((g) => g.kpId === kp);
    const pool = (group?.items || []).map((it) => ({ ...it, _kpGroup: kp }));
    const need = state.lesson.masteryGates?.byKp?.[kp]?.itemsRequired ?? pool.length;
    const picked = drawFresh(pool, need);
    indep.push({ kpId: kp, items: picked });
    draw.push({
      kp,
      poolSize: pool.length,
      required: need,
      unseenAvailable: pool.filter((it) => !state.seen[it.id]).length,
      drawnUnseen: picked.filter((it) => !state.seen[it.id]).length,
    });
  }

  return { kps, teach, guided, indep, draw };
}

function remedialPlaylist(plan) {
  const c = t();
  const steps = [];
  if (plan.teach.length) {
    steps.push({
      stepId: "remedial-teach",
      type: "explicit_teach",
      _labelKey: "remedial_teach",
      _remedial: true,
      title: c.remedialTeachTitle,
      kpIds: plan.kps,
      modeling: plan.teach,
    });
  }
  if (plan.guided.length) {
    steps.push({
      stepId: "remedial-guided",
      type: "guided_practice",
      _labelKey: "remedial_guided",
      _remedial: true,
      title: c.remedialGuidedTitle,
      kpIds: plan.kps,
      items: plan.guided,
    });
  }
  steps.push({
    stepId: "remedial-independent",
    type: "independent_practice",
    _labelKey: "remedial_independent",
    _remedial: true,
    title: c.remedialIndepTitle,
    kpIds: plan.kps,
    itemsByKp: plan.indep,
  });
  // The certification step is appended, not granted: advanceStep()'s gate check still refuses to
  // serve it unless every one of the 17 KPs is clear (§2 — step-09 fires "only after step-08's
  // mastery gate is fully met for all 17 KPs").
  const cert = stepsOfType("in_world_application")[0];
  if (cert) steps.push(cert);
  return steps;
}

function startRemedial() {
  const kps = failedKps();
  if (!kps.length) return;
  const plan = buildRemedialPlan(kps);
  // §6.2's `kp_state.acquisition_attempt_log = []`, applied to the FAILED KPs only. The cleared
  // KPs' tallies are deliberately left standing — that is what makes them un-re-provable.
  for (const kp of kps) {
    delete state.mastery[kp];
    delete state.hinted[kp];
  }
  state.remedial = { cycle: (state.remedial?.cycle || 0) + 1, kps, plan };
  state.playlist = remedialPlaylist(plan);
  state.stepIndex = 0;
  state.itemIndex = 0;
  state.answered = false;
  state.lastFeedback = null;
  // A remedial pass that succeeds must be able to fire the world's unlock ceremony, which paint()
  // emits exactly once per completion. Without this reset the gate could never open on a retry.
  state.completeEmitted = false;
  saveRun();
  paint();
}

// Rebuilds a remedial cycle from the saved item IDs so closing the terminal mid-remedial and
// walking back to it resumes the SAME drawn set rather than re-rolling it.
function restoreRemedial(saved) {
  if (!saved) return false;
  const byId = new Map();
  for (const step of state.lesson.sequence) for (const it of flattenItems(step)) byId.set(it.id, it);
  const plan = {
    kps: saved.kps || [],
    teach: stepsOfType("explicit_teach").flatMap((s) =>
      (s.modeling || []).filter((m) => (saved.kps || []).includes(m.kpId))
    ),
    guided: (saved.guidedIds || []).map((id) => byId.get(id)).filter(Boolean),
    indep: (saved.kps || []).map((kp) => ({
      kpId: kp,
      items: ((saved.indepIds || {})[kp] || []).map((id) => byId.get(id)).filter(Boolean),
    })),
    draw: saved.draw || [],
  };
  if (!plan.indep.length) return false;
  state.remedial = { cycle: saved.cycle || 1, kps: plan.kps, plan };
  state.playlist = remedialPlaylist(plan);
  return true;
}

function renderObjective(step) {
  const criteria = (step.content?.successCriteria || [])
    .map((c) => `<li>${escapeHtml(c)}</li>`)
    .join("");
  return shell(`
    <h2>${escapeHtml(step.title)}</h2>
    <p class="prompt">${escapeHtml(step.content?.objective || "")}</p>
    <p class="meta">${escapeHtml(t().successCriteria)}</p>
    <ul class="criteria">${criteria}</ul>
    <div class="actions">
      <button class="btn primary" data-action="next-step">${escapeHtml(t().continue)}</button>
    </div>
  `);
}

function renderTeach(step) {
  const cards = (step.modeling || [])
    .map(
      (m) => `
      <li class="modeling-card">
        <div class="mode">${escapeHtml(m.mode)}${m.kpId ? ` · ${escapeHtml(m.kpId)}` : ""}</div>
        <div>${escapeHtml(m.text)}</div>
      </li>`
    )
    .join("");
  return shell(`
    <h2>${escapeHtml(step.title)}</h2>
    <ul class="modeling">${cards}</ul>
    <div class="actions">
      <button class="btn primary" data-action="next-step">${escapeHtml(t().continueToPractice)}</button>
    </div>
  `);
}

// `group` names the radio group. Radio names are DOCUMENT-scoped, so when the Slate renders a
// retrieval drill on top of a live lesson item both sets of radios would otherwise join one group
// and selecting a drill answer would silently clear the player's pending lesson answer.
function renderItemUI(item, group = "answer") {
  const world = item.worldPrompt
    ? `<p class="world-line">${escapeHtml(item.worldPrompt)}</p>`
    : "";
  const prompt = `<p class="prompt">${escapeHtml(item.prompt || "")}</p>`;

  if (item.responseType === "multiple_choice") {
    const opts = (item.options || [])
      .map(
        (o) => `
        <label class="option">
          <input type="radio" name="${escapeHtml(group)}" value="${escapeHtml(o.id)}" />
          <span>${escapeHtml(o.text)}</span>
        </label>`
      )
      .join("");
    return `${world}${prompt}<div class="options">${opts}</div>`;
  }

  if (item.responseType === "classification") {
    const labels = Object.keys(item.correctAnswer || {});
    const choices = item.options || ["expression", "equation", "inequality"];
    const rows = labels
      .map((label) => {
        const opts = choices
          .map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`)
          .join("");
        return `
          <div class="classify-row">
            <div>$${escapeHtml(label)}$</div>
            <select data-classify-key="${escapeHtml(label)}">
              <option value="">${escapeHtml(t().choose)}</option>
              ${opts}
            </select>
          </div>`;
      })
      .join("");
    return `${world}${prompt}<div class="classify-grid">${rows}</div>`;
  }

  const placeholder =
    item.responseType === "free_response" ? t().placeholderLong : t().placeholderShort;
  // The lesson's control keeps `id="answer-input"` (the Enter-key handler and the headless harness
  // both address it by id); the Slate's drill copy gets the class only, because two elements with
  // the same id in one document is exactly the kind of thing that works until it doesn't.
  const idAttr = group === "answer" ? ' id="answer-input"' : "";
  const control =
    item.responseType === "free_response"
      ? `<textarea${idAttr} class="answer-input" rows="4" placeholder="${placeholder}"></textarea>`
      : `<input${idAttr} class="answer-input" type="text" autocomplete="off" placeholder="${placeholder}" />`;

  return `${world}${prompt}<div class="answer-row">${control}</div>`;
}

function renderPractice(step) {
  const items = servedItems(step);
  state.items = items;
  const item = items[state.itemIndex];
  if (!item) {
    return shell(`
      <h2>${escapeHtml(step.title)}</h2>
      <p class="lede">${escapeHtml(t().noItems)}</p>
      <div class="actions"><button class="btn primary" data-action="next-step">${escapeHtml(t().continue)}</button></div>
    `);
  }

  const fb = state.lastFeedback;
  const feedback = fb
    ? `<div class="feedback ${fb.kind}">${escapeHtml(fb.text)}${
        fb.answerLine ? `<p class="feedback-answer">${escapeHtml(fb.answerLine)}</p>` : ""
      }${fb.reasoning ? `<p class="feedback-why">${escapeHtml(fb.reasoning)}</p>` : ""}</div>`
    : "";

  // Live per-KP pills during the independent check. Same verdict as the completion screen's
  // (worldGateState), so a KP whose model answer was revealed does not sit there green while the
  // gate it feeds is already lost. A KP not yet attempted stays neutral rather than red.
  const gateView = step.type === "independent_practice" ? worldGateState() : null;
  const masteryHtml = gateView
    ? `<div class="mastery">${(step.kpIds || [])
        .map((kp) => {
          const k = gateView.kps.find((e) => e.kp === kp);
          const stats = state.mastery[kp] || { correct: 0, total: 0 };
          const gate = state.lesson.masteryGates.byKp[kp];
          const cls = k?.passed ? "pass" : stats.total ? "fail" : "";
          const note = k?.hinted ? ` · ${escapeHtml(t().hintUsed)}` : "";
          return `<div class="mastery-pill ${cls}">${escapeHtml(kp)} ${stats.correct}/${gate?.correctRequired ?? "?"}${note}</div>`;
        })
        .join("")}</div>`
    : "";

  return shell(`
    <h2>${escapeHtml(step.title)}</h2>
    <p class="meta">${escapeHtml(t().itemOf(state.itemIndex + 1, items.length))}${item.kpIds ? ` · ${escapeHtml(item.kpIds.join(", "))}` : ""}</p>
    ${masteryHtml}
    <div class="item-card">
      ${renderItemUI(item)}
      ${feedback}
      <div class="actions">
        ${
          state.answered
            ? `<button class="btn primary" data-action="next-item">${escapeHtml(t().next)}</button>`
            : `<button class="btn primary" data-action="check">${escapeHtml(t().check)}</button>`
        }
        ${
          item.responseType === "free_response" && !state.answered
            ? `<button class="btn ghost" data-action="reveal">${escapeHtml(t().reveal)}</button>`
            : ""
        }
      </div>
    </div>
  `);
}

// The Gate Warden's own name, as the locale authors it (framing.npc), with the parenthetical role
// gloss trimmed: "Gate Warden (Lattice AI liaison)" -> "Gate Warden".
function wardenName() {
  const npc = stepsOfType("in_world_application")[0]?.framing?.npc || "";
  return npc.replace(/\s*\([^)]*\)\s*$/, "").trim();
}

// The sealed readout, pulled out of the locale's own entryBeat.trigger exactly the way
// game/src/LessonTerminal.js pulls it — §5 is explicit that on a miss this readout "does not
// change, escalate, or add a scolding message", so the honest thing to show is the same string
// the Gate outside is still displaying.
function sealedReadoutLine() {
  const trigger = state.lesson?.worldIntegration?.entryBeat?.trigger || "";
  const quoted = trigger.match(/'([^']+)'/);
  return (quoted ? quoted[1] : trigger).trim().replace(/\s*--\s*/g, " — ");
}

// The per-KP readout, rendered off worldGateState() — the same verdict the headline above it and
// the Gate outside are both computed from. It used to render hint-blind kpPassed(), so a run with
// one revealed model answer painted 17 green pills under a lede that said two knowledge points
// were still unproven: the only per-KP readout in the UI contradicting its own headline, in a
// teaching tool, on the screen a student reads to find out what to work on next.
function masteryPills(gate) {
  return gate.kps
    .map(
      (k) =>
        `<div class="mastery-pill ${k.passed ? "pass" : "fail"}">${escapeHtml(k.kp)} ${k.correct}/${k.correctRequired}${
          k.hinted ? ` · ${escapeHtml(t().hintUsed)}` : ""
        }</div>`
    )
    .join("");
}

// ---------------------------------------------------------------------------------------------
// THE COMPLETION SCREEN — two genuinely different endings.
//
// This function used to emit the Gate Warden's "Certification accepted / Passage granted" hero
// UNCONDITIONALLY, including the five unlocks, for a player who had cleared 14 of 17 gates and was
// about to walk back out to a Gate still reading UNPROVEN PASSAGE. That broke four clauses at once:
// in-world-integration.md §2 and §5 ("the Gate Warden does not speak until step-09"; "a player only
// ever meets the Gate Warden once they're about to succeed... there is no designed 'meet the
// Warden, fail, get turned away' beat"), §4 (the unlock list recited as fact when none of it
// fired), and §5 + adaptive-engine.md §6.2 (a missed KP owes the player a remedial re-teach, not a
// full replay).
//
// So: the hero is branched on the same `gatePassed` the world gate itself is wired to, and on a
// miss the Warden is silent — the Lumen mentor's terminal, which has been the voice for steps
// 00-08, stays the voice.
// ---------------------------------------------------------------------------------------------
function renderComplete() {
  const gate = worldGateState();
  return gate.gatePassed ? renderCertified(gate) : renderStillSealed(gate);
}

function renderCertified(gate) {
  const c = t();
  const gates = Object.entries(state.lesson.masteryGates?.byKp || {});
  const exit = state.lesson.worldIntegration?.exitBeat || {};
  // The closing beat is the locale's OWN approved line, not a paraphrase of it. Same for the unlock
  // list: §4's five consequences are read straight out of exitBeat.unlocksOnMastery, so they are
  // localized for free and can never drift from the contract the world layer honours.
  const closing = String(exit.gateWardenClosingLine || "").replace(/^["']|["']$/g, "");
  const sentences = closing.split(/(?<=\.)\s+/).filter(Boolean);
  const unlocks = (exit.unlocksOnMastery || [])
    .map((u) => `<li>${escapeHtml(u)}</li>`)
    .join("");
  return `
    <section class="panel complete-hero" data-complete="passed">
      <p class="eyebrow">${escapeHtml(wardenName())}</p>
      <p class="big">${escapeHtml(sentences[0] || closing)}</p>
      <p class="lede">${escapeHtml(sentences.slice(1).join(" "))}</p>
      <p class="meta">${escapeHtml(c.gatesCleared(gate.passedCount, gates.length))}</p>
      ${
        unlocks
          ? `<p class="meta" style="margin-top:1.1rem">${escapeHtml(c.unlocksTitle)}</p>
             <ul class="criteria" data-unlocks style="text-align:left">${unlocks}</ul>`
          : ""
      }
      <div class="mastery" style="text-align:left;margin-top:1.25rem">${masteryPills(gate)}</div>
      <div class="actions" style="justify-content:center">
        <button class="btn primary" data-action="restart">${escapeHtml(c.playAgain)}</button>
        ${EMBED ? `<button class="btn ghost" data-action="return-to-gate">${escapeHtml(c.returnToGate)}</button>` : ""}
      </div>
    </section>
  `;
}

// The prerequisite notes on the miss screen: the rule stated ONCE, then the pairs.
//
// One `blockedNote` paragraph per blocked knowledge point meant a bad run — the run most likely to
// produce a long list — printed the same 40-word sentence up to 15 times with only the ids swapped.
// That is extraneous cognitive load in its purest form: fifteen paragraphs carrying one paragraph's
// worth of rule and fifteen short facts, on the screen where a struggling student most needs to
// find what to do next. Groshell's low-extraneous-load bar is not a style preference here, it is
// the thing this screen exists to serve.
//
// A single blocked KP keeps the original sentence — naming it inline reads better than a general
// rule followed by a list of one.
function renderPrereqNotes(c) {
  const entries = Object.entries(blockedByPrereq());
  if (!entries.length) return "";
  if (entries.length === 1) {
    const [kp, blockers] = entries[0];
    return `<p class="meta" data-prereq-note style="text-align:left">${escapeHtml(
      c.blockedNote(kp, blockers.join(", "))
    )}</p>`;
  }
  const rows = entries
    .map(
      ([kp, blockers]) =>
        `<li data-prereq-note><b>${escapeHtml(kp)}</b> ← ${escapeHtml(blockers.join(", "))}</li>`
    )
    .join("");
  return `
    <p class="meta" data-prereq-lede style="text-align:left">${escapeHtml(c.blockedLede)}</p>
    <ul class="prereq-pairs">${rows}</ul>`;
}

function renderStillSealed(gate) {
  const c = t();
  const gates = Object.entries(state.lesson.masteryGates?.byKp || {});
  const missed = gate.total - gate.passedCount;
  // No Gate Warden eyebrow, no closing line, no unlock list — none of it happened. The mentor
  // reports the state plainly: world.md §2.1's tone law plays failure "completely straight-faced...
  // as a mildly annoying bureaucratic inconvenience rather than a tragedy", and the Warden's own
  // persona is one that "simply will not act on an unproven request" — which it does by saying
  // nothing at all.
  return `
    <section class="panel complete-hero" data-complete="missed">
      <p class="eyebrow">${escapeHtml(c.mentorWho)}</p>
      <p class="big">${escapeHtml(sealedReadoutLine())}</p>
      <p class="lede">${escapeHtml(c.missLede(missed, gate.total, gate.passedCount))}</p>
      <p class="meta">${escapeHtml(c.gatesCleared(gate.passedCount, gates.length))}</p>
      ${renderPrereqNotes(c)}
      <div class="mastery" style="text-align:left;margin-top:1.25rem">${masteryPills(gate)}</div>
      <div class="actions" style="justify-content:center">
        <button class="btn primary" data-action="remedial">${escapeHtml(c.remedialBtn)}</button>
        ${EMBED ? `<button class="btn ghost" data-action="return-to-gate">${escapeHtml(c.returnToGate)}</button>` : ""}
      </div>
    </section>
  `;
}

function paint() {
  if (!state.lesson) return;
  if (state.stepIndex >= activeSequence().length) {
    app.innerHTML = renderComplete();
    renderMath(app);
    // Completing the sequence means step-09 (in_world_application) is finished, which
    // design/in-world-integration.md §4 names as the moment the world-layer unlocks fire — gated
    // on step-08's per-KP acquisition gates, which is what `gatePassed` reports. Emitted once per
    // completion so a repaint can't re-fire the ceremony.
    const gate = worldGateState();
    if (!state.completeEmitted) {
      state.completeEmitted = true;
      postToHost("axiom-lesson-complete", gate);
    }
    postToHost("axiom-lesson-progress", { stepIndex: state.stepIndex, stepType: "complete", ...gate });
    saveRun();
    return;
  }
  const step = currentStep();
  if (step.type === "objective_intro") app.innerHTML = renderObjective(step);
  else if (step.type === "explicit_teach") app.innerHTML = renderTeach(step);
  else app.innerHTML = renderPractice(step);
  renderMath(app);

  app.querySelectorAll(".option").forEach((el) => {
    el.addEventListener("click", () => {
      app.querySelectorAll(".option").forEach((o) => o.classList.remove("selected"));
      el.classList.add("selected");
      el.querySelector("input").checked = true;
    });
  });

  postToHost("axiom-lesson-progress", {
    stepIndex: state.stepIndex,
    stepType: step.type,
    ...worldGateState(),
  });
  saveRun();
}

// `root` defaults to the lesson surface. The Slate's retrieval drills render the SAME item UI
// inside their own overlay and read it back through this same function rather than a second copy —
// a drill and an independent-practice item are graded by identical code, which is the only way the
// retention log can mean the same thing the acquisition log does.
function readUserAnswer(item, root = app, group = "answer") {
  if (item.responseType === "multiple_choice") {
    const checked = root.querySelector(`input[name="${group}"]:checked`);
    return checked ? checked.value : "";
  }
  if (item.responseType === "classification") {
    const out = {};
    root.querySelectorAll("[data-classify-key]").forEach((sel) => {
      out[sel.getAttribute("data-classify-key")] = sel.value;
    });
    return out;
  }
  const input = root.querySelector(".answer-input");
  return input ? input.value : "";
}

function checkCurrent() {
  const step = currentStep();
  const items = servedItems(step);
  const item = items[state.itemIndex];
  if (!item || state.answered) return;

  const user = readUserAnswer(item);
  const empty =
    user === "" ||
    (typeof user === "object" && Object.values(user).some((v) => !v));
  if (empty) {
    state.lastFeedback = {
      kind: "info",
      text: t().enterAnswer,
    };
    paint();
    return;
  }

  const ok = answersMatch(item, user);
  markSeen(item, ok);
  if (step.type === "independent_practice") recordMastery(item, ok);
  recordAdaptive(item, ok, step, false);

  state.answered = true;
  state.lastFeedback = ok
    ? { kind: "ok", text: item.feedback?.correct || t().correct }
    : incorrectFeedback(item, user);
  state.history.push({ id: item.id, ok, user });
  paint();
}

// Advances off `state.stepIndex`, refusing to serve the certification ceremony unless it has
// actually been earned.
//
// design/in-world-integration.md §2: step-09 "fires only after step-08's mastery gate is fully met
// for all 17 KPs", and its two call-outs are that "the Gate Warden does not speak until step-09"
// and, §5, that "a player only ever meets the Gate Warden once they're about to succeed... there is
// no designed 'meet the Warden, fail, get turned away' beat". Before this guard existed the player
// walked 8 -> 9 -> 10 with no gate check at all, so a failing run got the whole Warden scene —
// worldPrompt dialogue, "stabilizer load" framing, closing line — that it had not earned. Skipping
// straight past it lands on the completion screen, which renders the honest sealed ending.
function advanceStep() {
  const seq = activeSequence();
  let next = state.stepIndex + 1;
  while (seq[next] && seq[next].type === "in_world_application" && !worldGateState().gatePassed) {
    next += 1;
  }
  state.stepIndex = next;
  state.itemIndex = 0;
  state.answered = false;
  state.lastFeedback = null;
  paint();
}

function nextItemOrStep() {
  const step = currentStep();
  const items = servedItems(step);
  if (state.itemIndex + 1 < items.length) {
    state.itemIndex += 1;
    state.answered = false;
    state.lastFeedback = null;
    paint();
    return;
  }
  advanceStep();
}

function nextStep() {
  advanceStep();
}

app.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-action]");
  if (!btn) return;
  const action = btn.getAttribute("data-action");
  if (action === "next-step") nextStep();
  if (action === "check") checkCurrent();
  if (action === "next-item") nextItemOrStep();
  if (action === "restart") {
    resetRun();
    paint();
  }
  if (action === "remedial") startRemedial();
  if (action === "return-to-gate") postToHost("axiom-lesson-close", {});
  if (action === "reveal") {
    const item = servedItems(currentStep())[state.itemIndex];
    const model = acceptList(item.correctAnswer).join(" · ");
    state.lastFeedback = {
      kind: "info",
      text: `${t().modelAnswer}: ${model}`,
    };
    state.answered = true;
    markSeen(item, false);
    if (currentStep().type === "independent_practice") {
      // Reveal does not count as correct for mastery
      recordMastery(item, false);
      // ...and it is a hint, which hintsAllowed:false makes fatal to that KP's gate. Flagged
      // against the KP the item is being ASSESSED for and no other (see assessedKp): flagging
      // every tag meant one reveal on `i-trans-reverse-1` also un-certified ALG1-TRANS-ADD, a
      // knowledge point the player had just proved clean on its own five items — punishing them
      // twice for one hint, on a KP they were never hinted about.
      const assessed = assessedKp(item);
      if (assessed) state.hinted[assessed] = true;
    }
    // A revealed model answer is a hint AND a wrong response; the Testimony log records both, so a
    // parent reading the ledger sees "8/9 ✗ i-trans-reverse-1 · hint used" rather than a silent gap.
    recordAdaptive(item, false, currentStep(), true);
    paint();
  }
});

app.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && e.target.id === "answer-input" && !e.shiftKey) {
    e.preventDefault();
    if (state.answered) nextItemOrStep();
    else checkCurrent();
  }
});

// The boot screen and topbar are authored in index.html in English. They are the first and last
// thing a Spanish or Polish player reads, so they get localized here off the same COPY table rather
// than being left as an English frame around localized content.
function syncStaticChrome() {
  const c = t();
  document.documentElement.lang = state.locale;
  const set = (sel, text) => {
    const el = document.querySelector(sel);
    if (el) el.textContent = text;
  };
  set("#boot .eyebrow", c.bootEyebrow);
  set("#boot h1", c.bootTitle);
  set("#boot .lede", c.bootLede);
  set("#start-btn", c.bootStart);
  set(".locale-label", c.langLabel);
  set("a.hub-link", c.hubLink);
  set("#slate-btn", slateLabel(state.locale));
  slate.repaint();
}

// The knowledge graph loads ALONGSIDE the lesson, never in front of it. Two reasons, both learned
// the hard way: a failure to load it must not be fatal — the lesson, its mastery gates and the
// District Gate all worked before this milestone and keep working without it (`progress.ready`
// stays false, every adaptive hook no-ops, and the Slate says plainly that it cannot show progress
// honestly) — and putting a second fetch in front of `state.lesson` measurably delays the moment
// the terminal has a lesson to show, which is the thing the in-world open animation is racing.
const graphReady = progress.init();

async function boot() {
  try {
    state.lesson = await loadLesson(state.locale);
    bootStatus.textContent = t().bootLoaded(state.lesson.title, state.lesson.sequence.length);
    startBtn.disabled = false;
    syncStaticChrome();
    postToHost("axiom-lesson-ready", { locale: state.locale, title: state.lesson.title });
  } catch (err) {
    bootStatus.textContent = t().bootFailed(err.message);
    startBtn.disabled = true;
  }
}

// Embedded, the terminal is an in-world object the player walks away from and comes back to, so a
// run has to survive being closed. Standalone, loadRun() returns null and this is a no-op.
function resumeSavedRun() {
  const saved = loadRun();
  if (!saved || saved.locale !== state.locale) return false;
  if (!saved.stepIndex && !saved.itemIndex && !saved.history?.length) return false;
  state.stepIndex = saved.stepIndex || 0;
  state.itemIndex = saved.itemIndex || 0;
  state.mastery = saved.mastery || {};
  state.hinted = saved.hinted || {};
  state.history = saved.history || [];
  state.completeEmitted = !!saved.completeEmitted;
  state.seen = saved.seen || {};
  state.wrong = saved.wrong || {};
  if (saved.progress) progress.restore(saved.progress);
  // Days may have passed while the terminal was closed. §4.1's sweep is what turns that elapsed
  // time into Due-for-Review flags, so it runs on resume rather than only on a drill.
  progress.sweep();
  // A remedial cycle is a playlist the lesson JSON does not contain, so it has to be rebuilt from
  // the saved draw before stepIndex means anything. If it cannot be rebuilt (older save, missing
  // ids), fall back to the base sequence rather than resuming into a step that does not exist.
  state.playlist = null;
  state.remedial = null;
  if (saved.remedial && !restoreRemedial(saved.remedial)) {
    state.stepIndex = 0;
    state.itemIndex = 0;
  }
  if (state.stepIndex > activeSequence().length) state.stepIndex = activeSequence().length;
  // Deliberately not restored: `answered` / `lastFeedback`. Re-entering the terminal should
  // re-present the current item cleanly, not resurrect a feedback banner from another session.
  state.answered = false;
  state.lastFeedback = null;
  return true;
}

startBtn.addEventListener("click", () => {
  resetRun();
  paint();
});

// The feedback banner under an answered item is authored copy in the OUTGOING language. It is
// re-derived in the incoming one from the item's own localized feedback plus the answer the player
// actually gave (state.history), rather than being cleared — and `state.answered` is deliberately
// left standing, because dropping it would let the player answer the same item a second time and
// score it twice.
function relocalizeFeedback() {
  if (!state.lastFeedback) return;
  const item = servedItems(currentStep())[state.itemIndex];
  if (!item) {
    state.lastFeedback = null;
    return;
  }
  if (state.lastFeedback.kind === "info") {
    // Two different info banners: the revealed model answer (answered), and "type something first".
    state.lastFeedback = state.answered
      ? { kind: "info", text: `${t().modelAnswer}: ${acceptList(item.correctAnswer).join(" · ")}` }
      : { kind: "info", text: t().enterAnswer };
    return;
  }
  if (state.lastFeedback.kind === "ok") {
    state.lastFeedback = { kind: "ok", text: item.feedback?.correct || t().correct };
    return;
  }
  const last = [...state.history].reverse().find((h) => h.id === item.id);
  // Rebuilt through the same function the original banner came from, so the corrective block —
  // correct answer and reasoning — survives a language switch instead of silently degrading to the
  // bare "not quite" line the previous version left behind.
  state.lastFeedback = incorrectFeedback(item, last ? last.user : "");
}

// ---------------------------------------------------------------------------------------------
// SWITCHING LANGUAGE — IN PLACE, NEVER A WIPE
//
// This handler used to call resetRun(). Picking "Español" 124 items into a run threw away all of
// it: 16 of 17 gates certified became 0 of 17, the history emptied, stepIndex fell back to 0, and
// `axiom-run-v1` was overwritten with an empty mastery map — silently, with no confirm and nothing
// in the console. That is the exact re-proving design/world.md rules out ("a player never
// re-proves a knowledge point they've already mastered"), and it contradicted the sentence printed
// on the very screen it could be triggered from: "The 15 you certified stay certified — you will
// not be asked for them again." Mid-remedial it was worse still, discarding the weak-points-only
// playlist and dropping the player back onto the full 10-step, 90-item sequence — precisely the
// full replay the remedial system exists to prevent.
//
// So the lesson JSON is swapped underneath a run that keeps going. Every item carries the same id
// in all three locale files (verified: 128 ids, identical order, en/es/pl), which is what makes
// this safe — mastery, hinted, history, seen/wrong, stepIndex and itemIndex are all keyed on ids
// and KP ids, never on the localized strings. The only thing that has to be rebuilt is the
// remedial cycle, because its plan holds ITEM OBJECTS from the outgoing locale; it is snapshotted
// to ids (the same shape saveRun persists) and restored against the incoming lesson, so the player
// resumes the SAME drawn set in the new language rather than a freshly rolled one.
// ---------------------------------------------------------------------------------------------
async function switchLocale(locale) {
  const previous = state.locale;
  if (!LOCALE_FILES[locale] || locale === previous) return;
  // Before the run starts, `#boot` is still on screen and there is nothing to repaint.
  const onBootScreen = !!app.querySelector("#boot");

  state.locale = locale;
  localStorage.setItem("axiom-locale", locale);
  syncStaticChrome();
  bootStatus.textContent = t().bootLoading;
  startBtn.disabled = true;

  let lesson;
  try {
    lesson = await loadLesson(locale);
  } catch (err) {
    // Roll back to the language we can still render. The run is untouched either way — a failed
    // fetch must not cost the player anything.
    state.locale = previous;
    localeSelect.value = previous;
    localStorage.setItem("axiom-locale", previous);
    syncStaticChrome();
    bootStatus.textContent = t().bootFailed(err.message);
    startBtn.disabled = !state.lesson;
    return;
  }

  const remedialSnapshot = state.remedial
    ? {
        cycle: state.remedial.cycle,
        kps: state.remedial.kps,
        guidedIds: state.remedial.plan.guided.map((i) => i.id),
        indepIds: Object.fromEntries(
          state.remedial.plan.indep.map((g) => [g.kpId, g.items.map((i) => i.id)])
        ),
        draw: state.remedial.plan.draw,
      }
    : null;

  state.lesson = lesson;
  state.items = [];
  state.playlist = null;
  state.remedial = null;
  bootStatus.textContent = t().bootLoaded(lesson.title, lesson.sequence.length);
  startBtn.disabled = false;
  postToHost("axiom-lesson-locale", { locale });
  postToHost("axiom-lesson-ready", { locale, title: lesson.title });

  if (remedialSnapshot && !restoreRemedial(remedialSnapshot)) {
    // Should not happen (ids are locale-invariant), but if the cycle cannot be rebuilt the honest
    // fallback is the sealed completion screen, whose "Re-teach the weak points" button plans a
    // fresh cycle off the mastery tally that is still intact. Never a reset.
    state.stepIndex = activeSequence().length;
    state.itemIndex = 0;
    state.answered = false;
    state.lastFeedback = null;
  } else {
    state.stepIndex = Math.min(state.stepIndex, activeSequence().length);
    relocalizeFeedback();
  }

  saveRun();
  if (!onBootScreen) paint();
}

localeSelect.addEventListener("change", () => {
  switchLocale(localeSelect.value);
});

// Esc inside the iframe belongs to the host: the player expects it to close the in-world terminal,
// and a keydown in a nested browsing context never reaches the parent on its own.
if (EMBED) {
  document.body.classList.add("embed");
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") postToHost("axiom-lesson-close", {});
  });
}

// Test seam, mirroring window.__axiomDebug in the 3D client: lets a headless harness drive the
// full 128-item lesson from the item data instead of scraping rendered text, which is the only way
// a mastery-gate run is verifiable end to end in reasonable time. Read-only from the outside; the
// player never consults it.
window.__axiomPlayerDebug = {
  state,
  // Deliberately servedItems, not the function of the same name. Every harness uses this to answer
  // `items[state.itemIndex]` in a loop, so it has to be the list the UI is actually walking. Once
  // step-08's pools grew past their gates the two stopped being the same list, and binding this to
  // the raw bank would have handed the harness item 6 of ALG1-VAR-ID's pool while the screen showed
  // the first ALG1-VAR-MEANING item — a silent desync that fails as a wrong-answer mystery. The
  // whole bank is still reachable, under a name that says so.
  flattenItems: servedItems,
  poolItems: flattenItems,
  worldGateState,
  kpPassed,
  // The live playlist, which is the base sequence outside a remedial cycle and the re-teach
  // playlist inside one. A harness driving the lesson must read THIS, not lesson.sequence.
  sequence: activeSequence,
  failedKps,
  blockedByPrereq,
  startRemedial,
  copy: t,
  // ---- the knowledge-graph / adaptive / standards layer ---------------------------------------
  progress,
  slate,
  graph: () => progress.graph,
  practicePoolFor,
  topoOrder: (kps) => G.topoOrder(progress.graph, kps),
  hardPrereqs: (kp) => G.hardPrereqs(progress.graph, kp),
  inferOpTags: (text) => [...G.inferOpTags(text)],
  // The retention window is a hard CALENDAR floor (adaptive-engine.md §7) — no amount of ability
  // shortens it — so the only way to exercise the retention half of the state machine in a test is
  // to move the clock. This is a debug seam of exactly the same kind as `state` above it: never
  // wired to anything the player can reach, never persisted, and gone on reload.
  advanceDays: (n) => {
    const off = A.advanceDays(n);
    progress.sweep();
    slate.repaint();
    saveRun();
    return off;
  },
  clockOffsetDays: A.clockOffsetDays,
};

startBtn.disabled = true;
boot()
  // Resuming has to wait for the graph, because a saved run carries knowledge-graph state
  // (statuses, decay clocks, Testimony) and §4.1's catch-up sweep needs the per-KP thresholds to
  // know what has decayed while the terminal was closed. The lesson and the Begin button are
  // already live by this point, so nothing the player can see is waiting on it.
  .then(() => graphReady)
  .then(() => {
    if (state.lesson && resumeSavedRun()) paint();
  });
