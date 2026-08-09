// Composition + interaction shots for the District Gate <-> Lesson 1 wiring, off the DEV server.
//
// Usage: node scratch/wire_shots.mjs <outDir>
//
// Teleports rather than walks: headless software GL runs at a few FPS, so scripted WASD covers a
// couple of metres per minute and the shots would all be of the same spot. Movement itself is
// verified separately (see verify_wire.mjs, which walks the last stretch under real physics).
import { spawn } from "node:child_process";
import { chromium } from "playwright";
import path from "node:path";
import fs from "node:fs";

const outDir = process.argv[2] || "scratch/shots";
fs.mkdirSync(outDir, { recursive: true });
const port = 4600 + Math.floor(Math.random() * 300);
const shot = (n) => path.join(outDir, n);

function killTree(pid) {
  if (pid) spawn("taskkill", ["/pid", String(pid), "/t", "/f"], { stdio: "ignore", shell: true });
}
function waitForServer(url, t) {
  const s = Date.now();
  return new Promise((res, rej) => {
    const go = async () => {
      try {
        if ((await fetch(url)).ok) return res();
      } catch {}
      if (Date.now() - s > t) return rej(new Error("no dev server"));
      setTimeout(go, 250);
    };
    go();
  });
}

async function place(page, x, z, lookX, lookZ) {
  await page.evaluate(
    ([px, pz, lx, lz]) => {
      const d = window.__axiomDebug;
      d.player.position.set(px, 2.0, pz);
      d.player.yaw = Math.atan2(lx - px, lz - pz);
      if (d.player.velocity) d.player.velocity.set(0, 0, 0);
      for (let i = 0; i < 120; i++) d.player.updateCamera(1 / 30);
    },
    [x, z, lookX, lookZ]
  );
  // a few real frames so world.update / lessonTerminal.update run at the new position
  await page.evaluate(
    () =>
      new Promise((r) => {
        let n = 0;
        const t = () => (++n >= 6 ? r() : requestAnimationFrame(t));
        requestAnimationFrame(t);
      })
  );
  await page.evaluate(() => {
    for (let i = 0; i < 120; i++) window.__axiomDebug.player.updateCamera(1 / 30);
  });
}

const server = spawn("npx", ["vite", "--port", String(port), "--strictPort"], {
  cwd: path.resolve(import.meta.dirname, ".."),
  stdio: "pipe",
  shell: true,
});
const errors = [];
try {
  await waitForServer(`http://localhost:${port}/`, 25000);
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1760, height: 990 } });
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.goto(`http://localhost:${port}/`, { waitUntil: "load" });
  await page.waitForTimeout(4000);

  const gate = await page.evaluate(() => {
    const g = window.__axiomDebug.districtGate;
    return { gate: g.gatePosition.toArray(), terminal: g.terminalPosition.toArray(), sealed: g.sealed };
  });
  console.log("gate anchors", JSON.stringify(gate));
  const [gx, , gz] = gate.gate;

  // 1. mid-approach along the processional walkway
  await place(page, -9.2, -9.2, gx, gz);
  await page.screenshot({ path: shot("wire_02_approach.png") });

  // 2. at the terminal: prompt + mentor line up, readout legible
  await place(page, -13.5, -13.5, gx, gz);
  await page.waitForTimeout(600);
  await page.screenshot({ path: shot("wire_03_at_gate.png") });

  const promptShown = await page.evaluate(() => ({
    prompt: document.querySelector(".ax-lt-prompt")?.classList.contains("show"),
    mentor: document.querySelector(".ax-lt-mentor")?.classList.contains("show"),
    mentorText: document.querySelector(".ax-lt-mentor .line")?.textContent?.slice(0, 60),
  }));
  console.log("prompt/mentor", JSON.stringify(promptShown));

  // 3. terminal open
  await page.keyboard.press("KeyE");
  await page.waitForTimeout(3500);
  await page.screenshot({ path: shot("wire_04_terminal_open.png") });

  const frame = page.frames().find((f) => f.url().includes("embed=1"));
  if (frame) {
    await frame.click("#start-btn").catch(() => {});
    await page.waitForTimeout(1200);
    await page.screenshot({ path: shot("wire_05_objective.png") });
    // jump to the first explicit_teach step so the shot shows rendered KaTeX
    await frame.click('[data-action="next-step"]').catch(() => {});
    await page.waitForTimeout(1500);
    await page.screenshot({ path: shot("wire_06_teach_katex_en.png") });
    for (const loc of ["es", "pl"]) {
      await frame.selectOption("#locale", loc);
      await page.waitForTimeout(1800);
      await frame.click('[data-action="next-step"]').catch(() => {});
      await page.waitForTimeout(1500);
      await page.screenshot({ path: shot(`wire_07_teach_katex_${loc}.png`) });
    }
    await frame.selectOption("#locale", "en");
    await page.waitForTimeout(1200);
  } else {
    console.log("!! no embedded lesson frame found");
  }

  // 4. gate open state (drive the world event directly; the full mastery run is verify_wire.mjs)
  await page.keyboard.press("Escape");
  await page.waitForTimeout(500);
  await page.evaluate(() => {
    const d = window.__axiomDebug;
    d.lessonTerminal.onLessonComplete({ gatePassed: true, passedCount: 17, total: 17, locale: "en" });
  });
  await page.waitForTimeout(1200);
  await page.evaluate(() => {
    for (let i = 0; i < 60; i++) window.__axiomDebug.districtGate.update(1 / 30, i / 30);
  });
  await place(page, -13.5, -13.5, gx, gz);
  await page.screenshot({ path: shot("wire_08_gate_open.png") });

  // same approach framing as wire_02, so the sealed/open readout pair is directly comparable
  await place(page, -9.2, -9.2, gx, gz);
  await page.screenshot({ path: shot("wire_08b_open_readout.png") });

  // 5. walk through the now-open threshold
  await place(page, -22.0, -22.0, -30, -30);
  await page.screenshot({ path: shot("wire_09_through_gate.png") });

  const after = await page.evaluate(() => ({
    sealed: window.__axiomDebug.districtGate.sealed,
    colliders: window.__axiomDebug.world.colliders.length,
    saved: localStorage.getItem("axiom.world.lesson1.v1"),
  }));
  console.log("after unlock", JSON.stringify(after));

  await browser.close();
} finally {
  killTree(server.pid);
}
console.log(errors.length ? `CONSOLE ERRORS:\n - ${errors.join("\n - ")}` : "no console errors");
if (errors.length) process.exitCode = 1;
