// Connects the 3D hub to the published Lesson 1 player.
//
// WHAT THIS FILE DOES *NOT* DO: render the lesson. The lesson renderer — the 10-phase sequence,
// KaTeX, per-item feedback, distractor matching, the per-KP mastery tally — is docs/js/player.js,
// which passed its own critic gauntlet. Re-implementing any of it here would risk regressing
// pedagogy that has already been signed off, so this file embeds that exact page in an iframe
// (docs/index.html?embed=1) and talks to it over postMessage. The language selector the player
// already ships is the language selector the player gets in-game; there is one lesson renderer in
// this repo and this is not it.
//
// Spec: design/in-world-integration.md §2 (trigger), §3 (clean chrome while teaching), §4 (unlock
// consequences), §5 (a failed run simply leaves the Gate sealed — no scolding, no escalation).
import { lessonUrl } from "./lessonSource.js";

const LOCALES = ["en", "es", "pl"];
const PROGRESS_KEY = "axiom.world.lesson1.v1";
const LOCALE_KEY = "axiom-locale"; // the same key docs/js/player.js already uses

// UI chrome only — prompts and button labels for the game shell around the terminal. Deliberately
// NOT lesson content: every instructional string, the gate readout and the mentor's line all come
// out of the locale JSON at runtime.
const UI = {
  en: {
    prompt: "Press <b>E</b> — Axion Terminal",
    close: "Close · Esc",
    terminalTitle: "Axion Terminal · Lumen House",
    mentorWho: "Lumen mentor",
    sealed: "District Gate · sealed",
    opened: "District Gate · passage open",
    gateOpen: "The District Gate dissolves. Passage is open.",
    gateHeld: "gates cleared",
    lang: "Language",
  },
  es: {
    prompt: "Pulsa <b>E</b> — Terminal Axion",
    close: "Cerrar · Esc",
    terminalTitle: "Terminal Axion · Casa Lumen",
    mentorWho: "Mentor de Lumen",
    sealed: "Puerta del Distrito · sellada",
    opened: "Puerta del Distrito · paso abierto",
    gateOpen: "La Puerta del Distrito se disuelve. El paso está abierto.",
    gateHeld: "criterios superados",
    lang: "Idioma",
  },
  pl: {
    prompt: "Naciśnij <b>E</b> — Terminal Axion",
    close: "Zamknij · Esc",
    terminalTitle: "Terminal Axion · Dom Lumen",
    mentorWho: "Mentor z Lumen",
    sealed: "Brama Dystryktu · zamknięta",
    opened: "Brama Dystryktu · przejście otwarte",
    gateOpen: "Brama Dystryktu rozpływa się. Przejście jest otwarte.",
    gateHeld: "zaliczone progi",
    lang: "Język",
  },
};

