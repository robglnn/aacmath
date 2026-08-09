// Walks the player from spawn, through the opened District Gate, across the causeway and deep
// into the first hub district — sampling every frame — and asserts they are never airborne for
// more than a stride and never respawned. Also captures the composition shots.
//
// Usage: node scratch/district_walk.mjs [outDir]
import { spawn } from "node:child_process";
import { chromium } from "playwright";
import path from "node:path";
import fs from "node:fs";

const outDir = process.argv[2] || path.resolve(import.meta.dirname, "../../scratch_shots");
fs.mkdirSync(outDir, { recursive: true });
const port = 4611;

function killTree(pid) {
  if (!pid) return;
  spawn("taskkill", ["/pid", String(pid), "/t", "/f"], { stdio: "ignore", shell: true });
}
function waitForServer(url, timeoutMs) {
  const start = Date.now();
  return new Promise((resolve, reject) => {
    const tryOnce = async () => {
      try {
        if ((await fetch(url)).ok) return resolve();
      } catch {}
      if (Date.now() - start > timeoutMs) return reject(new Error("no server"));
      setTimeout(tryOnce, 250);
    };
    tryOnce();
  });
}

const server = spawn("npx", ["vite", "--port", String(port), "--strictPort"], {
  cwd: path.resolve(import.meta.dirname, ".."),
  stdio: "pipe",
  shell: true,
});
server.stderr.on("data", (d) => process.stderr.write(`[vite] ${d}`));

const out = { errors: [], legs: [] };
try {
  await waitForServer(`http://localhost:${port}/`, 25000);
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1760, height: 990 } });
  page.on("console", (m) => { if (m.type() === "error") out.errors.push(m.text()); });
  page.on("pageerror", (e) => out.errors.push(String(e)));
  await page.goto(`http://localhost:${port}/`, { waitUntil: "load" });
  await page.waitForTimeout(4000);

  await page.evaluate(() => window.__axiomDebug.districtGate.open({ instant: true }));

  const aim = (tx, tz) =>
    page.evaluate(
      ([x, z]) => {
        const p = window.__axiomDebug.player;
        p.yaw = Math.atan2(x - p.position.x, z - p.position.z);
      },
      [tx, tz]
    );

  // Hold a key for N GAME frames, sampling the player every frame.
  const walk = async (key, frames) =>
    page.evaluate(
      ([k, n]) =>
        new Promise((res) => {
          const d = window.__axiomDebug;
          const samples = [];
          let seen = 0;
          let airborne = 0;
          let maxAir = 0;
          let minY = Infinity;
          let respawns = 0;
          let prev = d.player.position.clone();
          const deadline = performance.now() + 180000;
          const tick = () => {
            const p = d.player.position;
            minY = Math.min(minY, p.y);
            if (!d.player.grounded) {
              airborne++;
              maxAir = Math.max(maxAir, airborne);
            } else airborne = 0;
            // a respawn is a teleport back to spawn: a single-frame jump of many units
            if (prev.distanceTo(p) > 5) respawns++;
            prev = p.clone();
            if (seen % 10 === 0)
              samples.push([+Math.hypot(p.x, p.z).toFixed(1), +p.y.toFixed(2), d.player.grounded ? 1 : 0]);
            if (++seen >= n || performance.now() > deadline) {
              const q = d.player.position;
              return res({
                frames: seen,
                minY: +minY.toFixed(2),
                maxAirborneFrames: maxAir,
                respawns,
                end: { x: +q.x.toFixed(1), z: +q.z.toFixed(1), y: +q.y.toFixed(2), r: +Math.hypot(q.x, q.z).toFixed(1) },
                samples,
              });
            }
            requestAnimationFrame(tick);
          };
          document.dispatchEvent(new Event("x"));
          requestAnimationFrame(tick);
        }),
      [key, frames]
    );

  const shot = async (name) => {
    await page.evaluate(() => {
      const p = window.__axiomDebug?.player;
      for (let i = 0; i < 90; i++) p.updateCamera(1 / 30);
    });
    await page.screenshot({ path: path.join(outDir, name) });
  };

  const state = () =>
    page.evaluate(() => {
      const p = window.__axiomDebug.player.position;
      return { x: +p.x.toFixed(1), y: +p.y.toFixed(2), z: +p.z.toFixed(1), r: +Math.hypot(p.x, p.z).toFixed(1) };
    });

  // --- leg 1: spawn -> straight at the Gate, on foot, no teleport ---------------------------
  await aim(-18.03, -18.03);
  await page.keyboard.down("KeyW");
  out.legs.push({ leg: "spawn->gate", ...(await walk("KeyW", 150)) });
  await page.keyboard.up("KeyW");
  out.atGateApproach = await state();
  await shot("district_01_through_open_gate.png");

  // --- leg 2: through the Gate and out onto the causeway ------------------------------------
  await aim(-70.7, -70.7);
  await page.keyboard.down("KeyW");
  out.legs.push({ leg: "gate->span", ...(await walk("KeyW", 220)) });
  await page.keyboard.up("KeyW");
  out.onSpan = await state();
  await shot("district_02_span_over_cloud.png");

  // --- leg 3: across the span onto the district deck ----------------------------------------
  await aim(-70.7, -70.7);
  await page.keyboard.down("KeyW");
  out.legs.push({ leg: "span->deck", ...(await walk("KeyW", 220)) });
  await page.keyboard.up("KeyW");
  out.onDeck = await state();
  await shot("district_03_arrival.png");

  // --- leg 4: across the deck to the outbound Ring gate -------------------------------------
  await aim(-70.7, -70.7);
  await page.keyboard.down("KeyW");
  out.legs.push({ leg: "deck->outbound", ...(await walk("KeyW", 200)) });
  await page.keyboard.up("KeyW");
  out.atOutbound = await state();
  await shot("district_04_outbound_gate.png");

  // --- leg 5: lateral sweep across the deck, to hit seams the axis walk misses ---------------
  await aim(-20, -95);
  await page.keyboard.down("KeyW");
  out.legs.push({ leg: "deck lateral A", ...(await walk("KeyW", 150)) });
  await page.keyboard.up("KeyW");
  await shot("district_05_forge.png");
  await aim(-95, -20);
  await page.keyboard.down("KeyW");
  out.legs.push({ leg: "deck lateral B", ...(await walk("KeyW", 200)) });
  await page.keyboard.up("KeyW");
  out.afterLateral = await state();

  // --- leg 6: walk back toward the hub, proving the return trip too --------------------------
  await aim(0, 0);
  await page.keyboard.down("KeyW");
  out.legs.push({ leg: "return to hub", ...(await walk("KeyW", 420)) });
  await page.keyboard.up("KeyW");
  out.afterReturn = await state();
  await shot("district_06_looking_back.png");

  out.colliders = await page.evaluate(() => window.__axiomDebug.world.colliders.length);
  await browser.close();
} finally {
  killTree(server.pid);
}

const fell = out.legs.filter((l) => l.respawns > 0 || l.maxAirborneFrames > 18 || l.minY < 0.6);
out.verdict = { fell: fell.map((f) => f.leg), pass: fell.length === 0 && out.errors.length === 0 };
console.log(JSON.stringify(out, null, 1));
if (!out.verdict.pass) process.exitCode = 1;
