import * as THREE from "three";

const GRID = 3;
const PLACE_RANGE = 7;
// Roof is a cone shorter than a full GRID cell (unlike wall/ramp, which fill one) — its own
// geometry and its ghost-target vertical anchor both need this same height, so it's a shared
// constant rather than a magic number duplicated (and liable to drift) in two places.
const ROOF_HEIGHT = GRID * 0.6;
const ROOF_RADIUS = GRID * 0.72;
// How close two placed-piece positions must be to count as "the same slot" for overlap
// rejection. X/Z always come from Math.round() snapping, and Y comes from the real (exact,
// unrounded) height of whatever surface was hit plus a fixed per-type offset — on any flat
// surface (ground, the dais, a placed piece's flat top) that real height is itself constant
// across the whole face, so two rays landing on the same conceptual slot still produce
// effectively bit-identical position vectors (any difference is float noise, not a real gap)
// — a tiny epsilon is only there to absorb that noise, not to widen what counts as a match. It
// must stay well under the smallest
// real gap between two DIFFERENT, legitimately co-existing pieces in the same x/z cell: floor
// (surface height + 0), roof (surface height + ROOF_HEIGHT/2 = +0.9), and wall/ramp (surface
// height + GRID/2 = +1.5) are only 0.6-1.5 apart, since floors/walls/roofs are meant to stack
// in the same cell (a room's floor, walls, and roof all occupy one 3-unit slot together — this
// is normal Fortnite-style construction, not a conflict).
const SAME_SLOT_EPSILON = 0.05;
// Vertical offset from a cell's attachment SURFACE (the real, exact height of whatever got
// hit — see _ghostTargetFromHit) to a piece's own mesh.position (its local origin). Purely a
// function of each geometry's own anchor convention, independent of where in the world that
// surface actually sits:
//   - floor: a thin slab centered on local y=0, meant to rest FLUSH on the surface it's
//     placed on rather than fill a cell, so its position IS the surface — zero offset.
//   - wall/ramp: BoxGeometry/hand-built geometry centered on local y=0 with a full +/-
//     GRID/2 extent, so position = surface + half that extent (base sits flush on it).
//   - roof: a cone shorter than a full GRID cell, also centered on local y=0 (apex up, base
//     down), so position = surface + its own half-height (base sits flush on it).
const PIECE_Y_OFFSET = { floor: 0, wall: GRID / 2, ramp: GRID / 2, roof: ROOF_HEIGHT / 2 };
// Distance from a piece's mesh.position up to the TOP of its own geometry. Not the same list as
// PIECE_Y_OFFSET (a floor's position is its centre and its slab is 0.22 thick, so it sticks up
// 0.11 while its attachment offset is 0), and needed separately by the buried-placement check:
// "would this piece's highest point still be underneath the surface it is supposedly resting on?"
// Rotation is Y-only for every piece type, so none of these change when a piece is rotated.
const PIECE_TOP_OFFSET = { floor: 0.11, wall: GRID / 2, ramp: GRID / 2, roof: ROOF_HEIGHT / 2 };
const PIECE_TYPES = ["wall", "floor", "ramp", "roof"];
const PIECE_LABELS = { wall: "WALL", floor: "FLOOR", ramp: "RAMP", roof: "ROOF" };

// Each piece type gets its own accent color so pieces read as distinct at a glance even
// when silhouettes are similar (e.g. wall vs. roof from odd angles) — cyan/amber/green/violet
// spans a wide enough hue range to stay distinguishable under the scene's blue-heavy lighting.
const PIECE_ACCENTS = {
  wall: 0x6ce0ff,
  floor: 0xffb454,
  ramp: 0x7cffb2,
  roof: 0xc792ff,
};

const GHOST_INVALID_COLOR = 0xff5252;
// The placement pop-in animates scale from this floor up to 1.0, not from ~0. A near-zero-scale
// mesh is physically unraycastable, so during the old 0.001-start window an aim ray held on a
// piece the instant after placing it would pass straight through to whatever was behind it
// (usually the ground) — the overlap check then saw a "hit" that wasn't the piece at all,
// recomputed the piece's own occupied slot from the ground, and painted the just-placed piece
// red as if rejected. Starting well above zero keeps the piece always hittable, so the ghost's
// hit.object-exclusion logic actually gets a chance to engage every frame, not just after the
// animation finishes. 0.72 is still low enough to read as a real pop-in, not a static piece.
const POP_MIN_SCALE = 0.72;

