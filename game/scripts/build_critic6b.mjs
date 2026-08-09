import { spawn } from "node:child_process";
import { chromium } from "playwright";

const port = 4714;
const SHOTDIR = "C:/Users/mithr/AppData/Local/Temp/claude/C--dev-math-aacmath/c81183fd-e91a-47e5-bfe3-a2d1ef76a237/scratchpad/shots";

function killTree(pid) {
  if (!pid) return;
  spawn("taskkill", ["/pid", String(pid), "/t", "/f"], { stdio: "ignore", shell: true });
}
function waitForServer(url, timeoutMs) {
  const start = Date.now();
  return new Promise((resolve, reject) => {
    const tryOnce = async () => {
      try { const res = await fetch(url); if (res.ok) return resolve(); } catch {}
      if (Date.now() - start > timeoutMs) return reject(new Error("timeout"));
      setTimeout(tryOnce, 250);
    };
    tryOnce();
  });
}

// Strategy: the game's camera is a third-person orbit/chase rig, not a simple FPS camera —
// reproducing precise reticle aim through it is unreliable and orthogonal to what's under test.
// Instead we drive BuildSystem's real update()/_place() code path directly: monkey-patch
// bs._aimHit to return a REAL THREE.Raycaster hit (correct point/face/object) obtained by
// raycasting straight down onto the exact surface we want to test, with only .distance
// overridden to be within PLACE_RANGE. This exercises the actual _ghostTargetFromHit,
// overlap-epsilon, and _place logic under test with zero camera-rig noise.
const INJECT = `
window.__t = {
  settle(frames) {
    return new Promise((res) => { let n=0; function step(){ n++; if(n>=frames) return res(); requestAnimationFrame(step);} requestAnimationFrame(step); });
  },
  rayDown(x, z, fromY, targets) {
    const d = window.__axiomDebug;
    // Grab the real THREE.Raycaster/Vector3 constructors off live instances already in the
    // scene graph — avoids depending on a separate module import resolving under Vite's dep
    // pre-bundling, which rewrote /node_modules/three/... to a hashed .vite/deps path and made
    // the direct <script type=module> import silently fail (window.__THREE stayed undefined).
    const Vector3 = d.player.position.constructor;
    const Raycaster = d.buildSystem.raycaster.constructor;
    const ray = new Raycaster(new Vector3(x, fromY || 250, z), new Vector3(0, -1, 0), 0, 500);
    const objs = targets === "scene" ? d.scene.children : d.world.colliders.map((c) => c.mesh);
    const hits = ray.intersectObjects(objs, true);
    if (!hits.length) return null;
    const h = hits[0];
    h.distance = 3; // pretend we're standing close, within PLACE_RANGE — point/face/object are real
    return h;
  },
  async testPlace(x, z, slotIdx, opts) {
    opts = opts || {};
    const hit = this.rayDown(x, z, opts.fromY, opts.targets);
    if (!hit) return { hitFound: false };
    return this.testPlaceHit(hit, slotIdx, opts);
  },
  async testPlaceHit(hit, slotIdx, opts) {
    opts = opts || {};
    const d = window.__axiomDebug;
    const bs = d.buildSystem;
    const origAimHit = bs._aimHit.bind(bs);
    bs._aimHit = () => hit;
    bs.selectSlot(slotIdx);
    await this.settle(3);
    const pre = this.readState();
    let post = null;
    if (opts.click !== false && bs._validPlacement) {
      window.dispatchEvent(new MouseEvent("mousedown", { button: 0 }));
      await this.settle(2);
      window.dispatchEvent(new MouseEvent("mouseup", { button: 0 }));
      await this.settle(2);
    }
    await this.settle(20); // let pop-in fx settle
    post = this.readState();
    bs._aimHit = origAimHit;
    return { hitFound: true, hitPoint: hit.point.toArray().map((v) => +v.toFixed(3)), pre, post };
  },
  // Re-check validity of an already-computed hit without placing (for overlap re-checks).
  async testCheck(x, z, slotIdx, opts) {
    opts = opts || {};
    const hit = this.rayDown(x, z, opts.fromY, opts.targets);
    if (!hit) return { hitFound: false };
    return this.testCheckHit(hit, slotIdx);
  },
  async testCheckHit(hit, slotIdx) {
    const d = window.__axiomDebug;
    const bs = d.buildSystem;
    const origAimHit = bs._aimHit.bind(bs);
    bs._aimHit = () => hit;
    bs.selectSlot(slotIdx);
    await this.settle(3);
    const state = this.readState();
    bs._aimHit = origAimHit;
    return { hitFound: true, hitPoint: hit.point.toArray().map((v) => +v.toFixed(3)), state };
  },
  // Store a hit under a name so it can be reused later (e.g. after the slot it points at has
  // since been covered by a newly placed piece) — this is what makes a REAL overlap-rejection
  // test possible: reuse the exact original ground/rock hit (same point, same underlying
  // terrain object) that a piece was placed from, simulating "a different ray that lands on
  // the same computed slot" per the code's own SAME_SLOT_EPSILON comment, rather than
  // re-raycasting after the fact (which would just hit the new piece's own top and compute an
  // adjacent stacking slot, not a real overlap).
  saveHit(x, z, name, opts) {
    opts = opts || {};
    const hit = this.rayDown(x, z, opts.fromY, opts.targets);
    if (hit) window.__savedHits = window.__savedHits || {};
    if (hit) window.__savedHits[name] = hit;
    return !!hit;
  },
  async testPlaceSaved(name, slotIdx, opts) { return this.testPlaceHit(window.__savedHits[name], slotIdx, opts); },
  async testCheckSaved(name, slotIdx) { return this.testCheckHit(window.__savedHits[name], slotIdx); },
  readState() {
    const d = window.__axiomDebug;
    const bs = d.buildSystem;
    return {
      validPlacement: bs._validPlacement,
      pendingPos: bs._pendingPos ? bs._pendingPos.toArray().map((v) => +v.toFixed(3)) : null,
      fillColor: "#" + bs.ghostFillMat.color.getHexString(),
      placedCount: bs.placed.length,
      lastPlaced: bs.placed.length ? { type: bs.placed[bs.placed.length-1].type, pos: bs.placed[bs.placed.length-1].position.toArray().map((v)=>+v.toFixed(3)) } : null,
    };
  },
  // For visual screenshots only — best-effort framing, not used for pass/fail logic.
  frame(px, py, pz, tx, ty, tz) {
    const d = window.__axiomDebug;
    d.player.position.set(px, py, pz);
    d.player.velocity.set(0,0,0);
    d.player.grounded = true;
    const dx = tx - px, dz = tz - pz, dy = ty - py;
    d.player.yaw = Math.atan2(dx, dz);
    d.player.pitch = Math.max(-1.1, Math.min(1.1, Math.atan2(dy, Math.hypot(dx,dz))));
  },
};
`;

