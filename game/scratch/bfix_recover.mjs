// BFIX-2 — THE RECOVERY GUARANTEE, driven adversarially.
//
// The design call is that building inside the district stays legal and a player who builds a tower
// and jumps off the edge is exercising agency. The guarantee is therefore not prevention but
// RECOVERY: going over the edge must always end in a clean, immediate, non-punishing respawn.
// This harness tries to break that, from four different escape vectors, and asserts a long list of
// properties on EVERY single respawn rather than on an aggregate.
//
// Escape vectors:
//   V1 district — build wall+floor on the deck, stand on it, sprint/jump over the parapet.
//   V2 hub rim  — sprint straight off the r=42 ground disc (no parapet out there at all).
//   V3 causeway — build the same chain ON the causeway and go over its rail.
//   V4 terminal — same as V1, but after the Axion terminal has been opened and closed, and again
//                 while it is OPEN (a fall in progress when the overlay takes the keyboard).
//
// Asserted on every respawn: gate is a real RESPAWN_GATES entry; ground exists under it; capsule
// sits exactly CAPSULE_CENTER_OFFSET above that ground; velocity/airborne/slide state cleared;
// the camera is not underground, not view-blocked, and not stranded 20 units away; the player is
// not inside a collider and can walk in 8 directions without falling again; and District Gate +
// lesson-run state are untouched by the fall.
//
// Run: node scratch/bfix_recover.mjs
import { spawn } from "node:child_process";
import { chromium } from "playwright";
import path from "node:path";

