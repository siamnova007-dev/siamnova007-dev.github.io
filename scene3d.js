/*
  3D layer: hero shapes, film-strip ring in the editing band, contact orb.
  Loaded by main.js only after the page has loaded, and only when WebGL works
  and the visitor has not asked for reduced motion. You don't need to edit this.
*/
import * as THREE from "three";
import { RoomEnvironment } from "https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/environments/RoomEnvironment.js";

const TEAL = 0x05c7ab;
const MINT = 0x5fd3be;
const ICE = 0xe6f8f4;
const phone = matchMedia("(max-width: 767px)").matches;

const pointer = { x: 0, y: 0 };
addEventListener("pointermove", (e) => {
  pointer.x = (e.clientX / innerWidth) * 2 - 1;
  pointer.y = -((e.clientY / innerHeight) * 2 - 1);
}, { passive: true });

/** One canvas + renderer behind `host`. Renders only while the host is on screen. */
function stage(host, { fov = 32, z = 12 } = {}) {
  const canvas = document.createElement("canvas");
  canvas.className = "scene3d";
  canvas.setAttribute("aria-hidden", "true");
  host.prepend(canvas);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !phone, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, phone ? 1.25 : 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();

  const camera = new THREE.PerspectiveCamera(fov, 1, 0.1, 100);
  camera.position.z = z;

  const resizeFns = [];
  let tickFn = null;
  const halfH = Math.tan(THREE.MathUtils.degToRad(fov / 2)) * z;

  function resize() {
    const w = host.clientWidth || 1;
    const h = host.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const halfW = halfH * camera.aspect;
    const unitPx = h / (2 * halfH); // screen pixels per world unit
    resizeFns.forEach((fn) => fn(halfW, halfH, unitPx));
    renderer.render(scene, camera);
  }

  let raf = 0;
  const clock = new THREE.Clock();
  function loop() {
    raf = requestAnimationFrame(loop);
    if (tickFn) tickFn(clock.getElapsedTime());
    renderer.render(scene, camera);
  }
  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && !raf) raf = requestAnimationFrame(loop);
    else if (!entry.isIntersecting && raf) { cancelAnimationFrame(raf); raf = 0; }
  }).observe(host);

  requestAnimationFrame(() => {
    resize();
    canvas.classList.add("is-on");
  });
  new ResizeObserver(resize).observe(host);

  return {
    scene,
    onResize: (fn) => resizeFns.push(fn),
    onTick: (fn) => { tickFn = fn; },
  };
}

function materials() {
  return {
    glass: new THREE.MeshPhysicalMaterial({
      color: 0xffffff, transmission: 1, thickness: 1.4, roughness: 0.04, ior: 1.45,
      clearcoat: 1, attenuationColor: new THREE.Color(TEAL), attenuationDistance: 2.2,
    }),
    teal: new THREE.MeshPhysicalMaterial({ color: TEAL, roughness: 0.18, metalness: 0.05, clearcoat: 1, clearcoatRoughness: 0.08 }),
    mint: new THREE.MeshPhysicalMaterial({ color: MINT, roughness: 0.4, sheen: 1, sheenColor: new THREE.Color(ICE) }),
    chrome: new THREE.MeshStandardMaterial({ color: ICE, metalness: 1, roughness: 0.12 }),
  };
}

/* ---------- Hero: floating glass / teal shapes ---------- */
function hero() {
  const host = document.getElementById("home");
  if (!host) return;
  const s = stage(host);
  const mats = materials();
  const light = new THREE.DirectionalLight(0xffffff, 1.4);
  light.position.set(3, 5, 6);
  s.scene.add(light);

  // [geometry, material, desktop [x, y, scale], phone [x, y, scale] or null]
  // x, y are fractions of the half-width / half-height (edges = ±1), so shapes frame the text.
  const defs = [
    [new THREE.TorusKnotGeometry(0.6, 0.22, 180, 28), "teal", [0.9, 0.55, 1.1], [0.82, 0.86, 0.9]],
    [new THREE.IcosahedronGeometry(0.85, 0), "glass", [0.55, 0.9, 0.9], [0.95, 0.5, 0.7]],
    [new THREE.SphereGeometry(0.7, 64, 64), "glass", [0.96, -0.82, 1], [-0.88, -0.9, 0.7]],
    [new THREE.TorusGeometry(0.6, 0.2, 48, 96), "chrome", [-0.92, 0.82, 0.8], [0.45, 0.95, 0.6]],
    [new THREE.CapsuleGeometry(0.3, 0.8, 12, 32), "mint", [0.05, -0.95, 0.9], [0.92, -0.1, 0.65]],
    [new THREE.SphereGeometry(0.28, 48, 48), "teal", [-0.55, -0.92, 1], null],
    [new THREE.OctahedronGeometry(0.45, 0), "chrome", [0.15, 0.95, 0.8], null],
    [new THREE.SphereGeometry(0.18, 32, 32), "teal", [-0.97, -0.3, 1], null],
  ];

  const group = new THREE.Group();
  s.scene.add(group);
  const items = defs
    .filter((d) => !phone || d[3])
    .map(([geo, mat, desk, ph], i) => {
      const mesh = new THREE.Mesh(geo, mats[mat]);
      mesh.userData = { pos: phone ? ph : desk, phase: i * 1.3, spin: 0.15 + (i % 3) * 0.08, base: new THREE.Vector3() };
      group.add(mesh);
      return mesh;
    });

  s.onResize((halfW, halfH, unitPx) => {
    // screen pixels per unit of shape size: grows with screen width, 55px on phones up to 95px on wide screens
    const targetPx = Math.min(95, Math.max(55, host.clientWidth / 15));
    items.forEach((m) => {
      const [fx, fy, sc] = m.userData.pos;
      m.userData.base.set(fx * halfW, fy * halfH, 0);
      m.scale.setScalar((sc * targetPx) / unitPx);
    });
  });

  s.onTick((t) => {
    items.forEach((m) => {
      const u = m.userData;
      m.position.set(u.base.x, u.base.y + Math.sin(t * 0.8 + u.phase) * 0.18, Math.sin(t * 0.5 + u.phase) * 0.4);
      m.rotation.x = t * u.spin;
      m.rotation.y = t * u.spin * 1.3;
    });
    group.rotation.y += (pointer.x * 0.12 - group.rotation.y) * 0.04;
    group.rotation.x += (-pointer.y * 0.08 - group.rotation.x) * 0.04;
  });
}

