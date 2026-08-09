// Serves docs/ over HTTP and loads the BUILT game at the /game/ subpath, the way GitHub Pages
// will. Catches things a dev-server screenshot cannot: wrong base path, missing assets, and any
// runtime error that only appears in the minified production bundle.
import { spawn } from "node:child_process";
import { chromium } from "playwright";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "../../docs");
const port = 4821;
const types = {
  ".html": "text/html", ".js": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".png": "image/png", ".svg": "image/svg+xml",
};

const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]);
  if (p.endsWith("/")) p += "index.html";
  const file = path.join(root, p);
  if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    res.writeHead(404); return res.end("not found");
  }
  res.writeHead(200, { "Content-Type": types[path.extname(file)] || "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
});

await new Promise((r) => server.listen(port, r));

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
const errors = [];
const failed = [];
page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
page.on("pageerror", (e) => errors.push(String(e)));
page.on("requestfailed", (r) => failed.push(`${r.url()} :: ${r.failure()?.errorText}`));

// 1. the lesson player at the docs root (must not have been broken by the new link)
await page.goto(`http://localhost:${port}/`, { waitUntil: "load" });
await page.waitForTimeout(1500);
const hubLink = await page.getAttribute("a.hub-link", "href").catch(() => null);

// 2. the built 3D game at the /game/ subpath
await page.goto(`http://localhost:${port}/game/`, { waitUntil: "load" });
await page.waitForTimeout(6000);
const gameState = await page.evaluate(() => {
  const d = window.__axiomDebug;
  return {
    booted: !!d,
    hasCanvas: !!document.querySelector("canvas"),
    colliders: d?.world?.colliders?.length ?? null,
    playerY: d?.player?.position?.y ?? null,
  };
});
await page.screenshot({ path: path.resolve(import.meta.dirname, "../../scratch_shots/built_subpath.png") });

await browser.close();
server.close();

console.log(JSON.stringify({ hubLink, gameState, errors, failedRequests: failed }, null, 2));
if (errors.length || failed.length || !gameState.booted) process.exitCode = 1;
