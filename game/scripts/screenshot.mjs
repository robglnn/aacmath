// Boots the game in a headless browser and captures a screenshot for visual review.
// Usage: node scripts/screenshot.mjs <outputPath> [--actions="KeyW:900,Space:100,KeyD:600"] [--hold] [--wait=1500] [--width=1760] [--height=990]
//   --hold  keep the last action's key pressed through the screenshot, to capture mid-motion
//           poses (run/sprint strides) instead of the player settling back to idle.
import { spawn } from "node:child_process";
import { chromium } from "playwright";
import path from "node:path";
import fs from "node:fs";

const args = process.argv.slice(2);
const outPath = args.find((a) => !a.startsWith("--")) || "scratch/screenshot.png";
const getFlag = (name, def) => {
  const hit = args.find((a) => a.startsWith(`--${name}=`));
  return hit ? hit.split("=").slice(1).join("=") : def;
};
const actions = getFlag("actions", "");
const holdLast = args.includes("--hold");
const waitMs = Number(getFlag("wait", "1500"));
// Number of extra camera ticks to run just before the shot, to settle the smoothed follow camera
// (see the note next to its use). 0 disables.
const settle = Number(getFlag("settle", "0"));
const width = Number(getFlag("width", "1760"));
const height = Number(getFlag("height", "990"));
// Random-ish default port so concurrent screenshot runs (e.g. parallel builder/critic
// agents) don't collide with --strictPort on a shared fixed port.
const port = Number(getFlag("port", String(4200 + Math.floor(Math.random() * 400))));

function killTree(pid) {
  if (!pid) return;
  if (process.platform === "win32") {
    spawn("taskkill", ["/pid", String(pid), "/t", "/f"], { stdio: "ignore", shell: true });
  } else {
    try {
      process.kill(-pid, "SIGKILL");
    } catch {
      // already dead
    }
  }
}

fs.mkdirSync(path.dirname(outPath), { recursive: true });

// Hold for a given amount of *simulated game time*, not wall-clock time.
//
// Headless Chromium renders this scene through software GL at only a few FPS, and the game
// clamps its per-frame delta (`Math.min(clock.getDelta(), 1/30)` in main.js) to avoid physics
// blowups on long frames. Together those mean a wall-clock `waitForTimeout(1500)` advances only
// a fraction of a second of game time headlessly — so scripted movement looks absurdly sluggish
// and reports speeds far below the real walk speed. That artifact has repeatedly been
// misdiagnosed as a movement/physics bug; it is purely a measurement problem.
//
// Counting animation frames instead makes scripted input mean the same thing regardless of how
// fast the renderer happens to be. Each frame contributes at most 1/30s of game time, so the
// frame budget is deliberately generous, and a wall-clock ceiling keeps a stalled page from
// hanging the run forever.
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

function waitForServer(url, timeoutMs) {
  const start = Date.now();
  return new Promise((resolve, reject) => {
    const tryOnce = async () => {
      try {
        const res = await fetch(url);
        if (res.ok) return resolve();
      } catch {
        // not up yet
      }
      if (Date.now() - start > timeoutMs) return reject(new Error("dev server did not start in time"));
      setTimeout(tryOnce, 250);
    };
    tryOnce();
  });
}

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
    const consoleErrors = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", (err) => consoleErrors.push(String(err)));

    await page.goto(`http://localhost:${port}/`, { waitUntil: "load" });
    await page.waitForTimeout(waitMs);

    if (actions) {
      const steps = actions.split(",");
      for (let i = 0; i < steps.length; i++) {
        const [key, ms] = steps[i].split(":");
        const isLast = i === steps.length - 1;
        await page.keyboard.down(key);
        await holdForGameTime(page, Number(ms) || 300);
        // With --hold, the final key stays down through the screenshot so the shot catches the
        // character mid-motion. Releasing every key (the default) settles the player back to idle
        // over the trailing wait, which makes run/sprint poses impossible to photograph — a
        // reviewer previously had to write a custom probe to work around exactly that.
        if (!(holdLast && isLast)) await page.keyboard.up(key);
      }
      if (!holdLast) await holdForGameTime(page, 300);
    }

    // The third-person camera eases toward its target with a per-frame lerp, so it needs ~30
    // frames to converge. Headless software GL only renders a few frames per second, which means
    // a wall-clock --wait leaves the camera still gliding inward: framing measured off such a
    // shot reports the camera far closer to the character than it sits in the real 60fps game.
    // Ticking updateCamera directly settles it without waiting on the renderer.
    if (settle > 0) {
      await page.evaluate((n) => {
        const p = window.__axiomDebug?.player;
        if (!p) return;
        for (let i = 0; i < n; i++) p.updateCamera(1 / 30);
      }, settle);
    }

    await page.screenshot({ path: outPath });
    await browser.close();

    if (consoleErrors.length) {
      console.error("CONSOLE ERRORS DETECTED:");
      for (const e of consoleErrors) console.error(" -", e);
      process.exitCode = 1;
    } else {
      console.log(`Screenshot saved: ${outPath}`);
    }
  } finally {
    killTree(server.pid);
  }
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
