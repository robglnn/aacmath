// BFIX-diag — why does a click get refused? Replays wfaudit_exploit2's exact stance/pitch ladder
// and dumps, per attempt, what the aim ray hit, what cell the ghost resolved to, and which of the
// three rejection reasons (no-target / overlap / buried) fired.
import { spawn } from "node:child_process";
import { chromium } from "playwright";
import path from "node:path";

const port = Number(process.env.PORT || 4735);
const kill = (p) => p && spawn("taskkill", ["/pid", String(p), "/t", "/f"], { stdio: "ignore", shell: true });
const wait = (u, t) => { const s = Date.now(); return new Promise((r, j) => { const g = async () => { try { if ((await fetch(u)).ok) return r(); } catch {} if (Date.now() - s > t) return j(new Error("no server")); setTimeout(g, 250); }; g(); }); };
const server = spawn("npx", ["vite", "--port", String(port), "--strictPort"], { cwd: path.resolve(import.meta.dirname, ".."), stdio: "pipe", shell: true });

const out = { errors: [] };
try {
  await wait(`http://localhost:${port}/`, 120000);
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 900, height: 560 } });
  page.on("console", (m) => { if (m.type() === "error") out.errors.push(m.text()); });
  page.on("pageerror", (e) => out.errors.push(String(e)));
  await page.goto(`http://localhost:${port}/`, { waitUntil: "load" });
  await page.waitForTimeout(4500);
  await page.evaluate(() => window.__axiomDebug.districtGate.open({ instant: true }));

  await page.evaluate(() => {
    const D = window.__axiomDebug;
    const p = D.player, bs = D.buildSystem, cam = D.camera, input = p.input;
    const UX = -Math.SQRT1_2, UZ = -Math.SQRT1_2, NX = UZ, NZ = -UX;
    const toW = (lx, lz) => ({ x: UX * lz + NX * lx, z: UZ * lz + NZ * lx });
    const toL = (x, z) => ({ lx: NX * x + NZ * z, lz: UX * x + UZ * z });
    window.__D = {
      probe(lx, lz, yaw, slot, pitches) {
        const w = toW(lx, lz);
        const g = p.groundHeightAt(w.x, w.z);
        if (g === null) return { err: "noground" };
        bs.selectSlot(slot);
        const rows = [];
        for (const pitch of pitches) {
          p.position.set(w.x, g + 1.3, w.z);
          p.velocity.set(0, 0, 0); p.grounded = true; p.yaw = yaw; p.pitch = pitch;
          for (let i = 0; i < 4; i++) p.updateCamera(1);
          cam.updateMatrixWorld(true);
          const hit = bs._aimHit(cam);
          const n0 = bs.placed.length;
          input.mouseButtonsPressed.add(0);
          bs.update(cam, p);
          input.mouseButtonsPressed.clear(); input.keysPressed.clear();
          const placed = bs.placed.length > n0;
          const pos = bs._pendingPos;
          const nrm = hit ? bs._hitFaceNormal(hit) : null;
          rows.push({
            pitch, placed, reason: bs._rejectReason,
            hitDist: hit ? +hit.distance.toFixed(2) : null,
            hitY: hit ? +hit.point.y.toFixed(2) : null,
            nY: nrm ? +nrm.y.toFixed(2) : null,
            hitGeo: hit ? hit.object.geometry.type : null,
            target: pos ? [+pos.x.toFixed(1), +pos.y.toFixed(2), +pos.z.toFixed(1)] : null,
            support: hit && pos ? (() => { const s = bs._supportHeightAt(pos.x, pos.z, hit.point.y + 3); return s === null ? null : +s.toFixed(2); })() : null,
            columnTop: pos ? (() => { const c = bs._columnTopAt(pos.x, pos.z); return c === null ? null : +c.toFixed(2); })() : null,
            columnObj: pos ? (() => {
              const RC = p.cameraCollideRay.constructor;
              const V3 = p.position.constructor;
              const ray = new RC(new V3(pos.x, 60, pos.z), new V3(0, -1, 0), 0, 200);
              const h = ray.intersectObjects(D.world.colliders.map((c) => c.mesh), false)[0];
              return h ? h.object.geometry.type + "|" + h.object.geometry.parameters?.width : null;
            })() : null,
          });
          if (placed) {
            const e = bs.placed.pop();
            const i = D.world.colliders.indexOf(e); if (i !== -1) D.world.colliders.splice(i, 1);
            D.scene.remove(e.mesh);
          }
        }
        return { stand: +g.toFixed(2), rows };
      },
    };
  });

  const yawTo = (a, b) => {
    const UX = -Math.SQRT1_2, UZ = -Math.SQRT1_2, NX = UZ, NZ = -UX;
    const w = { x: UX * a.lz + NX * a.lx, z: UZ * a.lz + NZ * a.lx };
    const t = { x: UX * b.lz + NX * b.lx, z: UZ * b.lz + NZ * b.lx };
    return Math.atan2(t.x - w.x, t.z - w.z);
  };
  const PITCHES = [-0.75, -0.9, -0.6, -1.0, -0.45, -1.1, -0.3];
  const res = [];
  for (let i = 0; i < 12; i++) {
    const phi = (i / 12) * Math.PI * 2;
    const a = { lx: Math.sin(phi) * 10.0, lz: 70 + Math.cos(phi) * 10.0 };
    const b = { lx: Math.sin(phi) * 16, lz: 70 + Math.cos(phi) * 16 };
    const r = await page.evaluate(([x, z, y, s, pp]) => window.__D.probe(x, z, y, s, pp), [a.lx, a.lz, yawTo(a, b), 0, PITCHES]);
    res.push({ bearing: Math.round((phi * 180) / Math.PI), ...r });
  }
  const flat = res.flatMap((r) => r.rows.map((x) => ({ bearing: r.bearing, ...x })));
  out.summary = {
    attempts: flat.length,
    placed: flat.filter((f) => f.placed).length,
    byReason: flat.reduce((m, f) => ((m[f.reason || "placed"] = (m[f.reason || "placed"] || 0) + 1), m), {}),
    bearingsWithAnyPlace: res.filter((r) => r.rows.some((x) => x.placed)).length,
  };
  out.buriedRows = flat.filter((f) => f.reason === "buried").slice(0, 12);
  out.perBearing = res.map((r) => ({ bearing: r.bearing, reasons: r.rows.map((x) => x.reason || "PLACED") }));
  await browser.close();
} catch (e) { out.fatal = String(e && e.stack ? e.stack : e); }
finally { kill(server.pid); }
console.log(JSON.stringify(out, null, 2));