const CSS = `
.ax-lt-prompt, .ax-lt-mentor {
  position: fixed; left: 50%; transform: translateX(-50%);
  font-family: "Segoe UI", system-ui, sans-serif;
  background: var(--panel-bg, rgba(8,14,26,0.55));
  border: 1px solid var(--panel-border, rgba(120,190,255,0.28));
  backdrop-filter: blur(6px);
  color: var(--text-bright, #eaf6ff);
  z-index: 40; pointer-events: none;
  opacity: 0; transition: opacity 0.22s ease, transform 0.22s ease;
}
.ax-lt-prompt {
  bottom: 104px; padding: 7px 18px; border-radius: 999px;
  font-size: 12px; letter-spacing: 0.14em; text-transform: uppercase;
  box-shadow: 0 0 18px rgba(0,0,0,0.28);
}
.ax-lt-prompt b { color: var(--accent, #6ce0ff); font-weight: 700; }
.ax-lt-prompt.show, .ax-lt-mentor.show { opacity: 1; }
.ax-lt-mentor {
  bottom: 148px; max-width: min(720px, 78vw); padding: 13px 20px 15px;
  border-radius: 8px; font-size: 14px; line-height: 1.5;
  clip-path: polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 0 100%);
  box-shadow: 0 0 26px rgba(0,0,0,0.35);
}
.ax-lt-mentor .who {
  display: block; margin-bottom: 6px;
  font-size: 10px; letter-spacing: 0.18em; text-transform: uppercase;
  color: var(--accent, #6ce0ff);
}
.ax-lt-mentor .line { color: #dceaf6; }

.ax-lt-overlay {
  position: fixed; inset: 0; z-index: 60; display: none;
  background: radial-gradient(ellipse at 50% 40%, rgba(6,12,24,0.86), rgba(2,5,11,0.95));
  font-family: "Segoe UI", system-ui, sans-serif;
}
.ax-lt-overlay.open { display: flex; align-items: center; justify-content: center; }
.ax-lt-frame {
  position: relative; width: min(1180px, 94vw); height: min(860px, 92vh);
  display: flex; flex-direction: column;
  background: rgba(6,11,21,0.96);
  border: 1px solid var(--panel-border, rgba(120,190,255,0.28));
  border-radius: 10px; overflow: hidden;
  box-shadow: 0 0 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(108,224,255,0.08);
}
.ax-lt-bar {
  flex: 0 0 auto; display: flex; align-items: center; gap: 10px;
  padding: 9px 14px; border-bottom: 1px solid var(--panel-border, rgba(120,190,255,0.28));
  background: rgba(9,16,30,0.9);
}
.ax-lt-bar .crest {
  width: 13px; height: 13px; flex: 0 0 auto;
  background: linear-gradient(135deg, var(--accent, #6ce0ff), #2f7ea3);
  clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
  box-shadow: 0 0 8px var(--accent-glow, rgba(108,224,255,0.55));
}
.ax-lt-bar .t {
  flex: 1; font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase;
  color: var(--text-bright, #eaf6ff);
}
.ax-lt-bar .state { font-size: 10px; letter-spacing: 0.1em; color: var(--text-dim, #7fa2c2); }
.ax-lt-bar button {
  cursor: pointer; font: inherit; font-size: 11px; letter-spacing: 0.1em;
  padding: 5px 12px; border-radius: 4px;
  color: var(--text-bright, #eaf6ff);
  background: rgba(20,34,54,0.9);
  border: 1px solid var(--panel-border, rgba(120,190,255,0.28));
}
.ax-lt-bar button:hover { border-color: var(--accent, #6ce0ff); }
.ax-lt-overlay iframe { flex: 1 1 auto; width: 100%; border: 0; background: #0a1018; }
.ax-lt-toast {
  position: fixed; top: 84px; left: 50%; transform: translateX(-50%);
  z-index: 55; pointer-events: none; opacity: 0; transition: opacity 0.3s ease;
  font-family: "Segoe UI", system-ui, sans-serif; font-size: 13px; letter-spacing: 0.06em;
  padding: 10px 22px; border-radius: 6px; color: #eafff6;
  background: rgba(8,26,22,0.82); border: 1px solid rgba(126,240,200,0.5);
  box-shadow: 0 0 26px rgba(126,240,200,0.18);
}
.ax-lt-toast.show { opacity: 1; }
`;

function readProgress() {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeProgress(v) {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(v));
  } catch {
    /* private mode / quota — the gate simply won't persist, which is not fatal */
  }
}

// The gate readout string is authored per-locale INSIDE `worldIntegration.entryBeat.trigger`,
// quoted: "...gate readout displays 'UNPROVEN PASSAGE -- THE LATTICE IS NOT CONVINCED.'".
// Pulling it out of there rather than hardcoding it is what makes the readout localise for free
// and keeps the display string identical to the approved source in all three languages.
function sealedReadout(lesson) {
  const trigger = lesson?.worldIntegration?.entryBeat?.trigger || "";
  const quoted = trigger.match(/'([^']+)'/);
  const text = (quoted ? quoted[1] : trigger).trim();
  const parts = text.split(/\s*--\s*/);
  return [parts[0] || text, parts.slice(1).join(" — ") || ""];
}

