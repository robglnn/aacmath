# Algebra I — Knowledge Graph Slice: The Opening (Variables, Expressions, and the Language of Algebra)

**Scope:** This slice covers the knowledge points (KPs) required for Lesson 1 ("Variables, Expressions, and the
Language of Algebra") plus the upstream arithmetic roots that feed it and the downstream Algebra I skills it
unlocks, so the graph reads as a real subgraph of the full course DAG rather than an isolated lesson.

**Not in this document:** game mechanics, narrative framing, or standards codes (owned by other builders). This
is pure curriculum-graph content: atomic KPs, prerequisite edges, mastery criteria, misconceptions, example item
stems, and encompassing/fractional-credit relations, per handoff §4.2.

**Conventions**
- Core-slice KP ids are prefixed `ALG1-`. These are fully specified below.
- Upstream arithmetic prerequisite ids are prefixed `PRE-`. These are stubs (id + title only) — they belong to
  the pre-algebra/arithmetic slice, not this one.
- Downstream ids are prefixed `ALG2-`. These are stubs (id + title only) representing the next cluster
  ("Combining, Distributing, and Solving") that consumes this slice's outputs.
- Tier is a relative difficulty rank **within this slice**, 1 (easiest/earliest) to 4 (hardest/latest). It is a
  sequencing aid, not an IRT b-parameter — actual item difficulty calibration happens empirically once items are
  live (handoff §4.4).
- "Mastery" success criteria below follow a two-part pattern used throughout the course graph: an **acquisition
  check** (first-pass fluency, tight item set, no hints) and a **retention check** (spaced re-exposure days later,
  looser but still held to a bar). Both must be met to mark a KP mastered; only the acquisition check is required
  to unlock dependent KPs provisionally (they still require the KP's retention check to stay "green" over time).
- **Hard vs. soft edges:** every prerequisite listed in a KP's `Prerequisites:` field (and mirrored in the §2
  index and §4 DAG with a solid `→`) is a **hard gate** — the dependent KP cannot be introduced until it's met.
  A **soft prerequisite**, drawn only in §4 with a dashed `⇢` and never listed in the KP's own `Prerequisites:`
  field, marks fluency support that measurably helps but does not block: the dependent KP is still introduced
  on schedule even if the soft prerequisite isn't yet solid, because gating on it would block otherwise-ready
  content over a skill the KP doesn't strictly require step-by-step. `PRE-ARITH-FRACDEC ⇢ ALG1-TRANS-DIV` (§4)
  is this slice's only soft edge: fraction/decimal fluency makes division-phrase translation easier but a
  student can translate "a number divided by 5" into $\tfrac{n}{5}$ correctly without yet being fluent at
  fraction arithmetic, since no fraction *simplification* is required by this KP's success criteria.

---

## 1. Overview

This slice contains **17 atomic core KPs**, organized into three layers that reflect real prerequisite structure,
not just lesson order:

1. **Symbolic Foundations (6 KPs)** — what a variable is, what an expression is, how it's built from terms,
   and how an expression differs from an equation. Everything else in the slice depends on this layer.
2. **Translation, English ⇄ Algebra (6 KPs)** — split strictly by operation (addition, subtraction,
   multiplication, division), because each operation's phrase-vocabulary is a distinct, independently-failable
   skill (most notably subtraction, where phrase order reverses: "5 less than $x$" is $x-5$, not $5-x$). Two
   composite KPs sit on top: multi-step phrase translation and reverse (symbol → English) translation.
3. **Evaluation (5 KPs)** — substitution as its own atomic step, then increasing arithmetic demand: one
   operation, multiple operations (order of operations), negative input values, and two variables.

Twelve knowledge points is too coarse to hit Math Academy-style atomicity for this much conceptual ground (six
distinct phrase-vocabulary/operation combinations alone), so this slice sits at 17 — still small enough to fully
acquire in one lesson's guided+independent practice arc, per handoff §10.

---

## 2. KP Index

| ID | Title | Tier | Prerequisites |
|---|---|---|---|
| `ALG1-VAR-ID` | Identify the variable(s) in an expression | 1 | *(none — slice entry point)* |
| `ALG1-VAR-MEANING` | State what a variable represents; distinguish variable from constant | 1 | `ALG1-VAR-ID` |
| `ALG1-EXPR-RECOGNIZE` | Recognize a written statement as an algebraic expression | 2 | `ALG1-VAR-MEANING` |
| `ALG1-EXPR-VS-EQN` | Distinguish an equation from an expression by presence of "=" | 2 | `ALG1-EXPR-RECOGNIZE` |
| `ALG1-TERM-ID` | Identify the terms of an expression | 2 | `ALG1-EXPR-RECOGNIZE` |
| `ALG1-COEFF-CONST-ID` | Identify the coefficient(s) and constant term of an expression | 3 | `ALG1-TERM-ID` |
| `ALG1-TRANS-ADD` | Translate a one-step addition phrase into an algebraic expression | 2 | `ALG1-VAR-MEANING` |
| `ALG1-TRANS-SUB` | Translate a one-step subtraction phrase into an algebraic expression | 2 | `ALG1-VAR-MEANING` |
| `ALG1-TRANS-MUL` | Translate a one-step multiplication phrase into an algebraic expression | 2 | `ALG1-VAR-MEANING` |
| `ALG1-TRANS-DIV` | Translate a one-step division phrase into an algebraic expression | 3 | `ALG1-VAR-MEANING` |
| `ALG1-TRANS-MULTISTEP` | Translate a two-step (two-operation) English phrase into an algebraic expression | 4 | `ALG1-TRANS-ADD`, `ALG1-TRANS-SUB`, `ALG1-TRANS-MUL`, `ALG1-TRANS-DIV` |
| `ALG1-TRANS-REVERSE` | Translate a given algebraic expression back into an English phrase | 3 | `ALG1-TRANS-ADD`, `ALG1-TRANS-SUB`, `ALG1-TRANS-MUL`, `ALG1-TRANS-DIV` |
| `ALG1-EVAL-SUBST` | Substitute a given numeric value for a variable in an expression | 1 | `ALG1-VAR-MEANING` |
| `ALG1-EVAL-1OP` | Evaluate a one-variable, one-operation expression for a given value | 2 | `ALG1-EVAL-SUBST`, `PRE-ARITH-INT-ADDSUB`, `PRE-ARITH-INT-MULDIV` |
| `ALG1-EVAL-MULTIOP` | Evaluate a one-variable, multi-operation expression for a given value (order of operations) | 3 | `ALG1-EVAL-1OP`, `PRE-ARITH-OOO` |
| `ALG1-EVAL-NEGATIVE` | Evaluate an expression for a *negative* value of the variable | 4 | `ALG1-EVAL-MULTIOP` |
| `ALG1-EVAL-MULTIVAR` | Evaluate a two-variable expression for given values of both variables | 4 | `ALG1-EVAL-MULTIOP` |

---

## 3. Full KP Detail

### 3.1 Symbolic Foundations

#### `ALG1-VAR-ID` — Identify the variable(s) in an expression
**Prerequisites:** none (entry point of this slice; assumes ordinary numeral literacy only)
**Tier:** 1

**Definition:** Given a written expression or equation, point to / name the letter symbol(s) used as a
variable (as opposed to a numeral, operator, or grouping symbol).

**Success criteria:**
- *Acquisition:* Given 5 expressions (mixed single- and two-variable, no repeated surface form), student
  correctly names all variable letters present in 4/5 items with no hints.
- *Retention:* ≥85% accuracy on variable-identification items re-surfaced ≥3 days later, embedded inside
  harder items (see encompassing relations, §5).

**Common misconceptions:**
- Treats a numeral that happens to look letter-adjacent (e.g., confusing a subscript or exponent position) as a
  second variable.
- Misses a variable that appears more than once in the same expression, thinking each occurrence must be named
  separately as a "different" variable.
- Calls a known mathematical constant symbol (like $\pi$) a variable.
- In $5x$, thinks "5x" as a whole is "the variable" rather than identifying $x$ as the variable and 5 as its
  coefficient.

**Example items:**
- Tier 1: "Circle the variable: $x + 4$"
- Tier 2: "Name every variable in $3a - b + 7$"
- Tier 3: "Name every variable in $2\pi r + h$" (distractor: constant symbol $\pi$)

---

#### `ALG1-VAR-MEANING` — State what a variable represents; distinguish variable from constant
**Prerequisites:** `ALG1-VAR-ID`
**Tier:** 1

**Definition:** Explain, in the context of a given expression, that a variable is a symbol standing for a
number that is unknown or can change, and correctly label which symbols in an expression are variable vs.
constant (fixed) values.

**Success criteria:**
- *Acquisition:* Given 5 short expressions/scenarios, student correctly labels each symbol as "variable" or
  "constant" and gives a one-sentence correct justification in 4/5 items.
- *Retention:* ≥85% accuracy on variable-vs-constant labeling items ≥3 days later.

**Common misconceptions:**
- Believes a variable must always represent an *unknown* value rather than also being able to represent a
  *changing/generalized* value (blocks later understanding of functions).
- Thinks all letters in a math expression are automatically variables, without checking context (e.g., $e$ or
  $\pi$ used as a named constant).
- Believes a variable can only ever equal one fixed number once it appears in a problem, rather than
  understanding it can take different values across different problems or scenarios.
- Confuses "variable" with "the whole term," e.g., calls $3x$ "the variable" instead of $x$.

**Example items:**
- Tier 1: "In the expression $x + 9$, what does $x$ represent?"
- Tier 2: "A vending machine price is $p$ dollars. Explain in one sentence why $p$ is a variable and not a fixed number."
- Tier 3: "In $2\pi r$, which symbol is the variable and which is a constant? Justify."

---

#### `ALG1-EXPR-RECOGNIZE` — Recognize a written statement as an algebraic expression
**Prerequisites:** `ALG1-VAR-MEANING`
**Tier:** 2

**Definition:** Given a mixed set of written mathematical statements, identify which ones are algebraic
expressions — i.e., a combination of numbers, variables, and operation symbols with no relational symbol
($=, <, >, \le, \ge$) — as opposed to equations, inequalities, or non-mathematical text.

**Success criteria:**
- *Acquisition:* Given 6 mixed statements (expressions, equations, inequalities, word fragments), student
  correctly sorts 5/6 with no hints.
- *Retention:* ≥85% accuracy on sorting items ≥3 days later.

**Common misconceptions:**
- Assumes anything with a variable and a number must be "an equation" (over-generalizes the presence of a
  variable as the defining feature rather than the relational symbol).
- Thinks an expression must contain an operation; incorrectly excludes a bare single term like $x$ or $7$.
- Confuses inequality symbols with "=" and lumps inequalities into "expression."
- Believes an expression must have at least one variable, incorrectly excluding purely numeric expressions
  like $3+4$.

**Example items:**
- Tier 1: "Is $3x + 5$ an expression or an equation?"
- Tier 2: "Sort into Expression / Equation / Inequality: $x - 2$, $x - 2 = 9$, $x - 2 < 9$"
- Tier 3: "Sort into Expression / Equation / Inequality: $7$, $y$, $2y+1=y-3$, $4(n-1)$"

---

#### `ALG1-EXPR-VS-EQN` — Distinguish an equation from an expression by presence of "="
**Prerequisites:** `ALG1-EXPR-RECOGNIZE`
**Tier:** 2

**Definition:** State and apply the specific rule that an equation is a statement of equality (contains "="
between two expressions), while an expression contains no relational symbol — and articulate the practical
consequence (an expression can be *evaluated* or *simplified*; an equation can be *solved*, i.e., has
solution(s) that make it true).

**Success criteria:**
- *Acquisition:* Given 5 items requiring both classification and a one-line justification referencing "=",
  student scores 4/5 correct with correct justification, no hints.
- *Retention:* ≥85% accuracy ≥3 days later; retention checks specifically probe the "can be solved vs. can be
  evaluated/simplified" consequence, not just rote classification.

**Common misconceptions:**
- Believes you can "solve" an expression (e.g., tries to find "the value of $x$" in $3x+5$ with no "=" present).
- Thinks any statement with an "=" sign that also has a variable is automatically something to "simplify" rather
  than "solve."
- Confuses "evaluating" (plugging in a given value) with "solving" (finding the unknown value that makes an
  equation true) and uses the terms interchangeably.
- Miscounts multiple "=" occurring in a multi-step written solution as making something "more of an equation."

**Example items:**
- Tier 1: "Is $2x+1$ an expression or an equation? Why?"
- Tier 2: "Explain why $4x - 7 = 5$ is an equation but $4x - 7$ is not."
- Tier 3: "A student says '$3n + 2$ solves to $n=1$.' Identify their error."

**Encompassing relation:** practicing this KP gives partial credit back to `ALG1-EXPR-RECOGNIZE` — see §5.

---

#### `ALG1-TERM-ID` — Identify the terms of an expression
**Prerequisites:** `ALG1-EXPR-RECOGNIZE`
**Tier:** 2

**Definition:** Given an algebraic expression, identify its terms — the parts separated by $+$ or $-$ at the
top level (i.e., not inside parentheses/grouping) — including correctly attaching the sign in front of each
term.

**Success criteria:**
- *Acquisition:* Given 5 expressions of increasing term count (2–4 terms, mixed signs), student lists all
  terms correctly (with signs) in 4/5 items, no hints.
- *Retention:* ≥85% accuracy ≥3 days later, including at least one item with a leading negative term.

**Common misconceptions:**
- Drops the sign attached to a term, e.g., lists the terms of $3x - 5$ as "$3x$" and "$5$" instead of "$3x$"
  and "$-5$."
- Splits inside a multiplication (e.g., treats $3x$ as two terms, "$3$" and "$x$," instead of one term).
- Splits inside parentheses that haven't been expanded yet (e.g., miscounts terms in $2(x+3)$ as three terms
  instead of one term, $2(x+3)$, until distribution occurs — a downstream skill).
