// THE SLATE — design/progress-visualization.md, built.
//
// One diegetic device, three screens over ONE data source (§0's thesis):
//   * Axiom Chart      (§2)  — the knowledge graph as per-star state, with real conduits
//   * Compact Ledger   (§3)  — the jurisdiction-accurate standards dashboard
//   * Retention Drills (§2.3's Review Queue) — the flat, non-map queue of what is actually due
// plus Guardian Mode (§3.5), a no-chrome rendering of the identical data.
//
// It lives OUTSIDE `#app` on purpose. `#app` is the lesson surface: the in-world terminal, the
// headless harness and the completion-screen leak detectors all read it, and a progress dashboard
// bleeding into that DOM would both break those and violate §5 guardrail 4's spirit. The Slate is
// an overlay the player opens, and closing it puts the lesson back exactly as it was.
//
// WHAT THIS FILE MAY NOT DO, restated from §0 because it is the whole point: never show more
// completion than the state actually contains. Three concrete consequences visible below:
//   * a KP that has passed acquisition renders ✧ In Progress, never ✺ — Mastered needs the
//     retention check, and a fresh perfect run therefore certifies nothing yet;
//   * a NEEDS_VERIFICATION code gets no seal, no status word and no place in any denominator;
//   * ranks 3-8 are not awarded at all, because no document publishes their thresholds.

import * as L from "./ledger.js";
import * as A from "./adaptive.js";
import { progress } from "./progress.js";

