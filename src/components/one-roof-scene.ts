import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { ramp } from "./scroll-story";

/**
 * The 3D half of "All under one roof": a box opens, the Rookiezz pawn rises out, comes apart into nine
 * pieces (one per service) and joins up again. Nothing runs by itself: render(t) draws one moment of the
 * story, t going from 0 to 1 with the scroll, and returns where each piece sits on screen for the labels.
 */

export type Anchor = { x: number; y: number };
export type RoofScene = {
  resize: (w: number, h: number) => void;
  render: (t: number, active: number | null) => Anchor[];
  dispose: () => void;
};

export const PIECES = 9;
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** Outline of the pawn in the Rookiezz logo. */
function pawnOutline() {
  const prof = [
    [0, -2.05], [1.35, -2.05], [1.42, -1.95], [1.42, -1.78], [1.3, -1.68], [1.12, -1.6], [1.18, -1.5], [1.1, -1.38],
    [0.82, -1.25], [0.66, -0.9], [0.56, -0.3], [0.5, 0.25], [0.48, 0.55], [0.78, 0.62], [0.82, 0.72], [0.74, 0.8],
    [0.46, 0.86], [0.42, 0.95],
  ].map(([x, y]) => new THREE.Vector2(x, y));
  const pts = new THREE.SplineCurve(prof).getPoints(300);
  const h0 = -Math.acos(0.42 / 0.86);
  for (let i = 1; i <= 80; i++) {
    const a = h0 + (i / 80) * (Math.PI / 2 - h0);
    pts.push(new THREE.Vector2(Math.cos(a) * 0.86, 1.7 + Math.sin(a) * 0.86));
  }
  return pts;
}

/** Heights where the pawn is cut, bottom to top. */
const CUTS = [-2.04, -1.72, -1.42, -1.0, -0.45, 0.1, 0.56, 0.92, 1.7, 2.555];

/** Lets the page draw a frame before the next piece of building work, so loading never freezes the scroll. */
const breathe = () => new Promise<void>((done) => setTimeout(done, 0));

