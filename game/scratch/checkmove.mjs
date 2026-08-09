import { spawn } from "node:child_process";
import { chromium } from "playwright";

const port = 4599;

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

async function main() {
  const server = spawn("npx", ["vite", "--port", String(port), "--strictPort"], {
    cwd: "C:\\dev\\math\\aacmath\\game",
    stdio: "pipe",
    shell: true,
  });
  try {
    await waitForServer(`http://localhost:${port}/`, 20000);
    const browser = await chromium.launch();
    const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
    page.on("console", (m) => { if (m.type() === "error") console.log("CONSOLE ERR:", m.text()); });
    page.on("pageerror", (e) => console.log("PAGE ERR:", String(e)));
    await page.goto(`http://localhost:${port}/`, { waitUntil: "load" });
    await page.waitForTimeout(4000);
    const info = await page.evaluate(() => {
      const d = window.__axiomDebug;
      return {
        player: d.player.position.toArray(),
        camera: d.camera.position.toArray(),
        yaw: d.player.yaw,
        pitch: d.player.pitch,
        grounded: d.player.grounded,
        colliderCount: d.world.colliders.length,
      };
    });
    console.log(JSON.stringify(info, null, 2));
    await browser.close();
  } finally {
    killTree(server.pid);
  }
}
main();
