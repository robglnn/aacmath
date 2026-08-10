import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { buildWorld } from "./World.js";
import { buildDistrictGate } from "./DistrictGate.js";
import { LessonTerminal } from "./LessonTerminal.js";
import { Player } from "./Player.js";
import { BuildSystem } from "./BuildSystem.js";
import { InputManager } from "./InputManager.js";

const container = document.getElementById("app");
const bootMsg = document.getElementById("boot-msg");
const stateValue = document.getElementById("state-value");
const speedValue = document.getElementById("speed-value");
const fpsValue = document.getElementById("fps-value");
const posValue = document.getElementById("pos-value");
const compass = document.getElementById("compass");
const buildBar = document.getElementById("build-bar");
const buildSlots = document.querySelectorAll(".build-slot");

const scene = new THREE.Scene();

const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
// Was 1.05, dropped to 0.82 when bright emissive/point-light elements (crystal spire beam,
// character trim) were clipping to solid white with zero gradation under ACES. Nudged back to
// 0.95 now that the flat-ambient budget (hemisphere + frontal fill + full-strength IBL) has
// been cut hard in favour of the directional key: the scene's AVERAGE luminance had to come
// back up, but PEAK luminance did not move, because the key is now a low ~27deg sun whose
// N.L on up-facing surfaces (the top of the character's head — the exact surface that used to
// blow out) is 0.46 instead of the old high sun's 0.77.
renderer.toneMappingExposure = 0.95;
renderer.outputColorSpace = THREE.SRGBColorSpace;
container.appendChild(renderer.domElement);

// Procedural PMREM environment so MeshStandardMaterial metalness/roughness reads correctly
// (metals/semi-metals have near-zero diffuse response and look flat/black without something to reflect).
const pmremGenerator = new THREE.PMREMGenerator(renderer);
scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.035).texture;
pmremGenerator.dispose();
// RoomEnvironment at full strength is a bright, omnidirectional white box: it lights every
// surface of every object from every direction at once, which is precisely the "lit from
// nowhere" flatness the light rig was faulted for — and it does it *underneath* the shadow
// map, so even a correctly shadowed region never got dark. Keeping it at a third of strength
// preserves the reason it exists (metals/semi-metals need something to reflect) while letting
// the directional key own the diffuse shading and the shadows actually read as shadows.
// 0.26 -> 0.21 in the round that finally got the hero's cast shadow onto visible paving: the IBL
// is the one ambient term that survives INSIDE a shadow at full strength from every direction at
// once, so it sets the floor on how dark any shadow in this scene can be. Trimmed in step with
// the hemisphere/rim/fill lights in World.js (see the note above the hemisphere light); the key
// is untouched, so lit surfaces do not move and only the shadowed side deepens.
// 0.21 -> 0.15 in the round that fixed the shadow's SHAPE (sun azimuth, World.js) and then had to
// make that shape read at full frame size. Same argument as before, one notch further: this is the
// omnidirectional term, so it is the single largest contributor to the floor a shadow cannot go
// below. Trimmed in step with hemi/rim/fill in World.js; the key is again untouched.
scene.environmentIntensity = 0.15;

const camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.1, 3000);

const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
// Threshold raised and strength/radius reduced from (0.62, 0.45, 0.86): the previous settings
// let the crystal spire's emissive cone (behind the player from the default camera angle) bloom
// into a wide, strong halo that additively bled onto the character's head/visor, blowing it out
// to solid white with no shading detail. A tighter/dimmer bloom still gives bright elements a
// glow without smearing that glow across unrelated geometry several meters away in screen space.
const bloomPass = new UnrealBloomPass(
  new THREE.Vector2(window.innerWidth, window.innerHeight),
  0.3,
  0.25,
  0.98
);
composer.addPass(bloomPass);
composer.addPass(new OutputPass());

const world = buildWorld(scene);
const input = new InputManager(renderer.domElement);
const buildSystem = new BuildSystem(scene, world.colliders, input);
const player = new Player(scene, camera, world.colliders, buildSystem, input);

