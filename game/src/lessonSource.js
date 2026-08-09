// Where the already-published Lesson 1 player and its locale data live, RELATIVE to the game page.
//
// PRODUCTION: vite.config.js builds the game into docs/game/, and the Lesson 1 web player is
// docs/index.html with its locale data at docs/data/*.json — one level up from the game page. A
// relative "../" rather than a site-absolute "/..." is what keeps this working at the GitHub Pages
// project subpath (https://<user>.github.io/aacmath/game/), for exactly the reason vite.config.js
// sets base:"./" for its own assets.
//
// DEV: `vite` serves game/ as the site root, so "../" there would climb out of the served tree (or
// resolve straight back onto the game itself). The dev server mounts docs/ at /__lesson/ instead —
// see the `serve-lesson-player` plugin in vite.config.js. Same files, same single source of truth;
// only the mount point differs.
export const LESSON_BASE = import.meta.env.DEV ? "/__lesson/" : "../";

export function lessonUrl(p) {
  return LESSON_BASE + p;
}
