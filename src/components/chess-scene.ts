import * as THREE from "three";

/**
 * One glossy chess piece for the Services page. It is a single shape that can become any of the four pieces:
 * render(kind) goes from 0 (pawn) to 1 (rook), 2 (bishop) and 3 (queen), and in between it melts from one to the next.
 * Nothing runs by itself.
 */
export type ChessScene = {
  resize: (w: number, h: number) => void;
  render: (kind: number, turn: number, tip: number) => void;
  dispose: () => void;
};

// Outlines from the middle of the base, out, and up to the middle of the top. All four share the same base.
const BASE = [[0, 0], [1.02, 0], [1.12, 0.08], [1.12, 0.26], [1.02, 0.36], [0.92, 0.42], [0.9, 0.52], [0.74, 0.66], [0.56, 0.9]];
const ball = (r: number, y: number, from: number) =>
  Array.from({ length: 9 }, (_, i) => {
    const a = from + (i / 8) * (Math.PI / 2 - from);
    return [Math.cos(a) * r, y + Math.sin(a) * r];
  });
const TOPS = [
  [[0.4, 1.5], [0.36, 2], [0.42, 2.2], [0.7, 2.32], [0.7, 2.44], [0.4, 2.54], ...ball(0.66, 3.12, -0.95)],
  [[0.52, 1.4], [0.5, 2.2], [0.56, 2.5], [0.86, 2.68], [0.88, 2.82], [0.88, 3.08], [0.84, 3.14], [0.5, 3.14], [0, 3.14]],
  [[0.36, 1.6], [0.31, 2.4], [0.4, 2.6], [0.66, 2.7], [0.66, 2.8], [0.36, 2.9], [0.34, 3], [0.56, 3.3], [0.58, 3.6], [0.4, 4.05], [0.13, 4.38], ...ball(0.17, 4.54, -0.75)],
  [[0.38, 1.8], [0.31, 2.9], [0.4, 3.1], [0.7, 3.2], [0.7, 3.32], [0.4, 3.42], [0.38, 3.6], [0.55, 4.1], [0.78, 4.5], [0.7, 4.56], [0.5, 4.52], [0, 4.6]],
];
const HEIGHTS = [3.78, 3.45, 4.71, 5.08];

