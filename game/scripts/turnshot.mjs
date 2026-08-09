// Capture the horizon at several yaws so the 360-degree sky read can actually be checked.
// Usage: node scripts/turnshot.mjs <outDir> <prefix> [yaw1,yaw2,...]  (yaws in degrees)
import { spawn } from "node:child_process";
import { chromium } from "playwright";
import path from "node:path";
import fs from "node:fs";

const [outDir, prefix = "yaw", yawList = "0,60,120,180,240,300"] = process.argv.slice(2);
const yaws = yawList.split(",").map(Number);
const port = 4700 + Math.floor(Math.random() * 200);
fs.mkdirSync(outDir, { recursive: true });

function killTree(pid) {
  if (!pid) return;
  spawn("taskkill", ["/pid", String(pid), "/t", "/f"], { stdio: "ignore", shell: true });
}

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
const errors = [];
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
page.on("pageerror", (e) => errors.push(String(e)));
await page.goto(`http://localhost:${port}/`, { waitUntil: "load" });
await page.waitForTimeout(3500);

// Player.yaw starts at PI and mouse.x subtracts via MOUSE_SENSITIVITY; drive it directly
// through the module instance main.js parks on window if available, else via pointer lock.
const hooked = await page.evaluate(() => !!(window.__axiomDebug && window.__axiomDebug.player));

for (const deg of yaws) {
  const ok = await page.evaluate((d) => {
    const p = window.__axiomDebug && window.__axiomDebug.player;
    if (!p) return false;
    p.yaw = Math.PI + (d * Math.PI) / 180;
    return true;
  }, deg);
  if (!ok) break;
  await page.evaluate(
    () => new Promise((res) => requestAnimationFrame(() => requestAnimationFrame(res)))
  );
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(outDir, `${prefix}_${deg}.png`) });
}

await browser.close();
killTree(server.pid);
console.log(hooked ? "captured via player hook" : "NO PLAYER HOOK ON WINDOW");
if (errors.length) {
  console.error("CONSOLE ERRORS:");
  for (const e of errors) console.error(" -", e);
  process.exitCode = 1;
}
