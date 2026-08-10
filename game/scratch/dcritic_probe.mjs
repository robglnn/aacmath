// ADVERSARIAL district probe (independent critic).
// Drives Player.update(1/60) directly in a tight loop instead of waiting on rAF, so a 200-frame
// sprint costs milliseconds rather than a minute of software-GL rendering. Physics is identical:
// main.js's loop does nothing to the player but call update(dt) with a dt clamped to 1/30.
//
// Usage: node scratch/dcritic_probe.mjs
import { spawn } from "node:child_process";
import { chromium } from "playwright";
import path from "node:path";

const port = 4633;
const killTree = (pid) => pid && spawn("taskkill", ["/pid", String(pid), "/t", "/f"], { stdio: "ignore", shell: true });
function waitForServer(url, timeoutMs) {
  const start = Date.now();
  return new Promise((resolve, reject) => {
    const tryOnce = async () => {
      try { if ((await fetch(url)).ok) return resolve(); } catch {}
      if (Date.now() - start > timeoutMs) return reject(new Error("no server"));
      setTimeout(tryOnce, 250);
    };
    tryOnce();
  });
}
const server = spawn("npx", ["vite", "--port", String(port), "--strictPort"], {
  cwd: path.resolve(import.meta.dirname, ".."), stdio: "pipe", shell: true,
});
server.stderr.on("data", (d) => process.stderr.write(`[vite] ${d}`));

const out = { errors: [] };
const stage = (n, v) => { out[n] = v; process.stderr.write(`\n== ${n} ==\n${JSON.stringify(v)}\n`); };