- Misses a term with an implicit coefficient of 1 or an implicit sign, e.g., in $x - y$, forgets $-y$ counts as
  its own term.

**Example items:**
- Tier 1: "List the terms of $3x + 5$"
- Tier 2: "List the terms of $7 - 2x + y$"
- Tier 3: "List the terms of $-x + 4y - 9$"

---

#### `ALG1-COEFF-CONST-ID` — Identify the coefficient(s) and constant term of an expression
**Prerequisites:** `ALG1-TERM-ID`
**Tier:** 3

**Definition:** Given an expression, name the numeric coefficient attached to each variable term and identify
the constant term (the term with no variable), including the implicit coefficient of 1 and implicit sign
conventions.

**Success criteria:**
- *Acquisition:* Given 5 expressions, student correctly names every coefficient and the constant term in 4/5
  items, no hints.
- *Retention:* ≥85% accuracy ≥3 days later, including at least one item with an implicit coefficient of 1 or
  $-1$ (e.g., $x$, $-y$).

**Common misconceptions:**
- States the coefficient of $x$ in "$x + 3$" is "0" or "none" instead of the implicit 1.
- States the coefficient of $-x$ is "1" instead of "$-1$" (drops the sign).
- Confuses "constant" with "coefficient," e.g., calls the 5 in $3x+5$ a coefficient.
- When two different variable terms are present, attaches the wrong coefficient to the wrong variable (e.g.,
  in $2x+3y$, says the coefficient of $y$ is 2).