// Lesson 1's District Gate. Built after buildWorld() rather than inside it so the dependency runs
// one way only — DistrictGate.js imports World.js's texture/collider helpers, and World.js imports
// nothing back.
const districtGate = buildDistrictGate(scene, world.colliders);
world.districtGate = districtGate;

const lessonTerminal = new LessonTerminal({
  gate: districtGate,
  input,
  onUnlock: (info) => {
    // design/in-world-integration.md §4: the acquisition-gate pass is what fires the world-layer
    // unlocks. The Gate dissolve is implemented (DistrictGate.open); First Compile, Boost, the
    // Fluency Rating tick and the rank bar are systems this prototype does not have yet, so the
    // event is emitted for them rather than faked. §7's note asks for exactly this shape: one
    // `lesson-1-acquisition-passed` event that the world layer chains off.
    window.dispatchEvent(new CustomEvent("lesson-1-acquisition-passed", { detail: info }));
  },
});
world.lessonTerminal = lessonTerminal;

player.setSpawn(world.spawnPoint);

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  composer.setSize(window.innerWidth, window.innerHeight);
});

bootMsg.style.display = "none";

const clock = new THREE.Clock();
let frameCount = 0;
let fpsAccum = 0;
let fpsDisplay = 60;
let lastPlacedCount = -1;
let ringSafety = null;

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 1 / 30);

  world.update(dt, clock.elapsedTime);
  districtGate.update(dt, clock.elapsedTime);
  player.update(dt);
  buildSystem.update(camera, player);
  lessonTerminal.update(player.position);
  input.postUpdate();

  frameCount++;
  fpsAccum += dt;
  if (fpsAccum >= 0.5) {
    fpsDisplay = Math.round(frameCount / fpsAccum);
    frameCount = 0;
    fpsAccum = 0;
  }

  const p = player.position;
  stateValue.textContent = player.state;
  speedValue.textContent = `${player.horizontalSpeed.toFixed(1)} m/s`;
  fpsValue.textContent = `${fpsDisplay} fps`;
  posValue.textContent = `${p.x.toFixed(1)}, ${p.y.toFixed(1)}, ${p.z.toFixed(1)}`;

  buildSlots.forEach((slot, i) => {
    slot.classList.toggle("active", i === buildSystem.pieceIndex);
  });
  buildBar.classList.toggle("edit-mode", buildSystem.editMode);

  // Runtime half of the ring invariant, as a DIAGNOSTIC rather than an assertion. World.js can
  // only prove things about the colliders it built; BuildSystem adds ray-visible ones while the
  // game runs and the player is meant to be able to. Recomputed only when the placed-piece count
  // actually changes (it is a raycast sweep, not something to run every frame), and published on
  // window.__axiomDebug next to everything else headless probes read. Deliberately not thrown and
  // deliberately not shown in the HUD: a player standing on their own tower is not an error.
  if (buildSystem.placed.length !== lastPlacedCount) {
    lastPlacedCount = buildSystem.placed.length;
    ringSafety = world.ringDiagnostic();
    window.__axiomDebug.ringSafety = ringSafety;
  }

  const heading = ((THREE.MathUtils.radToDeg(player.yaw) % 360) + 360) % 360;
  const dirs = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  const dirLabel = dirs[Math.round(heading / 45) % 8];
  compass.textContent = `${dirLabel}  ${heading.toFixed(0)}°`;

  composer.render();
}

// `renderer` and `composer` are exposed alongside the scene graph so headless probes can inspect
// render state (shadow-map contents, compiled program defines, capabilities) instead of inferring
// it from pixels — see scratch/shadowdiag.mjs.
//
// Published BEFORE the first animate() call, not after: animate()'s body runs synchronously on
// that first call and writes the ring-safety report into this object.
window.__axiomDebug = {
  scene,
  camera,
  player,
  world,
  buildSystem,
  renderer,
  composer,
  districtGate,
  lessonTerminal,
  // Live report of what player-placed geometry has done to the standing envelope inside a parapet
  // ring — see World.js's ringDiagnostic(). Refreshed in animate() whenever a piece is placed or
  // demolished; null until the first build.
  ringSafety,
};

animate();