// Likewise the open state, derived from the approved Gate Warden closing line
// (exitBeat.gateWardenClosingLine) rather than from new copy: its first two sentences are
// "Certification accepted." / "Passage granted." and their translated equivalents.
function openReadout(lesson) {
  const raw = (lesson?.worldIntegration?.exitBeat?.gateWardenClosingLine || "").replace(/^["']|["']$/g, "");
  const sentences = raw.split(/(?<=\.)\s+/).filter(Boolean);
  const up = (s) => (s || "").replace(/\.$/, "").toUpperCase();
  return [up(sentences[0]), up(sentences[1])];
}

export class LessonTerminal {
  constructor({ gate, input, onUnlock }) {
    this.gate = gate;
    this.input = input;
    this.onUnlock = onUnlock || (() => {});
    this.locale = LOCALES.includes(localStorage.getItem(LOCALE_KEY)) ? localStorage.getItem(LOCALE_KEY) : "en";
    this.lesson = null;
    this.open = false;
    this.inRange = false;
    this.iframeLoaded = false;
    this.gateState = readProgress() || { gatePassed: false, passedCount: 0, total: 0 };

    this.buildDom();

    // Restore an already-cleared gate before the first frame, with no dissolve animation: the
    // player finished this lesson in an earlier session, so replaying the ceremony would be a lie.
    if (this.gateState.gatePassed) {
      this.gate.open({ instant: true });
      this.onUnlock({ restored: true, ...this.gateState });
    }

    this.loadLesson(this.locale);

    window.addEventListener("message", (e) => this.onMessage(e));
    window.addEventListener("keydown", (e) => {
      if (this.open && e.key === "Escape") {
        e.preventDefault();
        this.close();
      }
    });
  }

  get ui() {
    return UI[this.locale] || UI.en;
  }

  buildDom() {
    const style = document.createElement("style");
    style.textContent = CSS;
    document.head.appendChild(style);

    // Everything below is NEW DOM appended to <body>, deliberately outside #hud: the telemetry
    // panel, compass and hotbar in game/index.html are not touched, restyled or reparented.
    this.promptEl = document.createElement("div");
    this.promptEl.className = "ax-lt-prompt";
    document.body.appendChild(this.promptEl);

    this.mentorEl = document.createElement("div");
    this.mentorEl.className = "ax-lt-mentor";
    document.body.appendChild(this.mentorEl);

    this.toastEl = document.createElement("div");
    this.toastEl.className = "ax-lt-toast";
    document.body.appendChild(this.toastEl);

    this.overlayEl = document.createElement("div");
    this.overlayEl.className = "ax-lt-overlay";
    this.overlayEl.innerHTML = `
      <div class="ax-lt-frame">
        <div class="ax-lt-bar">
          <span class="crest"></span>
          <span class="t"></span>
          <span class="state"></span>
          <button type="button" data-act="close"></button>
        </div>
        <iframe title="Axiom Rising — Lesson 1" allow="clipboard-write"></iframe>
      </div>`;
    document.body.appendChild(this.overlayEl);
    this.iframe = this.overlayEl.querySelector("iframe");
    this.titleEl = this.overlayEl.querySelector(".ax-lt-bar .t");
    this.stateEl = this.overlayEl.querySelector(".ax-lt-bar .state");
    this.closeBtn = this.overlayEl.querySelector('[data-act="close"]');
    this.closeBtn.addEventListener("click", () => this.close());
    this.syncChrome();
  }

  syncChrome() {
    const ui = this.ui;
    this.promptEl.innerHTML = ui.prompt;
    this.closeBtn.textContent = ui.close;
    this.titleEl.textContent = ui.terminalTitle;
    this.stateEl.textContent = this.gate.sealed ? ui.sealed : ui.opened;
  }

  async loadLesson(locale) {
    try {
      const res = await fetch(lessonUrl(`data/${locale}.json`));
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      this.lesson = await res.json();
    } catch (err) {
      // A missing lesson file must not take the world down: the gate simply keeps its neutral
      // readout and the terminal still opens (the iframe fetches its own copy independently).
      console.warn("[LessonTerminal] lesson strings unavailable:", err.message);
      return;
    }
    this.applyWorldStrings();
  }

  applyWorldStrings() {
    if (!this.lesson) return;
    const open = !this.gate.sealed;
    const [l1, l2] = open ? openReadout(this.lesson) : sealedReadout(this.lesson);
    this.gate.setReadout(l1, l2, open);
    this.gate.setTerminalScreen(this.lesson.title, this.ui.prompt.replace(/<[^>]+>/g, ""));
    this.syncChrome();
  }

  mentorLine() {
    const raw = this.lesson?.worldIntegration?.entryBeat?.mentorLine || "";
    return raw.replace(/^["']|["']$/g, "");
  }

  update(playerPos) {
    const d = playerPos.distanceTo(this.gate.terminalPosition);
    const near = d < 5.5;
    if (near !== this.inRange) {
      this.inRange = near;
      this.promptEl.classList.toggle("show", near && !this.open);
      // The entry beat replays on every approach while the Gate is still sealed — it is the
      // mentor telling you what the Gate wants, and a player who wandered off and came back needs
      // it again. Once the Gate is open it has nothing left to say, so it stops.
      if (near && !this.open && this.gate.sealed) this.showMentorLine();
      if (!near) this.hideMentorLine();
    }
    if (this.inRange && !this.open && this.input.wasPressed("KeyE")) this.openTerminal();
  }

  showMentorLine() {
    const line = this.mentorLine();
    if (!line) return;
    this.mentorEl.innerHTML = `<span class="who"></span><span class="line"></span>`;
    this.mentorEl.querySelector(".who").textContent = this.ui.mentorWho;
    this.mentorEl.querySelector(".line").textContent = line;
    this.mentorEl.classList.add("show");
    clearTimeout(this.mentorTimer);
    this.mentorTimer = setTimeout(() => this.hideMentorLine(), 16000);
  }

  hideMentorLine() {
    this.mentorEl.classList.remove("show");
  }

  openTerminal() {
    if (!this.iframeLoaded) {
      // embed=1 puts the published player into its in-terminal presentation (see docs/js/player.js
      // and the .embed rules in docs/css/player.css); locale seeds it with whatever language the
      // world is currently speaking, after which the player's own selector owns the choice.
      this.iframe.src = `${lessonUrl("index.html")}?embed=1&locale=${encodeURIComponent(this.locale)}`;
      this.iframeLoaded = true;
    }
    this.open = true;
    this.overlayEl.classList.add("open");
    this.promptEl.classList.remove("show");
    this.hideMentorLine();
    // Hand the keyboard to the lesson and stop the character dead. Without this, typing an answer
    // that contains "w" or "d" would also walk the player away from the terminal.
    this.input.setBlocked(true);
    if (document.pointerLockElement) document.exitPointerLock();
    setTimeout(() => this.iframe.focus(), 40);
  }

  close() {
    this.open = false;
    this.overlayEl.classList.remove("open");
    this.input.setBlocked(false);
    this.promptEl.classList.toggle("show", this.inRange);
  }

  onMessage(e) {
    // Same-origin only: the lesson player is served from the same site as the game.
    if (e.origin !== window.location.origin) return;
    const msg = e.data;
    if (!msg || typeof msg !== "object" || typeof msg.type !== "string") return;
    if (!msg.type.startsWith("axiom-lesson-")) return;

    switch (msg.type) {
      case "axiom-lesson-ready":
      case "axiom-lesson-locale":
        this.setLocale(msg.locale);
        break;
      case "axiom-lesson-close":
        this.close();
        break;
      case "axiom-lesson-progress":
        this.stateEl.textContent = `${this.ui[this.gate.sealed ? "sealed" : "opened"]} · ${msg.passedCount}/${msg.total} ${this.ui.gateHeld}`;
        break;
      case "axiom-lesson-complete":
        this.onLessonComplete(msg);
        break;
      default:
        break;
    }
  }

  setLocale(locale) {
    if (!LOCALES.includes(locale) || locale === this.locale) return;
    this.locale = locale;
    localStorage.setItem(LOCALE_KEY, locale);
    this.loadLesson(locale);
  }

  onLessonComplete(msg) {
    const record = {
      gatePassed: !!msg.gatePassed,
      passedCount: msg.passedCount ?? 0,
      total: msg.total ?? 0,
      locale: msg.locale || this.locale,
      at: new Date().toISOString(),
    };
    // §5: a run that misses the bar simply leaves the Gate sealed. No escalation, no scolding —
    // and, critically, no un-mastering: a previously passed gate is never revoked by a later run.
    if (!record.gatePassed && this.gateState.gatePassed) return;
    this.gateState = record;
    writeProgress(record);
    if (!record.gatePassed) {
      this.syncChrome();
      return;
    }
    if (this.gate.sealed) this.gate.open();
    this.applyWorldStrings();
    this.showToast(this.ui.gateOpen);
    this.onUnlock({ restored: false, ...record });
  }

  showToast(text) {
    this.toastEl.textContent = text;
    this.toastEl.classList.add("show");
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toastEl.classList.remove("show"), 7000);
  }
}
