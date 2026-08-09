import { spawn } from "node:child_process";
import { chromium } from "playwright";

const port = 4712;
const SHOTDIR = "C:/Users/mithr/AppData/Local/Temp/claude/C--dev-math-aacmath/c81183fd-e91a-47e5-bfe3-a2d1ef76a237/scratchpad/shots";

function killTree(pid) {
  if (!pid) return;
  spawn("taskkill", ["/pid", String(pid), "/t", "/f"], { stdio: "ignore", shell: true });
}

function waitForServer(url, timeoutMs) {
  const start = Date.now();
  return new Promise((resolve, reject) => {
    const tryOnce = async () => {
      try {
        const res = await fetch(url);
        if (res.ok) return resolve();
      } catch {}
      if (Date.now() - start > timeoutMs) return reject(new Error("timeout"));
      setTimeout(tryOnce, 250);
    };
    tryOnce();
  });
}

const INJECT = `
window.__t = {
  settle(frames) {
    return new Promise((res) => {
      let n = 0;
      function step() { n++; if (n >= frames) return res(); requestAnimationFrame(step); }
      requestAnimationFrame(step);
    });
  },
  teleport(x, z, yOffset) {
    const d = window.__axiomDebug;
    const groundY = d.player.groundHeightAt(x, z);
    const y = (groundY == null ? 0 : groundY) + (yOffset != null ? yOffset : 1.3);
    d.player.position.set(x, y, z);
    d.player.velocity.set(0, 0, 0);
    d.player.grounded = true;
    d.player.sliding = false;
  },
  teleportExact(x, y, z) {
    const d = window.__axiomDebug;
    d.player.position.set(x, y, z);
    d.player.velocity.set(0, 0, 0);
    d.player.grounded = true;
    d.player.sliding = false;
  },
  async aimAt(tx, ty, tz, iterations, framesPerIter) {
    const d = window.__axiomDebug;
    iterations = iterations || 5;
    framesPerIter = framesPerIter || 14;
    for (let i = 0; i < iterations; i++) {
      await this.settle(framesPerIter);
      const camPos = d.camera.position.clone();
      const dx = tx - camPos.x, dy = ty - camPos.y, dz = tz - camPos.z;
      const len = Math.hypot(dx, dy, dz) || 1;
      const ux = dx / len, uy = dy / len, uz = dz / len;
      const yaw = Math.atan2(ux, uz);
      let pitch = Math.asin(Math.max(-1, Math.min(1, uy)));
      pitch = Math.max(-1.15, Math.min(1.15, pitch));
      d.player.yaw = yaw;
      d.player.pitch = pitch;
    }
    await this.settle(framesPerIter);
  },
  selectSlot(i) { window.__axiomDebug.buildSystem.selectSlot(i); },
  async place() {
    window.dispatchEvent(new MouseEvent("mousedown", { button: 0 }));
    await this.settle(2);
    window.dispatchEvent(new MouseEvent("mouseup", { button: 0 }));
    await this.settle(2);
  },
  readState() {
    const d = window.__axiomDebug;
    const bs = d.buildSystem;
    return {
      ghostVisible: bs.ghost.visible,
      ghostPos: bs.ghost.position.toArray().map((v) => +v.toFixed(3)),
      validPlacement: bs._validPlacement,
      pendingPos: bs._pendingPos ? bs._pendingPos.toArray().map((v) => +v.toFixed(3)) : null,
      fillColor: "#" + bs.ghostFillMat.color.getHexString(),
      placedCount: bs.placed.length,
      placed: bs.placed.map((p) => ({ type: p.type, pos: p.position.toArray().map((v) => +v.toFixed(3)) })),
      playerPos: d.player.position.toArray().map((v) => +v.toFixed(3)),
      activePiece: bs.activePieceLabel,
    };
  },
  // Find a mesh in the whole scene (not just colliders) directly below (x,z) from high above,
  // used to locate floating-island surfaces that were never registered as colliders.
  findSurfaceMesh(x, z) {
    const d = window.__axiomDebug;
    const THREE = window.__THREE;
    const ray = new THREE.Raycaster(new THREE.Vector3(x, 250, z), new THREE.Vector3(0, -1, 0), 0, 500);
    const hits = ray.intersectObjects(d.scene.children, true);
    if (!hits.length) return null;
    return { point: hits[0].point.toArray(), uuid: hits[0].object.uuid, name: hits[0].object.name };
  },
  // Register an arbitrary scene mesh (found by uuid) as a real collider so player.groundHeightAt
  // and buildSystem's raycaster (both of which only ever look at the colliders array) can see it,
  // simulating "this surface is walkable/buildable ground" for a mesh that currently isn't wired
  // into world.colliders at all (used to test floating islands).
  registerCollider(uuid) {
    const d = window.__axiomDebug;
    const THREE = window.__THREE;
    let mesh = null;
    d.scene.traverse((o) => { if (o.uuid === uuid) mesh = o; });
    if (!mesh) return false;
    mesh.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(mesh);
    d.world.colliders.push({ mesh, box, static: true, isGround: true });
    return true;
  },
};
`;

