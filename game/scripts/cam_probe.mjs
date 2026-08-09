// Composition probe for the third-person camera.
//
// Boots the game headlessly and, instead of eyeballing a screenshot, measures the framing
// numerically off the live scene graph via window.__axiomDebug:
//   * ground fraction  - scanning screen columns top->bottom, the topmost row whose first hit is
//                        the flat plaza surface (hit point at the player's foot plane, normal up).
//                        Reported as a fraction of frame height measured up from the bottom edge.
//   * crosshair        - what a screen-centre ray hits, and specifically whether it hits the
//                        character (a previous critic round requires zero character hits).
//   * character extents- the character's world bounding box projected to NDC, so head/feet screen
//                        rows can be checked against the frame edges and the HUD hotbar.
//
// Usage: node scripts/cam_probe.mjs [--actions="KeyW:1500"] [--hold] [--wait=3500]
import { spawn } from "node:child_process";
import { chromium } from "playwright";
import path from "node:path";

const args = process.argv.slice(2);
const getFlag = (name, def) => {
  const hit = args.find((a) => a.startsWith(`--${name}=`));
  return hit ? hit.split("=").slice(1).join("=") : def;
};
const actions = getFlag("actions", "");
const holdLast = args.includes("--hold");
const waitMs = Number(getFlag("wait", "3500"));
const width = Number(getFlag("width", "1760"));
const height = Number(getFlag("height", "990"));
const port = Number(getFlag("port", String(4200 + Math.floor(Math.random() * 400))));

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
      if (Date.now() - start > timeoutMs) return reject(new Error("dev server did not start"));
      setTimeout(tryOnce, 250);
    };
    tryOnce();
  });
}

