// Composition shots for the first hub district. Places the player at named vantage points with
// the Gate already open and the build ghost suppressed, settles the follow camera, and captures.
// Usage: node scratch/district_shots.mjs <outDir>
import { spawn } from "node:child_process";
import { chromium } from "playwright";
import path from "node:path";
import fs from "node:fs";

const outDir = process.argv[2] || path.resolve(import.meta.dirname, "../../scratch_shots");
fs.mkdirSync(outDir, { recursive: true });
const port = 4655;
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
  await waitForServer(`http://localhost:${port}/`, 25000);
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1760, height: 990 } });
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.goto(`http://localhost:${port}/`, { waitUntil: "load" });
  await page.waitForTimeout(4500);

  const place = async (x, z, lookX, lookZ, pitch = 0) =>
    page.evaluate(
      ([px, pz, lx, lz, pt]) => {
        const d = window.__axiomDebug;
        d.districtGate.open({ instant: true });
        // Detach the build-placement ghost rather than hiding it: main.js's loop re-shows it
        // every frame, and freezing the property just throws once per frame instead.
        if (d.buildSystem.ghost.parent) d.buildSystem.ghost.parent.remove(d.buildSystem.ghost);
        const p = d.player;
        p.position.set(px, 3.0, pz);
        p.velocity.set(0, 0, 0);
        p.yaw = Math.atan2(lx - px, lz - pz);
        p.pitch = pt;
        for (let i = 0; i < 40; i++) p.update(1 / 60);
        for (let i = 0; i < 90; i++) p.updateCamera(1 / 30);
        return { y: +p.position.y.toFixed(2), grounded: p.grounded };
      },
      [x, z, lookX, lookZ, pitch]
    );

  const shots = [];
  const go = async (name, [x, z], [lx, lz], pitch) => {
    const st = await place(x, z, lx, lz, pitch);
    await page.waitForTimeout(900);
    await page.evaluate(() => {
      const p = window.__axiomDebug.player;
      for (let i = 0; i < 90; i++) p.updateCamera(1 / 30);
    });
    await page.screenshot({ path: path.join(outDir, name) });
    shots.push({ name, x: +x.toFixed(1), z: +z.toFixed(1), ...st });
  };

  // The payoff view: standing on the plaza where the mentor's terminal is, looking down the
  // walkway through the now-open Gate at what the seal was hiding.
  await go("district_10_from_plaza.png", at(14), at(120), -0.02);
  // Immediately through the Gate, on the head of the causeway.
  await go("district_11_through_gate.png", at(28.5), at(120), -0.02);
  // Mid-span, over open air.
  await go("district_12_span.png", at(46), at(120), 0);
  // Arrival: stepping off the span onto the deck.
  await go("district_13_arrival.png", at(58.5), at(120), 0);
  // Inside: the Forge station and its greyed Tier-2 blueprint board.
  await go("district_14_forge.png", at(63.5, -3.6), at(66.5, -9.2), -0.05);
  // Close on the blueprint board itself (world.md §4's "greyed-out preview of the Tier-2
  // Certified Panel blueprint with its literal prerequisite named").
  await go("district_14b_blueprint.png", at(63.9, -4.6), at(65.07, -7.19), -0.06);
  // The outbound Ring gate from the court.
  await go("district_15_outbound.png", at(72), at(120), 0.08);
  // Looking back at Meridian from the district's far lip.
  await go("district_16_looking_back.png", at(78, 6), at(0, 0), 0.02);

  await browser.close();
} finally {
  killTree(server.pid);
}
console.log(JSON.stringify({ errors, shots: globalThis.__s || "ok" }, null, 1));
if (errors.length) {
  console.error("CONSOLE ERRORS:", errors);
  process.exitCode = 1;
}
