import { defineConfig } from "vite";

export default defineConfig({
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
