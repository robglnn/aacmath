// Focused reproduction: can a player who never leaves the ground and never jumps get past the
// 0.85 deck parapet and off the district deck?
// Usage: node scratch/dcritic_edge.mjs
import { spawn } from "node:child_process";
import { chromium } from "playwright";
import path from "node:path";

const port = 4644;
const killTree = (pid) => pid && spawn("taskkill", ["/pid", String(pid), "/t", "/f"], { stdio: "ignore", shell: true });
function waitForServer(url, t) {
  const s = Date.now();
  return new Promise((res, rej) => {
    const go = async () => { try { if ((await fetch(url)).ok) return res(); } catch {}
      if (Date.now() - s > t) return rej(new Error("no server")); setTimeout(go, 250); };
    go();
  });
}
const server = spawn("npx", ["vite", "--port", String(port), "--strictPort"], {
  cwd: path.resolve(import.meta.dirname, ".."), stdio: "pipe", shell: true });

const out = {};
try {
  await waitForServer(`http://localhost:${port}/`, 30000);
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 640, height: 400 } });
  const errs = [];
  page.on("pageerror", (e) => errs.push(String(e)));
  await page.goto(`http://localhost:${port}/`, { waitUntil: "load" });
  await page.waitForTimeout(4000);
  await page.evaluate(() => window.__axiomDebug.districtGate.open({ instant: true }));

  const UX = -Math.SQRT1_2, UZ = -Math.SQRT1_2, NX = UZ, NZ = -UX;
  const toW = (lx, lz) => ({ x: UX * lz + NX * lx, z: UZ * lz + NZ * lx });

  await page.evaluate(() => {
    const p = window.__axiomDebug.player;
    window.__e = {
      // Sprint from world (x,z) along world yaw for N frames, NEVER jumping.
      // Returns the first frame at which the player leaves the deck footprint, plus a trace.
      go(x, z, yaw, frames) {
        const g = p.groundHeightAt(x, z);
        if (g === null) return { err: "no ground at start" };
        p.position.set(x, g + 1.3, z); p.velocity.set(0, 0, 0); p.grounded = true;
        p.sliding = false; p.slideTimer = 0; p.yaw = yaw;
        const tr = [];
        let escaped = null;
        const UX = -Math.SQRT1_2, UZ = -Math.SQRT1_2, NX = UZ, NZ = -UX;
        for (let n = 0; n < frames; n++) {
          p.input.keys.clear(); p.input.keysPressed.clear();
          p.input.keys.add("KeyW"); p.input.keys.add("ShiftLeft");
          p.update(1 / 60);
          const q = p.position;
          const lz = UX * q.x + UZ * q.z, lx = NX * q.x + NZ * q.z;
          const rr = Math.hypot(lx, lz - 70);
          // "escaped" = outside the parapet ring while past the deck's inner lip, i.e. on or
          // beyond the unfenced 0.5-unit rim, or below deck level entirely.
          if (escaped === null && lz > 55.5 && rr > 14.55) escaped = { n, lx: +lx.toFixed(2), lz: +lz.toFixed(2), rr: +rr.toFixed(2), y: +q.y.toFixed(2) };
          if (n % 6 === 0) tr.push([n, +lx.toFixed(2), +lz.toFixed(2), +rr.toFixed(2), +q.y.toFixed(2), p.grounded ? 1 : 0]);
        }
        p.input.keys.clear();
        const q = p.position;
        const lz = UX * q.x + UZ * q.z, lx = NX * q.x + NZ * q.z;
        return { escaped, endL: [+lx.toFixed(2), +lz.toFixed(2)], endY: +q.y.toFixed(2),
                 endR: +Math.hypot(lx, lz - 70).toFixed(2), grounded: p.grounded, trace: tr };
      },
    };
  });

  // Sweep: stand 5 units inside the parapet ring at bearing phi, and sprint at an OBLIQUE angle
  // (offset from radial) so the AABB resolver has to choose between two axes. 0 deg = radial.
  const results = [];
  for (let i = 0; i < 24; i++) {
    const phi = (i / 24) * Math.PI * 2;
    for (const off of [0, 25, 45, 65, 80, -25, -45, -65, -80]) {
      const lx = Math.sin(phi) * 9.5, lz = 70 + Math.cos(phi) * 9.5;
      const w = toW(lx, lz);
      // radial outward direction in world
      const tl = { lx: Math.sin(phi) * 30, lz: 70 + Math.cos(phi) * 30 };
      const t = toW(tl.lx, tl.lz);
      const yaw = Math.atan2(t.x - w.x, t.z - w.z) + (off * Math.PI) / 180;
      const r = await page.evaluate(([x, z, y, f]) => window.__e.go(x, z, y, f), [w.x, w.z, yaw, 260]);
      if (r.err) continue;
      results.push({ phi: Math.round((phi * 180) / Math.PI), off, escaped: r.escaped, endL: r.endL, endY: r.endY, endR: r.endR, grounded: r.grounded });
    }
  }
  const escapes = results.filter((r) => r.escaped || r.endY < 0.3);
  out.totalRuns = results.length;
  out.escapeCount = escapes.length;
  out.escapes = escapes.slice(0, 30);
  out.errs = errs;

  // One clean trace for the report.
  if (escapes.length) {
    const e = escapes[0];
    const phi = (e.phi * Math.PI) / 180;
    const lx = Math.sin(phi) * 9.5, lz = 70 + Math.cos(phi) * 9.5;
    const w = toW(lx, lz);
    const tl = { lx: Math.sin(phi) * 30, lz: 70 + Math.cos(phi) * 30 };
    const t = toW(tl.lx, tl.lz);
    const yaw = Math.atan2(t.x - w.x, t.z - w.z) + (e.off * Math.PI) / 180;
    out.sampleTrace = { phi: e.phi, off: e.off, ...(await page.evaluate(([x, z, y, f]) => window.__e.go(x, z, y, f), [w.x, w.z, yaw, 400])) };
  }
  await browser.close();
} finally { killTree(server.pid); }
console.log(JSON.stringify(out, null, 1));