async function holdForGameTime(page, gameMs) {
  const frames = Math.max(1, Math.ceil(gameMs / (1000 / 60)));
  const capMs = Math.max(5000, gameMs * 8);
  await page.evaluate(
    ([n, cap]) =>
      new Promise((resolve) => {
        let seen = 0;
        const deadline = performance.now() + cap;
        const tick = () => {
          if (++seen >= n || performance.now() > deadline) return resolve();
          requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }),
    [frames, capMs]
  );
}

const probeFn = (settle) => {
  const { scene, camera, player } = window.__axiomDebug;
  // Settle the smoothed follow camera: headless software GL renders too few frames for the
  // per-frame lerp to converge, so without this every measurement describes a camera still
  // gliding inward rather than the one the 60fps game actually shows.
  for (let i = 0; i < settle; i++) player.updateCamera(1 / 30);
  const ray = player.cameraCollideRay;
  const reset = () => {
    ray.far = Infinity;
    ray.near = 0;
  };
  const isCharacter = (obj) => {
    for (let o = obj; o; o = o.parent) if (o === player.character) return true;
    return false;
  };
  // Feet plane: capsule centre minus (height/2 + radius).
  const footY = player.position.y - (1.8 / 2 + 0.4);

  const cast = (ndcX, ndcY) => {
    reset();
    ray.setFromCamera({ x: ndcX, y: ndcY }, camera);
    const hits = ray.intersectObject(scene, true);
    for (const h of hits) {
      if (!h.object.visible) continue;
      const mat = h.object.material;
      if (mat && mat.transparent && mat.opacity < 0.35) continue;
      return h;
    }
    return null;
  };

  const classify = (h) => {
    if (!h) return "sky";
    if (isCharacter(h.object)) return "character";
    // Flat plaza/ground surface at the player's own foot plane, facing up.
    const n = h.face ? h.face.normal.clone().transformDirection(h.object.matrixWorld) : null;
    if (Math.abs(h.point.y - footY) < 0.45 && n && n.y > 0.85) return "ground";
    return "world";
  };

  // Scan several columns; the plaza is what we want to shrink, so take the column-wise
  // topmost ground row and report the worst (highest) one plus the median.
  // A full per-pixel scan is far too slow (every cast walks the whole scene graph), so each
  // column gets a coarse sweep to bracket the top of the plaza and then a short bisection to
  // pin the boundary down to well under a percent of frame height.
  const COLS = [-0.7, -0.35, 0, 0.35, 0.7];
  const COARSE = 14;
  const perCol = COLS.map((cx) => {
    let topGroundNdc = -1; // -1 = bottom edge => plaza occupies nothing
    let firstNonGround = null;
    let bottomIsGround = classify(cast(cx, -0.995)) === "ground";
    for (let i = 0; i < COARSE; i++) {
      const ndcY = -1 + (2 * (i + 0.5)) / COARSE;
      if (classify(cast(cx, ndcY)) === "ground") topGroundNdc = ndcY;
      else if (firstNonGround === null && topGroundNdc > -1) firstNonGround = ndcY;
    }
    if (firstNonGround !== null) {
      let lo = topGroundNdc;
      let hi = firstNonGround;
      for (let i = 0; i < 8; i++) {
        const mid = (lo + hi) / 2;
        if (classify(cast(cx, mid)) === "ground") lo = mid;
        else hi = mid;
      }
      topGroundNdc = lo;
    }
    // fraction of frame height, measured up from the bottom edge
    return { cx, frac: Number(((topGroundNdc + 1) / 2).toFixed(3)), bottomIsGround };
  });

  const centre = cast(0, 0);
  const centreKind = classify(centre);
  const centreName = centre ? centre.object.name || centre.object.type : "none";

  // Character screen extents.
  let minY = Infinity,
    maxY = -Infinity,
    minX = Infinity,
    maxX = -Infinity;
  const pts = [];
  player.character.updateWorldMatrix(true, true);
  player.character.traverse((o) => {
    if (!o.isMesh || !o.geometry) return;
    o.geometry.computeBoundingBox();
    const bb = o.geometry.boundingBox;
    for (let i = 0; i < 8; i++) {
      const v = { x: i & 1 ? bb.max.x : bb.min.x, y: i & 2 ? bb.max.y : bb.min.y, z: i & 4 ? bb.max.z : bb.min.z };
      const p = new camera.position.constructor(v.x, v.y, v.z);
      p.applyMatrix4(o.matrixWorld).project(camera);
      pts.push(p);
    }
  });
  for (const p of pts) {
    minY = Math.min(minY, p.y);
    maxY = Math.max(maxY, p.y);
    minX = Math.min(minX, p.x);
    maxX = Math.max(maxX, p.x);
  }
  reset();

  // Camera aim, for reference.
  const dir = new camera.position.constructor();
  camera.getWorldDirection(dir);
  const pitchDeg = (Math.asin(dir.y) * 180) / Math.PI;

  // Exact feet/head screen rows (the mesh bounding boxes include parts that overhang the boots,
  // so project the capsule's foot point and the authored mesh height instead).
  const V = camera.position.constructor;
  const projRow = (p) => (1 - p.clone().project(camera).y) / 2;
  const feetPt = new V(player.position.x, footY, player.position.z);
  const headPt = new V(player.position.x, footY + 2.03, player.position.z);

  // Horizontal camera->player distance. Compared against camDistance it shows whether the
  // collision raycast is pulling the camera in (or the follow lerp has not settled).
  const camHoriz = Math.hypot(camera.position.x - player.position.x, camera.position.z - player.position.z);

  return {
    perCol,
    groundFracMax: Math.max(...perCol.map((c) => c.frac)),
    groundFracMedian: perCol.map((c) => c.frac).sort((a, b) => a - b)[Math.floor(perCol.length / 2)],
    centreKind,
    centreName,
    centreDist: centre ? Number(centre.distance.toFixed(2)) : null,
    charTopFromTop: (1 - maxY) / 2, // 0 = top edge
    charBottomFromTop: (1 - minY) / 2, // 1 = bottom edge
    charHeightFrac: (maxY - minY) / 2,
    charCentreX: (minX + maxX) / 2,
    camPitchDeg: Number(pitchDeg.toFixed(2)),
    camY: Number(camera.position.y.toFixed(2)),
    playerPitchDeg: Number(((player.pitch * 180) / Math.PI).toFixed(2)),
    camDistToPivot: Number(camera.position.distanceTo(player.position).toFixed(2)),
    horizonFromBottom: Number(((31 - pitchDeg) / 62).toFixed(3)),
    feetRowFromTop: Number(projRow(feetPt).toFixed(3)),
    headRowFromTop: Number(projRow(headPt).toFixed(3)),
    charScreenHeight: Number((projRow(feetPt) - projRow(headPt)).toFixed(3)),
    camDistanceWanted: player.camDistance,
    camHoriz: Number(camHoriz.toFixed(2)),
    camAbovePlaza: Number((camera.position.y - footY).toFixed(2)),
    footY: Number(footY.toFixed(2)),
    playerState: player.state,
  };
};

// Cheap per-state check: one screen-centre ray plus the character's screen-space box, so the
// crosshair's clearance from the silhouette is a number rather than an impression.
const centreFn = ([settle, label]) => {
  const { scene, camera, player } = window.__axiomDebug;
  for (let i = 0; i < settle; i++) player.updateCamera(1 / 30);
  const ray = player.cameraCollideRay;
  ray.far = Infinity;
  ray.near = 0;
  ray.setFromCamera({ x: 0, y: 0 }, camera);
  const hits = ray.intersectObject(scene, true).filter((h) => {
    const m = h.object.material;
    return h.object.visible && !(m && m.transparent && m.opacity < 0.35);
  });
  const isChar = (o) => {
    for (let n = o; n; n = n.parent) if (n === player.character) return true;
    return false;
  };
  const first = hits[0] || null;
  const V = camera.position.constructor;
  let minX = Infinity,
    maxX = -Infinity,
    minY = Infinity,
    maxY = -Infinity;
  player.character.updateWorldMatrix(true, true);
  player.character.traverse((o) => {
    if (!o.isMesh || !o.geometry) return;
    o.geometry.computeBoundingBox();
    const bb = o.geometry.boundingBox;
    for (let i = 0; i < 8; i++) {
      const p = new V(i & 1 ? bb.max.x : bb.min.x, i & 2 ? bb.max.y : bb.min.y, i & 4 ? bb.max.z : bb.min.z);
      p.applyMatrix4(o.matrixWorld).project(camera);
      minX = Math.min(minX, p.x);
      maxX = Math.max(maxX, p.x);
      minY = Math.min(minY, p.y);
      maxY = Math.max(maxY, p.y);
    }
  });
  const footY = player.position.y - 1.3;
  const feetRow = (1 - new V(player.position.x, footY, player.position.z).project(camera).y) / 2;
  return {
    state: label,
    playerState: player.state,
    centreKind: first ? (isChar(first.object) ? "character" : "world") : "sky",
    centreDist: first ? Number(first.distance.toFixed(1)) : null,
    // Horizontal gap in NDC between the crosshair (x=0) and the nearest edge of the character box.
    crosshairGapX: Number((minX > 0 ? minX : maxX < 0 ? -maxX : 0).toFixed(3)),
    feetRowFromTop: Number(feetRow.toFixed(3)),
    charBoxRows: [Number(((1 - maxY) / 2).toFixed(3)), Number(((1 - minY) / 2).toFixed(3))],
  };
};

async function main() {
  const server = spawn("npx", ["vite", "--port", String(port), "--strictPort"], {
    cwd: path.resolve(import.meta.dirname, ".."),
    stdio: "pipe",
    shell: true,
  });
  server.stderr.on("data", (d) => process.stderr.write(`[vite] ${d}`));
  try {
    await waitForServer(`http://localhost:${port}/`, 20000);
    const browser = await chromium.launch();
    const page = await browser.newPage({ viewport: { width, height } });
    const errors = [];
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    page.on("pageerror", (e) => errors.push(String(e)));
    await page.goto(`http://localhost:${port}/`, { waitUntil: "load" });
    await page.waitForTimeout(waitMs);
    if (actions) {
      const steps = actions.split(",");
      for (let i = 0; i < steps.length; i++) {
        const [key, ms] = steps[i].split(":");
        const isLast = i === steps.length - 1;
        await page.keyboard.down(key);
        await holdForGameTime(page, Number(ms) || 300);
        if (!(holdLast && isLast)) await page.keyboard.up(key);
      }
      if (!holdLast) await holdForGameTime(page, 300);
    }
    const settle = Number(getFlag("settle", "90"));
    const out = await page.evaluate(probeFn, settle);
    console.log(JSON.stringify(out, null, 2));

    // Crosshair guard: an earlier critic round required a screen-centre ray to miss the character
    // in every movement state, which is what the lateral shoulder offset buys. Re-check it here
    // rather than trusting the idle frame, since running/sliding swing the silhouette around.
    if (!args.includes("--no-sweep")) {
      const states = [
        ["idle", []],
        ["walk", ["KeyW"]],
        ["sprint", ["ShiftLeft", "KeyW"]],
        ["strafeL", ["KeyA"]],
        ["strafeR", ["KeyD"]],
        ["back", ["KeyS"]],
        ["jump", ["Space"]],
        ["slide", ["ShiftLeft", "KeyW", "ControlLeft"]],
      ];
      const sweep = [];
      for (const [name, keys] of states) {
        for (const k of keys) await page.keyboard.down(k);
        await holdForGameTime(page, 700);
        sweep.push(await page.evaluate(centreFn, [settle, name]));
        for (const k of keys) await page.keyboard.up(k);
        await holdForGameTime(page, 250);
      }
      console.log("CROSSHAIR SWEEP");
      console.log(JSON.stringify(sweep, null, 1));
      const bad = sweep.filter((s) => s.centreKind === "character");
      console.log(bad.length ? `FAIL: crosshair on character in ${bad.length} state(s)` : "OK: crosshair clear of character in all states");
    }
    await browser.close();
    if (errors.length) {
      console.error("CONSOLE ERRORS:");
      for (const e of errors) console.error(" -", e);
      process.exitCode = 1;
    }
  } finally {
    killTree(server.pid);
  }
}

main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
