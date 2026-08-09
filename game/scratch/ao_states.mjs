// All contact-shadow verification states in ONE browser session: idle on the dais, mid-run,
// mid-jump, after walking down off the dais, and a yaw/pitch sweep. Running these as five separate
// scripts/screenshot.mjs invocations means five vite servers and five chromium launches, which on
// a machine already running another agent's headless renders took >15 min without finishing.
//
// Same settle mechanic as scripts/screenshot.mjs --settle: tick updateCamera to convergence
// instead of waiting on the (few-FPS software-GL) render loop.
//
// Usage: node scratch/ao_states.mjs <outDir> <prefix>
import { spawn } from "node:child_process";
import { chromium } from "playwright";
import path from "node:path";
import fs from "node:fs";

const [outDir, prefix = "ao"] = process.argv.slice(2);
fs.mkdirSync(outDir, { recursive: true });
const port = 4620 + Math.floor(Math.random() * 50);
const server = spawn("npx", ["vite", "--port", String(port), "--strictPort"], {
  cwd: path.resolve(import.meta.dirname, ".."),
  stdio: "pipe",
  shell: true,
});
const start = Date.now();
while (Date.now() - start < 25000) {
  try {
    const r = await fetch(`http://localhost:${port}/`);
    if (r.ok) break;
  } catch {
    await new Promise((r) => setTimeout(r, 250));
  }
}
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1760, height: 990 } });
await page.route("**/@vite/client", (route) => route.fulfill({ body: "export {}", contentType: "text/javascript" }));
const errors = [];
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
page.on("pageerror", (e) => errors.push(String(e)));
await page.goto(`http://localhost:${port}/`, { waitUntil: "load" });
await page.waitForTimeout(3500);

const frames = (n) =>
  page.evaluate(
    (k) =>
      new Promise((resolve) => {
        let seen = 0;
        // Generous: software GL runs this scene at a few FPS, and a deadline of k*120ms silently
        // truncated the walk-off-the-dais run to a fifth of its intended game time.
        const deadline = performance.now() + Math.max(8000, k * 500);
        const tick = () => {
          if (++seen >= k || performance.now() > deadline) return resolve();
          requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }),
    n
  );
const settle = () =>
  page.evaluate(() => {
    const p = window.__axiomDebug.player;
    for (let i = 0; i < 90; i++) p.updateCamera(1 / 30);
  });
const report = () =>
  page.evaluate(() => {
    const p = window.__axiomDebug.player;
    const d = p.contactShadow;
    return {
      state: p.state,
      pos: p.position.toArray().map((v) => +v.toFixed(2)),
      feetY: +(p.position.y - 1.3).toFixed(3),
      grounded: p.grounded,
      decalVisible: d.visible,
      decalY: +d.position.y.toFixed(3),
      decalOpacity: +d.material.opacity.toFixed(3),
      decalScale: +d.scale.x.toFixed(3),
    };
  });
const shoot = async (name) => {
  await settle();
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(outDir, `${prefix}_${name}.png`) });
  console.log(name, JSON.stringify(await report()));
};

const freeze = () =>
  page.evaluate(() => {
    const p = window.__axiomDebug.player;
    if (!p.__realUpdate) {
      p.__realUpdate = p.update;
      p.update = function () {};
    }
  });
const unfreeze = () =>
  page.evaluate(() => {
    const p = window.__axiomDebug.player;
    if (p.__realUpdate) {
      p.update = p.__realUpdate;
      p.__realUpdate = null;
    }
  });

// 1. idle on the dais
await shoot("idle_dais");

// 2. camera pitched down (decal seen closer to face-on -> the "hard black disc" risk case)
await page.evaluate(() => {
  window.__axiomDebug.player.pitch = 0.42;
});
await shoot("pitch_down");
// 3. camera dropped low, looking up (decal must not show through from underneath / edge-on)
await page.evaluate(() => {
  window.__axiomDebug.player.pitch = -0.85;
});
await shoot("pitch_up");
await page.evaluate(() => {
  window.__axiomDebug.player.pitch = -0.18;
});
await frames(3);

// 4. mid-run
await page.keyboard.down("KeyW");
await frames(70);
await shoot("run");
await page.keyboard.up("KeyW");
await frames(20);

// 5. mid-jump. The sim is frozen at the target height before settling the camera and shooting:
// without that, the ~1s of wall clock that settle+screenshot costs is another ~0.5s of game time,
// and the player is already back near the ground by the time the shutter opens (measured).
await page.keyboard.down("Space");
await frames(2);
await page.keyboard.up("Space");
await frames(6);
await freeze();
await shoot("jump");
await unfreeze();
await frames(60);

// 6. walk backwards off the dais (top 0.9) across the tier (0.45) down to the ground (0)
await page.keyboard.down("KeyS");
await frames(150);
await page.keyboard.up("KeyS");
await frames(25);
await shoot("offdais");

// 7. explicit multi-height re-seat check: park the capsule on each of the three surfaces and
// confirm the decal lands on that surface rather than on y=0.
for (const [name, z] of [["h_dais", 6], ["h_tier", 11], ["h_ground", 16]]) {
  await page.evaluate((zz) => {
    const p = window.__axiomDebug.player;
    p.position.set(0, 4, zz);
    p.velocity.set(0, 0, 0);
  }, z);
  await frames(30);
  await shoot(name);
}

console.log("errors:", errors);
await browser.close();
spawn("taskkill", ["/pid", String(server.pid), "/t", "/f"], { stdio: "ignore", shell: true });
