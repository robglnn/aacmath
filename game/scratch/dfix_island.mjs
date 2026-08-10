// Diagnostic: what material actually paints the floating islands' undersides, and does the
// emissive term reach it?
import { spawn } from "node:child_process";
import { chromium } from "playwright";
import path from "node:path";
const port = 4716;
const kill = (p) => p && spawn("taskkill", ["/pid", String(p), "/t", "/f"], { stdio: "ignore", shell: true });
const wait = (u, t) => { const s = Date.now(); return new Promise((r, j) => { const g = async () => {
  try { if ((await fetch(u)).ok) return r(); } catch {}
  if (Date.now() - s > t) return j(new Error("no server")); setTimeout(g, 250); }; g(); }); };
const server = spawn("npx", ["vite", "--port", String(port), "--strictPort"], {
  cwd: path.resolve(import.meta.dirname, ".."), stdio: "pipe", shell: true });
try {
  await wait(`http://localhost:${port}/`, 30000);
  const b = await chromium.launch();
  const page = await b.newPage({ viewport: { width: 640, height: 400 } });
  await page.goto(`http://localhost:${port}/`, { waitUntil: "load" });
  await page.waitForTimeout(4000);
  const info = await page.evaluate(() => {
    const d = window.__axiomDebug;
    const mats = new Map();
    d.scene.traverse((o) => {
      if (!o.isMesh || !o.material) return;
      for (const m of Array.isArray(o.material) ? o.material : [o.material]) {
        const k = m.uuid;
        if (!mats.has(k))
          mats.set(k, {
            type: m.type, name: m.name || "",
            color: m.color ? "#" + m.color.getHexString() : null,
            emissive: m.emissive ? "#" + m.emissive.getHexString() : null,
            ei: m.emissiveIntensity, vertexColors: !!m.vertexColors, count: 0,
            geo: o.geometry.type,
          });
        mats.get(k).count++;
      }
    });
    // Only materials whose colour looks like receded rock and which are used by cone/cylinder geo
    const all = [...mats.values()];
    return {
      totalMaterials: all.length,
      withEmissive011: all.filter((m) => Math.abs((m.ei ?? 0) - 0.11) < 1e-6).length,
      sample: all.filter((m) => Math.abs((m.ei ?? 0) - 0.11) < 1e-6).slice(0, 6),
    };
  });
  console.log(JSON.stringify(info, null, 1));
  await b.close();
} finally { kill(server.pid); }