function fmt(label, r) {
  if (!r.hitFound) return `${label}: NO HIT FOUND`;
  if (r.post) {
    return `${label}: hit=${JSON.stringify(r.hitPoint)} pre[valid=${r.pre.validPlacement} color=${r.pre.fillColor} pendingPos=${JSON.stringify(r.pre.pendingPos)}] post[placedCount=${r.post.placedCount} last=${JSON.stringify(r.post.lastPlaced)}]`;
  }
  return `${label}: hit=${JSON.stringify(r.hitPoint)} state[valid=${r.state.validPlacement} color=${r.state.fillColor} placedCount=${r.state.placedCount}]`;
}

async function main() {
  const server = spawn("npx", ["vite", "--port", String(port), "--strictPort"], {
    cwd: "C:\\dev\\math\\aacmath\\game", stdio: "pipe", shell: true,
  });
  const consoleErrors = [];
  try {
    await waitForServer(`http://localhost:${port}/`, 20000);
    const browser = await chromium.launch();
    const page = await browser.newPage({ viewport: { width: 1600, height: 900 } });
    page.on("console", (m) => { if (m.type()==="error") consoleErrors.push(m.text()); });
    page.on("pageerror", (e) => consoleErrors.push(String(e)));
    await page.goto(`http://localhost:${port}/`, { waitUntil: "load" });
    await page.waitForTimeout(1500);
    await page.evaluate(INJECT);

    const slot = { wall: 0, floor: 1, ramp: 2, roof: 3 };

    // ---- A-D: all four types placed directly on the dais top (real world y=0.6, non-grid) ----
    // Save the raw dais-surface hit for each spot BEFORE placing, so overlap can be re-tested
    // genuinely later (a fresh raycast after placing would just hit the new piece's own top).
    const spots = { floor: [3, 3], wall: [-3, 3], ramp: [3, -3], roof: [-3, -3] };
    for (const type of ["floor", "wall", "ramp", "roof"]) {
      const [x, z] = spots[type];
      await page.evaluate(({ x, z, type }) => window.__t.saveHit(x, z, `dais_${type}`), { x, z, type });
      const r = await page.evaluate(({ type, s }) => window.__t.testPlaceSaved(`dais_${type}`, s), { type, s: slot[type] });
      console.log(fmt(`${type} on dais (${x},${z})`, r));
    }

    await page.evaluate(() => window.__t.frame(-3, 4, 8, -3, 1.5, 0));
    await page.waitForTimeout(1800);
    await page.screenshot({ path: `${SHOTDIR}/build_critic6_dais_all_types.png` });

    // ---- E/F: stack wall then floor on top of the dais floor (2 and 3 levels above non-grid base) ----
    const wallOnFloor = await page.evaluate(() => window.__t.testPlace(3, 3, 0)); // wall on top of floor@(3,3)
    console.log(fmt("wall stacked on dais-floor (top-down hit)", wallOnFloor));
    const floorOnWall = await page.evaluate(() => window.__t.testPlace(3, 3, 1)); // floor on top of that wall
    console.log(fmt("floor stacked on that wall (3 levels above dais)", floorOnWall));

    await page.evaluate(() => window.__t.frame(0, 5, 8, 3, 3, 3));
    await page.waitForTimeout(1800);
    await page.screenshot({ path: `${SHOTDIR}/build_critic6_stack3.png` });

    // ---- G: overlap rejection still fires on the dais — reuse the ORIGINAL raw dais-surface
    // hit saved before the floor was placed there (a fresh raycast now would hit the 3-tall
    // stack sitting on it and compute a legitimate new slot on top, not a real overlap).
    const overlapCheck = await page.evaluate(() => window.__t.testCheckSaved("dais_floor", 1));
    console.log(fmt("re-check floor at occupied dais slot via ORIGINAL ground hit (expect INVALID/red)", overlapCheck));

    // ---- H: near dais rim ----
    for (const rx of [7.5, 8, 8.5]) {
      const rimHit = await page.evaluate((rx) => window.__t.rayDown(rx, 0, 250, undefined) !== null, rx);
      console.log(`rim probe x=${rx}, z=0: hit=${rimHit}`);
    }
    const rimPlace = await page.evaluate(() => window.__t.testPlace(7.5, 0, 1));
    console.log(fmt("floor near dais rim x=7.5", rimPlace));
    await page.evaluate(() => window.__t.frame(3, 4, 6, 7.5, 0.6, 0));
    await page.waitForTimeout(1800);
    await page.screenshot({ path: `${SHOTDIR}/build_critic6_dais_rim.png` });

    // ---- I: floating island (islandSpecs[0]: x=-40,y=14,z=-55 — real mesh, not in colliders) ----
    const islandHit = await page.evaluate(() => window.__t.rayDown(-40, -55, 250, "scene"));
    console.log("island raw surface hit:", islandHit ? JSON.stringify(islandHit.point) : "NONE");
    if (islandHit) {
      const [ix, iy, iz] = islandHit.point;
      const islandFloor = await page.evaluate(({ ix, iz }) => window.__t.testPlace(ix, iz, 1, { targets: "scene" }), { ix, iz });
      console.log(fmt(`floor on floating island surface (y=${iy.toFixed(3)}, non-grid)`, islandFloor));
      if (islandFloor.post && islandFloor.post.placedCount > 0) {
        const lp = islandFloor.post.lastPlaced.pos;
        const islandWall = await page.evaluate(({ x, z }) => window.__t.testPlace(x, z, 0, { targets: "scene" }), { x: lp[0], z: lp[2] });
        console.log(fmt("wall stacked on island floor", islandWall));
        const islandOverlap = await page.evaluate(({ x, z }) => window.__t.testCheck(x, z, 1, { targets: "scene" }), { x: lp[0], z: lp[2] });
        console.log(fmt("re-check floor at occupied island slot (expect INVALID/red)", islandOverlap));
      }
      await page.evaluate(({ ix, iy, iz }) => window.__t.frame(ix - 6, iy + 3, iz + 4, ix, iy, iz), { ix, iy, iz });
      await page.waitForTimeout(1800);
      await page.screenshot({ path: `${SHOTDIR}/build_critic6_island.png` });
    } else {
      console.log("ISLAND TEST SKIPPED: no surface mesh found at expected coordinates");
    }

    // ---- J: genuine two-piece overlap still rejected on flat ground (sanity baseline) ----
    const groundFloor1 = await page.evaluate(() => window.__t.testPlace(-20, 0, 1));
    console.log(fmt("baseline floor on flat ground", groundFloor1));
    const groundOverlap = await page.evaluate(() => window.__t.testCheck(-20, 0, 1));
    console.log(fmt("re-check same ground slot (expect INVALID/red)", groundOverlap));

    console.log("\n=== CONSOLE ERRORS ===");
    console.log(consoleErrors.length ? consoleErrors.join("\n") : "(none)");

    await browser.close();
  } finally {
    killTree(server.pid);
  }
}
main().catch((e) => { console.error(e); process.exitCode = 1; });