// ---------------------------------------------------------------------------------------------
// Chrome strings. Standard CODES, published standard TEXT and KP titles are deliberately NOT
// translated — a jurisdiction's legal text is quoted, not localized, and the KP ids are the same
// locale-invariant strings the existing mastery pills already show in all three languages.
// ---------------------------------------------------------------------------------------------
const COPY = {
  en: {
    open: "The Slate",
    title: "The Slate",
    close: "Close",
    tabs: { chart: "Axiom Chart", ledger: "Compact Ledger", drills: "Retention Drills" },
    guardian: "Guardian Mode",
    guardianNote:
      "Guardian Mode: the same data with the game presentation removed. Nothing is added, hidden or rounded.",
    charterLabel: "Charter",
    headline: (pct, j) => `${pct}% of the ${j} Algebra I Charter fully evidenced`,
    counts: (f, p, m) => `Fully evidenced: ${f}   ·   Partially evidenced: ${p}   ·   Missing: ${m}`,
    denominator: (n) => `Counted clauses: ${n}`,
    noCountable: (j) =>
      `No countable Algebra I clause exists for ${j}: no code in the dataset for this jurisdiction has been confirmed against a citable source. The percentage is withheld rather than reported as 0%, because 0% would say "you have earned none of them" when the truth is "none of them can honestly be counted yet".`,
    invariance:
      "Content never changes with jurisdiction — only this ledger does. The knowledge points, items and mastery state below are identical whichever Charter is selected.",
    statusWords: { FULLY_EVIDENCED: "FULLY EVIDENCED", PARTIALLY_EVIDENCED: "PARTIALLY EVIDENCED", MISSING: "MISSING" },
    inferred: "inferred",
    inferredWhy:
      "This clause is narrower than the knowledge point behind it, and no item in this lesson is tagged specifically to it, so the evidence is inferred rather than directly measured.",
    coverage: "Coverage",
    knowledgePoints: "Knowledge points",
    testimony: "Testimony",
    noTestimony: "No attempts logged yet.",
    published: "Published text",
    source: "Source",
    framework: "Framework",
    prereqTitle: "Prerequisite recap",
    prereqLede: (j) =>
      `${j} places these below the Algebra I course boundary, so they are shown but never counted in the percentage above.`,
    unverifiedTitle: "Unverified codes — not counted, not claimed",
    unverifiedLede:
      "These codes exist in the dataset but are not confirmed current: either they were never checked against a source, or they were read from a framework revision that may since have been superseded. They are excluded from the denominator and carry no status, deliberately — a code we cannot vouch for must not inflate or deflate a real student's reported progress. Each row below carries its own verification status and the dataset's own note about it, verbatim.",
    noMappedKp: "No knowledge point in this lesson maps to this clause — it is part of this Charter but nothing here evidences it.",
    noCodeTitle: "No published code found",
    noCodeLede:
      "These knowledge points are taught and assessed, but no standard was found in this jurisdiction that covers them on their own. That negative finding is recorded rather than papered over with an invented code.",
    withheld: "Status withheld",
    stateWords: { NOT_INTRODUCED: "Not yet introduced", IN_PROGRESS: "In progress", MASTERED: "Mastered", DUE: "Due for review" },
    filters: "Show",
    rank: "Riser Rank",
    rankBasis: (kp) => `Riser fires on the first acquisition pass — yours was ${kp}.`,
    rankNone: "No knowledge point has passed its acquisition check yet.",
    rankNext: (n) =>
      `${n} and every rank above it is a function of Campaign Coverage %, but no document in this project publishes their thresholds — so no rank above Riser is awarded here rather than invented.`,
    coverageLabel: "Campaign Coverage",
    coverageWhat: (i, t) => `${i} of ${t} core stars ignited (both gate halves passed)`,
    prereqs: "Prerequisites",
    softPrereq: "fluency support, does not block",
    dependents: "Unlocks",
    creditsOut: "Sends encompassing credit to",
    creditsIn: "Kept warm by",
    creditInferred: "condition inferred from the item's own expression",
    retention: "Retention check",
    retentionCriterion: "Criterion",
    retentionFloor: (d) => `Not available for ${d} more day(s) — the retention window is a calendar floor and nothing shortens it.`,
    retentionReady: "Retention check available",
    retentionProgress: (a, t, c) => `${a} of ${t} retention items answered, ${c} correct`,
    compositionUncheckable:
      "The composition half of this criterion is shown for human review: the item bank carries no composition tags, so it is not machine-checked.",
    halfLife: "Half-life",
    // The scheduler's own symbols (w=, h=, p=) used to be printed raw next to each drill.
    // They are real numbers, but "w=0.0" tells a student nothing and reads as a bug; the words do.
    recallChance: "recall chance",
    recall: "Predicted recall",
    days: "d",
    launchDrill: "Launch retrieval drill",
    noDrills: "Nothing is due or eligible for retention yet.",
    drillLede:
      "Spaced retrieval, scheduled from each knowledge point's own retention criterion. Overdue always outranks variety.",
    drillFor: (kp) => `Retrieval drill · ${kp}`,
    check: "Check",
    next: "Next",
    endDrill: "End drill",
    correct: "Correct.",
    incorrect: "Not quite.",
    ignition: (kp) => `${kp} is now Mastered — retention check passed.`,
    retentionFailed: (kp) => `${kp} did not clear its retention bar. The window is cleared and it will be re-taught.`,
    queueWhy: { due: "overdue", retention: "retention window open", interleave: "mastered, cycling", none: "waiting" },
    loadError: "Progress data could not be loaded, so the Slate cannot be shown honestly. Nothing was lost.",
    noRun: "Nothing has been assessed yet. Work through the independent practice and this fills in.",
    creditLog: "Encompassing credit",
    itemLog: "Item",
    hint: "hint used",
  },
  es: {
    open: "La Pizarra",
    title: "La Pizarra",
    close: "Cerrar",
    tabs: { chart: "Carta de Axiomas", ledger: "Registro del Pacto", drills: "Ejercicios de retención" },
    guardian: "Modo Tutor",
    guardianNote:
      "Modo Tutor: los mismos datos sin la presentación del juego. No se añade, se oculta ni se redondea nada.",
    charterLabel: "Carta",
    headline: (pct, j) => `${pct}% de la Carta de Álgebra I de ${j} plenamente evidenciado`,
    counts: (f, p, m) => `Plenamente evidenciado: ${f}   ·   Parcialmente evidenciado: ${p}   ·   Sin evidencia: ${m}`,
    denominator: (n) => `Cláusulas contadas: ${n}`,
    noCountable: (j) =>
      `No existe ninguna cláusula contable de Álgebra I para ${j}: ningún código de esta jurisdicción se ha confirmado contra una fuente citable. El porcentaje se retiene en vez de mostrarse como 0%, porque 0% diría "no has conseguido ninguna" cuando la verdad es "ninguna se puede contar honestamente todavía".`,
    invariance:
      "El contenido nunca cambia con la jurisdicción: solo cambia este registro. Los puntos de conocimiento, los ejercicios y el estado de dominio son idénticos con cualquier Carta.",
    statusWords: {
      FULLY_EVIDENCED: "PLENAMENTE EVIDENCIADO",
      PARTIALLY_EVIDENCED: "PARCIALMENTE EVIDENCIADO",
      MISSING: "SIN EVIDENCIA",
    },
    inferred: "inferido",
    inferredWhy:
      "Esta cláusula es más estrecha que el punto de conocimiento que la respalda, y ningún ejercicio de esta lección está etiquetado específicamente para ella, así que la evidencia es inferida y no medida directamente.",
    coverage: "Cobertura",
    knowledgePoints: "Puntos de conocimiento",
    testimony: "Testimonio",
    noTestimony: "Todavía no hay intentos registrados.",
    published: "Texto publicado",
    source: "Fuente",
    framework: "Marco",
    prereqTitle: "Repaso de requisitos previos",
    prereqLede: (j) =>
      `${j} sitúa estos contenidos por debajo del curso de Álgebra I, así que se muestran pero nunca cuentan en el porcentaje de arriba.`,
    unverifiedTitle: "Códigos sin verificar — no se cuentan ni se afirman",
    unverifiedLede:
      "Estos códigos existen en los datos pero no están confirmados como vigentes: o nunca se contrastaron con una fuente, o se tomaron de una revisión del marco que puede haber quedado sustituida. Se excluyen del denominador y no llevan ningún estado, a propósito: un código del que no podemos responder no debe inflar ni desinflar el progreso real de un estudiante. Cada fila muestra su propio estado de verificación y la nota que los datos traen al respecto, textual.",
    noMappedKp: "Ningún punto de conocimiento de esta lección se corresponde con esta cláusula: forma parte de esta Carta pero nada de aquí la evidencia.",
    noCodeTitle: "No se encontró ningún código publicado",
    noCodeLede:
      "Estos puntos de conocimiento se enseñan y se evalúan, pero no se encontró ningún estándar de esta jurisdicción que los cubra por sí solos. Ese hallazgo negativo se registra en vez de taparse con un código inventado.",
    withheld: "Estado retenido",
    stateWords: {
      NOT_INTRODUCED: "Aún no introducido",
      IN_PROGRESS: "En progreso",
      MASTERED: "Dominado",
      DUE: "Toca repasar",
    },
    filters: "Mostrar",
    rank: "Rango de Riser",
    rankBasis: (kp) => `Riser se activa con la primera adquisición superada: la tuya fue ${kp}.`,
    rankNone: "Todavía ningún punto de conocimiento ha superado su comprobación de adquisición.",
    rankNext: (n) =>
      `${n} y todos los rangos superiores dependen del % de cobertura de la campaña, pero ningún documento de este proyecto publica sus umbrales, así que aquí no se concede ningún rango por encima de Riser en lugar de inventarlo.`,
    coverageLabel: "Cobertura de la campaña",
    coverageWhat: (i, t) => `${i} de ${t} estrellas centrales encendidas (superadas las dos mitades de la puerta)`,
    prereqs: "Requisitos previos",
    softPrereq: "apoyo de fluidez, no bloquea",
    dependents: "Desbloquea",
    creditsOut: "Envía crédito envolvente a",
    creditsIn: "Se mantiene activo por",
    creditInferred: "condición inferida de la propia expresión del ejercicio",
    retention: "Comprobación de retención",
    retentionCriterion: "Criterio",
    retentionFloor: (d) => `No disponible durante ${d} día(s) más: la ventana de retención es un plazo de calendario y nada la acorta.`,
    retentionReady: "Comprobación de retención disponible",
    retentionProgress: (a, t, c) => `${a} de ${t} ejercicios de retención respondidos, ${c} correctos`,
    compositionUncheckable:
      "La parte de composición de este criterio se muestra para revisión humana: el banco de ejercicios no lleva etiquetas de composición, así que no se comprueba automáticamente.",
    halfLife: "Vida media",
    recallChance: "probabilidad de recuerdo",
    recall: "Recuerdo previsto",
    days: "d",
    launchDrill: "Empezar ejercicio de recuperación",
    noDrills: "Todavía no hay nada pendiente ni disponible para retención.",
    drillLede:
      "Recuperación espaciada, programada desde el criterio de retención de cada punto de conocimiento. Lo vencido siempre pesa más que la variedad.",
    drillFor: (kp) => `Ejercicio de recuperación · ${kp}`,
    check: "Comprobar",
    next: "Siguiente",
    endDrill: "Terminar",
    correct: "Correcto.",
    incorrect: "No exactamente.",
    ignition: (kp) => `${kp} ya está Dominado: comprobación de retención superada.`,
    retentionFailed: (kp) => `${kp} no alcanzó su barra de retención. La ventana se reinicia y se volverá a enseñar.`,
    queueWhy: { due: "vencido", retention: "ventana de retención abierta", interleave: "dominado, en rotación", none: "en espera" },
    loadError: "No se pudieron cargar los datos de progreso, así que la Pizarra no puede mostrarse con honestidad. No se ha perdido nada.",
    noRun: "Todavía no se ha evaluado nada. Avanza por la práctica independiente y esto se irá rellenando.",
    creditLog: "Crédito envolvente",
    itemLog: "Ejercicio",
    hint: "con pista",
  },
  pl: {
    open: "Tablica",
    title: "Tablica",
    close: "Zamknij",
    tabs: { chart: "Mapa Aksjomatów", ledger: "Rejestr Paktu", drills: "Ćwiczenia utrwalające" },
    guardian: "Tryb Opiekuna",
    guardianNote:
      "Tryb Opiekuna: te same dane bez oprawy gry. Nic nie jest dodawane, ukrywane ani zaokrąglane.",
    charterLabel: "Karta",
    headline: (pct, j) => `${pct}% Karty Algebry I (${j}) w pełni udokumentowane`,
    counts: (f, p, m) => `W pełni udokumentowane: ${f}   ·   Częściowo: ${p}   ·   Brak: ${m}`,
    denominator: (n) => `Liczone klauzule: ${n}`,
    noCountable: (j) =>
      `Dla ${j} nie istnieje żadna liczalna klauzula Algebry I: żadnego kodu tej jurysdykcji nie potwierdzono w źródle, na które moglibyśmy się powołać. Procent jest wstrzymany zamiast pokazany jako 0%, bo 0% mówiłoby „nie zaliczyłeś żadnej", podczas gdy prawda brzmi „żadnej nie da się jeszcze uczciwie policzyć".`,
    invariance:
      "Treść nigdy nie zmienia się wraz z jurysdykcją — zmienia się tylko ten rejestr. Punkty wiedzy, zadania i stan opanowania są identyczne przy każdej Karcie.",
    statusWords: {
      FULLY_EVIDENCED: "W PEŁNI UDOKUMENTOWANE",
      PARTIALLY_EVIDENCED: "CZĘŚCIOWO UDOKUMENTOWANE",
      MISSING: "BRAK DOWODÓW",
    },
    inferred: "wywnioskowane",
    inferredWhy:
      "Ta klauzula jest węższa niż punkt wiedzy, który ją wspiera, a żadne zadanie w tej lekcji nie jest oznaczone konkretnie dla niej — dowód jest więc wywnioskowany, a nie zmierzony wprost.",
    coverage: "Pokrycie",
    knowledgePoints: "Punkty wiedzy",
    testimony: "Świadectwo",
    noTestimony: "Nie zapisano jeszcze żadnych prób.",
    published: "Tekst opublikowany",
    source: "Źródło",
    framework: "Podstawa",
    prereqTitle: "Powtórka wymagań wstępnych",
    prereqLede: (j) =>
      `${j} umieszcza te treści poniżej kursu Algebry I, więc są pokazane, ale nigdy nie liczą się do procentu powyżej.`,
    unverifiedTitle: "Kody niezweryfikowane — nieliczone i nieprzypisane",
    unverifiedLede:
      "Te kody istnieją w danych, ale nie są potwierdzone jako aktualne: albo nigdy ich nie skonfrontowano ze źródłem, albo pochodzą z wersji podstawy, która mogła już zostać zastąpiona. Są celowo wyłączone z mianownika i nie mają żadnego statusu: kod, za który nie możemy ręczyć, nie może zawyżać ani zaniżać rzeczywistych postępów ucznia. Każdy wiersz podaje własny status weryfikacji oraz dosłowną notatkę, jaką niosą dane.",
    noMappedKp: "Żaden punkt wiedzy z tej lekcji nie odpowiada tej klauzuli — należy ona do tej Karty, ale nic tutaj jej nie dokumentuje.",
    noCodeTitle: "Nie znaleziono opublikowanego kodu",
    noCodeLede:
      "Te punkty wiedzy są nauczane i sprawdzane, ale nie znaleziono w tej jurysdykcji standardu, który obejmowałby je samodzielnie. Ten negatywny wynik jest zapisany, a nie zasłonięty wymyślonym kodem.",
    withheld: "Status wstrzymany",
    stateWords: {
      NOT_INTRODUCED: "Jeszcze nie wprowadzone",
      IN_PROGRESS: "W trakcie",
      MASTERED: "Opanowane",
      DUE: "Do powtórki",
    },
    filters: "Pokaż",
    rank: "Ranga Risera",
    rankBasis: (kp) => `Riser włącza się przy pierwszym zaliczeniu nabycia — u ciebie był to ${kp}.`,
    rankNone: "Żaden punkt wiedzy nie zaliczył jeszcze sprawdzianu nabycia.",
    rankNext: (n) =>
      `${n} i każda wyższa ranga zależą od % pokrycia kampanii, ale żaden dokument w tym projekcie nie publikuje ich progów — więc żadna ranga powyżej Risera nie jest tu przyznawana, zamiast być wymyślona.`,
    coverageLabel: "Pokrycie kampanii",
    coverageWhat: (i, t) => `${i} z ${t} gwiazd rdzenia rozpalonych (obie połowy bramy zaliczone)`,
    prereqs: "Wymagania wstępne",
    softPrereq: "wsparcie biegłości, nie blokuje",
    dependents: "Odblokowuje",
    creditsOut: "Przekazuje kredyt obejmujący do",
    creditsIn: "Utrzymywane w cieple przez",
    creditInferred: "warunek wywnioskowany z samego wyrażenia w zadaniu",
    retention: "Sprawdzian utrwalenia",
    retentionCriterion: "Kryterium",
    retentionFloor: (d) => `Niedostępne jeszcze przez ${d} dzień/dni — okno utrwalenia to próg kalendarzowy i nic go nie skraca.`,
    retentionReady: "Sprawdzian utrwalenia dostępny",
    retentionProgress: (a, t, c) => `Odpowiedziano na ${a} z ${t} zadań utrwalających, poprawnie: ${c}`,
    compositionUncheckable:
      "Część kompozycyjna tego kryterium jest pokazana do oceny człowieka: bank zadań nie ma znaczników kompozycji, więc nie jest sprawdzana automatycznie.",
    halfLife: "Czas połowicznego zaniku",
    recallChance: "szansa przypomnienia",
    recall: "Przewidywane przypomnienie",
    days: "d",
    launchDrill: "Rozpocznij ćwiczenie przypominające",
    noDrills: "Nic nie jest jeszcze zaległe ani gotowe do utrwalania.",
    drillLede:
      "Rozłożone w czasie przypominanie, zaplanowane z własnego kryterium utrwalenia każdego punktu wiedzy. Zaległe zawsze wyprzedza urozmaicenie.",
    drillFor: (kp) => `Ćwiczenie przypominające · ${kp}`,
    check: "Sprawdź",
    next: "Następne",
    endDrill: "Zakończ",
    correct: "Poprawnie.",
    incorrect: "Niezupełnie.",
    ignition: (kp) => `${kp} jest teraz Opanowane — sprawdzian utrwalenia zaliczony.`,
    retentionFailed: (kp) => `${kp} nie osiągnął progu utrwalenia. Okno zostaje wyzerowane i punkt zostanie ponownie nauczony.`,
    queueWhy: { due: "zaległe", retention: "okno utrwalenia otwarte", interleave: "opanowane, w rotacji", none: "oczekuje" },
    loadError: "Nie udało się wczytać danych postępu, więc Tablica nie może zostać pokazana uczciwie. Nic nie zostało utracone.",
    noRun: "Nic jeszcze nie zostało ocenione. Przejdź przez samodzielne ćwiczenia, a to się wypełni.",
    creditLog: "Kredyt obejmujący",
    itemLog: "Zadanie",
    hint: "z podpowiedzią",
  },
};