function pieceGeometry(type) {
  switch (type) {
    case "wall":
      return new THREE.BoxGeometry(GRID, GRID, 0.22);
    case "floor":
      return new THREE.BoxGeometry(GRID, 0.22, GRID);
    case "ramp": {
      const geo = new THREE.BufferGeometry();
      const h = GRID;
      const s = GRID / 2;
      // Vertically CENTERED around local y=0 (bottom at -h/2, top at +h/2) rather than
      // bottom-anchored at y=0..h — every other piece type (wall/floor are symmetric boxes,
      // roof is a centered cone) treats its mesh.position as the piece's vertical CENTER with
      // a symmetric +/-GRID/2 extent, and _ghostTargetFromHit's snap formula for non-floor/roof
      // pieces (`snap(y - GRID/2) + GRID/2`) assumes that same symmetry. A bottom-anchored ramp
      // broke that assumption: hitting the ramp's underside landed a hit point exactly at the
      // piece's own placement anchor, and the offset+snap round-trip landed the ghost back on
      // that SAME cell instead of the cell below — the ghost then read as "overlapping" the
      // piece the player had just placed and was still looking at. Centering also fixes ramps
      // visually floating GRID/2 above the cell they were placed in.
      // eslint-disable-next-line prettier/prettier
      const verts = new Float32Array([
        -s, -h / 2, -s,  s, -h / 2, -s,  s, -h / 2, s,  -s, -h / 2, s,
        -s, h / 2, s,   s, h / 2, s,
      ]);
      const idx = [
        0, 1, 2, 0, 2, 3, // bottom
        3, 2, 5, 3, 5, 4, // ramp face
        0, 4, 5, 0, 5, 1, // back
        0, 3, 4, // left tri
        1, 5, 2, // right tri
      ];
      // UVs so the panel texture (seams/rivets/trim) maps onto the ramp instead of sampling
      // an undefined default — BufferGeometry has no implicit UVs like the built-in primitives.
      // eslint-disable-next-line prettier/prettier
      const uvs = new Float32Array([
        0, 0,  1, 0,  1, 1,  0, 1,
        0, 1,  1, 1,
      ]);
      geo.setAttribute("position", new THREE.BufferAttribute(verts, 3));
      geo.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
      geo.setIndex(idx);
      geo.computeVertexNormals();
      return geo;
    }
    case "roof":
      return new THREE.ConeGeometry(ROOF_RADIUS, ROOF_HEIGHT, 4);
    default:
      return new THREE.BoxGeometry(GRID, GRID, 0.22);
  }
}