function fmt(state) {
  return `valid=${state.validPlacement} color=${state.fillColor} placedCount=${state.placedCount} pendingPos=${JSON.stringify(state.pendingPos)}`;
}

async function main() {
  const server = spawn("npx", ["vite", "--port", String(port), "--strictPort"], {
    cwd: "C:\\dev\\math\\aacmath\\game",
    stdio: "pipe",
    shell: true,
  });
  const consoleErrors = [];
  const results = [];
  try {
    await waitForServer(`http://localhost:${port}/`, 20000);
    const browser = await chromium.launch();
    const page = await browser.newPage({ viewport: { width: 1600, height: 900 } });
    page.on("console", (m) => { if (m.type() === "error") consoleErrors.push(m.text()); });
    page.on("pageerror", (e) => consoleErrors.push(String(e)));
    await page.goto(`http://localhost:${port}/`, { waitUntil: "load" });
    await page.waitForTimeout(1500);
    // Expose THREE from the module graph for our injected helpers.
    await page.evaluate(() => {
      // three is already loaded as a module; grab a live instance via an existing mesh's constructor chain
    });
    await page.addScriptTag({ type: "module", content: `import * as THREE from "/node_modules/three/build/three.module.js"; window.__THREE = THREE;` });
    await page.waitForTimeout(300);
    await page.evaluate(INJECT);

    const log = (label, state) => {
      results.push({ label, state });
      console.log(`${fmt(state)}  <- ${label}`);
    };

    // ---- A/B/C/D: all four piece types placed directly on the dais (non-grid Y = 0.6) ----
    const daisSpots = {
      floor: [3, 3],
      wall: [-3, 3],
      ramp: [3, -3],
      roof: [-3, -3],
    };
    const slotIdx = { wall: 0, floor: 1, ramp: 2, roof: 3 };
    for (const type of ["floor", "wall", "ramp", "roof"]) {
      const [x, z] = daisSpots[type];
      await page.evaluate(({ x, z }) => window.__t.teleport(x - 3, z, 1.3), { x, z });
      await page.evaluate((i) => window.__t.selectSlot(i), slotIdx[type]);
      await page.evaluate(({ x, z }) => window.__t.aimAt(x, 0.6, z, 5, 14), { x, z });
      const pre = await page.evaluate(() => window.__t.readState());
      log(`${type} on dais: pre-place aim`, pre);
      await page.evaluate(() => window.__t.place());
      await page.waitForTimeout(500);
      const post = await page.evaluate(() => window.__t.readState());
      log(`${type} on dais: post-place`, post);
    }
    await page.evaluate(() => window.__t.teleport(-8, 8, 2.4));
    await page.evaluate(() => window.__t.aimAt(0, 1, 0, 4, 12));
    await page.screenshot({ path: `${SHOTDIR}/build_critic6_dais_all_types.png` });

    // ---- E/F: stack 2 more levels on top of the dais floor (non-grid base, 3 levels deep) ----
    await page.evaluate(() => window.__t.teleport(3 - 3, 3, 1.3));
    await page.evaluate(() => window.__t.selectSlot(0)); // wall
    await page.evaluate(() => window.__t.aimAt(3, 0.71, 3, 5, 14)); // aim at floor's real top face
    const preStack1 = await page.evaluate(() => window.__t.readState());
    log("wall stacked on dais-floor: pre-place (aiming at floor top)", preStack1);
    await page.evaluate(() => window.__t.place());
    await page.waitForTimeout(500);
    const postStack1 = await page.evaluate(() => window.__t.readState());
    log("wall stacked on dais-floor: post-place", postStack1);

    await page.evaluate(() => window.__t.teleport(3 - 3, 3, 1.3));
    await page.evaluate(() => window.__t.selectSlot(1)); // floor
    const wallTop = postStack1.placed[postStack1.placed.length - 1].pos[1] + 1.5;
    await page.evaluate((wallTop) => window.__t.aimAt(3, wallTop, 3, 5, 14), wallTop);
    const preStack2 = await page.evaluate(() => window.__t.readState());
    log("floor stacked on that wall (3 levels above dais): pre-place", preStack2);
    await page.evaluate(() => window.__t.place());
    await page.waitForTimeout(500);
    const postStack2 = await page.evaluate(() => window.__t.readState());
    log("floor stacked on that wall (3 levels above dais): post-place", postStack2);
    await page.evaluate(() => window.__t.teleport(-2, 8, 3.5));
    await page.evaluate(() => window.__t.aimAt(3, 2, 3, 4, 12));
    await page.screenshot({ path: `${SHOTDIR}/build_critic6_stack3.png` });

    // ---- G: overlap rejection still works on the dais ----
    await page.evaluate(() => window.__t.teleport(3 - 3, 3, 1.3));
    await page.evaluate(() => window.__t.selectSlot(1)); // floor
    await page.evaluate(() => window.__t.aimAt(3, 0.6, 3, 5, 14));
    const overlapState = await page.evaluate(() => window.__t.readState());
    log("re-aim floor at already-occupied dais floor slot (expect INVALID/red)", overlapState);

    // ---- H: near dais rim (radius ~8, near octagon edge) ----
    await page.evaluate(() => window.__t.teleport(4, 0, 1.3));
    await page.evaluate(() => window.__t.selectSlot(1)); // floor
    await page.evaluate(() => window.__t.aimAt(8, 0.6, 0, 5, 14));
    const rimState = await page.evaluate(() => window.__t.readState());
    log("floor near dais rim (x~8)", rimState);
    if (rimState.pendingPos) {
      await page.evaluate(() => window.__t.place());
      await page.waitForTimeout(500);
      const rimPost = await page.evaluate(() => window.__t.readState());
      log("floor near dais rim: post-place", rimPost);
    }
    await page.evaluate(() => window.__t.teleport(0, 0, 3.5));
    await page.evaluate(() => window.__t.aimAt(8, 0.6, 0, 4, 12));
    await page.screenshot({ path: `${SHOTDIR}/build_critic6_dais_rim.png` });

    // ---- I: floating island (World.js islandSpecs[0] = x:-40,y:14,z:-55) ----
    const islandSurf = await page.evaluate(() => window.__t.findSurfaceMesh(-40, -55));
    log("island raw surface probe (whole-scene raycast, not colliders)", { validPlacement: null, fillColor: "", placedCount: 0, pendingPos: islandSurf && islandSurf.point });
    let islandOk = false;
    if (islandSurf) {
      islandOk = await page.evaluate((uuid) => window.__t.registerCollider(uuid), islandSurf.uuid);
    }
    log(`island mesh registerCollider result`, { validPlacement: islandOk, fillColor: "", placedCount: 0, pendingPos: null });
    if (islandSurf && islandOk) {
      const [ix, iy, iz] = islandSurf.point;
      await page.evaluate(({ ix, iy, iz }) => window.__t.teleportExact(ix - 3, iy + 1.3, iz), { ix, iy, iz });
      await page.evaluate(() => window.__t.selectSlot(1)); // floor
      await page.evaluate(({ ix, iy, iz }) => window.__t.aimAt(ix, iy, iz, 6, 16), { ix, iy, iz });
      const islandPre = await page.evaluate(() => window.__t.readState());
      log(`floor on floating island (surface y=${iy.toFixed(3)}, non-grid): pre-place`, islandPre);
      await page.evaluate(() => window.__t.place());
      await page.waitForTimeout(500);
      const islandPost = await page.evaluate(() => window.__t.readState());
      log("floor on floating island: post-place", islandPost);

      if (islandPost.placedCount > 0) {
        const lastPos = islandPost.placed[islandPost.placed.length - 1].pos;
        // stack a wall on top of the island floor
        await page.evaluate(() => window.__t.selectSlot(0)); // wall
        await page.evaluate((lp) => window.__t.aimAt(lp[0], lp[1] + 0.11, lp[2], 6, 16), lastPos);
        const islandStackPre = await page.evaluate(() => window.__t.readState());
        log("wall stacked on island floor: pre-place", islandStackPre);
        await page.evaluate(() => window.__t.place());
        await page.waitForTimeout(500);
        const islandStackPost = await page.evaluate(() => window.__t.readState());
        log("wall stacked on island floor: post-place", islandStackPost);

        // overlap check on the island
        await page.evaluate((lp) => window.__t.aimAt(lp[0], lp[1], lp[2], 5, 14), lastPos);
        const islandOverlap = await page.evaluate(() => window.__t.readState());
        log("re-aim at island floor slot (expect INVALID/red)", islandOverlap);
      }
      await page.evaluate(({ ix, iy, iz }) => window.__t.teleportExact(ix - 5, iy + 3, iz + 2), { ix, iy, iz });
      await page.evaluate(({ ix, iy, iz }) => window.__t.aimAt(ix, iy, iz, 4, 12), { ix, iy, iz });
      await page.screenshot({ path: `${SHOTDIR}/build_critic6_island.png` });
    }

    console.log("\n=== SUMMARY ===");
    for (const r of results) console.log(`${fmt(r.state)}  <- ${r.label}`);

    console.log("\n=== CONSOLE ERRORS ===");
    console.log(consoleErrors.length ? consoleErrors.join("\n") : "(none)");

    await browser.close();
  } finally {
    killTree(server.pid);
  }
}
main().catch((e) => { console.error(e); process.exitCode = 1; });
