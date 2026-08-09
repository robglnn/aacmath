// The Lesson-1 District Gate, its Proof Lock seal, its readout, and the Lumen mentor's Axion
// terminal that stands in front of it.
//
// SPEC: design/in-world-integration.md (§1 placement, §2 trigger, §4 unlock consequences) and
// content/lessons/algebra-1/lesson-01/*.json `worldIntegration`. Every display string here is
// pulled from the lesson JSON at runtime — including the readout, which each locale authors for
// itself inside `entryBeat.trigger` — so nothing in this file re-authors approved copy.
//
// VISUAL LANGUAGE: matches the rest of World.js — every surface is a canvas painted once and used
// as map + emissiveMap, with a normal map derived from a height pass of the same painter
// (normalMapFromHeight) and a roughness map from a third pass (makeDataTexture). No image assets.
import * as THREE from "three";
import {
  DISTRICT_GATE,
  normalMapFromHeight,
  makeDataTexture,
  addCollider,
  makeContactShadow,
} from "./World.js";

// Local geometry, in the gate's own frame. Local +z faces the hub centre, i.e. the player
// approaches from +z; local +/-x runs along the bulwark.
const PYLON_H = 8.6;
const PYLON_W = 1.7;
const PYLON_D = 1.9;
const PYLON_X = 3.4; // centre offset, so the opening is 2*(PYLON_X - PYLON_W/2) = 5.1 wide
const OPENING_W = 2 * (PYLON_X - PYLON_W / 2);
// 4.8, down from 5.6. At 5.6 the wings out-topped the player's eyeline by so much that standing
// at the terminal put a dark masonry canyon across the whole frame with no sky in it; at 4.8 they
// read as the district parapet they are and the horizon comes back over them.
const WALL_H = 4.8;
const WALL_X1 = PYLON_X + PYLON_W / 2; // inner edge of the bulwark, flush with the pylon
const WALL_X2 = 7.5; // outer end. Deliberately short — see the banner-clearance note below.
const LINTEL_Y = PYLON_H + 0.45;
const TERMINAL_LOCAL = new THREE.Vector3(-2.35, 0, DISTRICT_GATE.terminalOffset);

// ---------------------------------------------------------------------------------------------
// Canvas painters
// ---------------------------------------------------------------------------------------------