// Shared "constructed tech panel" texture (seams, rivets, a bright border + corner brackets)
// drawn in white so it can be recolored per piece type purely via material.color/emissive —
// echoes the panel-line + lit-edge language already established on the hub dais in World.js
// (makeHullPanelTexture) without needing a bespoke texture per piece type.
let panelTexture = null;
function makePanelTexture() {
  if (panelTexture) return panelTexture;
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  const grad = ctx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, "#3a4560");
  grad.addColorStop(0.5, "#232b3f");
  grad.addColorStop(1, "#161c2b");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // panel seams
  ctx.strokeStyle = "rgba(210,225,245,0.28)";
  ctx.lineWidth = 2;
  const cells = 4;
  for (let i = 1; i < cells; i++) {
    const p = (i / cells) * size;
    ctx.beginPath();
    ctx.moveTo(p, 6);
    ctx.lineTo(p, size - 6);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(6, p);
    ctx.lineTo(size - 6, p);
    ctx.stroke();
  }

  // rivets at seam intersections
  ctx.fillStyle = "rgba(255,255,255,0.55)";
  for (let i = 1; i < cells; i++) {
    for (let j = 1; j < cells; j++) {
      const x = (i / cells) * size;
      const y = (j / cells) * size;
      ctx.beginPath();
      ctx.arc(x, y, 2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // bright border trim — this is what reads as a "glowing edge" once tinted by emissive
  ctx.strokeStyle = "rgba(255,255,255,0.95)";
  ctx.lineWidth = 7;
  ctx.strokeRect(4, 4, size - 8, size - 8);

  // corner accent brackets
  const corner = size * 0.16;
  ctx.lineWidth = 3;
  const corners = [
    [3, 3, 1, 1],
    [size - 3, 3, -1, 1],
    [3, size - 3, 1, -1],
    [size - 3, size - 3, -1, -1],
  ];
  for (const [x, y, sx, sy] of corners) {
    ctx.beginPath();
    ctx.moveTo(x, y + sy * corner);
    ctx.lineTo(x, y);
    ctx.lineTo(x + sx * corner, y);
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  panelTexture = texture;
  return texture;
}

// Simple white corner-bracket + crosshair reticle, tinted per piece type/validity the same
// way the panel texture is — used as the "snap grid" surface pad so players can see exactly
// which cell a piece will land in before committing, not just the piece's own ghost outline.
let reticleTexture = null;
function makeReticleTexture() {
  if (reticleTexture) return reticleTexture;
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, size, size);

  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 4;
  const m = 8;
  const b = 26;
  const corners = [
    [m, m, 1, 1],
    [size - m, m, -1, 1],
    [m, size - m, 1, -1],
    [size - m, size - m, -1, -1],
  ];
  for (const [x, y, sx, sy] of corners) {
    ctx.beginPath();
    ctx.moveTo(x, y + sy * b);
    ctx.lineTo(x, y);
    ctx.lineTo(x + sx * b, y);
    ctx.stroke();
  }

  ctx.globalAlpha = 0.55;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(size / 2 - 9, size / 2);
  ctx.lineTo(size / 2 + 9, size / 2);
  ctx.moveTo(size / 2, size / 2 - 9);
  ctx.lineTo(size / 2, size / 2 + 9);
  ctx.stroke();
  ctx.globalAlpha = 1;

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  reticleTexture = texture;
  return texture;
}

function makePieceMaterial(type) {
  const accent = PIECE_ACCENTS[type];
  const tex = makePanelTexture();
  // Base albedo stays mostly neutral grey-blue with only a light per-type tint so pieces read
  // as "constructed tech panels" consistent with each other, while the emissive trim (driven
  // by the same texture) carries the strong per-type accent glow.
  const baseColor = new THREE.Color(0x8fa3c8).lerp(new THREE.Color(accent), 0.16);
  return new THREE.MeshStandardMaterial({
    color: baseColor,
    map: tex,
    roughness: 0.5,
    metalness: 0.5,
    emissive: new THREE.Color(accent),
    emissiveMap: tex,
    emissiveIntensity: 0.4,
  });
}

const PIECE_MATERIALS = {
  wall: makePieceMaterial("wall"),
  floor: makePieceMaterial("floor"),
  ramp: makePieceMaterial("ramp"),
  roof: makePieceMaterial("roof"),
};

export class BuildSystem {
  constructor(scene, colliders, input) {
    this.scene = scene;
    this.colliders = colliders;
    this.input = input;

    this.pieceIndex = 0;
    this.editMode = false;
    this.ghostRotation = 0;
    this.placed = [];

    this.raycaster = new THREE.Raycaster();
    this.raycaster.far = PLACE_RANGE + GRID;
    // Reused straight-down probe for _supportHeightAt / _columnTopAt. Allocating a Raycaster per
    // probe would mean two throwaway objects every frame for the whole session.
    this._downRay = new THREE.Raycaster(new THREE.Vector3(), new THREE.Vector3(0, -1, 0), 0, 400);
    this._meshCache = null;

    // Ghost = translucent fill + bright wireframe edge outline, so the player can see both
    // the piece's volume and its exact snapped silhouette before committing.
    this.ghost = new THREE.Group();
    this.ghostFillMat = new THREE.MeshBasicMaterial({
      color: PIECE_ACCENTS.wall,
      transparent: true,
      opacity: 0.22,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    this.ghostEdgeMat = new THREE.LineBasicMaterial({
      color: PIECE_ACCENTS.wall,
      transparent: true,
      opacity: 0.9,
    });
    this.ghostFill = new THREE.Mesh(pieceGeometry("wall"), this.ghostFillMat);
    this.ghostEdges = new THREE.LineSegments(new THREE.EdgesGeometry(this.ghostFill.geometry), this.ghostEdgeMat);
    this.ghost.add(this.ghostFill, this.ghostEdges);
    this.ghost.visible = false;
    this.scene.add(this.ghost);
    this._rebuildGhostGeometry();

    // Snap-grid reticle: a small oriented pad on the aimed-at surface showing the exact grid
    // cell the ghost is locked to, independent of the ghost's own outline.
    this.reticleMat = new THREE.MeshBasicMaterial({
      map: makeReticleTexture(),
      color: PIECE_ACCENTS.wall,
      transparent: true,
      opacity: 0.6,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    });
    this.snapPad = new THREE.Mesh(new THREE.PlaneGeometry(GRID * 0.92, GRID * 0.92), this.reticleMat);
    this.snapPad.visible = false;
    this.scene.add(this.snapPad);

    this._time = 0;
    this._lastTime = null;

    this.pendingBuildFx = [];
    this.pendingRings = [];
    this.pendingDemolishFx = [];
    this.pendingDebris = [];
  }

  get activePieceLabel() {
    return PIECE_LABELS[PIECE_TYPES[this.pieceIndex]];
  }

  selectSlot(idx) {
    if (idx < 0 || idx >= PIECE_TYPES.length) return;
    this.pieceIndex = idx;
    this._rebuildGhostGeometry();
  }

  toggleEditMode() {
    this.editMode = !this.editMode;
  }

  rotateGhost() {
    this.ghostRotation += Math.PI / 2;
  }

  _rebuildGhostGeometry() {
    const geo = pieceGeometry(PIECE_TYPES[this.pieceIndex]);
    this.ghostFill.geometry.dispose();
    this.ghostFill.geometry = geo;
    this.ghostEdges.geometry.dispose();
    this.ghostEdges.geometry = new THREE.EdgesGeometry(geo);
  }

  _aimHit(camera) {
    this.raycaster.setFromCamera(new THREE.Vector2(0, 0), camera);
    const hits = this.raycaster.intersectObjects(this._meshes(), false);
    return hits[0] || null;
  }

  // The collider mesh list, rebuilt at most once per update() instead of once per raycast.
  // update() now casts three rays where it used to cast one (aim, support probe, buried probe),
  // and each of them wants the same array; building it three times a frame is pure garbage for a
  // list of ~200 entries that cannot change mid-frame. `_meshCache` is invalidated at the top of
  // update() and by anything that calls in from outside a frame (probes, tests), which is why the
  // length check is here as well as the explicit reset.
  _meshes() {
    if (!this._meshCache || this._meshCache.length !== this.colliders.length) {
      this._meshCache = this.colliders.map((c) => c.mesh);
    }
    return this._meshCache;
  }

  _snap(v) {
    return Math.round(v / GRID) * GRID;
  }

  // Height of the surface a piece dropped into the cell at (x, z) would rest ON, searching
  // DOWNWARD from `ceiling`.
  //
  // This is the one piece of information the vertical-face branch of _ghostTargetFromHit was
  // missing. A raycast hit on a vertical face carries no surface height — hit.point.y is just
  // wherever on that face the player's crosshair happened to land — so the old code fell back to
  // grid-rounding it from the world origin. That is the same world-origin snapping the horizontal
  // branch was already fixed to stop doing, and it fails the same way for the same reason: it
  // assumes floors live on multiples of GRID. On the 0.55 district deck, aiming at the parapet's
  // inner face put hit.point.y at ~1.9, `_snap(1.9 - 1.5)` rounded to 0, and a FLOOR then landed
  // at y=0 with its top at 0.11 — 0.44 units UNDERNEATH the deck it was placed on, invisible and
  // unhittable by any later ray, with its grid slot permanently consumed.
  //
  // `ceiling` is set one grid cell above the aim point rather than at the sky, so a canopy or an
  // upper storey far overhead can never be mistaken for the local floor, while a surface slightly
  // ABOVE the crosshair (aiming at the low part of a step riser and meaning the step) still counts.
  // Blockers are skipped for free: a default-layers Raycaster cannot see BLOCKER_LAYER, which is
  // the same reason they are not floors to the Player either.
  _supportHeightAt(x, z, ceiling) {
    this._downRay.ray.origin.set(x, ceiling, z);
    this._downRay.ray.direction.set(0, -1, 0);
    this._downRay.near = 0;
    this._downRay.far = ceiling + 250;
    const hit = this._downRay.intersectObjects(this._meshes(), false)[0];
    return hit ? hit.point.y : null;
  }

  // Highest surface in the column at (x, z), by exactly the definition Player.groundHeightAt uses
  // (first downward hit from high above). Used only by the buried-placement guard, so the guard is
  // an independent measurement against the game's own notion of "the ground here" rather than a
  // restatement of whatever _ghostTargetFromHit just computed.
  _columnTopAt(x, z) {
    return this._supportHeightAt(x, z, 60);
  }

  // World-space face normal of a raycast hit, as an exact unit vector (no rounding).
  _hitFaceNormal(hit) {
    return hit.face.normal.clone().transformDirection(hit.object.matrixWorld);
  }

  // Not every piece has axis-aligned faces (the ramp's slope and the roof's conical sides are
  // both slanted). Naively rounding a diagonal normal's components independently — e.g.
  // (0, 0.71, -0.71) -> (0, 1, -1) — produces a non-unit vector that pushes the target point
  // diagonally across TWO grid axes at once by more than a full grid step, instead of exactly
  // one grid step along a single real axis. Snapping to whichever axis the normal is most
  // aligned with guarantees the offset always advances by exactly one grid cell along a real
  // axis, for any face at any angle, so "aim at a piece's face" always resolves to a genuinely
  // adjacent cell rather than an over/undershoot that can coincide with the piece itself.
  _dominantAxisNormal(normal) {
    const ax = Math.abs(normal.x);
    const ay = Math.abs(normal.y);
    const az = Math.abs(normal.z);
    if (ax >= ay && ax >= az) return new THREE.Vector3(Math.sign(normal.x) || 1, 0, 0);
    if (ay >= ax && ay >= az) return new THREE.Vector3(0, Math.sign(normal.y) || 1, 0);
    return new THREE.Vector3(0, 0, Math.sign(normal.z) || 1);
  }

  _ghostTargetFromHit(hit) {
    const type = PIECE_TYPES[this.pieceIndex];
    const normal = this._dominantAxisNormal(this._hitFaceNormal(hit));
    const point = hit.point.clone().addScaledVector(normal, GRID / 2);
    const offset = PIECE_Y_OFFSET[type];
    // The target CELL is fixed by x/z alone, so snap it once, up front: the vertical branch below
    // needs to know which cell it is deriving a height for before it can probe that cell's floor.
    const targetX = this._snap(point.x);
    const targetZ = this._snap(point.z);

    // Y is derived from the REAL height of the surface the ray hit, never from grid-rounding
    // relative to world origin. Rounding-from-origin only ever happened to work because the
    // flat ground sits at y=0 (itself a multiple of GRID) — it silently breaks on any surface
    // whose height isn't, e.g. the hub dais top at y=0.6 (octagon.position.y=0.3, height 0.6,
    // in World.js): `Math.round(0.6 / 3) * 3` rounds to 0, so a floor placed on the dais got
    // snapped a full 0.6 units BELOW the surface — invisibly embedded inside the opaque dais
    // mesh, permanently unreachable by any future ray, which read back as a red ghost
    // overlapping the piece the player had just placed. This isn't a dais-only patch: it fixes
    // vertical placement for ANY surface height — ramps, floating islands, uneven terrain —
    // because it never consults world-origin grid lines for Y at all.
    let posY;
    if (Math.abs(normal.y) > 0.5) {
      // Hit a roughly horizontal face (top of the ground, the dais, or the top/bottom face of
      // an already-placed piece). hit.point.y IS that surface's exact real height — a raycast
      // hit point is never approximate — so no rounding is needed or wanted. This is also what
      // makes STACKING correct at any height: placing a wall on top of another wall means the
      // ray hits that first wall's own top face, whose hit.point.y already equals the first
      // wall's true top (base + GRID, itself derived the same surface-relative way when IT was
      // placed) — so stacks compose correctly regardless of what the bottom-most surface's
      // height happens to be, with no dependence on GRID-from-origin alignment at any level.
      posY = hit.point.y + Math.sign(normal.y) * offset;
    } else {
      // Hit a roughly vertical face — placing a piece laterally next to whatever was hit (e.g.
      // aiming at the flat side of a placed wall to extend a row of walls). hit.point.y here is
      // just wherever on that face the player happened to aim, not a discrete surface height, so
      // it cannot be used directly.
      //
      // Three sources of a cell base, in order:
      //   1. The neighbour is a piece we placed: recover ITS exact cell base from its own stored
      //      position (position.y minus that piece type's offset). Extending a row of walls keeps
      //      the row level no matter what the row is standing on.
      //   2. The neighbour is world terrain (a parapet's inner face, a step riser, the dais rim, a
      //      portal post): there is no cell to copy, so take the height of the SURFACE THE TARGET
      //      CELL RESTS ON, probed downward from one grid cell above the aim point. This is the
      //      surface-relative rule the horizontal branch above already follows, finally applied to
      //      the one branch that was still consulting world-origin grid lines. The old fallback
      //      here — `_snap(hit.point.y - GRID/2)` — is exactly the world-origin rounding the
      //      horizontal branch was fixed to stop doing, and it failed the same way for the same
      //      reason: it assumes floors live on multiples of GRID. Measured on the 0.55 district
      //      deck: aiming at the parapet's inner face put hit.point.y at ~1.98, `_snap(0.48)`
      //      rounded to 0, and a FLOOR landed at y=0 with its top at 0.11 — 0.44 under the deck it
      //      was placed on, invisible, unhittable by any later ray, slot consumed forever.
      //      6 of 72 real-click placements across deck/court/causeway/plaza came out buried.
      //   3. Nothing under the target cell at all (aiming out over the void from the district's
      //      outer rim): there is no surface to be relative to, so the honest local answer is the
      //      height the crosshair is actually on. That builds outward from where the player is
      //      pointing, and it cannot be underground because there is no ground there.
      const hitEntry = this.placed.find((p) => p.mesh === hit.object);
      if (hitEntry) {
        posY = hitEntry.position.y - PIECE_Y_OFFSET[hitEntry.type] + offset;
      } else {
        const support = this._supportHeightAt(targetX, targetZ, hit.point.y + GRID);
        posY = (support === null ? hit.point.y : support) + offset;
      }
    }

    return new THREE.Vector3(targetX, posY, targetZ);
  }

  // Would a piece of `type` placed at `pos` end up entirely underneath the ground at its own cell?
  //
  // Kept as a separate, independently-measured guard rather than trusted to fall out of
  // _ghostTargetFromHit's arithmetic. That derivation has three branches, and two of them (copy a
  // neighbour's cell base; fall back to the aim height) can legitimately produce a Y that has
  // nothing to do with the terrain under the TARGET cell — a row of walls running into rising
  // ground, for instance. The measurement here is the game's own definition of "the ground at this
  // spot" (Player.groundHeightAt = first downward hit from above), so a piece counts as buried
  // exactly when a player standing on that cell would be standing on top of it without ever having
  // seen it.
  //
  // A buried piece is REFUSED, not silently placed: the ghost turns red and the click does
  // nothing, so the cell stays available. Before this existed, a buried floor still went into
  // `placed`, and every later click at that cell was rejected as "same slot" — 24 of 26 follow-up
  // clicks in the reported repro — permanently consuming a cell with an invisible piece.
  _wouldBeBuried(pos, type) {
    const columnTop = this._columnTopAt(pos.x, pos.z);
    if (columnTop === null) return false; // over the void: nothing to be buried in
    return pos.y + PIECE_TOP_OFFSET[type] <= columnTop + 0.02;
  }

  update(camera, player) {
    const { input } = this;
    this._meshCache = null; // colliders may have changed since the last frame

    // Real elapsed time (not a hardcoded frame assumption) drives every animation below, so
    // pulses/pop-ins/fades stay consistent regardless of actual frame rate.
    const now = performance.now() / 1000;
    const dt = this._lastTime != null ? Math.min(now - this._lastTime, 1 / 20) : 1 / 60;
    this._lastTime = now;
    this._time += dt;

    if (input.wasPressed("Digit1")) this.selectSlot(0);
    if (input.wasPressed("Digit2")) this.selectSlot(1);
    if (input.wasPressed("Digit3")) this.selectSlot(2);
    if (input.wasPressed("Digit4")) this.selectSlot(3);
    if (input.wasPressed("KeyB")) this.toggleEditMode();
    if (input.wasPressed("KeyR")) this.rotateGhost();

    const hit = this._aimHit(camera);
    const inRange = hit && hit.distance <= PLACE_RANGE;

    if (inRange) {
      const pos = this._ghostTargetFromHit(hit);
      this.ghost.position.copy(pos);
      this.ghost.rotation.y = this.ghostRotation;
      this.ghost.visible = true;

      // Exclude the specific piece the ray is CURRENTLY touching (hit.object) from the overlap
      // candidates. The push-one-grid-step-then-snap math above is built specifically so a
      // proposed cell can never legitimately equal the very piece that was hit — by
      // construction it should always land in an adjacent slot instead. This bug class has now
      // recurred three times via three different concrete triggers (a bottom-anchored ramp
      // mesh, a floating floor whose ray passed under it onto real ground, and a ramp's
      // 45-degree slope face whose hit point sits exactly on a Math.round() rounding-tie
      // boundary so sub-pixel raycast float noise can flip which side it snaps to) — chasing
      // each new geometry/precision edge case individually clearly wasn't converging. Whenever
      // the offset+snap round-trip DOES land back on the exact slot of the piece the ray is
      // touching, that is always such an artifact, never an intentional "place on top of
      // yourself" case, so it's correct and sufficient to exclude only that one piece here.
      // Any other already-occupied slot — including this same piece's slot reached via a
      // DIFFERENT ray that hit something else (e.g. open ground) — is still caught below,
      // which is what keeps genuine two-piece overlaps correctly rejected.
      const overlaps = this.placed.some((p) => p.mesh !== hit.object && p.position.distanceTo(pos) < SAME_SLOT_EPSILON);
      const type = PIECE_TYPES[this.pieceIndex];
      // A piece whose top would still be under the local ground is refused for the same reason an
      // overlapping one is: it cannot be seen, cannot be aimed at again, and cannot be demolished,
      // so allowing the click would silently destroy the cell. Refusing keeps the cell available.
      const buried = this._wouldBeBuried(pos, type);
      const invalid = overlaps || buried;
      this._validPlacement = !invalid;
      this._pendingPos = pos;
      this._rejectReason = overlaps ? "overlap" : buried ? "buried" : null;

      const color = invalid ? GHOST_INVALID_COLOR : PIECE_ACCENTS[type];
      this.ghostFillMat.color.setHex(color);
      this.ghostEdgeMat.color.setHex(color);
      const pulse = 0.72 + Math.sin(this._time * 6) * 0.22;
      this.ghostEdgeMat.opacity = pulse;
      this.ghostFillMat.opacity = invalid ? 0.3 : 0.22;

      // Use the true (unrounded) face normal here, not the axis-snapped one — this is only
      // orienting a decal against the actual surface the player is looking at, so it should
      // sit flush against slanted faces (ramp slope, roof sides) instead of being forced to
      // a fake axis-aligned tilt.
      const surfaceNormal = this._hitFaceNormal(hit);
      this.snapPad.visible = true;
      this.snapPad.position.copy(hit.point).addScaledVector(surfaceNormal, 0.03);
      if (surfaceNormal.lengthSq() > 0.001) {
        this.snapPad.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), surfaceNormal);
      }
      this.reticleMat.color.setHex(color);
      this.reticleMat.opacity = 0.5 + Math.sin(this._time * 6) * 0.18;
    } else {
      this.ghost.visible = false;
      this.snapPad.visible = false;
      this._validPlacement = false;
      this._rejectReason = "no-target";
    }

    if (input.wasMousePressed(0) && this._validPlacement) {
      this._place(this._pendingPos.clone(), this.ghostRotation);
    }
    if (input.wasMousePressed(2)) {
      this._demolish(camera);
    }

    this._updateBuildFx(dt);
    this._updateRings(dt);
    this._updateDemolishFx(dt);
    this._updateDebris(dt);
  }

  tryPlace() {}
  tryDemolish() {}

  _place(pos, rotY) {
    const type = PIECE_TYPES[this.pieceIndex];
    const material = PIECE_MATERIALS[type].clone();
    const baseEmissive = material.emissiveIntensity;
    // Start hot and decay to the resting glow — a quick emissive flash on landing reinforces
    // the "snapping into place" moment alongside the scale pop-in and the expanding ring fx.
    material.emissiveIntensity = baseEmissive * 2.8;

    const mesh = new THREE.Mesh(pieceGeometry(type), material);
    mesh.position.copy(pos);
    mesh.rotation.y = rotY;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.scale.setScalar(POP_MIN_SCALE);
    this.scene.add(mesh);

    // Permanent glowing edge trim on the placed piece itself (distinct from the ghost's own
    // edge overlay), so each piece keeps a legible per-type outline once it's part of the world.
    const edgeMat = new THREE.LineBasicMaterial({ color: PIECE_ACCENTS[type], transparent: true, opacity: 0.65 });
    const edges = new THREE.LineSegments(new THREE.EdgesGeometry(mesh.geometry), edgeMat);
    mesh.add(edges);

    mesh.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(mesh);
    const entry = { mesh, box, static: true, isBuild: true, position: pos.clone(), type };
    this.colliders.push(entry);
    this.placed.push(entry);

    this.pendingBuildFx.push({ mesh, t: 0, baseEmissive });
    this._spawnPlaceRing(pos, rotY, type);
  }

  _spawnPlaceRing(pos, rotY, type) {
    const accent = PIECE_ACCENTS[type];
    const ringMat = new THREE.MeshBasicMaterial({
      color: accent,
      transparent: true,
      opacity: 0.85,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const ring = new THREE.Mesh(new THREE.RingGeometry(GRID * 0.05, GRID * 0.15, 24), ringMat);
    ring.position.copy(pos);
    // Orient the shockwave ring to roughly match the piece's own plane (vertical for
    // wall/ramp, horizontal for floor/roof) so it reads as radiating from the placed face.
    if (type === "floor" || type === "roof") {
      ring.rotation.x = -Math.PI / 2;
    } else {
      ring.rotation.y = rotY;
    }
    this.scene.add(ring);
    this.pendingRings.push({ mesh: ring, t: 0, duration: 0.32 });
  }

  _updateBuildFx(dt) {
    for (let i = this.pendingBuildFx.length - 1; i >= 0; i--) {
      const fx = this.pendingBuildFx[i];
      fx.t += dt * 6;
      const s = Math.min(fx.t, 1);
      const overshoot = s < 1 ? 1 + Math.sin(s * Math.PI) * 0.08 : 1;
      fx.mesh.scale.setScalar((POP_MIN_SCALE + (1 - POP_MIN_SCALE) * s) * overshoot);
      fx.mesh.material.emissiveIntensity = THREE.MathUtils.lerp(fx.baseEmissive * 2.8, fx.baseEmissive, s);
      if (s >= 1) {
        fx.mesh.scale.setScalar(1);
        fx.mesh.material.emissiveIntensity = fx.baseEmissive;
        fx.mesh.updateMatrixWorld(true);
        const entry = this.placed.find((p) => p.mesh === fx.mesh);
        if (entry) entry.box.setFromObject(fx.mesh);
        this.pendingBuildFx.splice(i, 1);
      }
    }
  }

  _updateRings(dt) {
    for (let i = this.pendingRings.length - 1; i >= 0; i--) {
      const r = this.pendingRings[i];
      r.t += dt;
      const s = Math.min(r.t / r.duration, 1);
      r.mesh.scale.setScalar(1 + s * 7);
      r.mesh.material.opacity = 0.85 * (1 - s);
      if (s >= 1) {
        this.scene.remove(r.mesh);
        r.mesh.geometry.dispose();
        r.mesh.material.dispose();
        this.pendingRings.splice(i, 1);
      }
    }
  }

  _demolish(camera) {
    this.raycaster.setFromCamera(new THREE.Vector2(0, 0), camera);
    const buildMeshes = this.placed.map((p) => p.mesh);
    const hits = this.raycaster.intersectObjects(buildMeshes, false);
    const hit = hits[0];
    if (!hit || hit.distance > PLACE_RANGE) return;

    const idx = this.placed.findIndex((p) => p.mesh === hit.object);
    if (idx === -1) return;
    const entry = this.placed[idx];

    // Collision effect is instant (removed from colliders/placed right away so the player
    // can immediately walk through), but the mesh itself lingers for a brief shrink-and-fade
    // plus a small debris burst instead of just vanishing.
    this.placed.splice(idx, 1);
    const cIdx = this.colliders.indexOf(entry);
    if (cIdx !== -1) this.colliders.splice(cIdx, 1);

    this.pendingDemolishFx.push({ mesh: entry.mesh, t: 0, duration: 0.26 });
    this._spawnDebris(entry);
  }

  _spawnDebris(entry) {
    const accent = PIECE_ACCENTS[entry.type] || 0x6ce0ff;
    const count = 5 + Math.floor(Math.random() * 3);
    for (let i = 0; i < count; i++) {
      const size = 0.08 + Math.random() * 0.14;
      const debrisMat = new THREE.MeshBasicMaterial({
        color: accent,
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const chunk = new THREE.Mesh(new THREE.BoxGeometry(size, size, size), debrisMat);
      chunk.position.copy(entry.position);
      chunk.position.addScaledVector(
        new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5),
        GRID * 0.35
      );
      const vel = new THREE.Vector3(Math.random() - 0.5, Math.random() * 0.7 + 0.4, Math.random() - 0.5).multiplyScalar(
        2.6
      );
      this.scene.add(chunk);
      this.pendingDebris.push({ mesh: chunk, vel, t: 0, duration: 0.45 });
    }
  }

  _updateDemolishFx(dt) {
    for (let i = this.pendingDemolishFx.length - 1; i >= 0; i--) {
      const fx = this.pendingDemolishFx[i];
      fx.t += dt;
      const s = Math.min(fx.t / fx.duration, 1);
      fx.mesh.scale.setScalar(Math.max(1 - s, 0.001));
      fx.mesh.rotation.y += dt * 3;
      if (fx.mesh.material) {
        fx.mesh.material.transparent = true;
        fx.mesh.material.opacity = 1 - s;
      }
      if (s >= 1) {
        this.scene.remove(fx.mesh);
        fx.mesh.geometry.dispose();
        if (fx.mesh.material) fx.mesh.material.dispose();
        this.pendingDemolishFx.splice(i, 1);
      }
    }
  }

  _updateDebris(dt) {
    for (let i = this.pendingDebris.length - 1; i >= 0; i--) {
      const d = this.pendingDebris[i];
      d.t += dt;
      d.mesh.position.addScaledVector(d.vel, dt);
      d.vel.y -= dt * 4.5;
      const s = Math.min(d.t / d.duration, 1);
      d.mesh.material.opacity = (1 - s) * 0.9;
      d.mesh.scale.setScalar(1 - s * 0.6);
      if (s >= 1) {
        this.scene.remove(d.mesh);
        d.mesh.geometry.dispose();
        d.mesh.material.dispose();
        this.pendingDebris.splice(i, 1);
      }
    }
  }
}