**Example items:**
- Tier 1: "Name the coefficient of $x$ and the constant term in $4x + 9$"
- Tier 2: "Name the coefficient of $x$ and the constant term in $x - 6$"
- Tier 3: "Name every coefficient and the constant term in $-3x + y - 8$"

**Encompassing relation:** practicing this KP gives partial credit back to `ALG1-TERM-ID` — see §5.

---

### 3.2 Translation: English ⇄ Algebra

Each one-step translation KP below is deliberately atomic by operation, because each operation family carries
its own phrase-vocabulary and its own characteristic failure mode (most sharply, subtraction's order reversal).
Treating "translate phrases" as one KP would hide exactly the error Math Academy-style atomicity is meant to
surface and remediate independently.

#### `ALG1-TRANS-ADD` — Translate a one-step addition phrase
**Prerequisites:** `ALG1-VAR-MEANING`
**Tier:** 2

**Definition:** Translate a one-step English phrase using addition vocabulary ("more than," "increased by,"
"sum of," "added to," "plus," "total of") into a correct algebraic expression using $+$.

**Success criteria:**
- *Acquisition:* Given 5 addition-phrase items with no repeated vocabulary/structure, student translates 4/5
  correctly with no hints.
- *Retention:* ≥85% accuracy on addition-phrase items ≥3 days later, interleaved with other translation KPs.

**Common misconceptions:**
- Writes the numbers/variable in the literal left-to-right reading order even when it doesn't matter for
  addition, then over-generalizes that order never matters for other operations (sets up the subtraction error
  below).
- Drops the variable and just adds two given numbers when a phrase mixes a stated number and a described
  unknown (e.g., "a number increased by 4" → writes "$4$" instead of "$n+4$").
- Misreads "sum of a number and 4" as needing two variables instead of one variable and one constant.
- Uses the wrong operation symbol entirely when the phrase contains a distractor word that sounds like another
  operation (e.g., "increased by" confused with "increased *to*," a multiplicative-sounding phrase).

**Example items:**
- Tier 1: "A number increased by 6"
- Tier 2: "The sum of a number and 12"
- Tier 3: "8 more than twice — " *(withheld; multi-step, used at `ALG1-TRANS-MULTISTEP` instead)* → Tier 3 for
  this KP alone: "A number added to the total of 3 and 9" (embedded distractor requiring parsing which term is
  the variable)

---

#### `ALG1-TRANS-SUB` — Translate a one-step subtraction phrase
**Prerequisites:** `ALG1-VAR-MEANING`
**Tier:** 2

**Definition:** Translate a one-step English phrase using subtraction vocabulary ("less than," "decreased by,"
"difference," "subtracted from," "fewer than") into a correct algebraic expression using $-$, correctly
handling the phrases ("less than," "subtracted from") whose word order is *reversed* relative to symbol order.

**Success criteria:**
- *Acquisition:* Given 6 subtraction-phrase items, at least half using order-reversing phrasing ("less than" /
  "subtracted from"), student translates 5/6 correctly with no hints.
- *Retention:* ≥85% accuracy ≥3 days later, with order-reversing phrasing specifically re-tested (this is the
  single highest-value retention target in the whole translation cluster).

**Common misconceptions:**
- **The signature error of this KP:** translates "5 less than $x$" as $5 - x$ instead of $x - 5$, by mapping
  words to symbols in left-to-right reading order rather than resolving the reversal.
- Applies the same reversal rule to non-reversing subtraction phrases (e.g., "the difference of $x$ and 5")
  over-correcting to $5-x$ when $x-5$ was correct.
- Confuses "decreased by" (reversing-safe, matches reading order: "a number decreased by 3" → $n-3$) with "less
  than" (reversing) and applies the wrong pattern to one or the other.
- Drops which quantity is being subtracted *from* which when both a number and a variable are present in a
  "subtracted from" phrase.

**Example items:**
- Tier 1: "A number decreased by 7" (non-reversing)
- Tier 2: "5 less than a number" (reversing)
- Tier 3: "The difference of a number and 9, subtracted from 20" *(deliberately dense phrasing to force careful
  parsing of which quantity leads)*

---

#### `ALG1-TRANS-MUL` — Translate a one-step multiplication phrase
**Prerequisites:** `ALG1-VAR-MEANING`
**Tier:** 2

**Definition:** Translate a one-step English phrase using multiplication vocabulary ("times," "product of,"
"twice," "double," "triple," "of" in a multiplicative sense) into a correct algebraic expression using
implied multiplication (e.g., $3x$).

**Success criteria:**
- *Acquisition:* Given 5 items, student translates 4/5 correctly with no hints, using correct implied-
  multiplication notation (not "$3 \times x$").
- *Retention:* ≥85% accuracy ≥3 days later.

**Common misconceptions:**
- Writes $x3$ instead of $3x$ (coefficient-then-variable convention not internalized).
- Keeps an explicit "$\times$" symbol instead of implied multiplication, which later gets confused with the
  variable $x$.
- Misreads "twice a number" as $x+2$ (confuses multiplicative doubling with additive language) or "half of"
  in `ALG1-TRANS-DIV` items as multiplication by $\tfrac12$'s inverse.
- With "the product of a number and 4," writes "$n,4$" or a non-multiplicative juxtaposition instead of $4n$.

**Example items:**
- Tier 1: "Twice a number"
- Tier 2: "The product of a number and 8"
- Tier 3: "Triple the sum — " *(withheld; multi-step)* → Tier 3 for this KP alone: "5 times a number, where the
  number is unknown and represented consistently across a two-part scenario" (still single-operation, denser
  reading load)