// Heavy bulwark plate: wide horizontal courses of armoured panel, deep cut joints, bolt heads,
// and a chevron key band. Painted into "albedo" | "height" | "rough" from one walk so the relief
// in the normal map lands exactly on the joints the albedo draws.
function paintBulwark(ctx, size, channel) {
  const isH = channel === "height";
  const isR = channel === "rough";
  ctx.fillStyle = isH ? "#7a7a7a" : isR ? "#a8a8a8" : "#39415a";
  ctx.fillRect(0, 0, size, size);

  const rows = 6;
  const rh = size / rows;
  let seed = 0x1f35;
  const rnd = () => {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff;
    return (seed >>> 8) / 8388608;
  };

  for (let r = 0; r < rows; r++) {
    const y = r * rh;
    const cols = 3 + (r % 2);
    const cw = size / cols;
    const off = (r % 2) * cw * 0.5;
    for (let c = -1; c <= cols; c++) {
      const x = c * cw + off;
      const inset = cw * 0.035;
      if (isH) {
        const v = 132 + Math.round((rnd() - 0.5) * 22);
        ctx.fillStyle = `rgb(${v},${v},${v})`;
      } else if (isR) {
        const v = 138 + Math.round(rnd() * 70);
        ctx.fillStyle = `rgb(${v},${v},${v})`;
      } else {
        const v = 0.84 + rnd() * 0.34;
        ctx.fillStyle = `rgb(${Math.round(57 * v)},${Math.round(65 * v)},${Math.round(90 * v)})`;
      }
      ctx.fillRect(x + inset, y + inset, cw - inset * 2, rh - inset * 2);

      // Bevel: lit top edge, shadowed bottom edge. This is what makes the low raking key draw a
      // line of light along every course instead of leaving one flat slab.
      ctx.lineWidth = Math.max(1.5, size / 300);
      ctx.strokeStyle = isH ? "rgba(255,255,255,0.8)" : isR ? "rgba(225,225,225,0.55)" : "rgba(158,186,224,0.5)";
      ctx.beginPath();
      ctx.moveTo(x + inset, y + inset);
      ctx.lineTo(x + cw - inset, y + inset);
      ctx.stroke();
      ctx.strokeStyle = isH ? "rgba(0,0,0,0.8)" : isR ? "rgba(75,75,75,0.6)" : "rgba(12,16,26,0.6)";
      ctx.beginPath();
      ctx.moveTo(x + inset, y + rh - inset);
      ctx.lineTo(x + cw - inset, y + rh - inset);
      ctx.stroke();

      // bolt heads along the top course line
      for (let b = 0; b < 4; b++) {
        const bx = x + inset + ((b + 0.5) / 4) * (cw - inset * 2);
        const by = y + inset + rh * 0.12;
        ctx.fillStyle = isH ? "rgba(255,255,255,0.9)" : isR ? "rgba(90,90,90,0.9)" : "rgba(180,200,226,0.42)";
        ctx.beginPath();
        ctx.arc(bx, by, Math.max(1.6, size / 190), 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // Chevron key band across the upper third: the Compact's mark, echoing the gate arches' own
  // carved chevron course so the Gate reads as the same civilisation's masonry.
  const bandY = size * 0.2;
  const bandH = size * 0.12;
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, bandY, size, bandH);
  ctx.clip();
  ctx.fillStyle = isH ? "#4d4d4d" : isR ? "#cccccc" : "#2a3149";
  ctx.fillRect(0, bandY, size, bandH);
  const step = size / 10;
  ctx.lineWidth = Math.max(2, size / 170);
  for (let i = -1; i < 11; i++) {
    ctx.strokeStyle = isH ? "rgba(255,255,255,0.85)" : isR ? "rgba(195,195,195,0.7)" : "rgba(196,168,110,0.8)";
    ctx.beginPath();
    ctx.moveTo(i * step, bandY + bandH * 0.86);
    ctx.lineTo(i * step + step * 0.5, bandY + bandH * 0.16);
    ctx.lineTo(i * step + step, bandY + bandH * 0.86);
    ctx.stroke();
  }
  ctx.restore();
}

// The Proof Lock's own field: a dense lattice of interlocking rings and axis lines over a dark
// field. Drawn once, used as map + emissiveMap on the seal slab.
function paintLatticeSeal(size) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const ctx = c.getContext("2d");
  const g = ctx.createLinearGradient(0, 0, 0, size);
  g.addColorStop(0, "#0b2136");
  g.addColorStop(0.5, "#0e2c46");
  g.addColorStop(1, "#08182a");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);

  const cells = 8;
  const s = size / cells;
  ctx.lineWidth = Math.max(1.5, size / 420);
  for (let i = 0; i <= cells; i++) {
    ctx.strokeStyle = "rgba(108,224,255,0.30)";
    ctx.beginPath();
    ctx.moveTo(i * s, 0);
    ctx.lineTo(i * s, size);
    ctx.moveTo(0, i * s);
    ctx.lineTo(size, i * s);
    ctx.stroke();
  }
  // interlocking rings on the lattice nodes
  for (let y = 0; y <= cells; y++) {
    for (let x = 0; x <= cells; x++) {
      ctx.strokeStyle = (x + y) % 2 === 0 ? "rgba(150,236,255,0.55)" : "rgba(108,224,255,0.28)";
      ctx.lineWidth = Math.max(2, size / 300);
      ctx.beginPath();
      ctx.arc(x * s, y * s, s * 0.3, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
  // diagonal proof-trace lines, brighter, sparser
  ctx.strokeStyle = "rgba(190,245,255,0.4)";
  ctx.lineWidth = Math.max(2.5, size / 250);
  for (let i = -cells; i <= cells * 2; i += 3) {
    ctx.beginPath();
    ctx.moveTo(i * s, 0);
    ctx.lineTo((i + cells) * s, size);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

// The gate readout board. Two lines of all-caps display type on a dark instrument field, drawn
// large enough to stay legible from the approach (a 2048px canvas on a 5.8-unit-wide plane gives
// roughly 350 texels per world unit, so the caps hold together at 10+ metres).
const READOUT_W = 2048;
const READOUT_H = 512;
function paintReadout(canvas, line1, line2, accentHex, statusWord) {
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, READOUT_W, READOUT_H);

  // instrument field
  const g = ctx.createLinearGradient(0, 0, 0, READOUT_H);
  g.addColorStop(0, "#0a1524");
  g.addColorStop(0.5, "#0d1e31");
  g.addColorStop(1, "#070f1c");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, READOUT_W, READOUT_H);

  // scanlines — cheap, and they read as "this is a display, not a painted sign"
  ctx.fillStyle = "rgba(255,255,255,0.035)";
  for (let y = 0; y < READOUT_H; y += 6) ctx.fillRect(0, y, READOUT_W, 2);

  // bezel
  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 8;
  ctx.globalAlpha = 0.75;
  ctx.strokeRect(14, 14, READOUT_W - 28, READOUT_H - 28);
  ctx.globalAlpha = 1;

  // status pip + small label, left
  ctx.fillStyle = accentHex;
  ctx.beginPath();
  ctx.arc(70, 74, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.font = "600 40px 'Segoe UI', 'DejaVu Sans', system-ui, sans-serif";
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText(statusWord, 104, 76);

  const fitText = (text, maxW, startPx, weight) => {
    let px = startPx;
    for (;;) {
      ctx.font = `${weight} ${px}px 'Segoe UI', 'DejaVu Sans', system-ui, sans-serif`;
      if (ctx.measureText(text).width <= maxW || px <= 20) return px;
      px -= 2;
    }
  };

  ctx.textAlign = "center";
  const maxW = READOUT_W - 140;

  const p1 = fitText(line1, maxW, 150, "700");
  ctx.font = `700 ${p1}px 'Segoe UI', 'DejaVu Sans', system-ui, sans-serif`;
  ctx.shadowColor = accentHex;
  ctx.shadowBlur = 26;
  ctx.fillStyle = "#f2fbff";
  ctx.fillText(line1, READOUT_W / 2, 240);

  const p2 = fitText(line2, maxW, 82, "600");
  ctx.font = `600 ${p2}px 'Segoe UI', 'DejaVu Sans', system-ui, sans-serif`;
  ctx.shadowBlur = 14;
  ctx.fillStyle = accentHex;
  ctx.fillText(line2, READOUT_W / 2, 372);
  ctx.shadowBlur = 0;
}

// The Lumen mentor's terminal screen, in its idle (pre-interaction) state. Deliberately almost
// bare: in-world-integration.md §3 forbids competing chrome on the surface that teaches.
function paintTerminalScreen(canvas, label, sub) {
  const W = 1024;
  const H = 640;
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, W, H);
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, "#0d2136");
  g.addColorStop(1, "#08131f");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = "rgba(108,224,255,0.7)";
  ctx.lineWidth = 6;
  ctx.strokeRect(18, 18, W - 36, H - 36);

  ctx.fillStyle = "rgba(108,224,255,0.95)";
  ctx.font = "600 40px 'Segoe UI', 'DejaVu Sans', system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("AXION", W / 2, 110);

  ctx.fillStyle = "#eaf6ff";
  ctx.font = "700 62px 'Segoe UI', 'DejaVu Sans', system-ui, sans-serif";
  const words = String(label).split(" ");
  const lines = [];
  let cur = "";
  for (const w of words) {
    const t = cur ? `${cur} ${w}` : w;
    if (ctx.measureText(t).width > W - 120 && cur) {
      lines.push(cur);
      cur = w;
    } else cur = t;
  }
  if (cur) lines.push(cur);
  const top = 250 - ((lines.length - 1) * 74) / 2;
  lines.slice(0, 4).forEach((ln, i) => ctx.fillText(ln, W / 2, top + i * 74));

  ctx.fillStyle = "rgba(190,220,240,0.75)";
  ctx.font = "500 36px 'Segoe UI', 'DejaVu Sans', system-ui, sans-serif";
  ctx.fillText(sub, W / 2, H - 96);

  // a bare equation glyph row, the only decoration: this is a maths terminal
  ctx.fillStyle = "rgba(108,224,255,0.5)";
  ctx.font = "500 44px 'Segoe UI', 'DejaVu Sans', system-ui, sans-serif";
  ctx.fillText("x   +   n   =   ?", W / 2, H - 172);
}

// ---------------------------------------------------------------------------------------------
// Builder
// ---------------------------------------------------------------------------------------------

export function buildDistrictGate(scene, colliders) {
  const group = new THREE.Group();
  group.position.set(DISTRICT_GATE.x, 0, DISTRICT_GATE.z);
  // Local +z aims at the world origin, so the opening, the readout and the terminal all face the
  // player walking out along the processional walkway.
  group.rotation.y = Math.atan2(-DISTRICT_GATE.x, -DISTRICT_GATE.z);
  // THE BUG THIS FILE MUST NOT REPEAT (it has bitten World.js twice): addCollider() snapshots a
  // world-space Box3 via updateMatrixWorld(), which composes with the PARENT's *current*
  // matrixWorld rather than recomputing it. A freshly-created Group's matrixWorld is identity
  // until something updates it, so without this line every collider registered below would be
  // computed as if the gate stood at the world origin — parking a phantom wall on the plaza.
  group.updateMatrixWorld(true);

  // --- materials ---------------------------------------------------------------------------
  const bulwarkAlbedo = new THREE.CanvasTexture(
    (() => {
      const c = document.createElement("canvas");
      c.width = c.height = 512;
      paintBulwark(c.getContext("2d"), 512, "albedo");
      return c;
    })()
  );
  bulwarkAlbedo.colorSpace = THREE.SRGBColorSpace;
  bulwarkAlbedo.wrapS = bulwarkAlbedo.wrapT = THREE.RepeatWrapping;
  const bulwarkNormal = normalMapFromHeight((ctx, s) => paintBulwark(ctx, s, "height"), 512, 4.0);
  bulwarkNormal.wrapS = bulwarkNormal.wrapT = THREE.RepeatWrapping;
  const bulwarkRough = makeDataTexture((ctx, s) => paintBulwark(ctx, s, "rough"), 512);
  bulwarkRough.wrapS = bulwarkRough.wrapT = THREE.RepeatWrapping;

  const plate = (rx, ry) => {
    const rep = (t) => {
      const c = t.clone();
      c.needsUpdate = true;
      c.wrapS = c.wrapT = THREE.RepeatWrapping;
      c.repeat.set(rx, ry);
      return c;
    };
    const map = rep(bulwarkAlbedo);
    return new THREE.MeshStandardMaterial({
      // Same reasoning as the gate arches': the map already carries the tone, so multiplying it
      // by a dark base colour is how a panelled wall ends up as a matte black slab.
      color: 0xa8b0c8,
      map,
      normalMap: rep(bulwarkNormal),
      normalScale: new THREE.Vector2(0.85, 0.85),
      roughnessMap: rep(bulwarkRough),
      roughness: 0.72,
      metalness: 0.28,
      emissive: 0x2a3350,
      emissiveMap: map,
      emissiveIntensity: 0.28,
    });
  };

  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xcfa155,
    roughness: 0.35,
    metalness: 0.8,
    emissive: 0x2e1f06,
    emissiveIntensity: 0.6,
  });

  // Two lamp materials, one per gate state. Kept as MATERIALS rather than as lights: the scene's
  // light rig is measured and invariant-locked (see the sun note in World.js), so nothing here
  // adds, moves or retunes a light source.
  const lampMat = new THREE.MeshStandardMaterial({
    color: 0xffd9a0,
    emissive: 0xffb457,
    emissiveIntensity: 0.85,
    roughness: 0.3,
    metalness: 0.4,
  });

  // --- pylons + bulwark --------------------------------------------------------------------
  const pierMat = plate(1, 3.0);
  const wallMat = plate(2.0, 1.2);
  const capMat = plate(1.4, 0.35);

  for (const side of [-1, 1]) {
    const pylon = new THREE.Mesh(new THREE.BoxGeometry(PYLON_W, PYLON_H, PYLON_D), pierMat);
    pylon.position.set(side * PYLON_X, PYLON_H / 2, 0);
    pylon.castShadow = true;
    pylon.receiveShadow = true;
    group.add(pylon);
    addCollider(colliders, pylon);

    const plinth = new THREE.Mesh(new THREE.BoxGeometry(PYLON_W + 0.55, 0.5, PYLON_D + 0.55), capMat);
    plinth.position.set(side * PYLON_X, 0.25, 0);
    plinth.castShadow = true;
    plinth.receiveShadow = true;
    group.add(plinth);

    const ao = makeContactShadow(1.7, 0.78);
    ao.position.x = side * PYLON_X;
    group.add(ao);

    const band = new THREE.Mesh(new THREE.BoxGeometry(PYLON_W + 0.14, 0.18, PYLON_D + 0.14), goldMat);
    band.position.set(side * PYLON_X, PYLON_H - 0.85, 0);
    group.add(band);

    // Bulwark wing. Short on purpose: the mid-ring heraldry banner at r=26.5 sits ~10.4 units
    // from the gate's centre, and a wing reaching the full pylon-to-banner span would have put
    // masonry inside the banner pole. Ending at 7.5 leaves a ~3-unit walkable gap at each end,
    // which is also what keeps the gate from being able to trap anyone: it is a threshold, not
    // an enclosure.
    const wallW = WALL_X2 - WALL_X1;
    const wall = new THREE.Mesh(new THREE.BoxGeometry(wallW, WALL_H, PYLON_D * 0.8), wallMat);
    wall.position.set(side * (WALL_X1 + wallW / 2), WALL_H / 2, 0);
    wall.castShadow = true;
    wall.receiveShadow = true;
    group.add(wall);
    addCollider(colliders, wall);

    const coping = new THREE.Mesh(new THREE.BoxGeometry(wallW + 0.3, 0.34, PYLON_D * 0.8 + 0.3), capMat);
    coping.position.set(side * (WALL_X1 + wallW / 2), WALL_H + 0.17, 0);
    coping.castShadow = true;
    group.add(coping);

    const wallAo = makeContactShadow(wallW * 0.8, 0.6);
    wallAo.position.x = side * (WALL_X1 + wallW / 2);
    wallAo.scale.set(1, 0.5, 1);
    group.add(wallAo);

    // state lamp on top of each pylon
    const lamp = new THREE.Mesh(new THREE.OctahedronGeometry(0.34, 0), lampMat);
    lamp.position.set(side * PYLON_X, PYLON_H + 0.55, 0);
    group.add(lamp);
  }

  const lintel = new THREE.Mesh(new THREE.BoxGeometry(PYLON_X * 2 + PYLON_W + 1.0, 0.9, PYLON_D + 0.35), capMat);
  lintel.position.y = LINTEL_Y;
  lintel.castShadow = true;
  lintel.receiveShadow = true;
  group.add(lintel);
  // NO collider on the lintel. Its underside sits at y=8.6, far above anything the capsule can
  // reach, and a Box3 there would only ever be a phantom the ground-probe raycast could snag on.

  // --- the Proof Lock seal -------------------------------------------------------------------
  const sealTex = paintLatticeSeal(512);
  sealTex.repeat.set(2, 3);
  const sealMat = new THREE.MeshStandardMaterial({
    color: 0x7fd6ff,
    map: sealTex,
    emissive: 0x6ce0ff,
    emissiveMap: sealTex,
    emissiveIntensity: 0.75,
    roughness: 0.25,
    metalness: 0.35,
    transparent: true,
    opacity: 0.78,
    // A field, not a pane: writing depth would make it occlude the meadow behind it in the
    // opaque pass and kill the "you can see the district you cannot reach" read.
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const SEAL_H = PYLON_H - 0.7;
  // Given real thickness rather than being a PlaneGeometry: the horizontal collision resolver
  // pushes the player out along the SHALLOWER of the two box overlaps, so a zero-depth box would
  // hand it a zero-length push and let a sprinting player tunnel straight through the seal.
  const seal = new THREE.Mesh(new THREE.BoxGeometry(OPENING_W, SEAL_H, 0.34), sealMat);
  seal.position.set(0, SEAL_H / 2, 0);
  seal.renderOrder = 1;
  group.add(seal);

  const sealFrame = new THREE.Mesh(
    new THREE.TorusGeometry(1.35, 0.075, 6, 28),
    new THREE.MeshStandardMaterial({
      color: 0xcfa155,
      roughness: 0.35,
      metalness: 0.8,
      emissive: 0x3a2708,
      emissiveIntensity: 0.7,
    })
  );
  sealFrame.position.set(0, SEAL_H * 0.52, 0.24);
  group.add(sealFrame);

  // --- readout board -------------------------------------------------------------------------
  const readoutCanvas = document.createElement("canvas");
  readoutCanvas.width = READOUT_W;
  readoutCanvas.height = READOUT_H;
  paintReadout(readoutCanvas, "…", "…", "#ffb457", "LATTICE");
  const readoutTex = new THREE.CanvasTexture(readoutCanvas);
  readoutTex.colorSpace = THREE.SRGBColorSpace;
  const readoutMat = new THREE.MeshStandardMaterial({
    color: 0x2a3446,
    map: readoutTex,
    emissive: 0xffffff,
    emissiveMap: readoutTex,
    // Modest on purpose. Bloom in this scene is deliberately tight and dim (see main.js) and the
    // one thing the composer must never do again is smear a bright emissive across unrelated
    // geometry; a readout that has to be readable wants contrast, not glare.
    emissiveIntensity: 0.62,
    roughness: 0.4,
    metalness: 0.1,
  });
  const readout = new THREE.Mesh(new THREE.PlaneGeometry(5.8, 1.45), readoutMat);
  readout.position.set(0, LINTEL_Y, PYLON_D / 2 + 0.34);
  readout.rotation.x = -0.16; // tipped down toward the approach
  group.add(readout);

  const readoutHousing = new THREE.Mesh(new THREE.BoxGeometry(6.2, 1.75, 0.24), capMat);
  readoutHousing.position.set(0, LINTEL_Y, PYLON_D / 2 + 0.1);
  readoutHousing.rotation.x = -0.16;
  readoutHousing.castShadow = true;
  group.add(readoutHousing);

  // --- the Lumen mentor's Axion terminal -----------------------------------------------------
  const terminal = new THREE.Group();
  terminal.position.copy(TERMINAL_LOCAL);
  terminal.rotation.y = 0.32; // angled so its screen faces someone arriving along the walkway
  group.add(terminal);

  // Sized to be findable, not to be a doorstop. At the first pass it was a 1.35 x 1.05 box and a
  // 1.2-unit screen: standing 10 units back down the walkway — where a player first sees the gate
  // — that screen subtended under 20 px and simply was not there. A lectern the height of the
  // character, with a lit head and a floating keystone glyph above it, reads from the arch.
  const pedestal = new THREE.Mesh(new THREE.BoxGeometry(1.55, 1.15, 0.95), plate(1, 0.5));
  pedestal.position.y = 0.575;
  pedestal.castShadow = true;
  pedestal.receiveShadow = true;
  terminal.add(pedestal);
  const pedFoot = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.18, 1.2), capMat);
  pedFoot.position.y = 0.09;
  pedFoot.castShadow = true;
  terminal.add(pedFoot);
  terminal.add(makeContactShadow(1.15, 0.72));

  const stem = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.62, 0.34), capMat);
  stem.position.y = 1.42;
  stem.castShadow = true;
  terminal.add(stem);

  // The Lumen house-mark: the same octahedral keystone glyph the ceremonial arches carry, so the
  // terminal reads as belonging to this architecture rather than as a dropped-in prop.
  const glyph = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.26, 0),
    new THREE.MeshStandardMaterial({
      color: 0xbfe8ff,
      emissive: 0x6ce0ff,
      emissiveIntensity: 0.95,
      roughness: 0.3,
      metalness: 0.4,
    })
  );
  glyph.position.set(0, 3.05, 0);
  terminal.add(glyph);

  const screenCanvas = document.createElement("canvas");
  screenCanvas.width = 1024;
  screenCanvas.height = 640;
  paintTerminalScreen(screenCanvas, "AXION TERMINAL", "…");
  const screenTex = new THREE.CanvasTexture(screenCanvas);
  screenTex.colorSpace = THREE.SRGBColorSpace;
  const screenMat = new THREE.MeshStandardMaterial({
    color: 0x2b3d52,
    map: screenTex,
    emissive: 0xffffff,
    emissiveMap: screenTex,
    emissiveIntensity: 0.55,
    roughness: 0.35,
    metalness: 0.15,
  });
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1.19), screenMat);
  screen.position.set(0, 2.05, 0.2);
  screen.rotation.x = -0.34;
  terminal.add(screen);
  // z=0.06, not 0.14: at 0.14 this box's FRONT face landed exactly coplanar with the screen plane
  // at z=0.20 and won the depth test in patches, so the mentor's terminal rendered as a black
  // slab with no screen in it at all. Same trap as the readout housing below.
  const screenBack = new THREE.Mesh(new THREE.BoxGeometry(2.06, 1.34, 0.12), capMat);
  screenBack.position.set(0, 2.05, 0.06);
  screenBack.rotation.x = -0.34;
  screenBack.castShadow = true;
  terminal.add(screenBack);

  // One collider for the whole kiosk, taken off the pedestal only: the screen head overhangs it
  // and a box around the head would stop the player standing close enough to read it.
  scene.add(group);
  // The terminal subtree was added AFTER the group's own updateMatrixWorld above, so its world
  // matrix is still stale here. Refresh before snapshotting the pedestal's box — this is the same
  // trap the group-level call guards against, one level down.
  group.updateMatrixWorld(true);
  addCollider(colliders, pedestal);

  const sealCollider = { mesh: seal, box: new THREE.Box3().setFromObject(seal), static: true };
  colliders.push(sealCollider);

  // --- state -----------------------------------------------------------------------------
  const worldTerminalPos = TERMINAL_LOCAL.clone().applyMatrix4(group.matrixWorld);
  const worldGatePos = new THREE.Vector3(DISTRICT_GATE.x, 0, DISTRICT_GATE.z);

  const state = { sealed: true, dissolve: 0 };

  function setReadout(line1, line2, open) {
    paintReadout(
      readoutCanvas,
      line1,
      line2,
      open ? "#7ef0c8" : "#ffb457",
      open ? "LATTICE · OK" : "LATTICE"
    );
    readoutTex.needsUpdate = true;
  }

  function setTerminalScreen(label, sub) {
    paintTerminalScreen(screenCanvas, label, sub);
    screenTex.needsUpdate = true;
  }

  function open({ instant = false } = {}) {
    if (!state.sealed) return;
    state.sealed = false;
    state.dissolve = instant ? 1 : 0;
    const i = colliders.indexOf(sealCollider);
    if (i >= 0) colliders.splice(i, 1);
    lampMat.color.set(0xd6ffe9);
    lampMat.emissive.set(0x7ef0c8);
    if (instant) {
      seal.visible = false;
      sealMat.opacity = 0;
    }
  }

  function update(dt, t) {
    if (state.sealed) {
      // A slow, unhurried breath. The Gate Warden's persona is "polite, patient, extremely
      // literal-minded" (en.json exitBeat) — the seal is not menacing at anyone.
      sealMat.emissiveIntensity = 0.62 + Math.sin(t * 0.9) * 0.13;
      sealTex.offset.y = (t * 0.012) % 1;
      lampMat.emissiveIntensity = 0.75 + Math.sin(t * 1.4) * 0.15;
    } else if (state.dissolve < 1) {
      // exitBeat: "District Gate dissolves (VFX flourish); passage to the first hub district
      // opens." A 2.2s flare-then-fade, with the slab lifting as it goes.
      state.dissolve = Math.min(1, state.dissolve + dt / 2.2);
      const d = state.dissolve;
      sealMat.opacity = 0.78 * Math.pow(1 - d, 1.6);
      sealMat.emissiveIntensity = 0.75 + Math.sin(Math.min(d, 1) * Math.PI) * 2.1;
      seal.scale.y = 1 + d * 0.35;
      seal.position.y = (SEAL_H / 2) * (1 + d * 0.35);
      if (d >= 1) seal.visible = false;
    } else {
      lampMat.emissiveIntensity = 0.8 + Math.sin(t * 1.1) * 0.12;
    }
  }

  return {
    group,
    seal,
    update,
    open,
    setReadout,
    setTerminalScreen,
    get sealed() {
      return state.sealed;
    },
    terminalPosition: worldTerminalPos,
    gatePosition: worldGatePos,
  };
}
