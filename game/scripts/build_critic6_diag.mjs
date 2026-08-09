import { spawn } from "node:child_process";
import { chromium } from "playwright";

const port = 4713;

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

const INJECT = `
window.__t = {
  settle(frames) {
    return new Promise((res) => { let n=0; function step(){ n++; if(n>=frames) return res(); requestAnimationFrame(step);} requestAnimationFrame(step); });
  },
  teleport(x, z, yOffset) {
    const d = window.__axiomDebug;
    const groundY = d.player.groundHeightAt(x, z);
    const y = (groundY == null ? 0 : groundY) + (yOffset != null ? yOffset : 1.3);
    d.player.position.set(x, y, z);
    d.player.velocity.set(0, 0, 0);
    d.player.grounded = true;
    d.player.sliding = false;
    return { groundY, y };
  },
  async aimAt(tx, ty, tz, iterations, framesPerIter) {
    const d = window.__axiomDebug;
    iterations = iterations || 5; framesPerIter = framesPerIter || 14;
    const trace = [];
    for (let i = 0; i < iterations; i++) {
      await this.settle(framesPerIter);
      const camPos = d.camera.position.clone();
      const dx = tx - camPos.x, dy = ty - camPos.y, dz = tz - camPos.z;
      const len = Math.hypot(dx, dy, dz) || 1;
      const ux = dx/len, uy = dy/len, uz = dz/len;
      const yaw = Math.atan2(ux, uz);
      let pitch = Math.asin(Math.max(-1, Math.min(1, uy)));
      pitch = Math.max(-1.15, Math.min(1.15, pitch));
      d.player.yaw = yaw; d.player.pitch = pitch;
      trace.push({ camPos: camPos.toArray().map(v=>+v.toFixed(2)), yaw:+yaw.toFixed(2), pitch:+pitch.toFixed(2) });
    }
    await this.settle(framesPerIter);
    return trace;
  },
  raycastCenter() {
    const d = window.__axiomDebug;
    const bs = d.buildSystem;
    const hit = bs._aimHit(d.camera);
    return hit ? { point: hit.point.toArray().map(v=>+v.toFixed(3)), dist: +hit.distance.toFixed(3), objType: hit.object.type, objName: hit.object.name } : null;
  },
};
`;

async function main() {
  const server = spawn("npx", ["vite", "--port", String(port), "--strictPort"], {
    cwd: "C:\\dev\\math\\aacmath\\game", stdio: "pipe", shell: true,
  });
  try {
    await waitForServer(`http://localhost:${port}/`, 20000);
    const browser = await chromium.launch();
    const page = await browser.newPage({ viewport: { width: 1600, height: 900 } });
    page.on("console", (m) => { if (m.type()==="error") console.log("CONSOLE ERR:", m.text()); });
    page.on("pageerror", (e) => console.log("PAGE ERR:", String(e)));
    await page.goto(`http://localhost:${port}/`, { waitUntil: "load" });
    await page.waitForTimeout(1500);
    await page.evaluate(INJECT);

    // Baseline: known-good flat ground far from dais, same pattern as prior passing round.
    const tp1 = await page.evaluate(() => window.__t.teleport(-20 - 3, 0, 1.3));
    console.log("baseline teleport result:", tp1);
    const trace1 = await page.evaluate(() => window.__t.aimAt(-20, 0, 0, 5, 14));
    console.log("baseline aim trace:", JSON.stringify(trace1));
    const rc1 = await page.evaluate(() => window.__t.raycastCenter());
    console.log("baseline raycastCenter:", JSON.stringify(rc1));

    // Dais case
    const tp2 = await page.evaluate(() => window.__t.teleport(0, 3, 1.3));
    console.log("dais teleport result:", tp2);
    const trace2 = await page.evaluate(() => window.__t.aimAt(3, 0.6, 3, 5, 14));
    console.log("dais aim trace:", JSON.stringify(trace2));
    const rc2 = await page.evaluate(() => window.__t.raycastCenter());
    console.log("dais raycastCenter:", JSON.stringify(rc2));

    await browser.close();
  } finally {
    killTree(server.pid);
  }
}
main().catch((e) => { console.error(e); process.exitCode = 1; });