export async function createRoofScene(canvas: HTMLCanvasElement, light: boolean): Promise<RoofScene> {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  let ratio = Math.min(window.devicePixelRatio, 1.5);
  renderer.setPixelRatio(ratio);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = !light;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const junk: { dispose: () => void }[] = [];
  const keep = <T extends { dispose: () => void }>(x: T) => {
    junk.push(x);
    return x;
  };

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100);

  // Photo studio: soft light panels in a dark room, seen only as reflections.
  const room = new THREE.Scene();
  room.add(new THREE.Mesh(keep(new THREE.SphereGeometry(20, 32, 16)), keep(new THREE.MeshBasicMaterial({ color: 0x140a2c, side: THREE.BackSide }))));
  const panel = (x: number, y: number, z: number, w: number, h: number, power: number, color = 0xffffff) => {
    const mat = keep(new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide }));
    const m = new THREE.Mesh(keep(new THREE.PlaneGeometry(w, h)), mat);
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    room.add(m);
  };
  panel(0, 12, 3, 14, 7, 7);
  panel(-12, 3, 5, 3, 14, 6);
  panel(12, 4, 4, 2.5, 14, 7);
  panel(0, 2, 14, 16, 1.2, 2, 0xe0c0ff);
  panel(-5, 7, 12, 9, 3, 2.2, 0xf2e4ff);
  panel(8, -6, -9, 10, 6, 3, 0x8a3cff);
  panel(-9, -4, -8, 10, 6, 3, 0xc060ff);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(room, 0.01);
  scene.environment = env.texture;
  pmrem.dispose();
  await breathe();

  const key = new THREE.DirectionalLight(0xffffff, 2);
  key.position.set(1.5, 11, 5);
  if (!light) {
    key.castShadow = true;
    key.shadow.mapSize.set(512, 512);
    Object.assign(key.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7 });
    key.shadow.radius = 5;
    key.shadow.bias = -0.002;
  }
  scene.add(key);

  // ---- The pawn, in nine pieces ----
  const violet = { color: 0x8a45b0, metalness: 0.25, roughness: 0.17, clearcoat: 1, clearcoatRoughness: 0.05 };
  const metal = keep(new THREE.MeshStandardMaterial({ color: 0xd9cbe8, metalness: 1, roughness: 0.22 }));
  const dark = keep(new THREE.MeshStandardMaterial({ color: 0x2a1458, metalness: 0.9, roughness: 0.35 }));
  const glow = keep(new THREE.MeshBasicMaterial({ color: 0xe6b8ff }));

  const outline = pawnOutline();
  const radius = (y: number) => {
    let r = 0;
    for (let i = 1; i < outline.length; i++) {
      const a = outline[i - 1], b = outline[i];
      if ((a.y - y) * (b.y - y) <= 0 && a.y !== b.y) r = Math.max(r, a.x + ((b.x - a.x) * (y - a.y)) / (b.y - a.y));
    }
    return r;
  };

  const seg = light ? 56 : 96;
  const at = (g: THREE.BufferGeometry, x: number, y: number, z: number, ry = 0) => g.rotateY(ry).translate(x, y, z);
  const ringAt = (r: number, tube: number, y: number) => new THREE.TorusGeometry(r, tube, 8, seg).rotateX(Math.PI / 2).translate(0, y, 0);

  const pawn = new THREE.Group();
  const makePiece = (i: number) => {
    const y0 = CUTS[i], y1 = CUTS[i + 1], mid = (y0 + y1) / 2;
    const group = new THREE.Group();
    const wall: THREE.Vector2[] = [];
    for (let k = 0; k <= 40; k++) {
      const y = y0 + ((y1 - y0) * k) / 40;
      wall.push(new THREE.Vector2(Math.max(0.001, radius(Math.min(2.55, Math.max(-2.03, y)))), y - mid));
    }
    if (i === PIECES - 1) wall.push(new THREE.Vector2(0, y1 - mid + 0.004));
    const skin = keep(new THREE.MeshPhysicalMaterial({ ...violet, emissive: 0xb768e0, emissiveIntensity: 0 }));
    const shell = new THREE.Mesh(keep(new THREE.LatheGeometry(wall, seg)), skin);
    shell.castShadow = shell.receiveShadow = true;
    group.add(shell);

    // Cut faces: a little machine inside each piece, like the movement in a watch. Merged by material to keep it fast.
    const inside = new THREE.Group();
    const parts: Record<"metal" | "dark" | "glow", THREE.BufferGeometry[]> = { metal: [], dark: [], glow: [] };
    const face = (y: number, up: boolean) => {
      const r = radius(y) - 0.012;
      if (r < 0.1) return;
      const put = (kind: keyof typeof parts, g: THREE.BufferGeometry) => {
        if (!up) g.rotateX(Math.PI);
        parts[kind].push(g.translate(0, y - mid, 0));
      };
      put("metal", new THREE.CylinderGeometry(r, r, 0.02, seg));
      put("dark", at(new THREE.CylinderGeometry(r * 0.8, r * 0.8, 0.05, seg), 0, 0.01, 0));
      put("metal", ringAt(r * 0.8, 0.018, 0.035));
      put("glow", ringAt(r * 0.56, 0.013, 0.037));
      for (let k = 0; k < 16; k++) {
        const a = (k / 16) * Math.PI * 2;
        put("metal", at(new THREE.BoxGeometry(r * 0.1, 0.05, r * 0.09), Math.cos(a) * r * 0.45, 0.04, Math.sin(a) * r * 0.45, -a));
      }
      put("metal", at(new THREE.CylinderGeometry(r * 0.42, r * 0.42, 0.06, 40), 0, 0.04, 0));
      put("dark", at(new THREE.CylinderGeometry(r * 0.24, r * 0.24, 0.08, 40), 0, 0.05, 0));
      for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2 + 0.3;
        put("metal", at(new THREE.CylinderGeometry(r * 0.045, r * 0.045, 0.05, 12), Math.cos(a) * r * 0.68, 0.04, Math.sin(a) * r * 0.68));
      }
    };
    if (i < PIECES - 1) face(y1, true);
    face(y0, false);
    for (const [kind, mat] of [["metal", metal], ["dark", dark], ["glow", glow]] as const) {
      const merged = mergeGeometries(parts[kind]);
      parts[kind].forEach((g) => g.dispose());
      if (merged) inside.add(new THREE.Mesh(keep(merged), mat));
    }
    group.add(inside);
    pawn.add(group);
    return { group, inside, skin, mid, r: radius(mid), lit: 0 };
  };
  const pieces: ReturnType<typeof makePiece>[] = [];
  for (let i = 0; i < PIECES; i++) {
    pieces.push(makePiece(i));
    await breathe();
  }
  scene.add(pawn);

  // ---- The box ----
  const box = new THREE.Group();
  const lid = new THREE.Group();
  const veneer = keep(await new THREE.TextureLoader().loadAsync("/brand/box-veneer.webp"));
  veneer.colorSpace = THREE.SRGBColorSpace;
  veneer.anisotropy = 4;
  const wood = keep(new THREE.MeshStandardMaterial({ map: veneer, metalness: 0.12, roughness: 0.24 }));
  const satin = keep(new THREE.MeshStandardMaterial({ color: 0xcdb6e2, roughness: 0.8 }));
  const clasp = keep(new THREE.MeshStandardMaterial({ color: 0xd8c6ea, metalness: 0.35, roughness: 0.4 }));
  const W = 4.6, D = 3.9, BASE = 1.7, LID = 1.75, K = 0.2;
  const block = (to: THREE.Object3D, w: number, h: number, d: number, x: number, y: number, z: number, mat: THREE.Material, r = 0.06) => {
    const m = new THREE.Mesh(keep(new RoundedBoxGeometry(w, h, d, 4, r)), mat);
    m.position.set(x, y, z);
    m.castShadow = m.receiveShadow = true;
    to.add(m);
  };
  const tray = (to: THREE.Object3D, h: number, isLid: boolean) => {
    const lift = isLid ? -K / 2 : K / 2;
    block(to, W, K, D, 0, isLid ? h - K / 2 : K / 2, 0, wood);
    for (const s of [-1, 1]) {
      block(to, K, h, D, (s * (W - K)) / 2, h / 2, 0, wood);
      block(to, W, h, K, 0, h / 2, (s * (D - K)) / 2, wood);
      block(to, 0.06, h - K - 0.03, D - 2 * K, s * (W / 2 - K - 0.02), h / 2 + lift, 0, satin, 0.02);
      block(to, W - 2 * K, h - K - 0.03, 0.06, 0, h / 2 + lift, s * (D / 2 - K - 0.02), satin, 0.02);
    }
  };
  tray(box, BASE, false);
  block(box, W - 2 * K, 0.5, D - 2 * K, 0, K + 0.25, 0, satin, 0.1);
  const lidBody = new THREE.Group();
  tray(lidBody, LID, true);
  block(lidBody, W - 2 * K, 0.06, D - 2 * K, 0, LID - K - 0.03, 0, satin, 0.02);
  lidBody.position.set(0, 0, D / 2);
  lid.add(lidBody);
  lid.position.set(0, BASE, -D / 2);
  box.add(lid);
  block(box, 0.5, 0.44, 0.05, 0, BASE - 0.26, D / 2 + 0.01, clasp, 0.02);
  block(lidBody, 0.5, 0.34, 0.05, 0, 0.2, D / 2 + 0.01, clasp, 0.02);
  block(lidBody, 1.5, 0.05, 0.05, 0, 1.05, D / 2 + 0.01, clasp, 0.02);
  scene.add(box);

  const floor = new THREE.Mesh(keep(new THREE.PlaneGeometry(14, 14)), keep(new THREE.ShadowMaterial({ opacity: 0.32 })));
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  // Everything is prepared for the graphics card now, not the first time it comes into view mid-scroll.
  await breathe();
  await renderer.compileAsync(scene, camera);
  renderer.initTexture(veneer);

  let w = 1, h = 1, tall = false, stale = true, warm = false;
  let slow = 0, before = 0;
  const v = new THREE.Vector3();
  const anchors: Anchor[] = pieces.map(() => ({ x: 0, y: 0 }));
  let last = "";

  return {
    resize(nw, nh) {
      w = nw;
      h = nh;
      tall = w / h < 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      stale = true;
    },
    render(t, active) {
      // The highlighted piece glows; ease it so it never snaps.
      let glowing = false;
      pieces.forEach((p, i) => {
        const to = active === i ? 0.42 : 0;
        if (Math.abs(to - p.lit) > 0.004) {
          p.lit += (to - p.lit) * 0.18;
          glowing = true;
        } else p.lit = to;
        p.skin.emissiveIntensity = p.lit;
      });
      const now = t.toFixed(4);
      if (now === last && !glowing && !stale) return anchors;
      last = now;
      stale = false;

      // On a slower computer, draw a little less sharply rather than less smoothly.
      const clock = performance.now(), took = clock - before;
      before = clock;
      if (took < 200) slow = took > 24 ? slow + 1 : Math.max(0, slow - 0.5);
      if (slow > 12 && ratio > 0.75) {
        ratio = Math.max(0.75, ratio * 0.8);
        slow = 0;
        renderer.setPixelRatio(ratio);
      }

      const open = ramp(0.1, 0.27, t), rise = ramp(0.3, 0.42, t), turn = ramp(0.4, 0.54, t);
      const apart = ramp(0.46, 0.62, t) * (1 - ramp(0.8, 0.9, t)), up = ramp(0.78, 0.92, t), zoom = ramp(0, 0.3, t);

      lid.rotation.x = -open * 1.85;
      box.position.y = floor.position.y = -rise * (tall ? 14 : 9);
      box.visible = floor.visible = rise < 0.99;

      const lying = tall ? 0 : turn * (1 - up);
      const scale = mix(0.58, 1, rise) * mix(1, 0.92, lying) * mix(1, 0.98, up);
      const y = mix(K + 0.5 + 2.05 * 0.58, 1.75, rise);
      pawn.scale.setScalar(scale);
      pawn.position.set(mix(0, 0.75, lying), mix(y, 1.35, lying) - (tall ? 0 : up * 0.35), mix(0, 0.6, rise));
      pawn.rotation.set(tall ? apart * 0.3 : 0, lying * 0.52, -lying * (Math.PI / 2 - 0.1), "YZX");
      const gap = tall ? 0.46 : 0.5;
      pieces.forEach((p, i) => {
        p.group.position.y = p.mid + ((i - 4) * gap - (tall ? 0.25 : 0.25 * lying)) * apart;
        p.group.rotation.y = t * 7 + apart * i * 0.25;
        p.inside.visible = apart > 0.002 || !warm;
      });

      if (tall) {
        // Phones: stay upright and step back far enough to leave room for labels on both sides.
        const near = mix(24, 21, zoom);
        camera.position.set(0, mix(8, 2.2, rise), mix(mix(near, 21, rise), 27, apart));
        camera.lookAt(0, mix(2.4, 2.1, rise), 0);
      } else {
        const back = Math.max(1, 1.62 / camera.aspect);
        camera.position.set(0, mix(mix(5.6, 5.8, open), 1.9, rise), mix(mix(16.5, 12.5, zoom), 13.4, rise) * back);
        camera.lookAt(0, mix(mix(2.35, 2, zoom), 1.55, rise), 0);
      }
      scene.updateMatrixWorld();
      camera.updateMatrixWorld();
      renderer.render(scene, camera);
      warm = true;

      pieces.forEach((p, i) => {
        v.setFromMatrixPosition(p.group.matrixWorld);
        if (tall) v.x += (i % 2 ? 1 : -1) * p.r * scale * 0.9;
        else v.y += (i % 2 ? -1 : 1) * p.r * scale;
        v.project(camera);
        anchors[i].x = ((v.x + 1) / 2) * w;
        anchors[i].y = ((1 - v.y) / 2) * h;
      });
      return anchors;
    },
    dispose() {
      junk.forEach((d) => d.dispose());
      env.dispose();
      renderer.dispose();
    },
  };
}
