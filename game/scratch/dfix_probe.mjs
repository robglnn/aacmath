// Extension of the critic's dcritic_fall.mjs. Same 216-run oblique sweep, but with the full
// movement vocabulary (sprint, sprint+jump, slide, slide+jump) and run from three places instead
// of one: inside the deck parapet ring, along the span between the causeway rails, and around the
// causeway mouth where the two enclosures meet.
//
// Mantles are counted exactly rather than inferred from a y jump: findMantleTarget is wrapped, so
// every ledge the player's own code would have accepted is recorded even if the snap is small.
// Respawns are counted the same way, by wrapping Player.respawn().
//
// Usage: node scratch/dfix_probe.mjs
import { spawn } from "node:child_process";
import { chromium } from "playwright";
import path from "node:path";

// --only=rim (etc) runs a single sweep group, for re-checking one fix without paying for all of
// them. Default is every group.
const ONLY = (process.argv.find((a) => a.startsWith("--only=")) || "").split("=")[1] || null;
const want = (g) => !ONLY || ONLY === g;
const port = 4659;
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
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 640, height: 400 } });
  page.on("console", (m) => { if (m.type() === "error") out.errors.push(m.text()); });
  page.on("pageerror", (e) => out.errors.push(String(e)));
  await page.goto(`http://localhost:${port}/`, { waitUntil: "load" });
  await page.waitForTimeout(4000);
  await page.evaluate(() => window.__axiomDebug.districtGate.open({ instant: true }));

  const UX = -Math.SQRT1_2, UZ = -Math.SQRT1_2, NX = UZ, NZ = -UX;
  const toW = (lx, lz) => ({ x: UX * lz + NX * lx, z: UZ * lz + NZ * lx });

  await page.evaluate(() => {
    const p = window.__axiomDebug.player;
    const origMantle = p.findMantleTarget.bind(p);
    const origRespawn = p.respawn.bind(p);
    window.__m = { mantles: 0, respawns: 0, gates: [] };
    p.findMantleTarget = (d) => {
      const r = origMantle(d);
      if (r) {
        window.__m.mantles++;
        window.__m.lastMantle = { y: +r.y.toFixed(2), from: +p.position.y.toFixed(2) };
      }
      return r;
    };
    p.respawn = () => {
      const g = origRespawn();
      window.__m.respawns++;
      window.__m.gates.push(g.name);
      return g;
    };
    const UX = -Math.SQRT1_2, UZ = -Math.SQRT1_2, NX = UZ, NZ = -UX;
    window.__q = {
      // keys held every frame; jump = press Space on every frame the player is grounded (the most
      // aggressive input a human can produce, not a single hop).
      // maxGround rejects a start whose ground is ABOVE the deck — i.e. a start standing on top of
      // a parapet wall, which groundHeightAt reports as walkable but the player can never get to
      // (the barrier keeps their collision box off it from both sides). Placing them there and
      // watching them fall measures the probe, not the world.
      run(x, z, yaw, frames, keys, jump, ringCheck, maxGround) {
        const g = p.groundHeightAt(x, z);
        if (g === null) return { err: 1 };
        if (maxGround != null && g > maxGround) return { err: 2 };
        p.position.set(x, g + 1.3, z);
        p.velocity.set(0, 0, 0);
        p.grounded = true;
        p.sliding = false;
        p.slideTimer = 0;
        p.yaw = yaw;
        const m0 = window.__m.mantles, r0 = window.__m.respawns;
        let minY = Infinity, maxY = -Infinity, escaped = null;
        for (let n = 0; n < frames; n++) {
          p.input.keys.clear();
          p.input.keysPressed.clear();
          for (const k of keys) p.input.keys.add(k);
          if (jump && p.grounded) p.input.keysPressed.add("Space");
          p.update(1 / 60);
          const q = p.position;
          minY = Math.min(minY, q.y);
          maxY = Math.max(maxY, q.y);
          const lz = UX * q.x + UZ * q.z, lx = NX * q.x + NZ * q.z;
          // "escaped" = outside the fenced footprint. The causeway mouth is a deliberate gap in
          // the deck ring and the span overlaps the deck from lz=55 out, so the corridor between
          // the causeway rails is excluded from the deck test — a player standing there is on the
          // path, not over the void.
          const onCauseway = Math.abs(lx) < 4.3 && lz < 57.6;
          if (escaped === null && !onCauseway) {
            if (lz > 55.0 && Math.hypot(lx, lz - 70) > 14.55)
              escaped = { n, lx: +lx.toFixed(2), lz: +lz.toFixed(2), y: +q.y.toFixed(2) };
            if (lz > 39 && lz <= 55.0 && Math.abs(lx) > 4.3)
              escaped = { n, lx: +lx.toFixed(2), lz: +lz.toFixed(2), y: +q.y.toFixed(2) };
          }
        }
        p.input.keys.clear();
        const q = p.position;
        return {
          mantles: window.__m.mantles - m0,
          respawns: window.__m.respawns - r0,
          minY: +minY.toFixed(2),
          maxY: +maxY.toFixed(2),
          escaped,
          end: [+q.x.toFixed(2), +q.y.toFixed(2), +q.z.toFixed(2)],
        };
      },
    };
  });

  const MODES = [
    ["sprint", ["KeyW", "ShiftLeft"], false],
    ["sprint+jump", ["KeyW", "ShiftLeft"], true],
    ["slide", ["KeyW", "ShiftLeft", "ControlLeft"], false],
    ["slide+jump", ["KeyW", "ShiftLeft", "ControlLeft"], true],
  ];
  const OFFS = [0, 25, 45, 65, 80, -25, -45, -65, -80];

  const sweep = async (label, starts, mode, ringCheck) => {
    const [name, keys, jump] = mode;
    const bad = [];
    let n = 0, mantles = 0;
    for (const [sx, sz, tx, tz] of starts) {
      const w = toW(sx, sz), t = toW(tx, tz);
      for (const off of OFFS) {
        const yaw = Math.atan2(t.x - w.x, t.z - w.z) + (off * Math.PI) / 180;
        const r = await page.evaluate(
          ([x, z, y, f, k, j, rc]) => window.__q.run(x, z, y, f, k, j, rc),
          [w.x, w.z, yaw, 300, keys, jump, ringCheck]
        );
        if (r.err) continue;
        n++;
        mantles += r.mantles;
        if (r.mantles || r.respawns || r.escaped || r.minY < -5)
          bad.push({ from: [sx, sz], off, ...r });
      }
    }
    return { label: `${label} / ${name}`, runs: n, mantles, failures: bad.length, bad: bad.slice(0, 10) };
  };

  // --- A. inside the deck parapet ring: 12 bearings x 9 obliques, all four movement modes -----
  const deckStarts = [];
  for (let i = 0; i < 12; i++) {
    const phi = (i / 12) * Math.PI * 2;
    deckStarts.push([Math.sin(phi) * 9.5, 70 + Math.cos(phi) * 9.5, Math.sin(phi) * 30, 70 + Math.cos(phi) * 30]);
  }
  // and a tighter ring of starts, so a run begins already inside the props' reach
  for (let i = 0; i < 12; i++) {
    const phi = (i / 12) * Math.PI * 2 + Math.PI / 12;
    deckStarts.push([Math.sin(phi) * 12.5, 70 + Math.cos(phi) * 12.5, Math.sin(phi) * 30, 70 + Math.cos(phi) * 30]);
  }
  out.deck = [];
  if (want("deck")) for (const m of MODES) out.deck.push(await sweep("deck ring", deckStarts, m, "deck"));

  // --- B. straight at each arrival prop, from four sides, jumping ------------------------------
  const props = [["steleL", -4.8, 57.2], ["steleR", 4.8, 57.2], ["obeliskA", -11.6, 63.0],
                 ["obeliskB", 11.6, 63.0], ["obeliskC", -11.6, 77.5], ["obeliskD", 11.6, 77.5],
                 ["bannerA", -11.0, 70.5], ["bannerB", 11.0, 70.5], ["bannerC", -6.2, 78.4],
                 ["bannerD", 6.2, 78.4], ["forgeAnvil", -8.4, 65.6], ["ringGate", 0, 81.0]];
  // Starts are kept INSIDE the parapet ring. A start on the 0.5-unit rim outside the rail is a
  // place the player cannot reach (that is what the ring is for) and a run from there measures
  // nothing about the ring; it only re-measures that an unfenced rim is unfenced.
  const propStarts = [];
  for (const [, plx, plz] of props)
    for (const a of [0, 45, 90, 135, 180, 225, 270, 315])
      for (const d of [3, 5]) {
        const rad = (a * Math.PI) / 180;
        const sx = plx + Math.sin(rad) * d, sz = plz + Math.cos(rad) * d;
        if (Math.hypot(sx, sz - 70) > 13.5) continue;
        propStarts.push([sx, sz, plx, plz]);
      }
  out.props = [];
  for (const m of want("props") ? [MODES[1], MODES[3]] : []) {
    const [name, keys, jump] = m;
    const bad = [];
    let n = 0, mantles = 0;
    for (const [sx, sz, tx, tz] of propStarts) {
      const w = toW(sx, sz), t = toW(tx, tz);
      const yaw = Math.atan2(t.x - w.x, t.z - w.z);
      const r = await page.evaluate(
        ([x, z, y, f, k, j, rc]) => window.__q.run(x, z, y, f, k, j, rc),
        [w.x, w.z, yaw, 200, keys, jump, "deck"]
      );
      if (r.err) continue;
      n++;
      mantles += r.mantles;
      if (r.mantles || r.respawns || r.escaped || r.minY < -5) bad.push({ from: [sx, sz], ...r });
    }
    out.props.push({ label: `straight at every prop / ${name}`, runs: n, mantles, failures: bad.length, bad: bad.slice(0, 10) });
  }

  // --- C. the span, between the causeway rails ------------------------------------------------
  const spanStarts = [];
  for (const lz of [41, 45, 48, 51, 54]) for (const lx of [-2.5, 0, 2.5]) spanStarts.push([lx, lz, lx * 8, lz + 2]);
  out.span = [];
  if (want("span")) for (const m of MODES) out.span.push(await sweep("span", spanStarts, m, "span"));

  // --- D. the causeway mouth, where the two enclosures meet ------------------------------------
  const mouthStarts = [];
  for (const lz of [53, 55, 56.5, 58]) for (const lx of [-3.4, -1.5, 0, 1.5, 3.4]) mouthStarts.push([lx, lz, lx * 6, lz + 4]);
  out.mouth = [];
  if (want("mouth")) for (const m of MODES) out.mouth.push(await sweep("causeway mouth", mouthStarts, m, "deck"));

  // --- D2. RIM HUNT. The deck ring has a deliberate gap where the causeway lands, and the deck
  // itself runs 0.5 units past the rail line. If the join between the causeway rails (which stop
  // at lz=55.6) and the first deck-ring segment is passable, a player could step around the OUTSIDE
  // of the fence and walk the unfenced rim. 24 headings from every point in that join.
  if (want("rim")) {
    const bad = [];
    const skipped = {};
    let n = 0, mantles = 0;
    // Starts are all REACHABLE: on the causeway between its rails, or well inside the deck ring.
    // maxGround then throws away any that would have placed the player on top of a rail.
    for (const lz of [53.0, 54.5, 55.4, 56.2, 57.0, 58.0, 59.5])
      for (const lx of [-3.4, -2.4, -1.0, 1.0, 2.4, 3.4]) {
        const w = toW(lx, lz);
        for (let h = 0; h < 24; h++) {
          const yaw = (h / 24) * Math.PI * 2;
          const r = await page.evaluate(
            ([x, z, y, f, k, j, rc, mg]) => window.__q.run(x, z, y, f, k, j, rc, mg),
            [w.x, w.z, yaw, 240, ["KeyW", "ShiftLeft"], true, "deck", 0.9]
          );
          if (r.err) { skipped[r.err] = (skipped[r.err] || 0) + 1; continue; }
          n++;
          mantles += r.mantles;
          if (r.mantles || r.respawns || r.escaped || r.minY < -5) bad.push({ from: [lx, lz], yaw: +yaw.toFixed(2), ...r });
        }
      }
    const byStart = {};
    for (const b of bad) byStart[b.from.join(",")] = (byStart[b.from.join(",")] || 0) + 1;
    out.rim = [{ label: "mouth/rim join, 24 headings / sprint+jump", runs: n, mantles,
                 failures: bad.length, skipped, byStart, bad: bad.slice(0, 6) }];
  }

  // --- E. the respawn table: is every gate point on clear ground? ------------------------------
  out.rim = out.rim || [];
  out.respawnGates = await page.evaluate(() => {
    const d = window.__axiomDebug;
    const p = d.player;
    // re-read the table through a fall from far away in each direction
    const res = [];
    for (const [name, x, z] of [["deck N", -60, -60], ["deck rim", -48, -62], ["span", -34, -34],
                                ["plaza", 5, 5], ["hub edge", 30, -10], ["spawn", 0, 6]]) {
      p.position.set(x, -25, z);
      p.velocity.set(0, -10, 0);
      const g = p.respawn();
      const q = p.position.clone();
      const gy = p.groundHeightAt(q.x, q.z);
      // does anything block where we landed?
      const hit = d.world.colliders.filter((c) => !c.isGround &&
        q.x + 0.4 > c.box.min.x && q.x - 0.4 < c.box.max.x &&
        q.z + 0.4 > c.box.min.z && q.z - 0.4 < c.box.max.z &&
        c.box.max.y > q.y - 0.72 && c.box.min.y < q.y + 0.72).length;
      // and can we walk away from it without falling?
      let fell = 0;
      for (const yaw of [0, 1.57, 3.14, 4.71]) {
        p.position.copy(q); p.velocity.set(0, 0, 0); p.grounded = true; p.yaw = yaw;
        for (let n = 0; n < 90; n++) {
          p.input.keys.clear(); p.input.keysPressed.clear();
          p.input.keys.add("KeyW"); p.input.keys.add("ShiftLeft");
          p.update(1 / 60);
        }
        p.input.keys.clear();
        if (p.position.y < -5) fell++;
      }
      res.push({ fellFrom: name, gate: g.name, landedGround: gy === null ? null : +gy.toFixed(2),
                 blockedBy: hit, walkOffFalls: fell });
    }
    return res;
  });

  await browser.close();
} finally { kill(server.pid); }

const groups = [...out.deck, ...out.props, ...out.span, ...out.mouth, ...(out.rim || [])];
out.totals = {
  runs: groups.reduce((a, g) => a + g.runs, 0),
  mantles: groups.reduce((a, g) => a + g.mantles, 0),
  failures: groups.reduce((a, g) => a + g.failures, 0),
};
out.pass =
  out.totals.mantles === 0 &&
  out.totals.failures === 0 &&
  out.errors.length === 0 &&
  out.respawnGates.every((r) => r.landedGround !== null && r.blockedBy === 0 && r.walkOffFalls === 0);
console.log(JSON.stringify(out, null, 1));
if (!out.pass) process.exitCode = 1;
