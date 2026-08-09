// Diagnostic: where does the hero's cast shadow land, in world and in screen space?
// Boots the game, settles the camera, then projects the ground-plane shadow of the
// character's bounding box onto the screen via the live camera.
import { spawn } from "node:child_process";
import { chromium } from "playwright";
import path from "node:path";

const port = 4900 + Math.floor(Math.random() * 200);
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
      if (Date.now() - start > timeoutMs) return reject(new Error("no server"));
      setTimeout(tryOnce, 250);
    };
    tryOnce();
  });
}

const server = spawn("npx", ["vite", "--port", String(port), "--strictPort"], {
  cwd: path.resolve(import.meta.dirname, ".."),
  stdio: "pipe",
  shell: true,
});
try {
  await waitForServer(`http://localhost:${port}/`, 20000);
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1760, height: 990 } });
  page.on("pageerror", (e) => console.error("PAGEERROR", String(e)));
  await page.goto(`http://localhost:${port}/`, { waitUntil: "load" });
  await page.waitForTimeout(3500);
  const out = await page.evaluate(() => {
    const d = window.__axiomDebug;
    const THREE = window.__THREE_DEVTOOLS__ ? null : null;
    const p = d.player;
    for (let i = 0; i < 90; i++) p.updateCamera(1 / 30);
    const cam = d.camera;
    cam.updateMatrixWorld(true);
    // find the sun
    let sun = null;
    d.scene.traverse((o) => {
      if (o.isDirectionalLight && o.castShadow) sun = o;
    });
    const L = sun.position.clone().normalize(); // direction FROM origin TO light
    const pos = p.position;
    const W = 1760;
    const H = 990;
    const proj = (v) => {
      const q = v.clone().project(cam);
      return [Math.round(((q.x + 1) / 2) * W), Math.round(((1 - q.y) / 2) * H), q.z];
    };
    // ground plane candidates
    const planes = [0.9, 0.45, 0.0];
    const res = {};
    const V = pos.constructor;
    for (const gy of planes) {
      const pts = {};
      for (const [name, h] of [["feet", 0.0], ["hip", 0.95], ["head", 1.75]]) {
        // point on body
        const wx = pos.x, wz = pos.z, wy = (p.groundY !== undefined ? p.groundY : 0.9) + h;
        // travel along -L until y == gy
        const t = (wy - gy) / L.y;
        const sx = wx - L.x * t;
        const sz = wz - L.z * t;
        pts[name] = { world: [+sx.toFixed(2), gy, +sz.toFixed(2)], screen: proj(new V(sx, gy, sz)) };
      }
      res["plane_y=" + gy] = pts;
    }
    const sc = sun.shadow.camera;
    const dbg = {
      projElems: Array.from(sc.projectionMatrix.elements).map((v) => +v.toFixed(5)),
      shadowMapExists: !!sun.shadow.map,
      shadowMapSize: sun.shadow.map ? [sun.shadow.map.width, sun.shadow.map.height] : null,
      shadowMapEnabled: null,
      lightSpace: null,
    };
    // player position in shadow-camera clip space
    {
      const v = p.position.clone();
      v.project(sc);
      dbg.lightSpace = v.toArray().map((n) => +n.toFixed(3));
    }
    return {
      dbg,
      sunPos: sun.position.toArray(),
      elevationDeg: +((Math.asin(L.y) * 180) / Math.PI).toFixed(1),
      shadowCam: {
        l: sun.shadow.camera.left, r: sun.shadow.camera.right,
        t: sun.shadow.camera.top, b: sun.shadow.camera.bottom,
        near: sun.shadow.camera.near, far: sun.shadow.camera.far,
        map: sun.shadow.mapSize.toArray(), radius: sun.shadow.radius,
        bias: sun.shadow.bias, normalBias: sun.shadow.normalBias,
      },
      player: pos.toArray().map((v) => +v.toFixed(2)),
      playerScreen: proj(pos.clone()),
      camPos: cam.position.toArray().map((v) => +v.toFixed(2)),
      res,
    };
  });
  console.log(JSON.stringify(out, null, 2));
  await browser.close();
} finally {
  killTree(server.pid);
}