---

#### `ALG1-TRANS-DIV` — Translate a one-step division phrase
**Prerequisites:** `ALG1-VAR-MEANING`
**Tier:** 3

**Definition:** Translate a one-step English phrase using division vocabulary ("quotient of," "divided by,"
"half of," "per," "split into") into a correct algebraic expression using fraction notation ($\tfrac{x}{4}$),
correctly handling reversal (dividend vs. divisor order) analogous to the subtraction reversal issue.

**Success criteria:**
- *Acquisition:* Given 5 items, at least two requiring correct dividend/divisor order resolution, student
  translates 4/5 correctly with no hints.
- *Retention:* ≥85% accuracy ≥3 days later.

**Common misconceptions:**
- Reverses dividend and divisor: translates "a number divided by 4" as $\tfrac{4}{n}$ instead of $\tfrac{n}{4}$.
- Writes division with the $\div$ symbol or a slash awkwardly instead of clean fraction notation.
- Confuses "half of a number" ($\tfrac{n}{2}$) with "a number and a half" (additive, unrelated phrase) due to
  surface-word overlap with "half."
- On "the quotient of 12 and a number," fails to recognize this is order-sensitive like "quotient of $a$ and
  $b$" $=\tfrac{a}{b}$, and reverses it.

**Example items:**
- Tier 1: "A number divided by 5"
- Tier 2: "Half of a number"
- Tier 3: "The quotient of 20 and a number"

---

#### `ALG1-TRANS-MULTISTEP` — Translate a two-step (two-operation) English phrase
**Prerequisites:** `ALG1-TRANS-ADD`, `ALG1-TRANS-SUB`, `ALG1-TRANS-MUL`, `ALG1-TRANS-DIV`
**Tier:** 4

