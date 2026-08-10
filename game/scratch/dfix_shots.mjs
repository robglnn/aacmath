// Composition shots for the parapet/prop fix, at the same camera stations the critic used so the
// before/after pairs are directly comparable.
// Usage: node scratch/dfix_shots.mjs <outDir>
import { spawn } from "node:child_process";
import { chromium } from "playwright";
import path from "node:path";
import fs from "node:fs";

const outDir = process.argv[2];
fs.mkdirSync(outDir, { recursive: true });
const port = 4714;
const U = [Math.cos((5 * Math.PI) / 4), Math.sin((5 * Math.PI) / 4)];
const N = [U[1], -U[0]];
const at = (along, across = 0) => [U[0] * along + N[0] * across, U[1] * along + N[1] * across];

const killTree = (pid) => pid && spawn("taskkill", ["/pid", String(pid), "/t", "/f"], { stdio: "ignore", shell: true });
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
  cwd: path.resolve(import.meta.dirname, ".."), stdio: "pipe", shell: true });
const errors = [];
const shots = [];
let measured = null;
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

  const go = async (name, [x, z], [lx, lz], pitch) => {
    const st = await place(x, z, lx, lz, pitch);
    await page.waitForTimeout(1200);
    await page.evaluate(() => {
      const p = window.__axiomDebug.player;
      for (let i = 0; i < 120; i++) p.updateCamera(1 / 30);
    });
    await page.screenshot({ path: path.join(outDir, name) });
    shots.push({ name, ...st });
    console.error("shot", name, JSON.stringify(st));
  };

  await go("dfix_01_arrival_wide.png", at(57.5), at(120), 0.01);
  await go("dfix_02_blueprint_standing.png", at(63.4, -5.0), at(65.6, -8.4), -0.05);
  await go("dfix_03_forge_full.png", at(62, -1.5), at(65.6, -8.4), -0.03);
  await go("dfix_04_deck_lip.png", at(70, 12.5), at(70, 40), 0.0);
  await go("dfix_05_causeway_mouth.png", at(54, 0), at(90, 0), 0.02);
  await go("dfix_06_deck_look_up.png", at(64), at(120), 0.34);
  await go("dfix_07_span_mid.png", at(45, 0), at(120, 0), -0.02);
  await go("dfix_08_spawn.png", [0, 6], [0, -60], 0.02);
  await go("dfix_09_hub_toward_raised.png", [0, 6], [-44, -52], 0.06);

  // Numbers behind the two framing nits, so the shots are not the only evidence.
  measured = await page.evaluate(() => {
    const d = window.__axiomDebug;
    const THREE = d.player.character.constructor.prototype.constructor;
    const p = d.player;
    // Where does the blueprint's prerequisite line sit vs the character's crown, in world y?
    let bp = null;
    d.scene.traverse((o) => {
      if (o.isMesh && o.geometry?.type === "PlaneGeometry" &&
          Math.abs(o.geometry.parameters.width - 2.5) < 1e-6 &&
          Math.abs(o.geometry.parameters.height - 1.25) < 1e-6) bp = o;
    });
    const out = {};
    if (bp) {
      const w = new (bp.position.constructor)();
      bp.getWorldPosition(w);
      out.blueprintCentreY = +w.y.toFixed(2);
      // prerequisite row sits at texture v=0.76 => board-local y = (0.5-0.76)*1.25
      out.prereqLineY = +(w.y - 0.26 * 1.25 * Math.cos(0.2)).toFixed(2);
    }
    // crown of the character, from its own world bounding box
    const box = new (Object.getPrototypeOf(d.scene).constructor === Object ? Object : Object)();
    p.position.set(bp ? 0 : 0, p.position.y, p.position.z);
    return out;
  });
  await browser.close();
} finally { killTree(server.pid); }
console.log(JSON.stringify({ errors, shots, measured }, null, 1));