export async function createChessScene(canvas: HTMLCanvasElement, coarse: boolean): Promise<ChessScene> {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, coarse ? 2 : 1.5));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  const junk: { dispose: () => void }[] = [];
  const keep = <T extends { dispose: () => void }>(x: T) => {
    junk.push(x);
    return x;
  };
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 60);

  // Photo studio: soft light panels in a dark violet room, seen only as reflections.
  const room = new THREE.Scene();
  room.background = new THREE.Color(0x12062e);
  const panel = (x: number, y: number, z: number, w: number, h: number, color: number, power: number) => {
    const m = new THREE.Mesh(
      keep(new THREE.PlaneGeometry(w, h)),
      keep(new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide })),
    );
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    room.add(m);
  };
  panel(0, 9, 2, 8, 5, 0xffffff, 6);
  panel(-9, 2, 2, 3, 10, 0xd9a0ff, 8);
  panel(9, 1, 0, 3, 10, 0x9a6dff, 8);
  panel(0, 1, -9, 14, 8, 0xd98cff, 4);
  panel(3, -8, 3, 8, 4, 0x5416b5, 2);
  panel(-4, 3, 9, 2, 6, 0xffffff, 4);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(room, 0.02);
  pmrem.dispose();
  scene.environment = env.texture;
  const lamp = (x: number, y: number, z: number, color: number, power: number) => {
    const l = new THREE.DirectionalLight(color, power);
    l.position.set(x, y, z);
    scene.add(l);
  };
  lamp(4, 6, 6, 0xffffff, 1.6);
  lamp(-6, 2, -4, 0xe08cff, 5);
  lamp(6, -2, -4, 0x9a6dff, 5);

  const skin = keep(
    new THREE.MeshPhysicalMaterial({ color: 0x4a12c8, roughness: 0.16, metalness: 0.05, clearcoat: 1, clearcoatRoughness: 0.04, sheen: 1, sheenRoughness: 0.35, sheenColor: 0xd77bff }),
  );

  // The same number of points on every outline, so one can melt into another.
  const seg = coarse ? 56 : 88;
  const curve = (pts: number[][], n: number) => new THREE.SplineCurve(pts.map(([x, y]) => new THREE.Vector2(x, y))).getPoints(n);
  const shapes = TOPS.map((top) => {
    const line = [...curve(BASE, 70), ...curve([BASE[BASE.length - 1], ...top], 150).slice(1)];
    return keep(new THREE.LatheGeometry(line.map((p) => new THREE.Vector2(Math.max(0, p.x), p.y)), seg));
  });
  const body = shapes[0].clone();
  junk.push(body);
  body.morphAttributes.position = shapes.slice(1).map((s) => s.attributes.position);
  body.morphAttributes.normal = shapes.slice(1).map((s) => s.attributes.normal);
  const piece = new THREE.Group();
  const main = new THREE.Mesh(body, skin);
  main.frustumCulled = false; // its size changes as it melts
  piece.add(main);

  // The rook's battlements and the queen's crown grow out of the top.
  const battlements = new THREE.Group(), crown = new THREE.Group();
  const block = keep(new THREE.ExtrudeGeometry(
    new THREE.Shape().absarc(0, 0, 0.88, -0.32, 0.32, false).absarc(0, 0, 0.56, 0.32, -0.32, true),
    { depth: 0.24, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 3, curveSegments: 10 },
  ));
  block.rotateX(-Math.PI / 2);
  for (let i = 0; i < 6; i++) {
    const m = new THREE.Mesh(block, skin);
    m.rotation.y = (i / 6) * Math.PI * 2;
    battlements.add(m);
  }
  battlements.position.y = 3.1;
  const bead = keep(new THREE.SphereGeometry(0.13, 20, 14)), top = keep(new THREE.SphereGeometry(0.22, 28, 20));
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2, m = new THREE.Mesh(bead, skin);
    m.position.set(Math.sin(a) * 0.74, 0.02, Math.cos(a) * 0.74);
    crown.add(m);
  }
  const tip = new THREE.Mesh(top, skin);
  tip.position.y = 0.27;
  crown.add(tip);
  crown.position.y = 4.58;
  piece.add(battlements, crown);

  const lean = new THREE.Group();
  lean.add(piece);
  scene.add(lean);

  const near = (kind: number, i: number) => Math.max(0, 1 - Math.abs(kind - i));
  // The extras wait until the body has nearly arrived.
  const late = (x: number) => THREE.MathUtils.smoothstep(x, 0.72, 1);

  return {
    resize(w, h) {
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    },
    render(kind, turn, tipBy) {
      const weights = main.morphTargetInfluences!;
      for (let i = 0; i < 3; i++) weights[i] = near(kind, i + 1);
      let tall = 0;
      for (let i = 0; i < 4; i++) tall += HEIGHTS[i] * near(kind, i);
      const b = late(near(kind, 1)), c = late(near(kind, 3));
      battlements.visible = b > 0.01;
      battlements.scale.set(1, Math.max(0.01, b), 1);
      crown.visible = c > 0.01;
      crown.scale.setScalar(Math.max(0.01, c));
      piece.position.y = -tall / 2;
      piece.rotation.y = turn;
      lean.rotation.set(0.28 + tipBy, 0, -0.24);
      camera.position.z = (tall * 0.66) / Math.tan((13 * Math.PI) / 180) / Math.min(1, camera.aspect * 1.35);
      renderer.render(scene, camera);
    },
    dispose() {
      junk.forEach((j) => j.dispose());
      env.dispose();
      renderer.dispose();
    },
  };
}