**Definition:** Translate an English phrase requiring two operations in combination (e.g., "5 more than twice
a number," "half of a number, decreased by 3") into a correct algebraic expression, including correct use of
parentheses when the phrase structure requires grouping before the second operation applies.

**Success criteria:**
- *Acquisition:* Given 5 two-step items spanning at least 3 distinct operation-pairings, student translates
  4/5 correctly (including correct parenthesization where required) with no hints.
- *Retention:* ≥80% accuracy ≥5 days later (lower bar / longer window than one-step KPs, reflecting genuinely
  higher item complexity).

**Common misconceptions:**
- Applies operations in the literal left-to-right phrase order instead of resolving which operation is
  "inner"/applies first (e.g., "3 times the sum of a number and 5" → writes $3n+5$ instead of $3(n+5)$).
- Omits required parentheses, changing the expression's meaning under order of operations.
- Correctly translates each piece in isolation but combines them with the wrong operation (e.g., multiplies
  where the phrase requires addition of two already-translated sub-expressions).
- Compounds a single-operation error from a prerequisite KP (e.g., a subtraction-reversal slip) inside a
  larger two-step expression, making the whole item wrong even though the "outer" combination was handled
  correctly.

**Example items:**
- Tier 2: "5 more than twice a number"
- Tier 3: "Half of a number, decreased by 3"
- Tier 4: "3 times the sum of a number and 7"

**Encompassing relation:** practicing this KP gives partial credit back to whichever of `ALG1-TRANS-ADD` /
`ALG1-TRANS-SUB` / `ALG1-TRANS-MUL` / `ALG1-TRANS-DIV` appear in the given item — see §5.

---

#### `ALG1-TRANS-REVERSE` — Translate a given algebraic expression back into an English phrase
**Prerequisites:** `ALG1-TRANS-ADD`, `ALG1-TRANS-SUB`, `ALG1-TRANS-MUL`, `ALG1-TRANS-DIV`
**Tier:** 3

**Definition:** Given a simple algebraic expression, produce a correct, unambiguous English phrase describing
it — the reverse direction of translation, which independently strengthens the phrase↔symbol association and
surfaces students who pattern-matched forward translation without real comprehension.

**Success criteria:**
- *Acquisition:* Given 5 expressions (mix of the four operations), student produces a correct, unambiguous
  phrase for 4/5 with no hints (graded by round-trip check: does the phrase re-translate to the same
  expression?).
- *Retention:* ≥85% accuracy ≥3 days later.

**Common misconceptions:**
- Produces a phrase that is technically describable but ambiguous / would round-trip to a different expression
  (e.g., describes $x-5$ as "the difference of 5 and a number," which round-trips to $5-x$).
- For $x-5$, uses "less than" incorrectly in the reverse direction, saying "$x$ less than 5" (which means
  $5-x$) instead of "5 less than $x$."
- Only names the operation without producing a grammatically complete phrase (answers "subtraction" instead of
  a phrase).
- For multiplication expressions like $3x$, produces an additive-sounding phrase by habit ("a number plus 3")
  instead of a multiplicative one.

**Example items:**
- Tier 1: "Write a phrase for $n + 8$"
- Tier 2: "Write a phrase for $x - 5$"
- Tier 3: "Write a phrase for $\tfrac{n}{4}$"

---

### 3.3 Evaluation

#### `ALG1-EVAL-SUBST` — Substitute a given numeric value for a variable in an expression
**Prerequisites:** `ALG1-VAR-MEANING`
**Tier:** 1

**Definition:** Given an expression and a numeric value for its variable, correctly rewrite the expression
with the value substituted in place of the variable (mechanical substitution step, deliberately isolated from
the subsequent arithmetic simplification).

**Success criteria:**
- *Acquisition:* Given 5 substitution items (write the substituted form; do not simplify), student substitutes
  correctly in 5/5 with no hints (this is a low-error-tolerance mechanical step — near-ceiling acquisition is
  expected before moving on).
- *Retention:* ≥90% accuracy ≥3 days later, almost always assessed embedded inside `ALG1-EVAL-*` items rather
  than standalone (see encompassing relations, §5).

**Common misconceptions:**
- Forgets to substitute into every occurrence of the variable when it appears more than once in the expression.
- Drops the multiplication implied between a coefficient and the variable when substituting (writes "$3\ 5$"
  instead of "$3(5)$" for $3x$ with $x=5$, losing the operation).
- When the value is negative, substitutes without parentheses (writes $3\cdot-4$ ambiguously) rather than
  $3(-4)$, which later causes sign errors downstream.
- Substitutes the value for the wrong variable in a two-variable expression.

**Example items:**
- Tier 1: "Substitute $x=4$ into $x+7$ (do not simplify)"
- Tier 2: "Substitute $x=6$ into $3x-2$ (do not simplify)"
- Tier 3: "Substitute $x=-5$ into $2x+9$, using correct parentheses (do not simplify)"

---

#### `ALG1-EVAL-1OP` — Evaluate a one-variable, one-operation expression for a given value
**Prerequisites:** `ALG1-EVAL-SUBST`, `PRE-ARITH-INT-ADDSUB`, `PRE-ARITH-INT-MULDIV`
**Tier:** 2

**Definition:** Given a one-variable expression containing a single operation (e.g., $x+7$, $3x$, $x-4$,
$\tfrac{x}{2}$) and a numeric value, substitute and compute the resulting value.

**Success criteria:**
- *Acquisition:* Given 6 items spanning all four operations, student evaluates 5/6 correctly with no hints.
- *Retention:* ≥85% accuracy ≥3 days later.

**Common misconceptions:**
- Performs the wrong operation because the expression's implied operation (especially implied multiplication,
  $3x$) is misread as addition or as a two-digit number.
- Sign error when the given value is negative but the operation is not itself the target skill (e.g., misses
  that $x-4$ with $x=-3$ requires $-3-4=-7$, not $-3-4=1$ or $3-4$).
- Computes correctly but reports the substituted (unsimplified) form as the final answer.
- Arithmetic slip unrelated to algebra (e.g., basic subtraction/multiplication fact error) — flagged
  separately from a translation/setup error for diagnostic purposes.

