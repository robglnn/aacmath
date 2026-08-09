// Airborne-fade ladder: park the (frozen) player at a series of heights above the dais with an
// identical camera and shoot each, so the decal's fade/shrink is visually comparable frame to
// frame rather than only measurable. A real jump cannot show this — by the time settle+screenshot
// have run, ~0.5s of game time has passed and the player is back near the ground.
import { spawn } from "node:child_process";
import { chromium } from "playwright";
import path from "node:path";
import fs from "node:fs";

const [outDir, prefix = "fade"] = process.argv.slice(2);
fs.mkdirSync(outDir, { recursive: true });
const port = 4680 + Math.floor(Math.random() * 40);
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

// Freeze the sim, then drive position + decal by hand. The camera is settled ONCE, at the ground
// pose, and then left alone so every frame in the ladder is framed identically.
await page.evaluate(() => {
  const p = window.__axiomDebug.player;
  for (let i = 0; i < 90; i++) p.updateCamera(1 / 30);
  p.__realUpdate = p.update;
  p.update = function () {};
});

for (const h of [0, 0.35, 0.8, 1.4]) {
  const info = await page.evaluate((hh) => {
    const p = window.__axiomDebug.player;
    p.position.set(0, 2.2 + hh, 6);
    p.grounded = hh === 0;
    p.velocity.set(0, hh === 0 ? 0 : 4, 0);
    p.character.position.copy(p.position);
    p.character.position.y -= 0.9;
    p.updateContactShadow(0.9);
    p.animate(1 / 30);
    const d = p.contactShadow;
    return {
      feetAbove: +(p.position.y - 1.3 - 0.9).toFixed(2),
      visible: d.visible,
      opacity: +d.material.opacity.toFixed(3),
      scale: +d.scale.x.toFixed(3),
    };
  }, h);
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(outDir, `${prefix}_h${String(h).replace(".", "p")}.png`) });
  console.log(`h=${h}`, JSON.stringify(info));
}
console.log("errors:", errors);
await browser.close();
spawn("taskkill", ["/pid", String(server.pid), "/t", "/f"], { stdio: "ignore", shell: true });