/* ---------- Editing band: rotating film-strip rings + teal particles ---------- */
function filmCanvas() {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 160;
  const g = c.getContext("2d");
  g.fillStyle = "rgba(2, 40, 37, 0.95)";
  g.fillRect(0, 0, 1024, 160);
  g.fillStyle = "rgba(230, 248, 244, 0.55)";
  for (let x = 8; x < 1024; x += 32) {
    g.fillRect(x, 10, 16, 14);
    g.fillRect(x, 136, 16, 14);
  }
  for (let i = 0; i < 6; i++) {
    const x = 12 + i * 170;
    const gr = g.createLinearGradient(x, 34, x + 150, 126);
    gr.addColorStop(0, "rgba(5, 199, 171, 0.9)");
    gr.addColorStop(1, "rgba(230, 248, 244, 0.35)");
    g.fillStyle = gr;
    g.fillRect(x, 34, 150, 92);
  }
  return c;
}

function filmBand() {
  const host = document.getElementById("editing");
  if (!host) return;
  const s = stage(host);

  const tex = new THREE.CanvasTexture(filmCanvas());
  tex.wrapS = THREE.RepeatWrapping;
  tex.repeat.x = 4;
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.6, side: THREE.DoubleSide, depthWrite: false });
  const ring = new THREE.Mesh(new THREE.CylinderGeometry(3, 3, 0.75, 160, 1, true), mat);
  const ring2 = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.1, 0.5, 128, 1, true), mat.clone());
  ring2.material.opacity = 0.35;
  ring2.rotation.z = 0.5;
  const holder = new THREE.Group();
  holder.add(ring, ring2);
  holder.rotation.set(0.5, 0, -0.25);
  s.scene.add(holder);

  const count = phone ? 120 : 320;
  const pos = new Float32Array(count * 3);
  const ptsGeo = new THREE.BufferGeometry();
  ptsGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(ptsGeo, new THREE.PointsMaterial({
    color: TEAL, size: 2.5, sizeAttenuation: false, transparent: true, opacity: 0.75,
    blending: THREE.AdditiveBlending, depthWrite: false,
  }));
  s.scene.add(pts);

  s.onResize((halfW, halfH, unitPx) => {
    // ring radius on screen: 90px on phones up to 250px on wide screens; tucked into the top-right corner
    const ringPx = Math.min(250, Math.max(90, host.clientWidth / 6));
    holder.scale.setScalar(ringPx / (3 * unitPx));
    holder.position.set(halfW - (ringPx * 0.75) / unitPx, halfH - (ringPx * 0.55) / unitPx, -1);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() * 2 - 1) * halfW;
      pos[i * 3 + 1] = (Math.random() * 2 - 1) * halfH;
      pos[i * 3 + 2] = Math.random() * -4;
    }
    ptsGeo.attributes.position.needsUpdate = true;
  });

  s.onTick((t) => {
    ring.rotation.y = t * 0.18;
    ring2.rotation.y = -t * 0.26;
    tex.offset.x = -t * 0.01;
    pts.position.y = Math.sin(t * 0.2) * 0.2;
    holder.rotation.x = 0.5 + pointer.y * 0.08;
    holder.rotation.z = -0.25 + pointer.x * 0.06;
  });
}

/* ---------- Contact: glass knot around a teal core ---------- */
function contactOrb() {
  const host = document.querySelector(".contact__orb");
  if (!host) return;
  const s = stage(host, { fov: 35, z: 6 });
  const mats = materials();
  const light = new THREE.DirectionalLight(0xffffff, 1.6);
  light.position.set(2, 3, 4);
  s.scene.add(light);

  const core = new THREE.Mesh(new THREE.SphereGeometry(0.7, 64, 64), mats.teal);
  const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(1.05, 0.28, 220, 32), mats.glass);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.05, 24, 128), mats.chrome);
  ring.rotation.x = 1.2;
  const group = new THREE.Group();
  group.add(core, knot, ring);
  s.scene.add(group);

  let speed = 1;
  let target = 1;
  const section = host.closest(".contact") || host;
  section.addEventListener("pointerenter", () => { target = 2.6; });
  section.addEventListener("pointerleave", () => { target = 1; });

  let last = 0;
  let angle = 0;
  s.onTick((t) => {
    speed += (target - speed) * 0.05;
    angle += (t - last) * speed;
    last = t;
    knot.rotation.set(angle * 0.4, angle * 0.6, 0);
    ring.rotation.z = angle * 0.5;
    group.position.y = Math.sin(t * 0.9) * 0.12;
  });
}

export function start() {
  hero();
  filmBand();
  contactOrb();
}