**Example items:**
- Tier 1: "Evaluate $x+7$ for $x=5$"
- Tier 2: "Evaluate $3x$ for $x=6$"
- Tier 3: "Evaluate $\tfrac{x}{4}$ for $x=20$"

**Encompassing relation:** practicing this KP gives partial credit back to `ALG1-EVAL-SUBST`,
`PRE-ARITH-INT-ADDSUB`, and `PRE-ARITH-INT-MULDIV` — see §5.

---

#### `ALG1-EVAL-MULTIOP` — Evaluate a one-variable, multi-operation expression for a given value
**Prerequisites:** `ALG1-EVAL-1OP`, `PRE-ARITH-OOO`
**Tier:** 3

**Definition:** Given a one-variable expression containing two or more operations (e.g., $3x+5$, $2(x-4)$,
$\tfrac{x+3}{2}$) and a numeric value, substitute and correctly apply order of operations to compute the
result.

**Success criteria:**
- *Acquisition:* Given 6 items spanning distributed/non-distributed and grouped/ungrouped forms, student
  evaluates 5/6 correctly with no hints.
- *Retention:* ≥85% accuracy ≥3 days later.

**Common misconceptions:**
- Evaluates left-to-right ignoring operation precedence (computes $3+5$ before multiplying in $3x+5$-style
  errors when order actually matters, e.g., miscomputing $2x+3\cdot x$-style compound items).
- With grouping symbols, performs the outside operation before resolving the inside (e.g., for $2(x-4)$ with
  $x=6$, computes $2\cdot6 - 4 = 8$ instead of $2\cdot(6-4)=4$).
- Drops a term entirely when the expression has three or more parts.
- Mis-distributes a coefficient across only part of a grouped sum (partial distribution error), foreshadowing
  the downstream distributive-property KP.

**Example items:**
- Tier 2: "Evaluate $3x+5$ for $x=4$"
- Tier 3: "Evaluate $2(x-4)$ for $x=9$"
- Tier 4: "Evaluate $\tfrac{x+3}{2}$ for $x=7$"

**Encompassing relation:** practicing this KP gives partial credit back to `ALG1-EVAL-1OP`,
`ALG1-EVAL-SUBST`, and `PRE-ARITH-OOO` — see §5.

---

#### `ALG1-EVAL-NEGATIVE` — Evaluate an expression for a negative value of the variable
**Prerequisites:** `ALG1-EVAL-MULTIOP`
**Tier:** 4

**Definition:** Given a one-variable expression (single- or multi-operation) and a *negative* numeric value,
substitute using correct parenthesization and compute the result, correctly propagating signs through every
step.

**Success criteria:**
- *Acquisition:* Given 6 items with negative substitution values across varied expression structures, student
  evaluates 5/6 correctly with no hints.
- *Retention:* ≥80% accuracy ≥5 days later (this KP concentrates the highest sign-error risk in the slice, so
  the retention window is deliberately shorter/more frequent than the multi-op KP above it, per adaptive
  scheduling — see handoff §4.5).

**Common misconceptions:**
- Drops the negative sign entirely on substitution (treats $x=-4$ as if $x=4$).
- Substitutes without parentheses and mis-orders the resulting operation, e.g., for $3x$ with $x=-2$, writes
  $3\cdot-2$ and evaluates as $-3-2=-5$ instead of $3\times(-2)=-6$.
- In a multi-operation expression, correctly substitutes the negative value but then makes a sign error in a
  later step (e.g., double-negative not resolved: $x-(-3)$ misread as $x-3$).
- Confuses "the value of the expression is negative" with "the substituted variable value is negative,"
  producing a positive final answer by reflex when a negative is expected, or vice versa.

**Example items:**
- Tier 2: "Evaluate $x+6$ for $x=-4$"
- Tier 3: "Evaluate $3x-2$ for $x=-5$"
- Tier 4: "Evaluate $2(x-3)$ for $x=-4$"

**Encompassing relation:** practicing this KP gives partial credit back to `ALG1-EVAL-MULTIOP`,
`PRE-ARITH-INT-ADDSUB`, and `PRE-ARITH-INT-MULDIV` — see §5.

---

#### `ALG1-EVAL-MULTIVAR` — Evaluate a two-variable expression for given values of both variables
**Prerequisites:** `ALG1-EVAL-MULTIOP`
**Tier:** 4

**Definition:** Given a two-variable expression (e.g., $2x+3y$) and numeric values for both variables,
substitute both correctly and compute the result, applying order of operations across the combined expression.

**Success criteria:**
- *Acquisition:* Given 5 items, student evaluates 4/5 correctly with no hints, including at least one item
  with a negative value for one of the two variables.
- *Retention:* ≥80% accuracy ≥5 days later.