// The topbar entry point's own label, so player.js's `syncStaticChrome` localizes it off the same
// table the Slate itself renders from rather than keeping a fourth copy of the word.
export function slateLabel(locale) {
  return (COPY[locale] || COPY.en).open;
}

const esc = (s) =>
  String(s ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

export function createSlate(ctx) {
  const view = {
    open: false,
    tab: "ledger",
    jurisdiction: "CCSS",
    guardian: false,
    standards: null,
    standardsError: null,
    expanded: new Set(),
    filters: new Set(["NOT_INTRODUCED", "IN_PROGRESS", "MASTERED", "DUE"]),
    drill: null,
    notice: null,
  };

  const root = document.createElement("div");
  root.className = "slate-overlay";
  root.id = "slate";
  root.setAttribute("hidden", "");
  root.innerHTML = `<div class="slate-panel" role="dialog" aria-modal="true" aria-label="The Slate"></div>`;
  document.body.appendChild(root);
  const panel = root.querySelector(".slate-panel");

  const c = () => COPY[ctx.locale()] || COPY.en;

  function fmtDate(ms) {
    try {
      return new Intl.DateTimeFormat(ctx.locale(), { month: "numeric", day: "numeric" }).format(new Date(ms));
    } catch {
      return new Date(ms).toISOString().slice(5, 10);
    }
  }

  // The one place per-KP state is assembled, so every screen below is provably the same numbers.
  function kpViews() {
    const out = {};
    for (const kpId of progress.gatedKpIds()) {
      out[kpId] = progress.kpView(kpId, ctx.tallyFor(kpId));
    }
    return out;
  }

  // ---- Compact Ledger (§3) --------------------------------------------------------------------

  function renderClauseRow(clause, views, counted) {
    const t = c();
    const tag = clause.tag;
    const key = tag.id;
    const isOpen = view.expanded.has(key);
    const glyph = counted ? L.CLAUSE_GLYPH[clause.status] : "—";
    const word = counted ? t.statusWords[clause.status] : t.withheld;
    const cls = counted ? clause.status.toLowerCase() : "withheld";

    const chips = clause.mappings
      .map((m) => {
        const v = views[m.knowledgePointId];
        const g = v ? v.glyph : "○";
        const st = v ? t.stateWords[v.viz] : t.stateWords.NOT_INTRODUCED;
        const rel = clause.relevance[m.knowledgePointId]?.relevance || "";
        const due = v?.viz === "DUE" ? " slate-chip-due" : "";
        return `<span class="slate-kp-chip${due}" title="${esc(st)} · ${esc(rel)}"><b>${g}</b> ${esc(
          m.knowledgePointId
        )} <i>${esc(m.coverageType)}${m.coverageType === "FULL" ? "" : " " + m.coverageWeight}</i></span>`;
      })
      .join("");

    const testimony = clause.mappings
      .flatMap((m) => progress.testimonyFor(m.knowledgePointId, 3))
      .sort((a, b) => b.at - a.at)
      .slice(0, 6)
      .map((e) => {
        if (e.kind === "credit") {
          return `<li>${fmtDate(e.at)} · ${esc(t.creditLog)} ${Math.round(e.fraction * 100)}% ← ${esc(e.from)}${
            e.inferred ? ` <em>(${esc(t.creditInferred)})</em>` : ""
          }</li>`;
        }
        if (e.kind !== "item") return "";
        return `<li>${fmtDate(e.at)} ${e.correct ? "✓" : "✗"} ${esc(e.kp)} · ${esc(e.itemId || "")}${
          e.hintUsed ? ` · ${esc(t.hint)}` : ""
        }</li>`;
      })
      .filter(Boolean)
      .join("");

    return `
      <div class="slate-clause ${cls}" data-clause="${esc(key)}">
        <button class="slate-clause-head" data-slate-action="toggle-clause" data-key="${esc(key)}"
                aria-expanded="${isOpen}">
          <span class="slate-seal" aria-hidden="true">${glyph}</span>
          <span class="slate-code">${esc(tag.code)}</span>
          <span class="slate-status">${esc(word)}${
            counted && clause.inferred ? ` <em>(${esc(t.inferred)})</em>` : ""
          }${tag.verificationStatus === "STALE_PENDING_REVISION" ? " <em>· STALE_PENDING_REVISION</em>" : ""}</span>
          <span class="slate-caret" aria-hidden="true">${isOpen ? "▾" : "▸"}</span>
        </button>
        ${
          isOpen
            ? `<div class="slate-clause-body">
                 <p class="slate-official">${esc(tag.officialText)}</p>
                 <p class="slate-meta">${esc(t.framework)}: ${esc(tag.frameworkName)} · ${esc(tag.frameworkVersion)} · ${esc(
                   tag.courseOrGradeBand
                 )} · ${esc(tag.domainOrStrand)}</p>
                 ${
                   counted && clause.inferred
                     ? `<p class="slate-warn">${esc(t.inferredWhy)}</p>`
                     : ""
                 }
                 ${!counted ? `<p class="slate-warn">${esc(clause.withheldReason)}</p>` : ""}
                 <p class="slate-meta">${esc(t.knowledgePoints)}</p>
                 ${
                   clause.mappings.length
                     ? `<div class="slate-chips">${chips}</div>`
                     : `<p class="slate-warn">${esc(t.noMappedKp)}</p>`
                 }
                 <p class="slate-meta">${esc(t.testimony)}</p>
                 <ul class="slate-testimony">${testimony || `<li>${esc(t.noTestimony)}</li>`}</ul>
                 <p class="slate-meta"><a href="${esc(tag.sourceUrl)}" target="_blank" rel="noreferrer noopener">${esc(
                   t.source
                 )}: ${esc(tag.sourceUrl)}</a> · ${esc(tag.sourceRetrievedDate)} · ${esc(tag.verificationStatus)}</p>
               </div>`
            : ""
        }
      </div>`;
  }

  function renderLedger() {
    const t = c();
    if (!view.standards) {
      return `<p class="slate-warn">${esc(view.standardsError || t.loadError)}</p>`;
    }
    const views = kpViews();
    const ledger = L.buildLedger(view.standards, view.jurisdiction, (kp) => views[kp] || null);
    const tot = ledger.totals;

    const options = L.JURISDICTIONS.map(
      (j) => `<option value="${j}"${j === view.jurisdiction ? " selected" : ""}>${j}</option>`
    ).join("");

    const section = (titleText, lede, list, counted) =>
      list.length
        ? `<section class="slate-section">
             ${titleText ? `<h3>${esc(titleText)}</h3>` : ""}
             ${lede ? `<p class="slate-lede">${esc(lede)}</p>` : ""}
             ${list.map((cl) => renderClauseRow(cl, views, counted)).join("")}
           </section>`
        : "";

    const noCode = ledger.noDirectCode.length
      ? `<section class="slate-section">
           <h3>${esc(t.noCodeTitle)} (${ledger.noDirectCode.length})</h3>
           <p class="slate-lede">${esc(t.noCodeLede)}</p>
           <ul class="slate-nocode">${ledger.noDirectCode
             .map(
               (n) =>
                 `<li><b>${n.kp ? n.kp.glyph : "○"}</b> ${esc(n.kpId)} — <span>${esc(n.notes || "")}</span></li>`
             )
             .join("")}</ul>
         </section>`
      : "";

    return `
      <div class="slate-ledger" data-jurisdiction="${esc(view.jurisdiction)}">
        <div class="slate-charter-bar">
          <label for="slate-jurisdiction">${esc(t.charterLabel)}</label>
          <select id="slate-jurisdiction" data-slate-action="jurisdiction">${options}</select>
        </div>
        <div class="slate-headline" data-ledger-headline>
          <p class="slate-aggregate"><span aria-hidden="true">${L.AGGREGATE_GLYPH}</span> ${
            tot.counted
              ? esc(t.headline(tot.pct, view.jurisdiction))
              : esc(view.jurisdiction)
          }</p>
          ${tot.counted ? "" : `<p class="slate-warn" data-no-countable>${esc(t.noCountable(view.jurisdiction))}</p>`}
          <p class="slate-counts" data-ledger-counts>${esc(t.counts(tot.fully, tot.partial, tot.missing))}</p>
          <p class="slate-meta">${esc(t.denominator(tot.counted))}${
            tot.excludedUnverified
              ? ` · ${esc(t.unverifiedTitle)}: ${tot.excludedUnverified}`
              : ""
          }</p>
          <p class="slate-meta">${esc(t.invariance)}</p>
        </div>
        ${section("", "", ledger.charter, true)}
        ${section(t.prereqTitle, t.prereqLede(view.jurisdiction), ledger.prerequisiteRecap, true)}
        ${section(t.unverifiedTitle, t.unverifiedLede, ledger.unverified, false)}
        ${noCode}
      </div>`;
  }

  // ---- Axiom Chart (§2) -----------------------------------------------------------------------

  function renderChart() {
    const t = c();
    const views = kpViews();
    const rank = progress.riserRank();
    const order = progress.gatedKpIds();

    const chips = ["NOT_INTRODUCED", "IN_PROGRESS", "MASTERED", "DUE"]
      .map((s) => {
        const n = order.filter((k) => views[k]?.viz === s).length;
        return `<button class="slate-filter${view.filters.has(s) ? " on" : ""}" data-slate-action="filter" data-state="${s}">
                  ${A.STAR_GLYPH[s]} ${esc(t.stateWords[s])} (${n})
                </button>`;
      })
      .join("");

    const stars = order
      .filter((k) => view.filters.has(views[k]?.viz))
      .map((kpId) => {
        const v = views[kpId];
        const isOpen = view.expanded.has(kpId);
        const dueRing = v.viz === "DUE" ? `<span class="slate-ring" aria-hidden="true"></span>` : "";
        const prereqs = v.hardPrereqs
          .map((p) => {
            const pv = views[p];
            const node = progress.graph.nodes[p];
            return `<span class="slate-conduit">${pv ? pv.glyph : "◇"} ${esc(p)}${
              node?.stub ? " <i>(out of slice)</i>" : ""
            }</span>`;
          })
          .join("");
        const soft = v.softPrereqs
          .map((p) => `<span class="slate-conduit soft">⇢ ${esc(p)} <i>${esc(t.softPrereq)}</i></span>`)
          .join("");
        const creditIn = v.creditsIn
          .map(
            (cr) =>
              `<span class="slate-conduit">${Math.round(cr.fraction * 100)}% ← ${esc(cr.downstreamKpId)}${
                cr.conditionTag ? ` <i>${esc(cr.conditionTag)}</i>` : ""
              }</span>`
          )
          .join("");
        const creditOut = v.creditsOut
          .map(
            (cr) =>
              `<span class="slate-conduit">${Math.round(cr.fraction * 100)}% → ${esc(cr.upstreamKpId)}${
                cr.conditionTag ? ` <i>${esc(cr.conditionTag)}</i>` : ""
              }</span>`
          )
          .join("");
        const testimony = progress
          .testimonyFor(kpId, 5)
          .map((e) =>
            e.kind === "credit"
              ? `<li>${fmtDate(e.at)} · ${esc(t.creditLog)} ${Math.round(e.fraction * 100)}% ← ${esc(e.from)}${
                  e.inferred ? ` <em>(${esc(t.creditInferred)})</em>` : ""
                }</li>`
              : e.kind === "item"
                ? `<li>${fmtDate(e.at)} ${e.correct ? "✓" : "✗"} ${esc(e.itemId || "")} · ${esc(e.context || "")}${
                    e.hintUsed ? ` · ${esc(t.hint)}` : ""
                  }</li>`
                : `<li>${fmtDate(e.at)} · ${esc(e.event)}</li>`
          )
          .join("");

        return `
          <div class="slate-star ${v.viz.toLowerCase()}" data-kp="${esc(kpId)}">
            <button class="slate-star-head" data-slate-action="toggle-kp" data-key="${esc(kpId)}" aria-expanded="${isOpen}">
              <span class="slate-glyph" aria-hidden="true">${v.glyph}${dueRing}</span>
              <span class="slate-kp-id">${esc(kpId)}</span>
              <span class="slate-kp-title">${esc(v.title)}</span>
              <span class="slate-kp-state">${esc(t.stateWords[v.viz])} · ${v.fillPercent}%</span>
              <span class="slate-caret" aria-hidden="true">${isOpen ? "▾" : "▸"}</span>
            </button>
            <div class="slate-fill"><i style="width:${v.fillPercent}%"></i></div>
            ${
              isOpen
                ? `<div class="slate-star-body">
                     <p class="slate-meta">Tier ${v.tier} · θ ${v.theta} (var ${v.thetaVar}) · b_source tier_proxy</p>
                     <p class="slate-meta">${esc(t.prereqs)}</p>
                     <div class="slate-conduits">${prereqs || "—"}${soft}</div>
                     <p class="slate-meta">${esc(t.dependents)}</p>
                     <div class="slate-conduits">${v.dependents.map((d) => `<span class="slate-conduit">→ ${esc(d)}</span>`).join("") || "—"}</div>
                     ${creditOut ? `<p class="slate-meta">${esc(t.creditsOut)}</p><div class="slate-conduits">${creditOut}</div>` : ""}
                     ${creditIn ? `<p class="slate-meta">${esc(t.creditsIn)} (${v.creditEvents})</p><div class="slate-conduits">${creditIn}</div>` : ""}
                     <p class="slate-meta">${esc(t.retention)}</p>
                     <p class="slate-lede">${esc(t.retentionCriterion)}: ${esc(v.cfg.retentionComposition)} · ≥${Math.round(
                       v.cfg.retentionAccuracy * 100
                     )}% · ≥${v.cfg.retentionWindowDays}${esc(t.days)}</p>
                     <p class="slate-warn small">${esc(t.compositionUncheckable)}</p>
                     ${
                       v.halfLifeDays
                         ? `<p class="slate-meta">${esc(t.halfLife)} ${v.halfLifeDays}${esc(t.days)} · ${esc(
                             t.recall
                           )} ${Math.round(v.pRecall * 100)}%</p>`
                         : ""
                     }
                     <p class="slate-meta">${esc(t.testimony)}</p>
                     <ul class="slate-testimony">${testimony || `<li>${esc(t.noTestimony)}</li>`}</ul>
                   </div>`
                : ""
            }
          </div>`;
      })
      .join("");

    return `
      <div class="slate-chart">
        <div class="slate-rank" data-rank="${esc(rank.rank)}">
          <p class="slate-meta">${esc(t.rank)}</p>
          <p class="slate-aggregate">${esc(rank.rank)}</p>
          <p class="slate-lede">${
            rank.firstAcquiredKp ? esc(t.rankBasis(rank.firstAcquiredKp)) : esc(t.rankNone)
          }</p>
          <p class="slate-meta">${esc(t.coverageLabel)}: ${rank.campaignCoveragePct}% — ${esc(
            t.coverageWhat(rank.ignitedCount, rank.coreStars)
          )}</p>
          <p class="slate-warn small" data-rank-note>${esc(t.rankNext(rank.nextRank))}</p>
        </div>
        <div class="slate-filters"><span class="slate-meta">${esc(t.filters)}</span>${chips}</div>
        <div class="slate-stars">${stars}</div>
      </div>`;
  }

  // ---- Retention drills (§2.3 Review Queue + §3.2 practice selection) ---------------------------

  function renderDrills() {
    const t = c();
    const q = progress.drillQueue();
    if (view.drill) return renderDrillRunner();

    if (!q.length) return `<p class="slate-lede">${esc(t.noDrills)}</p>`;
    const rows = q
      .map((r) => {
        const ready = r.due || r.eligible;
        return `
        <div class="slate-drill-row ${ready ? "ready" : "waiting"}" data-drill-kp="${esc(r.kpId)}">
          <span class="slate-kp-id">${esc(r.kpId)}</span>
          <span class="slate-meta">${esc(t.queueWhy[r.source] || r.source)}</span>
          <span class="slate-meta">${esc(t.retentionProgress(r.answered, r.target, r.correct))}</span>
          <span class="slate-meta">≥${Math.round(r.accuracyBar * 100)}% · ≥${r.windowDays}${esc(t.days)}${
            r.halfLifeDays
              ? ` · ${esc(t.halfLife)} ${r.halfLifeDays}${esc(t.days)} · ${esc(t.recallChance)} ${Math.round(
                  r.pRecall * 100
                )}%`
              : ""
          }</span>
          ${
            ready
              ? `<button class="btn primary slate-btn" data-slate-action="drill" data-key="${esc(r.kpId)}">${esc(
                  t.launchDrill
                )}</button>`
              : `<span class="slate-warn small">${esc(t.retentionFloor(Math.ceil(r.daysRemaining ?? 0)))}</span>`
          }
        </div>`;
      })
      .join("");
    return `<div class="slate-drills"><p class="slate-lede">${esc(t.drillLede)}</p>${rows}</div>`;
  }

  function renderDrillRunner() {
    const t = c();
    const d = view.drill;
    const feedback = d.feedback
      ? `<div class="feedback ${d.feedback.kind}">${esc(d.feedback.text)}</div>`
      : "";
    return `
      <div class="slate-drill-runner" data-drill-active="${esc(d.kpId)}">
        <p class="slate-meta">${esc(t.drillFor(d.kpId))}</p>
        <div class="item-card">
          ${ctx.renderItemUI(d.item)}
          ${feedback}
          <div class="actions">
            ${
              d.answered
                ? `<button class="btn primary slate-btn" data-slate-action="drill-next">${esc(t.next)}</button>`
                : `<button class="btn primary slate-btn" data-slate-action="drill-check">${esc(t.check)}</button>`
            }
            <button class="btn ghost slate-btn" data-slate-action="drill-end">${esc(t.endDrill)}</button>
          </div>
        </div>
        ${view.notice ? `<p class="slate-notice">${esc(view.notice)}</p>` : ""}
      </div>`;
  }

  // ---- shell ------------------------------------------------------------------------------------

  function paint() {
    const t = c();
    if (!view.open) return;
    // Opening the Slate is one of the moments elapsed time gets turned into Due-for-Review flags.
    // If it flipped anything, that is a real state change and has to be persisted, not just drawn —
    // otherwise a player who opens the Slate, sees three amber rings and walks away comes back to
    // three gold ones.
    if (progress.sweep().length) ctx.onProgressChanged();
    const body = !progress.ready
      ? `<p class="slate-warn">${esc(progress.loadError ? t.loadError : t.loadError)}</p>`
      : view.tab === "ledger"
        ? renderLedger()
        : view.tab === "chart"
          ? renderChart()
          : renderDrills();

    panel.className = `slate-panel${view.guardian ? " guardian" : ""}`;
    panel.innerHTML = `
      <header class="slate-head">
        <p class="slate-title">${esc(t.title)}</p>
        <nav class="slate-tabs">
          ${["chart", "ledger", "drills"]
            .map(
              (tab) =>
                `<button class="slate-tab${view.tab === tab ? " on" : ""}" data-slate-action="tab" data-key="${tab}">${esc(
                  t.tabs[tab]
                )}</button>`
            )
            .join("")}
        </nav>
        <label class="slate-guardian">
          <input type="checkbox" data-slate-action="guardian"${view.guardian ? " checked" : ""} />
          ${esc(t.guardian)}
        </label>
        <button class="slate-close" data-slate-action="close">${esc(t.close)}</button>
      </header>
      ${view.guardian ? `<p class="slate-lede guardian-note">${esc(t.guardianNote)}</p>` : ""}
      <div class="slate-body">${body}</div>`;
    ctx.renderMath(panel);
  }

  // Esc closes the Slate. It is a modal overlay with a Close button, and every other overlay the
  // player meets — the in-world terminal included — already answers to Esc, so an overlay that
  // ignores it reads as stuck. Bound in the CAPTURE phase and stopped here so that inside the
  // in-world terminal one Esc closes the Slate and leaves the lesson open, rather than dismissing
  // the whole terminal out from under a player who only wanted to put the dashboard away.
  document.addEventListener(
    "keydown",
    (e) => {
      if (e.key !== "Escape" || !view.open) return;
      e.stopPropagation();
      e.preventDefault();
      api.close();
    },
    true
  );

  panel.addEventListener("click", (e) => {
    const el = e.target.closest("[data-slate-action]");
    if (!el) return;
    const action = el.getAttribute("data-slate-action");
    const key = el.getAttribute("data-key");
    if (action === "close") return api.close();
    if (action === "tab") {
      view.tab = key;
      view.notice = null;
      return paint();
    }
    if (action === "guardian") {
      view.guardian = !view.guardian;
      return paint();
    }
    if (action === "toggle-clause" || action === "toggle-kp") {
      if (view.expanded.has(key)) view.expanded.delete(key);
      else view.expanded.add(key);
      return paint();
    }
    if (action === "filter") {
      const s = el.getAttribute("data-state");
      if (view.filters.has(s)) view.filters.delete(s);
      else view.filters.add(s);
      return paint();
    }
    if (action === "drill") return startDrill(key);
    if (action === "drill-check") return checkDrill();
    if (action === "drill-next") return nextDrill();
    if (action === "drill-end") {
      view.drill = null;
      view.notice = null;
      return paint();
    }
  });

  panel.addEventListener("change", (e) => {
    const el = e.target.closest("[data-slate-action]");
    if (!el) return;
    if (el.getAttribute("data-slate-action") === "jurisdiction") {
      view.jurisdiction = el.value;
      view.expanded.clear();
      paint();
    }
  });

  function startDrill(kpId) {
    const pool = ctx.poolOf(kpId);
    const st = progress.store.kp[kpId];
    if (!st || !pool?.length) return;
    const item = A.selectItem(progress.graph, st, pool, (kp, size) =>
      progress.warnings.push({ kp, size, at: A.now(), warning: "content_bank_too_shallow_for_novelty_filter" })
    );
    if (!item) return;
    view.drill = { kpId, item, answered: false, feedback: null };
    view.notice = null;
    paint();
  }

  function checkDrill() {
    const t = c();
    const d = view.drill;
    if (!d || d.answered) return;
    const user = ctx.readAnswer(panel, d.item);
    const empty = user === "" || (typeof user === "object" && Object.values(user).some((v) => !v));
    if (empty) {
      d.feedback = { kind: "info", text: ctx.enterAnswerText() };
      return paint();
    }
    const ok = ctx.answersMatch(d.item, user);
    d.answered = true;
    d.feedback = { kind: ok ? "ok" : "bad", text: ok ? d.item.feedback?.correct || t.correct : t.incorrect };
    const res = progress.recordDrillResponse({ kpId: d.kpId, item: d.item, correct: ok });
    if (res?.verdict === "PASS") view.notice = t.ignition(d.kpId);
    else if (res?.verdict === "FAIL") view.notice = t.retentionFailed(d.kpId);
    ctx.onProgressChanged();
    paint();
  }

  function nextDrill() {
    const d = view.drill;
    if (!d) return;
    const st = progress.store.kp[d.kpId];
    // Stay on the same KP while its window is still open; otherwise hand the queue back so the
    // weighting in §3.2 decides what comes next rather than the player's last click.
    const stillOpen = st && st.status === A.STATUS.IN_PROGRESS_AWAITING_RETENTION;
    if (!stillOpen) {
      view.drill = null;
      return paint();
    }
    startDrill(d.kpId);
  }

  const api = {
    get isOpen() {
      return view.open;
    },
    view,
    async open(tab) {
      if (tab) view.tab = tab;
      view.open = true;
      root.removeAttribute("hidden");
      document.body.classList.add("slate-open");
      if (!view.standards) {
        try {
          view.standards = await L.loadStandards();
        } catch (err) {
          view.standardsError = err.message;
        }
      }
      paint();
    },
    close() {
      view.open = false;
      view.drill = null;
      root.setAttribute("hidden", "");
      document.body.classList.remove("slate-open");
    },
    toggle() {
      return view.open ? this.close() : this.open();
    },
    repaint() {
      if (view.open) paint();
    },
    // Test seam, mirroring window.__axiomPlayerDebug's own contract: read-only from the outside.
    debug: {
      view,
      buildLedger: (j) => {
        const views = kpViews();
        return L.buildLedger(view.standards, j, (kp) => views[kp] || null);
      },
      fingerprint: (j) => L.ledgerFingerprint(api.debug.buildLedger(j)),
      kpViews,
      startDrill,
      checkDrill,
      nextDrill,
    },
  };
  return api;
}
