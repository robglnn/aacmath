// What surface is actually under a given screen pixel?
// Usage: node scratch/surfprobe.mjs [--settle=90] ["x,y" "x,y" ...]
// With no points, sweeps a column down the frame centre-left.
//
// Written after an edit to the plaza's albedo produced a bit-for-bit identical frame: the region
// being "fixed" turned out not to be the surface on screen. Radius from the world origin is the
// discriminator here — dais r<9.4, plaza 9.4..25, meadow 25..42 — so the probe reports it.
import { spawn } from "node:child_process";
import { chromium } from "playwright";
import path from "node:path";

const args = process.argv.slice(2);
const getFlag = (n, d) => {
  const h = args.find((a) => a.startsWith(`--${n}=`));
  return h ? h.split("=").slice(1).join("=") : d;
};
const settle = Number(getFlag("settle", "90"));
const width = Number(getFlag("width", "1760"));
const height = Number(getFlag("height", "990"));
const pts = args.filter((a) => !a.startsWith("--"));
const port = 6700 + Math.floor(Math.random() * 200);

function killTree(pid) {
  if (pid) spawn("taskkill", ["/pid", String(pid), "/t", "/f"], { stdio: "ignore", shell: true });
}
function waitForServer(url, t) {
  const s = Date.now();
  return new Promise((res, rej) => {
    const go = async () => {
      try {
        if ((await fetch(url)).ok) return res();
      } catch {}
      if (Date.now() - s > t) return rej(new Error("no server"));
      setTimeout(go, 250);
    };
    go();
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
  const page = await browser.newPage({ viewport: { width, height } });
  await page.goto(`http://localhost:${port}/`, { waitUntil: "load" });
  await page.waitForTimeout(1500);
  await page.evaluate((n) => {
    const p = window.__axiomDebug?.player;
    for (let i = 0; i < n; i++) p?.updateCamera(1 / 30);
  }, settle);

  // No `import("three")` here: the page's module graph is vite-internal and a bare specifier does
  // not resolve inside page.evaluate. Everything below is done with methods that already hang off
  // live objects (Vector3.unproject), then a hand-rolled ray/plane intersection — which is all
  // that is needed, because every floor in this scene is a horizontal disc at a known height.
  const rows = await page.evaluate(
    ([points, w, h]) => {
      const { scene, camera } = window.__axiomDebug;
      const list = points.length
        ? points.map((s) => s.split(",").map(Number))
        : Array.from({ length: 18 }, (_, i) => [Math.round(w * 0.28), Math.round(h * 0.62 + (i * h * 0.37) / 17)]);
      // The floor stack, top surface height -> outer radius, nearest-to-camera first.
      const decks = [
        { name: "dais", y: 0.9, r: 9.4 },
        { name: "tier", y: 0.45, r: 12.4 },
        { name: "plaza", y: 0.0, r: 25 },
        { name: "meadow", y: 0.0, r: 42 },
      ];
      return list.map(([x, y]) => {
        const ndcX = (x / w) * 2 - 1;
        const ndcY = -(y / h) * 2 + 1;
        const p = scene.position.clone().set(ndcX, ndcY, 0.5).unproject(camera);
        const o = camera.position;
        const d = p.sub(o).normalize();
        let best = null;
        for (const deck of decks) {
          const t = (deck.y - o.y) / d.y;
          if (t <= 0) continue;
          const hx = o.x + d.x * t;
          const hz = o.z + d.z * t;
          const r = Math.hypot(hx, hz);
          const inner = deck.name === "plaza" ? 12.4 : deck.name === "meadow" ? 25 : 0;
          if (r > deck.r || r < inner) continue;
          if (!best || t < best.t) best = { t, r, deck: deck.name };
        }
        return best
          ? `${String(x).padStart(5)},${String(y).padStart(4)}  ${best.deck.padEnd(8)} r=${best.r.toFixed(1).padStart(6)} dist=${best.t.toFixed(1).padStart(6)}`
          : `${String(x).padStart(5)},${String(y).padStart(4)}  <above horizon / past rim>`;
      });
    },
    [pts, width, height]
  );
  for (const r of rows) console.log(r);
  await browser.close();
} finally {
  killTree(server.pid);
}
