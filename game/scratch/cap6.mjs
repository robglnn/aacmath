// Critic round 6 capture: yaw sweep at normal + raised pitch, plus a raw sky-canvas dump.
import { spawn } from "node:child_process";
import { chromium } from "playwright";
import path from "node:path";
import fs from "node:fs";

const outDir = process.argv[2];
const GAME = "C:/dev/math/aacmath/game";
const port = 4820 + Math.floor(Math.random() * 120);
fs.mkdirSync(outDir, { recursive: true });

function killTree(pid) {
  if (!pid) return;
  spawn("taskkill", ["/pid", String(pid), "/t", "/f"], { stdio: "ignore", shell: true });
}

const server = spawn("npx", ["vite", "--port", String(port), "--strictPort"], {
  cwd: GAME,
  stdio: "pipe",
  shell: true,
});
const start = Date.now();
while (Date.now() - start < 30000) {
  try {
    const r = await fetch(`http://localhost:${port}/`);
    if (r.ok) break;
  } catch {
    await new Promise((r) => setTimeout(r, 250));
  }
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1760, height: 990 } });
const errors = [];
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
page.on("pageerror", (e) => errors.push(String(e)));
await page.goto(`http://localhost:${port}/`, { waitUntil: "load" });
await page.waitForTimeout(4000);

const hooked = await page.evaluate(() => !!(window.__axiomDebug && window.__axiomDebug.player));
console.log("hooked:", hooked);

const yaws = [0, 45, 90, 135, 180, 225, 270, 315];
for (const deg of yaws) {
  for (const [tag, pitch] of [["h", -0.18], ["up", 0.42]]) {
    await page.evaluate(
      ([d, p]) => {
        const pl = window.__axiomDebug.player;
        pl.yaw = Math.PI + (d * Math.PI) / 180;
        pl.pitch = p;
      },
      [deg, pitch]
    );
    await page.evaluate(
      () => new Promise((res) => requestAnimationFrame(() => requestAnimationFrame(res)))
    );
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(outDir, `env_critic6_${tag}_${deg}.png`) });
  }
}

// Raw sky canvas dump: find the sky mesh (BackSide MeshBasicMaterial big sphere) and read its map image.
const dump = await page.evaluate(() => {
  const scene = window.__axiomDebug.scene;
  let found = null;
  scene.traverse((o) => {
    if (found) return;
    if (o.isMesh && o.material && o.material.side === 1 && o.material.map && o.geometry.type === "SphereGeometry") {
      const p = o.geometry.parameters;
      if (p && p.radius > 500) found = o;
    }
  });
  if (!found) return null;
  const img = found.material.map.image;
  return { data: img.toDataURL("image/png"), w: img.width, h: img.height };
});
if (dump) {
  fs.writeFileSync(path.join(outDir, "env_critic6_skycanvas.png"), Buffer.from(dump.data.split(",")[1], "base64"));
  console.log("sky canvas dumped", dump.w, dump.h);
} else {
  console.log("NO SKY CANVAS FOUND");
}

// walk test for snags
await page.evaluate(() => {
  const pl = window.__axiomDebug.player;
  pl.yaw = Math.PI;
  pl.pitch = -0.18;
});
for (const key of ["KeyW", "KeyW", "KeyW"]) {
  await page.keyboard.down(key);
  await page.waitForTimeout(700);
  await page.keyboard.up(key);
}
await page.waitForTimeout(600);
await page.screenshot({ path: path.join(outDir, "env_critic6_walk.png") });

await browser.close();
killTree(server.pid);
if (errors.length) {
  console.error("CONSOLE ERRORS:");
  for (const e of errors) console.error(" -", e);
} else {
  console.log("NO CONSOLE ERRORS");
}
