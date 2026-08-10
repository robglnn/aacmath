// Independent-critic composition shots. Full frame, 1760x990, no crops.
// Usage: node scratch/dcritic_shots.mjs <outDir>
import { spawn } from "node:child_process";
import { chromium } from "playwright";
import path from "node:path";
import fs from "node:fs";

const outDir = process.argv[2];
fs.mkdirSync(outDir, { recursive: true });
const port = 4712;
const U = [Math.cos((5 * Math.PI) / 4), Math.sin((5 * Math.PI) / 4)];
const N = [U[1], -U[0]];
const at = (along, across = 0) => [U[0] * along + N[0] * across, U[1] * along + N[1] * across];

function killTree(pid) {
  if (pid) spawn("taskkill", ["/pid", String(pid), "/t", "/f"], { stdio: "ignore", shell: true });
}
function waitForServer(url, t) {
  const s = Date.now();
  return new Promise((res, rej) => {
    const go = async () => {
      try { if ((await fetch(url)).ok) return res(); } catch {}
      if (Date.now() - s > t) return rej(new Error("no server"));
      setTimeout(go, 250);
    };
    go();
  });
}

const server = spawn("npx", ["vite", "--port", String(port), "--strictPort"], {
  cwd: path.resolve(import.meta.dirname, ".."),
  stdio: "pipe",
  shell: true,
});
const errors = [];
try {
  await waitForServer(`http://localhost:${port}/`, 30000);
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1760, height: 990 } });
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.goto(`http://localhost:${port}/`, { waitUntil: "load" });
  await page.waitForTimeout(5000);

  const place = async (x, z, lookX, lookZ, pitch = 0) =>
    page.evaluate(
      ([px, pz, lx, lz, pt]) => {
        const d = window.__axiomDebug;
        d.districtGate.open({ instant: true });
        if (d.buildSystem.ghost.parent) d.buildSystem.ghost.parent.remove(d.buildSystem.ghost);
        const p = d.player;
        p.position.set(px, 6.0, pz);
        p.velocity.set(0, 0, 0);
        p.yaw = Math.atan2(lx - px, lz - pz);
        p.pitch = pt;
        for (let i = 0; i < 60; i++) p.update(1 / 60);
        for (let i = 0; i < 120; i++) p.updateCamera(1 / 30);
        return { y: +p.position.y.toFixed(2), grounded: p.grounded };
      },
      [x, z, lookX, lookZ, pitch]
    );

  const shots = [];
  const go = async (name, [x, z], [lx, lz], pitch) => {
    const st = await place(x, z, lx, lz, pitch);
    await page.waitForTimeout(1200);
    await page.evaluate(() => {
      const p = window.__axiomDebug.player;
      for (let i = 0; i < 120; i++) p.updateCamera(1 / 30);
    });
    await page.screenshot({ path: path.join(outDir, name) });
    shots.push({ name, x: +x.toFixed(1), z: +z.toFixed(1), ...st });
    console.error("shot", name, JSON.stringify(st));
  };

  // A. default spawn framing — did raising two islands move the tuned hub composition?
  await go("dcritic_00_spawn.png", [0, 6], [0, -60], 0.02);
  // B. the hub composition toward the two raised islands (bearings -36 and -50)
  await go("dcritic_01_hub_toward_raised.png", [0, 6], [-44, -52], 0.06);
  // C. arrival on the deck, looking at the whole district
  await go("dcritic_02_arrival_wide.png", at(57.5), at(120), 0.01);
  // D. deck centre, looking at the outbound gate (is it an empty deck with props?)
  await go("dcritic_03_court_to_outbound.png", at(66), at(120), 0.04);
  // E. deck centre looking back at the causeway/Meridian
  await go("dcritic_04_deck_looking_back.png", at(74), at(0, 0), 0.03);
  // F. straight at the Forge, standing where a player walks in
  await go("dcritic_05_forge_full.png", at(62, -1.5), at(65.6, -8.4), -0.03);
  // G. is the blueprint board legible from a normal standing distance (not a crop)?
  await go("dcritic_06_blueprint_standing.png", at(63.4, -5.0), at(65.6, -8.4), -0.05);
  // H. look up: the two raised islands now hang over the deck. Ceiling or sky?
  await go("dcritic_07_deck_look_up.png", at(64), at(120), 0.34);
  // I. parapet-edge view: what does the drop look like from the deck lip
  await go("dcritic_08_deck_lip.png", at(70, 12.5), at(70, 40), 0.0);
  // J. underside read from the span
  await go("dcritic_09_span_mid.png", at(45, 0), at(120, 0), -0.02);
  await browser.close();
} finally {
  killTree(server.pid);
}
console.log(JSON.stringify({ errors, shots }, null, 1));