try {
  await waitForServer(`http://localhost:${port}/`, 30000);
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 640, height: 400 } });
  page.on("console", (m) => { if (m.type() === "error") out.errors.push(m.text()); });
  page.on("pageerror", (e) => out.errors.push(String(e)));
  await page.goto(`http://localhost:${port}/`, { waitUntil: "load" });
  await page.waitForTimeout(4000);
  await page.evaluate(() => window.__axiomDebug.districtGate.open({ instant: true }));

  await page.evaluate(() => {
    const d = window.__axiomDebug;
    const p = d.player;
    window.__h = {
      ground: (x, z) => p.groundHeightAt(x, z),
      place(x, y, z) { p.position.set(x, y, z); p.velocity.set(0, 0, 0); p.grounded = false; p.sliding = false; p.slideTimer = 0; },
      // keys: array of codes held every frame. jumpAt: frame index to inject a Space press.
      sim(keys, yaw, frames, jumpAt = -1) {
        p.yaw = yaw;
        const start = p.position.clone();
        let minY = Infinity, air = 0, maxAir = 0, respawn = 0, stuck = 0;
        let prev = p.position.clone();
        for (let n = 0; n < frames; n++) {
          p.input.keys.clear(); p.input.keysPressed.clear();
          for (const k of keys) p.input.keys.add(k);
          if (n === jumpAt) p.input.keysPressed.add("Space");
          p.update(1 / 60);
          const q = p.position;
          minY = Math.min(minY, q.y);
          if (!p.grounded) { air++; maxAir = Math.max(maxAir, air); } else air = 0;
          if (prev.distanceTo(q) > 5) respawn++;
          if (prev.distanceTo(q) < 0.002) stuck++;
          prev = q.clone();
        }
        p.input.keys.clear();
        const e = p.position;
        return { end: [+e.x.toFixed(2), +e.y.toFixed(2), +e.z.toFixed(2)],
                 r: +Math.hypot(e.x, e.z).toFixed(2), moved: +start.distanceTo(e).toFixed(2),
                 minY: +minY.toFixed(2), maxAir, respawn, stuck };
      },
    };
  });

  const UX = -Math.SQRT1_2, UZ = -Math.SQRT1_2, NX = UZ, NZ = -UX;
  const toW = (lx, lz) => ({ x: UX * lz + NX * lx, z: UZ * lz + NZ * lx });
  const toL = (x, z) => ({ lx: NX * x + NZ * z, lz: UX * x + UZ * z });

  // Convenience: drop the player at district-local (lx,lz) on the ground and sprint toward local
  // (tx,tz) with the given key set.
  const runFrom = async (lx, lz, tx, tz, keys, frames, jumpAt = -1) => {
    const w = toW(lx, lz), t = toW(tx, tz);
    const gy = await page.evaluate(([x, z]) => window.__h.ground(x, z), [w.x, w.z]);
    if (gy === null) return { note: "no ground at start", lx, lz };
    const yaw = Math.atan2(t.x - w.x, t.z - w.z);
    await page.evaluate(([x, y, z]) => window.__h.place(x, y + 1.3, z), [w.x, gy, w.z]);
    const r = await page.evaluate(([k, y, f, j]) => window.__h.sim(k, y, f, j), [keys, yaw, frames, jumpAt]);
    const L = toL(r.end[0], r.end[2]);
    return { ...r, endL: [+L.lx.toFixed(2), +L.lz.toFixed(2)], startGY: +gy.toFixed(2) };
  };

  stage("consts", await page.evaluate(() => {
    const c = window.__axiomDebug.world.colliders;
    return { total: c.length, ground: c.filter((x) => x.isGround).length };
  }));

  // ---- 1. ground hole / step scan across the whole walkable district ------------------------
  stage("holeScan", await page.evaluate(([ux, uz, nx, nz]) => {
    const g = (x, z) => window.__axiomDebug.player.groundHeightAt(x, z);
    const holes = [], steps = [];
    let sampled = 0;
    const H = new Map();
    const S = 0.4;
    for (let lz = 24.0; lz <= 86.0; lz += S) {
      const halfW = lz < 55.5 ? 3.6 : 14.0;
      for (let lx = -halfW; lx <= halfW; lx += S) {
        if (lz >= 55.5 && Math.hypot(lx, lz - 70) > 14.0) continue;
        const x = ux * lz + nx * lx, z = uz * lz + nz * lx;
        const h = g(x, z);
        sampled++;
        H.set(`${lx.toFixed(1)}|${lz.toFixed(1)}`, h);
        if (h === null) holes.push([+lx.toFixed(1), +lz.toFixed(1)]);
      }
    }
    for (const [k, h] of H) {
      if (h === null) continue;
      const [a, b] = k.split("|").map(Number);
      for (const [da, db] of [[S, 0], [0, S]]) {
        const n = H.get(`${(a + da).toFixed(1)}|${(b + db).toFixed(1)}`);
        if (n != null && Math.abs(n - h) > 0.55) steps.push([a, b, +h.toFixed(2), +n.toFixed(2)]);
      }
    }
    return { sampled, holeCount: holes.length, holes: holes.slice(0, 40), stepCount: steps.length, steps: steps.slice(0, 30) };
  }, [UX, UZ, NX, NZ]));

  // ---- 2. sprint straight at the deck parapet from inside, 24 headings ----------------------
  const par = [];
  for (let i = 0; i < 24; i++) {
    const phi = (i / 24) * Math.PI * 2;
    par.push({ deg: Math.round((phi * 180) / Math.PI),
      ...(await runFrom(Math.sin(phi) * 8, 70 + Math.cos(phi) * 8, Math.sin(phi) * 30, 70 + Math.cos(phi) * 30, ["KeyW", "ShiftLeft"], 90)) });
  }
  stage("sprintAtParapet", par);

  // ---- 3. sprint + jump at the parapet ------------------------------------------------------
  const jmp = [];
  for (let i = 0; i < 12; i++) {
    const phi = (i / 12) * Math.PI * 2;
    jmp.push({ deg: Math.round((phi * 180) / Math.PI),
      ...(await runFrom(Math.sin(phi) * 9.5, 70 + Math.cos(phi) * 9.5, Math.sin(phi) * 30, 70 + Math.cos(phi) * 30, ["KeyW", "ShiftLeft"], 150, 30)) });
  }
  stage("sprintJumpAtParapet", jmp);

  // ---- 4. slide at the parapet --------------------------------------------------------------
  const sld = [];
  for (let i = 0; i < 12; i++) {
    const phi = (i / 12) * Math.PI * 2;
    sld.push({ deg: Math.round((phi * 180) / Math.PI),
      ...(await runFrom(Math.sin(phi) * 10, 70 + Math.cos(phi) * 10, Math.sin(phi) * 30, 70 + Math.cos(phi) * 30, ["KeyW", "ShiftLeft", "ControlLeft"], 90)) });
  }
  stage("slideAtParapet", sld);

  // ---- 5. the causeway mouth, in and out, at lateral offsets --------------------------------
  const mIn = [], mOut = [];
  for (const lx of [-3.5, -3.0, -2.0, -1.0, 0, 1.0, 2.0, 3.0, 3.5]) {
    mIn.push({ lx, ...(await runFrom(lx, 46, lx, 76, ["KeyW", "ShiftLeft"], 170)) });
    mOut.push({ lx, ...(await runFrom(lx, 74, lx, 38, ["KeyW", "ShiftLeft"], 190)) });
  }
  stage("mouthInbound", mIn);
  stage("mouthOutbound", mOut);

  // ---- 6. hug the causeway rails, both directions -------------------------------------------
  const hug = [];
  for (const lx of [-3.75, -3.6, 3.6, 3.75]) {
    hug.push({ lx, dir: "out", ...(await runFrom(lx, 28, lx, 62, ["KeyW", "ShiftLeft"], 200)) });
    hug.push({ lx, dir: "back", ...(await runFrom(lx, 55, lx, 24, ["KeyW", "ShiftLeft"], 200)) });
  }
  // and sprint diagonally into the rail
  for (const lx of [-2, 2]) hug.push({ lx, dir: "diag", ...(await runFrom(lx, 45, lx * 6, 52, ["KeyW", "ShiftLeft"], 140)) });
  stage("hugRails", hug);

  // ---- 7. sprint into every prop from 4 sides: stuck / launch / fall -------------------------
  const props = [["forge", -8.4, 65.6], ["ringgate", 0, 81.0], ["bannerA", -11.0, 70.5], ["bannerB", 6.2, 78.4],
                 ["obeliskA", -11.6, 63.0], ["obeliskB", 11.6, 77.5], ["steleL", -4.8, 57.2], ["steleR", 4.8, 57.2],
                 ["court", 0, 70.0], ["portal44", 0, 44.5], ["portal51", 0, 51.0]];
  const pr = [];
  for (const [name, plx, plz] of props) {
    for (const a of [0, 90, 180, 270]) {
      const rad = (a * Math.PI) / 180;
      pr.push({ name, a, ...(await runFrom(plx + Math.sin(rad) * 6, plz + Math.cos(rad) * 6, plx, plz, ["KeyW", "ShiftLeft"], 110)) });
    }
  }
  stage("propRuns", pr);

  // ---- 8. corner wedging: sprint into the junction of the mouth parapet and the causeway ----
  const wedge = [];
  for (const s of [-1, 1]) {
    for (const [dx, dz] of [[s * 3.0, 54], [s * 3.6, 56], [s * 4.2, 58], [s * 5.0, 59]]) {
      wedge.push({ s, target: [dx, dz], ...(await runFrom(s * 1.5, 50, dx, dz, ["KeyW", "ShiftLeft"], 140)) });
    }
  }
  stage("mouthCorners", wedge);

  // ---- 9. can the 0.85 parapet be stood on / mantled from outside? --------------------------
  // Put the player *on top of* a parapet segment and see what the sim does.
  const onTop = [];
  for (const phi of [0, 0.6, 1.2, 1.8, 2.4, 3.6, 4.8]) {
    const lx = Math.sin(phi) * 14.5, lz = 70 + Math.cos(phi) * 14.5;
    const w = toW(lx, lz);
    const g = await page.evaluate(([x, z]) => window.__h.ground(x, z), [w.x, w.z]);
    onTop.push({ phi: +phi.toFixed(1), groundOnParapet: g === null ? null : +g.toFixed(2) });
  }
  stage("standingOnParapet", onTop);

  // ---- 10. collider audit: anything blocking the Gate approach / spawn ----------------------
  stage("colliderAudit", await page.evaluate(() => {
    const cs = window.__axiomDebug.world.colliders;
    const bad = [];
    const pts = [[0, 6]];
    for (let r = 2; r <= 26; r += 0.5) pts.push([-r * Math.SQRT1_2, -r * Math.SQRT1_2]);
    for (const c of cs) {
      if (c.isGround) continue;
      const b = c.box;
      for (const [x, z] of pts) {
        if (x + 0.4 > b.min.x && x - 0.4 < b.max.x && z + 0.4 > b.min.z && z - 0.4 < b.max.z && b.max.y > 1.5) {
          bad.push({ pt: [x.toFixed(1), z.toFixed(1)], geo: c.mesh.geometry.type,
                     box: [b.min.toArray().map((v) => +v.toFixed(1)), b.max.toArray().map((v) => +v.toFixed(1))] });
          break;
        }
      }
    }
    const big = cs.filter((c) => !c.isGround).map((c) => ({
      geo: c.mesh.geometry.type, w: +(c.box.max.x - c.box.min.x).toFixed(2), d: +(c.box.max.z - c.box.min.z).toFixed(2),
      cx: +((c.box.max.x + c.box.min.x) / 2).toFixed(1), cz: +((c.box.max.z + c.box.min.z) / 2).toFixed(1),
      y: [+c.box.min.y.toFixed(2), +c.box.max.y.toFixed(2)],
    })).sort((a, b) => b.w * b.d - a.w * a.d).slice(0, 10);
    return { total: cs.length, blocking: bad, biggestFootprints: big };
  }));

  await browser.close();
} finally {
  killTree(server.pid);
}
console.log(JSON.stringify(out, null, 1));