const port = Number(process.env.PORT || 4733);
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
    const p = D.player, bs = D.buildSystem, cam = D.camera;
    const THREEV = p.position.constructor;
    const CCO = 1.3; // CAPSULE_CENTER_OFFSET
    const UX = -Math.SQRT1_2, UZ = -Math.SQRT1_2, NX = UZ, NZ = -UX;
    const toW = (lx, lz) => ({ x: UX * lz + NX * lx, z: UZ * lz + NZ * lx });
    const toL = (x, z) => ({ lx: NX * x + NZ * z, lz: UX * x + UZ * z });

    const orsp = p.respawn.bind(p);
    window.__r = { events: [] };
    p.respawn = () => {
      const before = { y: +p.position.y.toFixed(2), x: +p.position.x.toFixed(1), z: +p.position.z.toFixed(1) };
      const g = orsp();
      window.__r.events.push({ gate: g.name, fromY: before.y, from: [before.x, before.z] });
      return g;
    };

    const gates = D.world.RESPAWN_GATES || null;

    // A hard, per-respawn verdict. Everything here is measured, nothing inferred.
    const inspect = () => {
      const gx = p.position.x, gz = p.position.z;
      const ground = p.groundHeightAt(gx, gz);
      const camGround = p.groundHeightAt(cam.position.x, cam.position.z);
      // View-blocked test: can the camera actually see the player's shoulder pivot?
      // This must be the SAME pivot updateCamera uses — CAM_PIVOT_HEIGHT 0.85 *and* the
      // CAM_SHOULDER_OFFSET 0.515 lateral shift. An earlier version of this probe used the
      // vertical offset only, so it tested a segment half a metre to the side of the one the
      // camera's own pull-in ray clears, and reported occlusion at two arch gates where the real
      // ray is clear.
      const pivot = p.position.clone();
      pivot.y += 0.85;
      pivot.x += Math.cos(p.yaw) * 0.515;
      pivot.z += -Math.sin(p.yaw) * 0.515;
      const toPivot = pivot.clone().sub(cam.position);
      const dist = toPivot.length();
      toPivot.normalize();
      const ray = new window.__RC(cam.position, toPivot, 0, Math.max(dist - 0.05, 0.01));
      const hits = ray.intersectObjects(D.world.colliders.map((c) => c.mesh), false);
      return {
        pos: [+gx.toFixed(2), +p.position.y.toFixed(3), +gz.toFixed(2)],
        ground: ground === null ? null : +ground.toFixed(3),
        aboveGround: ground === null ? null : +(p.position.y - ground).toFixed(3),
        grounded: p.grounded, sliding: p.sliding, slideTimer: +p.slideTimer.toFixed(3),
        vel: [+p.velocity.x.toFixed(3), +p.velocity.y.toFixed(3), +p.velocity.z.toFixed(3)],
        state: p.state,
        camDist: +cam.position.distanceTo(p.position).toFixed(2),
        camY: +cam.position.y.toFixed(2),
        camUnderGround: camGround === null ? null : +(cam.position.y - camGround).toFixed(3),
        camBlocked: hits.length > 0,
        insideCollider: (() => {
          const box = new (window.__B3)(
            new THREEV(gx - 0.4, p.position.y - 0.72, gz - 0.4),
            new THREEV(gx + 0.4, p.position.y + 0.72, gz + 0.4)
          );
          let n = 0;
          for (const c of D.world.colliders) if (!c.isGround && c.box.intersectsBox(box)) n++;
          return n;
        })(),
      };
    };

    const snapshotWorldState = () => ({
      gateSealed: D.districtGate.sealed,
      terminalOpen: D.lessonTerminal.open,
      iframeLoaded: !!D.lessonTerminal.iframeLoaded,
      iframeSrc: D.lessonTerminal.iframe ? D.lessonTerminal.iframe.src : null,
      progressReadout: D.lessonTerminal.stateEl ? D.lessonTerminal.stateEl.textContent : null,
      locale: D.lessonTerminal.locale,
      inputBlocked: p.input.blocked,
      spawnGate: p.lastRespawnGate || null,
    });

    const clearBuild = () => {
      for (const e of bs.placed) {
        const i = D.world.colliders.indexOf(e);
        if (i !== -1) D.world.colliders.splice(i, 1);
        D.scene.remove(e.mesh);
      }
      bs.placed.length = 0;
    };

    // Build the wall+floor chain the way the real aim code derives it: the wall's cell base is the
    // supporting surface under the target cell, the floor then lands on the wall's own top FACE
    // (the horizontal branch of _ghostTargetFromHit, unchanged by any fix here).
    const chainAt = (wx, wz, slotWall, slotFloor) => {
      const sx = Math.round(wx / 3) * 3, sz = Math.round(wz / 3) * 3;
      const base = p.groundHeightAt(sx, sz);
      if (base === null) return null;
      bs.selectSlot(slotWall);
      bs._place(new THREEV(sx, base + 1.5, sz), 0);
      for (let i = 0; i < 40; i++) bs._updateBuildFx(0.05);
      const wallTop = bs.placed[bs.placed.length - 1].box.max.y;
      bs.selectSlot(slotFloor);
      bs._place(new THREEV(sx, wallTop, sz), 0);
      for (let i = 0; i < 40; i++) bs._updateBuildFx(0.05);
      const top = bs.placed[bs.placed.length - 1].box.max.y;
      return { x: sx, z: sz, base: +base.toFixed(2), wallTop: +wallTop.toFixed(2), platform: +top.toFixed(2),
        ground: (() => { const g = p.groundHeightAt(sx, sz); return g === null ? null : +g.toFixed(2); })() };
    };

    window.__R = {
      toW, toL, clearBuild, chainAt, snapshotWorldState, inspect,
      gateTable: () => (gates ? gates.map((g) => ({ name: g.name, x: +g.x.toFixed(2), z: +g.z.toFixed(2) })) : null),
      groundAt: (x, z) => { const g = p.groundHeightAt(x, z); return g === null ? null : +g.toFixed(3); },
      openTerminal: () => D.lessonTerminal.openTerminal(),
      closeTerminal: () => D.lessonTerminal.close(),
      fakeProgress: (n, t) =>
        D.lessonTerminal.onMessage({ origin: window.location.origin, data: { type: "axiom-lesson-progress", passedCount: n, total: t } }),

      // The whole escape: stand somewhere, run with keys for N frames, and the moment a respawn
      // fires, keep simulating and take a full verdict at +1, +5, +20 and +60 frames.
      escape(x, y, z, yaw, frames, keys, jump, opts) {
        opts = opts || {};
        p.position.set(x, y + 1.3, z);
        p.velocity.set(0, 0, 0); p.grounded = true; p.sliding = false; p.slideTimer = 0;
        p.yaw = yaw; p.pitch = 0;
        for (let i = 0; i < 4; i++) p.updateCamera(1);
        const e0 = window.__r.events.length;
        const before = snapshotWorldState();
        let minY = Infinity, maxY = -Infinity, escapedAt = null, fallFrames = null;
        const verdicts = [];
        let respawnFrame = -1;
        let camWorst = 0, camBlockedFrames = 0, camMaxDist = 0;
        for (let n = 0; n < frames; n++) {
          p.input.keys.clear(); p.input.keysPressed.clear();
          for (const k of keys) p.input.keys.add(k);
          if (jump && p.grounded) p.input.keysPressed.add("Space");
          if (opts.openAtFrame != null && n === opts.openAtFrame) D.lessonTerminal.openTerminal();
          p.update(1 / 60);
          minY = Math.min(minY, p.position.y); maxY = Math.max(maxY, p.position.y);
          // "Escaped" means OVER THE VOID, measured — not "outside a radius". The first version of
          // this used (local lz > 55 && r > 14.55), which flagged every run that simply walked off
          // the deck onto the causeway with a bit of lateral offset and jogged home; it reported
          // three such runs as "escaped, never respawned" when the player had in fact ended up
          // safely on the hub disc. Nothing under the feet while airborne is the real thing.
          if (escapedAt === null && !p.grounded && p.groundHeightAt(p.position.x, p.position.z) === null) escapedAt = n;
          if (window.__r.events.length > e0 && respawnFrame < 0) {
            respawnFrame = n;
            fallFrames = escapedAt === null ? null : n - escapedAt;
            verdicts.push({ at: 0, ...inspect() });
          }
          if (respawnFrame >= 0) {
            const k = n - respawnFrame;
            const v = inspect();
            if (v.camUnderGround !== null) camWorst = Math.min(camWorst, v.camUnderGround);
            if (v.camBlocked) camBlockedFrames++;
            camMaxDist = Math.max(camMaxDist, v.camDist);
            if (k === 1 || k === 5 || k === 20 || k === 60) verdicts.push({ at: k, ...v });
            if (k > 90) break; // everything worth measuring has happened by here
          }
        }
        p.input.keys.clear();
        const after = snapshotWorldState();
        const ev = window.__r.events.slice(e0);
        return {
          respawns: ev.length, gates: ev.map((e) => e.gate), fellFrom: ev[0] ? ev[0].fromY : null,
          minY: +minY.toFixed(2), maxY: +maxY.toFixed(2), escapedAt, fallFrames, respawnFrame,
          verdicts, camWorstUnderGround: +camWorst.toFixed(3), camBlockedFrames, camMaxDist: +camMaxDist.toFixed(2),
          stateBefore: before, stateAfter: after,
          // Always taken, respawn or not — a run that escaped the ring and never respawned has to
          // be classifiable as "landed on an out-of-ring ledge" vs "still falling".
          end: inspect(),
        };
      },

      // Force a respawn from a given fall position, then measure the landing. This is how the
      // walk-out test gets an ACTUAL respawn point to stand on: the first version of this harness
      // measured walk-out from wherever the last escape run happened to end (a spot pinned against
      // the parapet), reported "stuck: 3", and was testing the parapet, not the recovery.
      respawnFrom(x, z) {
        p.position.set(x, -25, z);
        p.velocity.set(0, -18, 0); p.grounded = false; p.sliding = true; p.slideTimer = 0.4;
        const g = p.respawn();
        for (let i = 0; i < 2; i++) p.updateCamera(1 / 60);
        return { gate: g.name, ...inspect() };
      },

      // After a respawn, can the player actually leave? 8 headings, 150 frames of sprinting.
      walkOut(frames) {
        const home = p.position.clone();
        const res = [];
        for (let i = 0; i < 8; i++) {
          p.position.copy(home); p.velocity.set(0, 0, 0); p.grounded = true;
          p.sliding = false; p.slideTimer = 0; p.yaw = (i / 8) * Math.PI * 2;
          let minY = Infinity, moved = 0;
          const e0 = window.__r.events.length;
          for (let n = 0; n < frames; n++) {
            p.input.keys.clear(); p.input.keysPressed.clear();
            p.input.keys.add("KeyW"); p.input.keys.add("ShiftLeft");
            p.update(1 / 60);
            minY = Math.min(minY, p.position.y);
          }
          p.input.keys.clear();
          moved = Math.hypot(p.position.x - home.x, p.position.z - home.z);
          res.push({ yaw: i, moved: +moved.toFixed(2), minY: +minY.toFixed(2), respawned: window.__r.events.length - e0 });
        }
        p.position.copy(home); p.velocity.set(0, 0, 0); p.grounded = true;
        return { headings: res.length, stuck: res.filter((r) => r.moved < 0.5).length,
          fellAgain: res.filter((r) => r.respawned > 0).length, minMoved: Math.min(...res.map((r) => r.moved)) };
      },
    };
  });

  // Raycaster/Box3 constructors the page-side inspector needs.
  await page.evaluate(() => {
    const D = window.__axiomDebug;
    // Reach three's classes without importing: the scene graph is full of live instances.
    window.__B3 = D.world.colliders[0].box.constructor;
    let RC = null;
    // Player.groundHeightAt builds a Raycaster each call; grab the class off a temporary one.
    const probe = D.player.cameraCollideRay;
    RC = probe.constructor;
    window.__RC = RC;
  });

  // The runtime ring diagnostic (deliverable 3): what does the game itself say about the standing
  // envelope before and after the player builds inside the ring?
  out.ringDiagnostic_beforeBuild = await page.evaluate(() => window.__axiomDebug.world.ringDiagnostic());

  out.gateTable = await page.evaluate(() => window.__R.gateTable());
  // Every gate must be standing on real ground — measured, not assumed.
  out.gateGround = await page.evaluate(() => {
    const D = window.__axiomDebug;
    const T = D.world.RESPAWN_GATES;
    if (!T) return null;
    return T.map((g) => ({ name: g.name, ground: window.__R.groundAt(g.x, g.z) }));
  });

  const UX = -Math.SQRT1_2, UZ = -Math.SQRT1_2, NX = UZ, NZ = -UX;
  const toW = (lx, lz) => ({ x: UX * lz + NX * lx, z: UZ * lz + NZ * lx });

  // ---------------- V1: district — build the chain, stand on it, go over the rail -------------
  const v1 = [];
  for (let i = 0; i < 8; i++) {
    const phi = (i / 8) * Math.PI * 2;
    const w = toW(Math.sin(phi) * 12, 70 + Math.cos(phi) * 12);
    const chain = await page.evaluate(([x, z]) => window.__R.chainAt(x, z, 0, 1), [w.x, w.z]);
    if (!chain) continue;
    if (out.ringDiagnostic_afterBuild === undefined) {
      out.ringDiagnostic_afterBuild = await page.evaluate(() => window.__axiomDebug.world.ringDiagnostic());
    }
    const out2 = toW(Math.sin(phi) * 25, 70 + Math.cos(phi) * 25);
    const yaw = Math.atan2(out2.x - chain.x, out2.z - chain.z);
    for (const [name, keys, jump] of [["sprint", ["KeyW", "ShiftLeft"], false], ["sprint+jump", ["KeyW", "ShiftLeft"], true], ["slide+jump", ["KeyW", "ShiftLeft", "ControlLeft"], true]]) {
      const r = await page.evaluate(
        ([x, y, z, ya, f, k, j]) => window.__R.escape(x, y, z, ya, f, k, j, { ringEscape: true }),
        [chain.x, chain.platform, chain.z, yaw, 700, keys, jump]
      );
      v1.push({ bearing: Math.round((phi * 180) / Math.PI), mode: name, platform: chain.platform, ...r });
    }
    await page.evaluate(() => window.__R.clearBuild());
  }

  // ---------------- V2: hub rim — sprint straight off the r=42 ground disc ---------------------
  const v2 = [];
  for (let i = 0; i < 8; i++) {
    const t = (i / 8) * Math.PI * 2;
    const x = Math.cos(t) * 30, z = Math.sin(t) * 30;
    const g = await page.evaluate(([a, b]) => window.__R.groundAt(a, b), [x, z]);
    if (g === null) continue;
    const r = await page.evaluate(
      ([a, y, b, ya, f, k, j]) => window.__R.escape(a, y, b, ya, f, k, j, {}),
      [x, g, z, t, 900, ["KeyW", "ShiftLeft"], false]
    );
    v2.push({ bearing: Math.round((t * 180) / Math.PI), ...r });
  }

  // ---------------- V3: causeway — same chain, over the causeway rail --------------------------
  const v3 = [];
  for (const lz of [42, 48, 54]) {
    for (const side of [-1, 1]) {
      const w = toW(side * 2.5, lz);
      const chain = await page.evaluate(([x, z]) => window.__R.chainAt(x, z, 0, 1), [w.x, w.z]);
      if (!chain) continue;
      const target = toW(side * 20, lz);
      const yaw = Math.atan2(target.x - chain.x, target.z - chain.z);
      for (const [name, keys, jump] of [["sprint+jump", ["KeyW", "ShiftLeft"], true], ["slide+jump", ["KeyW", "ShiftLeft", "ControlLeft"], true]]) {
        const r = await page.evaluate(
          ([x, y, z, ya, f, k, j]) => window.__R.escape(x, y, z, ya, f, k, j, {}),
          [chain.x, chain.platform, chain.z, yaw, 900, keys, jump]
        );
        v3.push({ lz, side, mode: name, platform: chain.platform, ...r });
      }
      await page.evaluate(() => window.__R.clearBuild());
    }
  }

  // ---------------- V4: terminal opened/closed, and a fall WHILE it is open --------------------
  // Swept over the same bearings/modes as V1 rather than one bearing: the first version of this
  // block used a single heading, produced 0 respawns out of 2 runs, and therefore asserted nothing
  // about the case it exists to cover.
  const v4 = [];
  {
    await page.evaluate(() => { window.__R.fakeProgress(3, 8); window.__R.openTerminal(); });
    await page.waitForTimeout(400);
    await page.evaluate(() => window.__R.closeTerminal());
    await page.waitForTimeout(200);
    for (const bearing of [0, 90, 180, 270]) {
      const phi = (bearing * Math.PI) / 180;
      const w = toW(Math.sin(phi) * 12, 70 + Math.cos(phi) * 12);
      const chain = await page.evaluate(([x, z]) => window.__R.chainAt(x, z, 0, 1), [w.x, w.z]);
      if (!chain) continue;
      const target = toW(Math.sin(phi) * 25, 70 + Math.cos(phi) * 25);
      const yaw = Math.atan2(target.x - chain.x, target.z - chain.z);
      for (const [name, keys, jump] of [["sprint", ["KeyW", "ShiftLeft"], false], ["sprint+jump", ["KeyW", "ShiftLeft"], true], ["slide+jump", ["KeyW", "ShiftLeft", "ControlLeft"], true]]) {
        const a = await page.evaluate(
          ([x, y, z, ya, f, k, j]) => window.__R.escape(x, y, z, ya, f, k, j, { ringEscape: true }),
          [chain.x, chain.platform, chain.z, yaw, 700, keys, jump]
        );
        v4.push({ case: "after open+close", bearing, mode: name, ...a });
        // and now a fall that is already in progress when the overlay takes the keyboard
        const b = await page.evaluate(
          ([x, y, z, ya, f, k, j]) => window.__R.escape(x, y, z, ya, f, k, j, { ringEscape: true, openAtFrame: 40 }),
          [chain.x, chain.platform, chain.z, yaw, 700, keys, jump]
        );
        v4.push({ case: "terminal opens mid-fall", bearing, mode: name, ...b });
        await page.evaluate(() => window.__R.closeTerminal());
      }
      await page.evaluate(() => window.__R.clearBuild());
    }
  }

  // ---------------- Can the player leave EVERY respawn point? ---------------------------------
  // Forced respawn from a real fall state at each gate, then sprint out on 8 headings.
  out.walkOutPerGate = [];
  for (const g of out.gateTable) {
    const landed = await page.evaluate(([x, z]) => window.__R.respawnFrom(x, z), [g.x + 0.7, g.z + 0.7]);
    const walk = await page.evaluate(() => window.__R.walkOut(150));
    out.walkOutPerGate.push({ gate: g.name, landed, walk });
  }

  // ---------------- Verdict ------------------------------------------------------------------
  const all = [...v1, ...v2, ...v3, ...v4];
  const respawned = all.filter((r) => r.respawns > 0);
  const gateNames = new Set(out.gateTable ? out.gateTable.map((g) => g.name) : []);
  const bad = [];
  for (const r of respawned) {
    const v0 = r.verdicts.find((v) => v.at === 0);
    const v60 = r.verdicts.find((v) => v.at === 60);
    const why = [];
    if (!r.gates.every((g) => gateNames.size === 0 || gateNames.has(g))) why.push("gate not in RESPAWN_GATES");
    if (v0 && v0.ground === null) why.push("no ground under respawn");
    if (v0 && v0.aboveGround !== null && Math.abs(v0.aboveGround - 1.3) > 0.01) why.push(`capsule offset ${v0.aboveGround}`);
    if (v0 && (!v0.grounded || v0.sliding || v0.slideTimer > 0.001)) why.push("state not reset");
    if (v0 && v0.vel.some((c) => Math.abs(c) > 0.001)) why.push(`velocity ${v0.vel}`);
    if (v0 && v0.insideCollider > 0) why.push(`inside ${v0.insideCollider} collider(s)`);
    if (r.camWorstUnderGround < -0.05) why.push(`camera ${r.camWorstUnderGround} under ground`);
    if (r.camBlockedFrames > 0) why.push(`camera view-blocked ${r.camBlockedFrames} frames`);
    if (r.camMaxDist > 7) why.push(`camera ${r.camMaxDist} from player`);
    if (v60 && v60.ground === null) why.push("no ground 60 frames later");
    if (r.stateBefore.gateSealed !== r.stateAfter.gateSealed) why.push("gate seal changed");
    if (r.stateBefore.progressReadout !== r.stateAfter.progressReadout) why.push("lesson progress changed");
    if (r.stateBefore.iframeSrc !== r.stateAfter.iframeSrc) why.push("lesson iframe reloaded");
    if (why.length) bad.push({ ...r, why, verdicts: r.verdicts.filter((v) => v.at <= 5) });
  }

  const summarise = (rows, label) => ({
    label, runs: rows.length,
    respawns: rows.reduce((a, r) => a + r.respawns, 0),
    runsWithRespawn: rows.filter((r) => r.respawns > 0).length,
    minY: rows.length ? Math.min(...rows.map((r) => r.minY)) : null,
    gates: [...new Set(rows.flatMap((r) => r.gates))],
    neverRecovered: rows.filter((r) => r.minY < -5 && r.respawns === 0).length,
    // Escaped the ring but never came back — either they landed on an out-of-ring ledge above the
    // death plane (stuck) or they were still falling when the run ended (infinite fall). Reported
    // with their end state so the two are distinguishable, not lumped together.
    escapedNoRespawn: rows
      .filter((r) => r.escapedAt !== null && r.respawns === 0)
      .map((r) => ({ minY: r.minY, end: r.end })),
    maxFallFrames: Math.max(0, ...rows.map((r) => r.fallFrames || 0)),
  });

  out.V1_district = summarise(v1, "build platform -> over the parapet");
  out.V2_hubRim = summarise(v2, "sprint off the r=42 disc");
  out.V3_causeway = summarise(v3, "build platform on causeway -> over the rail");
  out.V4_terminal = summarise(v4, "after terminal open/close, and mid-fall open");
  // Explicit evidence that lesson-run and Gate state survive a fall, with a NON-DEFAULT progress
  // string in play (fakeProgress(3, 8) is pushed through the terminal's real onMessage handler
  // before V4). Comparing two identical default strings would prove nothing.
  out.stateEvidence = {
    v4WithRespawn: v4
      .filter((r) => r.respawns > 0)
      .map((r) => ({ case: r.case, bearing: r.bearing, mode: r.mode, before: r.stateBefore, after: r.stateAfter })),
    v1First: v1.filter((r) => r.respawns > 0).slice(0, 1).map((r) => ({ before: r.stateBefore, after: r.stateAfter })),
  };
  out.camera = {
    runsWithRespawn: respawned.length,
    worstCamUnderGround: respawned.length ? Math.min(...respawned.map((r) => r.camWorstUnderGround)) : null,
    totalCamBlockedFrames: respawned.reduce((a, r) => a + r.camBlockedFrames, 0),
    maxCamDist: respawned.length ? Math.max(...respawned.map((r) => r.camMaxDist)) : null,
  };
  out.FAILURES = { count: bad.length, of: respawned.length, sample: bad.slice(0, 4) };
  out.sampleVerdict = respawned[0] ? respawned[0].verdicts : null;

  await browser.close();
} catch (e) {
  out.fatal = String(e && e.stack ? e.stack : e);
} finally {
  kill(server.pid);
}
console.log(JSON.stringify(out, null, 2));
