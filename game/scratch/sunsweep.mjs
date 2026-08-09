// Sweeps candidate sun bearings/elevations and reports, for each, the SCREEN-SPACE footprint of
// the character's cast shadow through the live settled camera: hull area, bbox, aspect ratio, how
// far the far tip travels (does it stay on the dais?), and how much of it hides behind the
// character's own screen silhouette. Turns "which way should the sun point" into a measurement.
//
// Usage: node scratch/sunsweep.mjs
import { spawn } from "node:child_process";
import { chromium } from "playwright";
import path from "node:path";

const port = 5100 + Math.floor(Math.random() * 300);
function killTree(pid) { if (pid) spawn("taskkill", ["/pid", String(pid), "/t", "/f"], { stdio: "ignore", shell: true }); }
function waitForServer(url, t) {
  const s = Date.now();
  return new Promise((res, rej) => {
    const go = async () => { try { if ((await fetch(url)).ok) return res(); } catch {} if (Date.now() - s > t) return rej(new Error("no server")); setTimeout(go, 250); };
    go();
  });
}

const server = spawn("npx", ["vite", "--port", String(port), "--strictPort"], { cwd: path.resolve(import.meta.dirname, ".."), stdio: "pipe", shell: true });
try {
  await waitForServer(`http://localhost:${port}/`, 20000);
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1760, height: 990 } });
  page.on("pageerror", (e) => console.error("PAGEERROR", String(e)));
  await page.goto(`http://localhost:${port}/`, { waitUntil: "load" });
  await page.waitForTimeout(3500);
  const out = await page.evaluate(() => {
    const d = window.__axiomDebug;
    const p = d.player;
    for (let i = 0; i < 90; i++) p.updateCamera(1 / 30);
    const cam = d.camera;
    cam.updateMatrixWorld(true);
    const W = 1760, H = 990;

    let sun = null;
    d.scene.traverse((o) => { if (o.isDirectionalLight && o.castShadow) sun = o; });

    // Collect world-space bbox corners of every mesh in the character.
    const pts = [];
    p.character.updateMatrixWorld(true);
    p.character.traverse((o) => {
      if (!o.isMesh || !o.geometry) return;
      o.geometry.computeBoundingBox();
      const bb = o.geometry.boundingBox;
      for (let i = 0; i < 8; i++) {
        const v = new (p.position.constructor)(
          i & 1 ? bb.max.x : bb.min.x,
          i & 2 ? bb.max.y : bb.min.y,
          i & 4 ? bb.max.z : bb.min.z
        );
        v.applyMatrix4(o.matrixWorld);
        pts.push([v.x, v.y, v.z]);
      }
    });

    const V = p.position.constructor;
    const proj = (x, y, z) => {
      const q = new V(x, y, z).project(cam);
      return [((q.x + 1) / 2) * W, ((1 - q.y) / 2) * H];
    };

    // Character's own screen bbox (for occlusion checks).
    let cx0 = 1e9, cy0 = 1e9, cx1 = -1e9, cy1 = -1e9;
    for (const [x, y, z] of pts) {
      const [sx, sy] = proj(x, y, z);
      cx0 = Math.min(cx0, sx); cx1 = Math.max(cx1, sx);
      cy0 = Math.min(cy0, sy); cy1 = Math.max(cy1, sy);
    }

    const feetY = Math.min(...pts.map((q) => q[1]));
    // Receiving surface: whatever the player is standing on.
    const gy = Math.round(feetY * 100) / 100;

    function hullArea(poly) {
      // convex hull (monotone chain) then shoelace
      const P = poly.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
      const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
      const lower = [], upper = [];
      for (const q of P) { while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], q) <= 0) lower.pop(); lower.push(q); }
      for (let i = P.length - 1; i >= 0; i--) { const q = P[i]; while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], q) <= 0) upper.pop(); upper.push(q); }
      const h = lower.slice(0, -1).concat(upper.slice(0, -1));
      let a = 0;
      for (let i = 0; i < h.length; i++) { const j = (i + 1) % h.length; a += h[i][0] * h[j][1] - h[j][0] * h[i][1]; }
      return { area: Math.abs(a) / 2, hull: h };
    }

    function evalSun(bearingDeg, elevDeg) {
      const b = (bearingDeg * Math.PI) / 180, e = (elevDeg * Math.PI) / 180;
      // Light POSITION direction: bearing measured from +z toward +x.
      const L = new V(Math.sin(b) * Math.cos(e), Math.sin(e), Math.cos(b) * Math.cos(e));
      const screen = [];
      let maxR = 0, minZ = 1e9, maxZ = -1e9;
      for (const [x, y, z] of pts) {
        const t = (y - gy) / L.y;
        const sx = x - L.x * t, sz = z - L.z * t;
        maxR = Math.max(maxR, Math.hypot(sx, sz));
        minZ = Math.min(minZ, sz); maxZ = Math.max(maxZ, sz);
        screen.push(proj(sx, gy, sz));
      }
      const xs = screen.map((q) => q[0]), ys = screen.map((q) => q[1]);
      const bx0 = Math.min(...xs), bx1 = Math.max(...xs);
      const by0 = Math.min(...ys), by1 = Math.max(...ys);
      const { area } = hullArea(screen);
      // Fraction of shadow sample points that land inside the character's own screen bbox
      // (i.e. would be hidden behind him).
      let hidden = 0;
      for (const [sx, sy] of screen) if (sx >= cx0 && sx <= cx1 && sy >= cy0 && sy <= cy1) hidden++;
      return {
        bearing: bearingDeg, elev: elevDeg,
        w: Math.round(bx1 - bx0), h: Math.round(by1 - by0),
        area: Math.round(area),
        aspect: +((bx1 - bx0) / Math.max(1, by1 - by0)).toFixed(1),
        maxR: +maxR.toFixed(2),
        depthSpan: +(maxZ - minZ).toFixed(2),
        hiddenPct: Math.round((100 * hidden) / screen.length),
        bbox: [Math.round(bx0), Math.round(by0), Math.round(bx1), Math.round(by1)],
        offBottom: by1 > H ? Math.round(by1 - H) : 0,
      };
    }

    const curBearing = (Math.atan2(sun.position.x, sun.position.z) * 180) / Math.PI;
    const curElev = (Math.asin(sun.position.clone().normalize().y) * 180) / Math.PI;

    const sweep = [];
    for (let b = 0; b <= 180; b += 10) {
      for (const e of [26, 30, 34, 38, 42, 46, 50]) sweep.push(evalSun(b, e));
    }

    return {
      playerPos: p.position.toArray().map((v) => +v.toFixed(2)),
      camPos: cam.position.toArray().map((v) => +v.toFixed(2)),
      feetY: +feetY.toFixed(3),
      groundPlane: gy,
      charScreenBBox: [cx0, cy0, cx1, cy1].map(Math.round),
      current: { bearing: +curBearing.toFixed(1), elev: +curElev.toFixed(1), intensity: sun.intensity, product: +(sun.intensity * Math.sin((curElev * Math.PI) / 180)).toFixed(3), ...evalSun(curBearing, curElev) },
      sweep,
    };
  });
  console.log(JSON.stringify(out.current, null, 1));
  console.log("player", JSON.stringify(out.playerPos), "cam", JSON.stringify(out.camPos), "feetY", out.feetY, "charBBox", JSON.stringify(out.charScreenBBox));
  console.log("\nbear elev    w    h    area  aspect  maxR  depth  hid%  offBot  bbox");
  const ranked = out.sweep.slice().sort((a, b) => b.area - a.area);
  for (const r of out.sweep) {
    console.log(
      `${String(r.bearing).padStart(4)} ${String(r.elev).padStart(4)} ${String(r.w).padStart(5)} ${String(r.h).padStart(4)} ${String(r.area).padStart(7)} ${String(r.aspect).padStart(6)} ${String(r.maxR).padStart(6)} ${String(r.depthSpan).padStart(6)} ${String(r.hiddenPct).padStart(5)} ${String(r.offBottom).padStart(6)}  ${JSON.stringify(r.bbox)}`
    );
  }
  console.log("\nTOP 12 BY HULL AREA:");
  for (const r of ranked.slice(0, 12)) console.log(JSON.stringify(r));
  await browser.close();
} finally { killTree(server.pid); }
