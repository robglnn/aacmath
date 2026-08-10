// BFIX-1 — the buried-piece bug, measured through the REAL click path on FOUR different
// surface heights (plaza y=0, deck y=0.55, causeway y=0.1..0.55, court y=1.0) and for ALL FOUR
// piece types, not just the floor that was reported.
//
// A placement is BURIED when the placed collider's Box3 top ends up at or below the height of the
// surface it was placed on — i.e. the piece is inside the ground, invisible, unhittable by any
// future aim ray, and (before the fix) it still consumed its grid slot forever.
//
// The whole sweep runs INSIDE the page (one evaluate per site) rather than one evaluate per click:
// ~2000 IPC round-trips took longer than the harness timeout and taught nothing extra.
//
// Run: node scratch/bfix_place.mjs
import { spawn } from "node:child_process";
import { chromium } from "playwright";
import path from "node:path";

const port = Number(process.env.PORT || 4731);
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

    // updateCamera only uses dt for its lerp, so four dt=1 steps land the camera on its exact
    // target (residual 1e-12) instead of the 140 dt=1/30 steps an earlier harness spent.
    const stand = (x, z, yaw, pitch) => {
      const g = p.groundHeightAt(x, z);
      if (g === null) return null;
      p.position.set(x, g + 1.3, z);
      p.velocity.set(0, 0, 0); p.grounded = true;
      p.yaw = yaw; p.pitch = pitch;
      for (let i = 0; i < 4; i++) p.updateCamera(1);
      cam.updateMatrixWorld(true);
      return g;
    };

    const clearAll = () => {
      for (const e of bs.placed) {
        const i = D.world.colliders.indexOf(e);
        if (i !== -1) D.world.colliders.splice(i, 1);
        D.scene.remove(e.mesh);
      }
      bs.placed.length = 0;
    };

    // One real click. Reports what the aim ray saw AND what (if anything) landed.
    const click = (x, z, yaw, pitch, slot) => {
      const g = stand(x, z, yaw, pitch);
      if (g === null) return { err: "noground" };
      bs.selectSlot(slot);
      const hit = bs._aimHit(cam);
      const aim = hit
        ? (() => {
            const n = bs._hitFaceNormal(hit);
            const dn = bs._dominantAxisNormal(n);
            return {
              dist: +hit.distance.toFixed(2), py: +hit.point.y.toFixed(3),
              ny: +n.y.toFixed(2), domY: dn.y, geo: hit.object.geometry.type,
            };
          })()
        : null;
      const n0 = bs.placed.length;
      input.mouseButtonsPressed.add(0);
      bs.update(cam, p);
      input.mouseButtonsPressed.clear(); input.keysPressed.clear();
      if (bs.placed.length === n0) return { stand: +g.toFixed(3), aim, placed: null, valid: !!bs._validPlacement };
      const e = bs.placed[bs.placed.length - 1];
      for (let i = 0; i < 45; i++) bs._updateBuildFx(0.05); // finish pop-in, refresh Box3
      // Height of the surface the piece stands over, measured with this piece hidden from the
      // probe, so the answer is the FLOOR and not the piece itself.
      const wasLayer = e.mesh.layers.mask;
      e.mesh.layers.set(31);
      const surf = p.groundHeightAt(e.position.x, e.position.z);
      e.mesh.layers.mask = wasLayer;
      return {
        stand: +g.toFixed(3), aim, valid: true,
        placed: {
          type: e.type, y: +e.position.y.toFixed(3),
          boxMin: +e.box.min.y.toFixed(3), boxTop: +e.box.max.y.toFixed(3),
          surfaceUnder: surf === null ? null : +surf.toFixed(3),
          buried: surf !== null && e.box.max.y <= surf + 0.02,
          groundOnTop: (() => { const q = p.groundHeightAt(e.position.x, e.position.z); return q === null ? null : +q.toFixed(3); })(),
        },
      };
    };

    window.__b = {
      clearAll,
      sweepSite(x, z, yaws, pitches, slots) {
        const rows = [];
        for (const yaw of yaws) for (const pitch of pitches) for (const slot of slots) {
          rows.push({ yaw: +yaw.toFixed(2), pitch, slot, ...click(x, z, yaw, pitch, slot) });
          clearAll();
        }
        return rows;
      },
      // After a click at the same stance, how many FOLLOW-UP clicks still place something?
      // (Reported symptom: a buried floor consumes the slot and every later click is refused.)
      retry(x, z, yaw, pitch, slot, n) {
        clearAll();
        let placed = 0, refused = 0;
        const tops = [];
        for (let i = 0; i < n; i++) {
          const g = stand(x, z, yaw, pitch);
          if (g === null) return { err: "noground" };
          bs.selectSlot(slot);
          const n0 = bs.placed.length;
          input.mouseButtonsPressed.add(0);
          bs.update(cam, p);
          input.mouseButtonsPressed.clear(); input.keysPressed.clear();
          if (bs.placed.length > n0) {
            placed++;
            for (let k = 0; k < 45; k++) bs._updateBuildFx(0.05);
            tops.push(+bs.placed[bs.placed.length - 1].box.max.y.toFixed(2));
          } else refused++;
        }
        clearAll();
        return { placed, refused, tops };
      },
      nPlaced: () => bs.placed.length,
      nColliders: () => D.world.colliders.length,

      // ---- C. DRIVE THE REFUSAL PATH ON PURPOSE -----------------------------------------------
      // After the fix, the world-terrain branch of _ghostTargetFromHit can no longer produce a
      // buried target — so a harness that only sweeps terrain would report "0 buried" while never
      // once exercising the guard that is supposed to catch the remaining cases. The other branch
      // (copy a PLACED NEIGHBOUR's cell base) still can: stand on the 1.0 court, aim at the side
      // of a wall standing on the 0.55 deck, and the target cell lands back on the court with a
      // cell base of 0.55 — a floor there would top out at 0.66, a third of a metre inside the
      // court. That must be refused AND must leave the cell free.
      buriedByNeighbour(deckX, deckZ, standX, standZ, yaw, pitches) {
        clearAll();
        const base = p.groundHeightAt(deckX, deckZ);
        if (base === null) return { err: "nodeck" };
        bs.selectSlot(0); // wall
        bs._place(new (p.position.constructor)(deckX, base + 1.5, deckZ), 0);
        for (let i = 0; i < 45; i++) bs._updateBuildFx(0.05);
        const wallTop = +bs.placed[0].box.max.y.toFixed(2);
        const rows = [];
        for (const pitch of pitches) {
          const g = stand(standX, standZ, yaw, pitch);
          if (g === null) continue;
          bs.selectSlot(1); // floor
          const n0 = bs.placed.length;
          input.mouseButtonsPressed.add(0);
          bs.update(cam, p);
          input.mouseButtonsPressed.clear();
          const placedNow = bs.placed.length > n0;
          const pos = bs._pendingPos ? bs._pendingPos.clone() : null;
          const hitWall = bs.ghost.visible;
          const colTop = pos ? bs._columnTopAt(pos.x, pos.z) : null;
          const row = {
            pitch, stand: +g.toFixed(2), ghost: hitWall, valid: !!bs._validPlacement,
            reason: bs._rejectReason || null,
            target: pos ? [+pos.x.toFixed(2), +pos.y.toFixed(3), +pos.z.toFixed(2)] : null,
            floorTop: pos ? +(pos.y + 0.11).toFixed(3) : null,
            columnTop: colTop === null ? null : +colTop.toFixed(3),
            placed: placedNow,
          };
          // If it was refused as buried, the cell must still take a legal piece — proving the
          // refusal did not consume the slot the way the buried floor used to.
          if (!placedNow && row.reason === "buried") {
            bs.selectSlot(0); // a wall in the same cell tops out well clear of the court
            const m0 = bs.placed.length;
            input.mouseButtonsPressed.add(0);
            bs.update(cam, p);
            input.mouseButtonsPressed.clear();
            row.cellStillUsable = bs.placed.length > m0;
            if (row.cellStillUsable) {
              for (let i = 0; i < 45; i++) bs._updateBuildFx(0.05);
              const e = bs.placed[bs.placed.length - 1];
              row.replacementTop = +e.box.max.y.toFixed(2);
              const ci = D.world.colliders.indexOf(e);
              if (ci !== -1) D.world.colliders.splice(ci, 1);
              D.scene.remove(e.mesh);
              bs.placed.pop();
            }
          }
          rows.push(row);
          if (placedNow) {
            const e = bs.placed[bs.placed.length - 1];
            const ci = D.world.colliders.indexOf(e);
            if (ci !== -1) D.world.colliders.splice(ci, 1);
            D.scene.remove(e.mesh);
            bs.placed.pop();
          }
        }
        clearAll();
        return { wallTop, rows };
      },

      // ---- D. BOUND THE GUARD'S FALSE-REJECTION RISK ------------------------------------------
      // _wouldBeBuried samples ONE column, at the target cell's centre, using the game's own
      // definition of the ground there. That is exactly right for the deck case it exists to catch,
      // but it means any cell whose centre already has something taller standing over it refuses a
      // low piece. This enumerates every grid cell inside the parapet ring and reports how many are
      // like that, so the cost of the guard is a measured number rather than an assumption.
      ringCellCensus() {
        const D2 = window.__axiomDebug;
        const encl = D2.world.ringEnclosures ? D2.world.ringEnclosures[0] : null;
        const UX = -Math.SQRT1_2, UZ = -Math.SQRT1_2, NX = UZ, NZ = -UX;
        const toL = (x, z) => ({ lx: NX * x + NZ * z, lz: UX * x + UZ * z });
        const cells = [];
        for (let x = -84; x <= -27; x += 3) {
          for (let z = -84; z <= -27; z += 3) {
            const L = toL(x, z);
            if (!encl || !encl.inside(L.lx, L.lz)) continue;
            const top = p.groundHeightAt(x, z);
            if (top === null) continue;
            cells.push({ x, z, top: +top.toFixed(2) });
          }
        }
        return {
          cellsInRing: cells.length,
          // A FLOOR is the worst case: it only rises 0.11 above the surface it rests on.
          floorRefusedCells: cells.filter((c) => c.top > 0.55 + 0.11 + 0.02).length,
          // A WALL rises 3.0, so only something 3 metres over the deck refuses one.
          wallRefusedCells: cells.filter((c) => c.top > 0.55 + 3.0 + 0.02).length,
          tallest: cells.length ? Math.max(...cells.map((c) => c.top)) : null,
          sampleTall: cells.filter((c) => c.top > 0.68).slice(0, 6),
        };
      },

      // Every grid cell (multiples of GRID in world x/z) whose ground is the deck and which has a
      // court cell within reach — found by measurement, not by hand-derived coordinates.
      deckCellsNextToCourt() {
        const found = [];
        const c = D.world.ringEnclosures ? null : null;
        for (let x = -75; x <= -36; x += 3) {
          for (let z = -75; z <= -36; z += 3) {
            const g = p.groundHeightAt(x, z);
            if (g === null || Math.abs(g - 0.55) > 0.02) continue;
            for (const [dx, dz] of [[3, 0], [-3, 0], [0, 3], [0, -3]]) {
              const gc = p.groundHeightAt(x + dx, z + dz);
              if (gc !== null && Math.abs(gc - 1.0) < 0.02) {
                found.push({ deck: [x, z], court: [x + dx, z + dz] });
                break;
              }
            }
          }
        }
        return found;
      },
    };
  });

  // ---- Surfaces to test, in WORLD coords -----------------------------------------------------
  const UX = -Math.SQRT1_2, UZ = -Math.SQRT1_2, NX = UZ, NZ = -UX;
  const toW = (lx, lz) => ({ x: UX * lz + NX * lx, z: UZ * lz + NZ * lx });
  const sites = [];
  for (let i = 0; i < 8; i++) {
    const phi = (i / 8) * Math.PI * 2;
    sites.push({ where: "deck", ...toW(Math.sin(phi) * 11, 70 + Math.cos(phi) * 11) });
  }
  for (let i = 0; i < 4; i++) {
    const phi = (i / 4) * Math.PI * 2;
    sites.push({ where: "court", ...toW(Math.sin(phi) * 4.5, 70 + Math.cos(phi) * 4.5) });
  }
  for (const lz of [32, 40, 48, 54]) sites.push({ where: "causeway", ...toW(0, lz) });
  for (const [x, z] of [[0, 10], [10, 0], [-9, 9], [6, -12]]) sites.push({ where: "plaza", x, z });

  // Pitch spans the FULL clamp range in BOTH directions. The first pass of this harness swept
  // only -0.15..-0.8 and placed 12 pieces out of 1920 clicks — because in this camera rig a
  // NEGATIVE pitch drops the camera below the pivot and aims the screen-centre ray slightly UP
  // (the look target is pivot.y + sin(pitch)*2 + CAM_AIM_LIFT, three units ahead), so almost
  // every shallow-negative ray left the world instead of landing within PLACE_RANGE. Positive
  // pitch is the one that looks down at the floor. Sweeping only one sign is exactly the
  // "harness tests the arrangement where the bug cannot appear" failure.
  const YAWS = [0, Math.PI / 2, Math.PI, -Math.PI / 2];
  const PITCHES = [1.1, 0.9, 0.7, 0.5, 0.3, 0.1, -0.1, -0.3, -0.5, -0.7, -0.9, -1.1];
  const SLOT_NAMES = ["wall", "floor", "ramp", "roof"];

  const rows = [];
  for (const s of sites) {
    const r = await page.evaluate(
      ([x, z, ys, ps, sl]) => window.__b.sweepSite(x, z, ys, ps, sl),
      [s.x, s.z, YAWS, PITCHES, [0, 1, 2, 3]]
    );
    for (const e of r) rows.push({ where: s.where, type: SLOT_NAMES[e.slot], ...e });
  }

  const placedRows = rows.filter((r) => r.placed);
  const buried = placedRows.filter((r) => r.placed.buried);
  const byWhere = {};
  for (const r of rows) {
    const k = r.where;
    byWhere[k] = byWhere[k] || { clicks: 0, placed: 0, buried: 0, vertAim: 0, vertPlaced: 0, vertBuried: 0 };
    byWhere[k].clicks++;
    if (r.placed) byWhere[k].placed++;
    if (r.placed && r.placed.buried) byWhere[k].buried++;
    if (r.aim && r.aim.domY === 0) {
      byWhere[k].vertAim++;
      if (r.placed) byWhere[k].vertPlaced++;
      if (r.placed && r.placed.buried) byWhere[k].vertBuried++;
    }
  }
  const byType = {};
  for (const r of placedRows) {
    byType[r.type] = byType[r.type] || { placed: 0, buried: 0 };
    byType[r.type].placed++;
    if (r.placed.buried) byType[r.type].buried++;
  }

  out.A_clicks = {
    total: rows.length,
    placed: placedRows.length,
    buried: buried.length,
    buriedPct: +((100 * buried.length) / Math.max(1, placedRows.length)).toFixed(1),
    byWhere, byType,
    buriedSample: buried.slice(0, 8),
  };

  // ---- B. slot consumption: click repeatedly from an identical stance -------------------------
  const retries = [];
  for (const s of sites.filter((s) => s.where !== "plaza")) {
    for (const yaw of [0, Math.PI / 2, 2.4]) {
      for (const pitch of [-0.5, -0.9]) {
        const r = await page.evaluate(
          ([x, z, y, pi, sl, n]) => window.__b.retry(x, z, y, pi, sl, n),
          [s.x, s.z, yaw, pitch, 1, 4]
        );
        retries.push({ where: s.where, yaw: +yaw.toFixed(2), pitch, ...r });
      }
    }
  }
  out.B_slot_consumption = {
    stances: retries.length,
    totalClicks: retries.reduce((a, r) => a + r.placed + r.refused, 0),
    totalPlaced: retries.reduce((a, r) => a + r.placed, 0),
    totalRefused: retries.reduce((a, r) => a + r.refused, 0),
    stancesWhereOnly1of4Placed: retries.filter((r) => r.placed === 1 && r.refused === 3).length,
    sample: retries.slice(0, 6),
  };

  // ---- C. the guard, driven on purpose -------------------------------------------------------
  const cells = await page.evaluate(() => window.__b.deckCellsNextToCourt());
  const cRows = [];
  for (const cell of cells.slice(0, 10)) {
    const [dx, dz] = cell.deck;
    const [cx, cz] = cell.court;
    // stand on the court cell, look back at the wall on the deck cell
    const yaw = Math.atan2(dx - cx, dz - cz);
    const r = await page.evaluate(
      ([a, b, c, d, y, pp]) => window.__b.buriedByNeighbour(a, b, c, d, y, pp),
      [dx, dz, cx, cz, yaw, [-0.2, -0.4, -0.6, -0.8, -1.0, 0.2, 0.4]]
    );
    if (!r.err) cRows.push({ deck: cell.deck, court: cell.court, ...r });
  }
  const allC = cRows.flatMap((c) => c.rows);
  out.C_guard = {
    cellsFound: cells.length,
    cellsTested: cRows.length,
    aimRowsWithGhost: allC.filter((r) => r.ghost).length,
    refusedAsBuried: allC.filter((r) => r.reason === "buried").length,
    buriedTargetsThatStillPlaced: allC.filter((r) => r.reason === "buried" && r.placed).length,
    cellStillUsableAfterRefusal: allC.filter((r) => r.cellStillUsable === true).length,
    cellLostAfterRefusal: allC.filter((r) => r.cellStillUsable === false).length,
    sample: allC.filter((r) => r.reason === "buried").slice(0, 4),
    anySample: allC.slice(0, 4),
  };

  out.D_guard_cost = await page.evaluate(() => window.__b.ringCellCensus());

  out.final = await page.evaluate(() => ({ placed: window.__b.nPlaced(), colliders: window.__b.nColliders() }));
  await browser.close();
} catch (e) {
  out.fatal = String(e && e.stack ? e.stack : e);
} finally {
  kill(server.pid);
}
console.log(JSON.stringify(out, null, 2));
