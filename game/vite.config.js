import { defineConfig } from "vite";
import fs from "node:fs";
import path from "node:path";

const DOCS_DIR = path.resolve(import.meta.dirname, "../docs");
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
};

// Mounts the PUBLISHED Lesson 1 player (docs/index.html + docs/js + docs/css + docs/data) at
// /__lesson/ during `vite dev`.
//
// Why this exists: the game embeds that page, and the one thing that must never happen is a second
// copy of the lesson renderer living under game/. In the built site the two are already neighbours
// (docs/game/ next to docs/index.html) so a plain "../" reaches it; in dev, vite's root IS game/,
// so "../" climbs out of the served tree. Mounting the real folder read-only keeps dev and prod
// pointed at the same bytes instead of at a fork. See src/lessonSource.js.
function serveLessonPlayer() {
  return {
    name: "serve-lesson-player",
    apply: "serve",
    configureServer(server) {
      server.middlewares.use("/__lesson", (req, res, next) => {
        let rel = decodeURIComponent((req.url || "/").split("?")[0]);
        if (rel.endsWith("/")) rel += "index.html";
        const file = path.join(DOCS_DIR, rel);
        // Contain the mount: a "../" in the request must not escape docs/.
        if (!file.startsWith(DOCS_DIR) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
          return next();
        }
        res.setHeader("Content-Type", MIME[path.extname(file)] || "application/octet-stream");
        fs.createReadStream(file).pipe(res);
      });
    },
  };
}

export default defineConfig({
  plugins: [serveLessonPlayer()],
  // Relative base, not "/aacmath/". GitHub Pages serves this project from a subpath, and a
  // relative base keeps the built bundle working whether it is opened at the Pages subpath, at a
  // custom domain later, or straight off the filesystem — without hardcoding the repo name.
  base: "./",
  build: {
    // Emit straight into the folder the Pages workflow deploys (.github/workflows/pages.yml
    // uploads `docs`), under /game so it sits alongside the existing Lesson 1 web player at the
    // docs root rather than replacing it.
    outDir: "../docs/game",
    emptyOutDir: true,
    // three.js alone is ~600 kB; that is expected for a 3D build and not worth a warning on every
    // publish. Raised rather than silenced so a genuinely surprising jump still surfaces.
    chunkSizeWarningLimit: 900,
  },
});
