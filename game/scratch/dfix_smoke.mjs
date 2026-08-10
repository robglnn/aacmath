// Fast smoke: does the world still build (i.e. do the new build-time ring assertions pass), and
// what do the collider list and the respawn table look like afterwards?
import { spawn } from "node:child_process";
import { chromium } from "playwright";
import path from "node:path";
const port = 4657;
const kill = (p) => p && spawn("taskkill", ["/pid", String(p), "/t", "/f"], { stdio: "ignore", shell: true });
const wait = (u, t) => {
  const s = Date.now();
  return new Promise((r, j) => {
    const g = async () => {
      try { if ((await fetch(u)).ok) return r(); } catch {}
      if (Date.now() - s > t) return j(new Error("no server"));
      setTimeout(g, 250);
    };
    g();
  });
};
const server = spawn("npx", ["vite", "--port", String(port), "--strictPort"], {
  cwd: path.resolve(import.meta.dirname, ".."), stdio: "pipe", shell: true });
const out = { errors: [] };
try {
  await wait(`http://localhost:${port}/`, 30000);
  const b = await chromium.launch();
  const page = await b.newPage({ viewport: { width: 640, height: 400 } });
  page.on("pageerror", (e) => out.errors.push(String(e)));
  page.on("console", (m) => { if (m.type() === "error") out.errors.push(m.text()); });
  await page.goto(`http://localhost:${port}/`, { waitUntil: "load" });
  await page.waitForTimeout(4000);
  Object.assign(out, await page.evaluate(() => {
    const d = window.__axiomDebug;
    if (!d) return { booted: false };
    const cs = d.world.colliders;
    const hidden = cs.filter((c) => (c.mesh.layers.mask & 1) === 0);
    const UX = -Math.SQRT1_2, UZ = -Math.SQRT1_2, NX = UZ, NZ = -UX;
    const toL = (x, z) => ({ lx: x * NX + z * NZ, lz: x * UX + z * UZ });
    // every non-ground collider whose box centre is inside the deck parapet ring, with its top
    const inRing = [];
    for (const c of cs) {
      if (c.isGround) continue;
      const b = c.box;
      const p = toL((b.min.x + b.max.x) / 2, (b.min.z + b.max.z) / 2);
      const rr = Math.hypot(p.lx, p.lz - 70);
      if (rr < 14.5)
        inRing.push({
          geo: c.mesh.geometry.type, rr: +rr.toFixed(2),
          top: +b.max.y.toFixed(2), bot: +b.min.y.toFixed(2),
          rayVisible: (c.mesh.layers.mask & 1) !== 0, ringWall: !!c.ringWall,
        });
    }
    return {
      booted: true,
      colliders: cs.length,
      collisionOnly: hidden.length,
      inRingCount: inRing.length,
      inRingRaycastable: inRing.filter((r) => r.rayVisible && !r.ringWall),
      groundAtParapet: [0, 1.2, 2.4, 3.6, 4.8].map((phi) => {
        const lx = Math.sin(phi) * 14.5, lz = 70 + Math.cos(phi) * 14.5;
        const g = d.player.groundHeightAt(UX * lz + NX * lx, UZ * lz + NZ * lx);
        return g === null ? null : +g.toFixed(2);
      }),
      respawnGates: d.player.respawn ? "present" : "MISSING",
    };
  }));
  // where does a fall from each region put you?
  out.respawnChecks = await page.evaluate(() => {
    const d = window.__axiomDebug;
    const UX = -Math.SQRT1_2, UZ = -Math.SQRT1_2, NX = UZ, NZ = -UX;
    const toW = (lx, lz) => ({ x: UX * lz + NX * lx, z: UZ * lz + NZ * lx });
    const spots = [["deck rim", 0, 85], ["deck side", 16, 70], ["mid span", 0, 48], ["hub plaza", 6, 8], ["near arch", -13, 13]];
    return spots.map(([name, lx, lz]) => {
      const w = lz > 20 ? toW(lx, lz) : { x: lx, z: lz };
      d.player.position.set(w.x, -25, w.z);
      d.player.velocity.set(0, -10, 0);
      const g = d.player.respawn();
      const p = d.player.position;
      return { name, gate: g.name, at: [+p.x.toFixed(1), +p.y.toFixed(2), +p.z.toFixed(1)] };
    });
  });
  await b.close();
} finally { kill(server.pid); }
console.log(JSON.stringify(out, null, 1));
