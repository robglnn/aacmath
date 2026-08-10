// Rewrites designNotes.itemPoolTradeoff in all three locales. The old text asserted the pools were
// sized to itemsRequired "exactly (90 independent items total)" — which the merge has just made
// false, and which was the doc claim progress.md already flagged as contradicting §5's retry promise.
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert";

const ROOT = path.resolve(import.meta.dirname, "..");

const TEXT = {
  en:
    "Each KP's masteryGate object reproduces the exact acquisition-check numbers from the knowledge-graph doc " +
    "(content/knowledge-graph/algebra-1-opening.md §3). step-08-independent-practice.itemsByKp is an item BANK, not a playlist. " +
    "Sixteen of the seventeen KPs now carry more than double their masteryGates.byKp.itemsRequired count -- 11 items where the gate " +
    "asks 5, 13 where it asks 6, 191 independent items in total. The invariant is pool >= itemsRequired, never equality; the one KP " +
    "still authored at exactly its gate size, ALG1-EXPR-VS-EQN (5), is precisely the one KP whose remedial re-check must still repeat " +
    "an item the player has seen. docs/js/player.js servedItems() hands the first pass only the first itemsRequired items of each pool, " +
    "so the administered gate stays 4-of-5 or 5-of-6 exactly as the knowledge graph specifies -- deepening a pool must never lower the " +
    "bar it is measured against -- and buildRemedialPlan()'s drawFresh() spends the reserve, which is what design/in-world-integration.md " +
    "§5's promise that a retry never repeats a seen item verbatim actually requires. Version 1.0.0 sized every pool to itemsRequired " +
    "exactly (90 items), which made that promise false; deepening the pools is the content change that makes it true. Every item within a " +
    "KP's pool uses a distinct surface form (no repeated phrasing/expression/context) per the knowledge-graph doc's acquisition-check " +
    "requirement, and every distractor cites a specific, named misconception drawn from the knowledge-graph doc's §3 misconception list " +
    "for that KP, with matching diagnostic feedback. KP-specific gate notes are honored by the first-pass set AND independently by the " +
    "reserve a remedial cycle draws: ALG1-TRANS-SUB has 4 of 6 items using order-reversing phrasing in each (at least half required); " +
    "ALG1-TRANS-DIV has 3 items requiring dividend/divisor order resolution in each (at least two required); ALG1-TRANS-MULTISTEP spans " +
    "four distinct operation-pairings in each (at least three required); ALG1-EVAL-MULTIVAR includes a negative-value item in each (at " +
    "least one required). The mastery gate is fully administrable as specified -- no runtime item-generation gap remains for this lesson.",
  es:
    "El objeto masteryGate de cada KP reproduce exactamente las cifras de verificación de adquisición del documento del grafo de " +
    "conocimiento (content/knowledge-graph/algebra-1-opening.md §3). step-08-independent-practice.itemsByKp es un BANCO de ítems, no una " +
    "lista de reproducción. Dieciséis de los diecisiete KP tienen ahora más del doble de su recuento itemsRequired de masteryGates.byKp: " +
    "11 ítems donde la puerta pide 5 y 13 donde pide 6, 191 ítems independientes en total. La invariante es banco >= itemsRequired, nunca " +
    "igualdad; el único KP que sigue teniendo exactamente el tamaño de su puerta, ALG1-EXPR-VS-EQN (5), es precisamente el único KP cuya " +
    "reverificación de refuerzo todavía debe repetir un ítem ya visto. servedItems() en docs/js/player.js entrega en la primera pasada " +
    "solo los primeros itemsRequired ítems de cada banco, de modo que la puerta administrada sigue siendo 4 de 5 o 5 de 6, exactamente lo " +
    "que especifica el grafo de conocimiento -- ampliar un banco nunca debe bajar el listón con el que se mide --, y drawFresh() dentro de " +
    "buildRemedialPlan() gasta la reserva, que es lo que realmente exige la promesa de design/in-world-integration.md §5 de que un " +
    "reintento nunca repita textualmente un ítem ya visto. La versión 1.0.0 dimensionaba cada banco exactamente a itemsRequired (90 " +
    "ítems), lo que hacía falsa esa promesa; ampliar los bancos es el cambio de contenido que la hace verdadera. Cada ítem dentro del " +
    "banco de un KP usa una forma superficial distinta (sin repetir frase, expresión o contexto), conforme al requisito de verificación de " +
    "adquisición del documento del grafo de conocimiento, y cada distractor cita una idea errónea específica y nombrada, tomada de la " +
    "lista de ideas erróneas de la §3 de ese documento para ese KP, con retroalimentación diagnóstica correspondiente. Las notas " +
    "específicas de la puerta de cada KP se respetan tanto en el conjunto de la primera pasada como, de forma independiente, en la reserva " +
    "que extrae un ciclo de refuerzo: ALG1-TRANS-SUB tiene 4 de 6 ítems con frases de orden invertido en cada uno (se requiere al menos la " +
    "mitad); ALG1-TRANS-DIV tiene 3 ítems que requieren resolver el orden dividendo/divisor en cada uno (se requieren al menos dos); " +
    "ALG1-TRANS-MULTISTEP abarca cuatro combinaciones de operaciones distintas en cada uno (se requieren al menos tres); " +
    "ALG1-EVAL-MULTIVAR incluye un ítem con un valor negativo en cada uno (se requiere al menos uno). La puerta de dominio es " +
    "completamente administrable tal como está especificada -- no queda ninguna brecha de generación de ítems en tiempo de ejecución para " +
    "esta lección.",
  pl:
    "Obiekt masteryGate każdego KP odtwarza dokładnie liczby z weryfikacji opanowania z dokumentu grafu wiedzy " +
    "(content/knowledge-graph/algebra-1-opening.md §3). step-08-independent-practice.itemsByKp to BANK zadań, a nie lista odtwarzania. " +
    "Szesnaście z siedemnastu KP ma teraz ponad dwukrotność swojej liczby itemsRequired z masteryGates.byKp: 11 zadań tam, gdzie brama " +
    "wymaga 5, i 13 tam, gdzie wymaga 6, łącznie 191 niezależnych zadań. Niezmiennikiem jest pula >= itemsRequired, nigdy równość; jedyne " +
    "KP nadal opracowane dokładnie na rozmiar swojej bramy, ALG1-EXPR-VS-EQN (5), to dokładnie to jedno KP, którego powtórna weryfikacja " +
    "naprawcza wciąż musi powtórzyć zadanie już widziane przez gracza. Funkcja servedItems() w docs/js/player.js podaje w pierwszym " +
    "przejściu tylko pierwsze itemsRequired zadań z każdej puli, więc administrowana brama pozostaje 4 z 5 albo 5 z 6, dokładnie tak, jak " +
    "określa graf wiedzy -- pogłębienie puli nigdy nie może obniżyć poprzeczki, którą ta pula mierzy -- a drawFresh() w " +
    "buildRemedialPlan() wydaje rezerwę, czego właśnie wymaga obietnica z design/in-world-integration.md §5, że powtórka nigdy nie " +
    "powtarza dosłownie widzianego już zadania. Wersja 1.0.0 dobierała każdą pulę dokładnie do itemsRequired (90 zadań), co czyniło tę " +
    "obietnicę fałszywą; pogłębienie pul to ta zmiana treści, która czyni ją prawdziwą. Każde zadanie w puli danego KP używa odrębnej " +
    "formy powierzchniowej (bez powtarzania sformułowania, wyrażenia czy kontekstu), zgodnie z wymaganiem weryfikacji opanowania z " +
    "dokumentu grafu wiedzy, a każdy dystraktor odnosi się do konkretnego, nazwanego błędnego przekonania zaczerpniętego z listy błędnych " +
    "przekonań w §3 tego dokumentu dla danego KP, wraz z odpowiadającą mu diagnostyczną informacją zwrotną. Uwagi szczegółowe dla bramy " +
    "każdego KP są respektowane zarówno w zestawie pierwszego przejścia, jak i niezależnie w rezerwie, z której czerpie cykl naprawczy: " +
    "ALG1-TRANS-SUB ma w każdym z nich 4 z 6 zadań z odwróconą kolejnością frazy (wymagana co najmniej połowa); ALG1-TRANS-DIV ma w każdym " +
    "z nich 3 zadania wymagające rozstrzygnięcia kolejności dzielnej/dzielnika (wymagane co najmniej dwa); ALG1-TRANS-MULTISTEP obejmuje w " +
    "każdym z nich cztery odrębne kombinacje działań (wymagane co najmniej trzy); ALG1-EVAL-MULTIVAR zawiera w każdym z nich zadanie z " +
    "wartością ujemną (wymagane co najmniej jedno). Brama opanowania jest w pełni administrowalna zgodnie ze specyfikacją -- dla tej " +
    "lekcji nie pozostaje żadna luka w generowaniu zadań w czasie działania.",
};

for (const loc of ["en", "es", "pl"]) {
  for (const file of [
    path.join(ROOT, `content/lessons/algebra-1/lesson-01/${loc}.json`),
    path.join(ROOT, `docs/data/${loc}.json`),
  ]) {
    const raw = fs.readFileSync(file, "utf8");
    const lines = raw.split("\n");
    const i = lines.findIndex((l) => l.startsWith('    "itemPoolTradeoff": '));
    assert.ok(i >= 0, `${file}: itemPoolTradeoff line not found`);
    assert.ok(lines[i].endsWith('",'), `${file}: itemPoolTradeoff is not a single line`);
    lines[i] = `    "itemPoolTradeoff": ${JSON.stringify(TEXT[loc])},`;
    const out = lines.join("\n");
    JSON.parse(out); // must still parse
    fs.writeFileSync(file, out);
  }
  console.log(`itemPoolTradeoff updated: ${loc}`);
}