**Common misconceptions:**
- Swaps which value goes with which variable (substitutes $x$'s value for $y$ and vice versa).
- Combines the two variable terms before substituting (attempts a "combine like terms"-style shortcut on
  unlike variables, e.g., treats $x$ and $y$ as combinable).
- Substitutes correctly but then adds/multiplies the two resulting numeric terms in the wrong order relative
  to the expression's actual operation.
- Only substitutes one of the two variables and leaves the other symbolic in the final answer.

**Example items:**
- Tier 2: "Evaluate $x+y$ for $x=3, y=5$"
- Tier 3: "Evaluate $2x+3y$ for $x=4, y=2$"
- Tier 4: "Evaluate $3x-2y$ for $x=-2, y=5$"

**Encompassing relation:** practicing this KP gives partial credit back to `ALG1-EVAL-MULTIOP` and
`ALG1-EVAL-SUBST` — see §5.

---

## 4. DAG — Adjacency List

Edges point from prerequisite → dependent (i.e., `A → B` means "A must be mastered before B is introduced").
`PRE-*` nodes are upstream stubs (§6.1); `ALG2-*` nodes are downstream stubs (§6.2), included here only to show
the slice's out-edges.

```
PRE-ARITH-OOO           → ALG1-EVAL-MULTIOP
PRE-ARITH-INT-ADDSUB    → ALG1-EVAL-1OP
PRE-ARITH-INT-MULDIV    → ALG1-EVAL-1OP
PRE-ARITH-EXPONENT      → ALG2-EVAL-EXPONENTS   (no in-slice edge; downstream only)
PRE-ARITH-FRACDEC       ⇢ ALG1-TRANS-DIV        (SOFT prerequisite — see Conventions; not a hard gate,
                                                  not drawn as a mastery-blocking edge, not in ALG1-TRANS-DIV's
                                                  Prerequisites field in §2/§3.2)

ALG1-VAR-ID             → ALG1-VAR-MEANING
ALG1-VAR-MEANING        → ALG1-EXPR-RECOGNIZE, ALG1-TRANS-ADD, ALG1-TRANS-SUB, ALG1-TRANS-MUL,
                           ALG1-TRANS-DIV, ALG1-EVAL-SUBST
ALG1-EXPR-RECOGNIZE     → ALG1-EXPR-VS-EQN, ALG1-TERM-ID
ALG1-EXPR-VS-EQN        → ALG2-INEQ-VS-EQN, ALG2-SOLVE-1STEP-ADDSUB, ALG2-SOLVE-1STEP-MULDIV
ALG1-TERM-ID            → ALG1-COEFF-CONST-ID, ALG2-DISTRIB-PROP
ALG1-COEFF-CONST-ID     → ALG2-COMBINE-LIKE-TERMS

ALG1-TRANS-ADD          → ALG1-TRANS-MULTISTEP, ALG1-TRANS-REVERSE, ALG2-SOLVE-1STEP-ADDSUB
ALG1-TRANS-SUB          → ALG1-TRANS-MULTISTEP, ALG1-TRANS-REVERSE, ALG2-SOLVE-1STEP-ADDSUB
ALG1-TRANS-MUL          → ALG1-TRANS-MULTISTEP, ALG1-TRANS-REVERSE, ALG2-SOLVE-1STEP-MULDIV
ALG1-TRANS-DIV          → ALG1-TRANS-MULTISTEP, ALG1-TRANS-REVERSE, ALG2-SOLVE-1STEP-MULDIV
ALG1-TRANS-MULTISTEP    → ALG2-WRITE-EXPR-CONTEXT
ALG1-TRANS-REVERSE      → ALG2-WRITE-EXPR-CONTEXT

ALG1-EVAL-SUBST         → ALG1-EVAL-1OP
ALG1-EVAL-1OP           → ALG1-EVAL-MULTIOP, ALG2-SOLVE-1STEP-ADDSUB, ALG2-SOLVE-1STEP-MULDIV
ALG1-EVAL-MULTIOP       → ALG1-EVAL-NEGATIVE, ALG1-EVAL-MULTIVAR, ALG2-DISTRIB-PROP, ALG2-EVAL-EXPONENTS
ALG1-EVAL-NEGATIVE       (terminal in this slice)
ALG1-EVAL-MULTIVAR       (terminal in this slice)

ALG2-SOLVE-1STEP-ADDSUB → ALG2-SOLVE-2STEP
ALG2-SOLVE-1STEP-MULDIV → ALG2-SOLVE-2STEP
ALG2-COMBINE-LIKE-TERMS → ALG2-SOLVE-2STEP
```

Verified acyclic: the slice is strictly layered (Symbolic Foundations → {Translation, Evaluation}), every
`ALG1-*` edge points from a lower tier number to a strictly higher one or across the same tier from an
already-listed earlier node, and no node lists itself or an already-visited ancestor as a dependency.

---

## 5. Encompassing / Fractional-Credit Relations

This is the slice's spaced-practice efficiency layer (handoff §4.2/§4.5): every time a student correctly
completes an item on the **downstream** KP, the system also logs *partial* spaced-retrieval credit toward the
**upstream** KP(s) it necessarily exercises — without ever showing the student a separate upstream item. This
is what lets a strong student "skip ahead" into harder material while the system still keeps easier
prerequisites warm, and lets the scheduler spend review budget on the hardest KP that still covers the group.

| # | Downstream KP practiced | Upstream KP credited | Credit | Why the downstream item necessarily exercises the upstream skill |
|---|---|---|---|---|
| 1 | `ALG1-EVAL-1OP` | `ALG1-EVAL-SUBST` | 50% | Every 1-op evaluation item requires a correct substitution as its first sub-step. |
| 2 | `ALG1-EVAL-1OP` | `PRE-ARITH-INT-ADDSUB` | 30% | Items using $+/-$ are direct signed-arithmetic practice. |
| 3 | `ALG1-EVAL-1OP` | `PRE-ARITH-INT-MULDIV` | 30% | Items using $\times/\div$ are direct signed-arithmetic practice. |
| 4 | `ALG1-EVAL-MULTIOP` | `ALG1-EVAL-1OP` | 50% | Multi-op evaluation subsumes a single-op evaluation as an intermediate step. |
| 5 | `ALG1-EVAL-MULTIOP` | `ALG1-EVAL-SUBST` | 25% | Still requires the initial substitution step, one layer removed. |
| 6 | `ALG1-EVAL-MULTIOP` | `PRE-ARITH-OOO` | 40% | The item *is* an order-of-operations execution, just with one substituted symbol. |
| 7 | `ALG1-EVAL-NEGATIVE` | `ALG1-EVAL-MULTIOP` | 45% | Identical procedure; only the sign of the input changes. |
| 8 | `ALG1-EVAL-NEGATIVE` | `PRE-ARITH-INT-ADDSUB` | 35% | Negative-value substitution concentrates signed-addition/subtraction practice. |
| 9 | `ALG1-EVAL-NEGATIVE` | `PRE-ARITH-INT-MULDIV` | 35% | Concentrates signed-multiplication/division practice (e.g., negative × negative). |
| 10 | `ALG1-EVAL-MULTIVAR` | `ALG1-EVAL-MULTIOP` | 40% | Same evaluation procedure, applied twice within one item. |
| 11 | `ALG1-EVAL-MULTIVAR` | `ALG1-EVAL-SUBST` | 20% | Two substitutions instead of one, same mechanical step. |
| 12 | `ALG1-TRANS-MULTISTEP` | `ALG1-TRANS-ADD` | 30% (conditional: only when the given item's phrase uses addition) | The composite phrase draws directly on the addition sub-vocabulary. |
| 13 | `ALG1-TRANS-MULTISTEP` | `ALG1-TRANS-SUB` | 30% (conditional, subtraction present) | Same, for subtraction sub-vocabulary — including reversal handling. |
| 14 | `ALG1-TRANS-MULTISTEP` | `ALG1-TRANS-MUL` | 30% (conditional, multiplication present) | Same, for multiplication sub-vocabulary. |
| 15 | `ALG1-TRANS-MULTISTEP` | `ALG1-TRANS-DIV` | 30% (conditional, division present) | Same, for division sub-vocabulary. |
| 16 | `ALG1-TRANS-REVERSE` | whichever of `ALG1-TRANS-ADD`/`SUB`/`MUL`/`DIV` matches the given expression's operation | 25% | Reverse translation reinforces the same phrase↔symbol association bidirectionally. |
| 17 | `ALG1-COEFF-CONST-ID` | `ALG1-TERM-ID` | 40% | Naming a coefficient requires first correctly parsing the expression into terms. |
| 18 | `ALG1-EXPR-VS-EQN` | `ALG1-EXPR-RECOGNIZE` | 25% | Every classification item re-exercises the "what counts as an expression" definition by contrast. |
| 19 | `ALG2-COMBINE-LIKE-TERMS` *(downstream, stub)* | `ALG1-TERM-ID` | 35% | Combining like terms requires re-identifying each term every item. |
| 20 | `ALG2-COMBINE-LIKE-TERMS` *(downstream, stub)* | `ALG1-COEFF-CONST-ID` | 30% | Combining requires reading off each term's coefficient before adding. |
| 21 | `ALG2-DISTRIB-PROP` *(downstream, stub)* | `ALG1-EVAL-MULTIOP` | 25% | Distributing and then evaluating re-exercises order-of-operations judgment. |
| 22 | `ALG2-SOLVE-1STEP-ADDSUB` *(downstream, stub)* | `ALG1-EVAL-1OP` | 25% | Checking a candidate solution by substitution is literally an `ALG1-EVAL-1OP` item. |
| 23 | `ALG2-SOLVE-1STEP-ADDSUB` *(downstream, stub)* | `ALG1-EXPR-VS-EQN` | 15% | Continual re-exposure to the "=" boundary that defines what's being solved. |
| 24 | `ALG2-WRITE-EXPR-CONTEXT` *(downstream, stub)* | `ALG1-TRANS-MULTISTEP` | 40% | Context/word-problem modeling is an extended multi-step translation. |

**Scheduling rule of thumb applied here:** when a downstream item is answered correctly, credited upstream KPs
have their forgetting-curve clock reset by the listed fraction (i.e., a 50% credit event is worth half as much
review-interval extension as a direct correct answer on the upstream KP itself). Credit only applies on a
*correct* downstream response — an incorrect downstream response does not penalize the upstream KP's own
tracked state, since the failure may be localized to the downstream-only part of the skill.

---

## 6. Upstream and Downstream Stubs

### 6.1 Upstream prerequisite stubs (pre-algebra arithmetic — real DAG roots)

These are not detailed in this document (they belong to the arithmetic/pre-algebra slice) but are referenced
above as explicit prerequisite edges so this slice's roots are real arithmetic skills, not floating nodes.

| ID | Title |
|---|---|
| `PRE-ARITH-OOO` | Apply order of operations (PEMDAS/GEMS) to evaluate a numeric expression with no variables |
| `PRE-ARITH-INT-ADDSUB` | Add and subtract signed integers fluently |
| `PRE-ARITH-INT-MULDIV` | Multiply and divide signed integers fluently |
| `PRE-ARITH-EXPONENT` | Evaluate whole-number exponents of an integer base (e.g., $3^2$, $(-2)^3$) |
| `PRE-ARITH-FRACDEC` | Add, subtract, multiply, and divide fractions and decimals fluently |

### 6.2 Downstream unlock stubs (next cluster: "Combining, Distributing, and Solving")

Not detailed here — listed to show this slice's forward direction and what it unlocks once mastered.

| ID | Title |
|---|---|
| `ALG2-COMBINE-LIKE-TERMS` | Combine like terms in an expression |
| `ALG2-DISTRIB-PROP` | Apply the distributive property to expand $a(b+c)$-form expressions |
| `ALG2-EVAL-EXPONENTS` | Evaluate algebraic expressions involving integer exponents |
| `ALG2-INEQ-VS-EQN` | Distinguish an inequality from an equation and an expression |
| `ALG2-WRITE-EXPR-CONTEXT` | Write an algebraic expression to model a multi-sentence real-world context |
| `ALG2-SOLVE-1STEP-ADDSUB` | Solve a one-step equation using the addition/subtraction inverse property |
| `ALG2-SOLVE-1STEP-MULDIV` | Solve a one-step equation using the multiplication/division inverse property |
| `ALG2-SOLVE-2STEP` | Solve a two-step linear equation |

---

*End of slice. Full-course graph construction should continue this pattern outward from `ALG2-*` in both
directions: backfill `PRE-*` stubs into their own fully-specified arithmetic slice, and expand `ALG2-*` stubs
into the next lesson's fully-specified KPs, preserving every edge listed here.*
