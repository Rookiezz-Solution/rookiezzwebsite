import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { ramp } from "./scroll-story";

/**
 * The two small rooms on the home page: a clinic and a clothes shop, with the logo's pawn as the people.
 * One hidden renderer draws both and hands each picture to its own canvas. Nothing runs by itself.
 */
export type RoomScene = {
  /** `size` is a room's width on the page. */
  resize: (size: number) => void;
  /** Draw room `i` (0 clinic, 1 shop) at moment t: 0 as it enters the screen, about 0.5 in the middle, 1 as it leaves. */
  draw: (i: number, canvas: HTMLCanvasElement, t: number) => void;
  dispose: () => void;
};

const WHITE = 0xf6effe, LILAC = 0xd9c2f3, PINK = 0xc78be4, ORCHID = 0x9a4cc0, VIOLET = 0x6426b4, DEEP = 0x2c1470, NAVY = 0x150a3a;

/** Everything of one colour, joined into one mesh, so a room of a hundred things is drawn in a few steps. */
class Builder {
  private pieces = new Map<THREE.Material, THREE.BufferGeometry[]>();
  constructor(private paint: (color: number, rough: number) => THREE.Material) {}

  add(geo: THREE.BufferGeometry, color: number, place: THREE.Matrix4, rough = 0.35) {
    const flat = geo.index ? geo.toNonIndexed() : geo.clone(), material = this.paint(color, rough);
    geo.dispose();
    for (const name of Object.keys(flat.attributes)) if (name !== "position" && name !== "normal") flat.deleteAttribute(name);
    this.pieces.set(material, [...(this.pieces.get(material) ?? []), flat.applyMatrix4(place)]);
  }
  /** A rounded box standing on height y. */
  box(w: number, h: number, d: number, color: number, x: number, y: number, z: number, round = 0.08, turn = 0) {
    const r = Math.min(round, w / 2.01, h / 2.01, d / 2.01);
    this.add(new RoundedBoxGeometry(w, h, d, 3, r), color, new THREE.Matrix4().makeRotationY(turn).setPosition(x, y + h / 2, z));
  }
  /** A round post standing on height y. */
  post(r: number, h: number, color: number, x: number, y: number, z: number) {
    this.add(new THREE.CylinderGeometry(r, r, h, r > 0.5 ? 56 : 20), color, new THREE.Matrix4().setPosition(x, y + h / 2, z));
  }
  pawn(color: number, x: number, z: number, size = 1, y = 0) {
    const side = [[0, 0], [0.44, 0], [0.47, 0.07], [0.45, 0.15], [0.36, 0.2], [0.34, 0.27], [0.25, 0.42], [0.18, 0.72], [0.16, 0.95], [0.27, 1], [0.28, 1.05], [0.16, 1.1], [0, 1.1]];
    const place = new THREE.Matrix4().makeScale(size, size, size).setPosition(x, y, z);
    this.add(new THREE.LatheGeometry(new THREE.SplineCurve(side.map(([a, b]) => new THREE.Vector2(a, b))).getPoints(48), 40), color, place, 0.18);
    this.add(new THREE.SphereGeometry(0.3, 36, 24), color, place.clone().multiply(new THREE.Matrix4().setPosition(0, 1.34, 0)), 0.18);
  }
  plant(x: number, z: number, size: number) {
    this.post(0.28 * size, 0.5 * size, WHITE, x, 0, z);
    const leaf = new THREE.Object3D();
    for (let i = 0; i < 9; i++) {
      leaf.position.set(x, 0.55 * size, z);
      leaf.rotation.set(0, i * 2.4, 0);
      leaf.rotateZ(0.32 + (i % 3) * 0.18);
      leaf.translateY(0.42 * size);
      leaf.scale.set(0.2, 1.1, 0.5);
      leaf.updateMatrix();
      this.add(new THREE.SphereGeometry(0.5 * size, 16, 12), i % 2 ? ORCHID : VIOLET, leaf.matrix, 0.3);
    }
  }
  done() {
    const group = new THREE.Group();
    for (const [material, list] of this.pieces) {
      const mesh = new THREE.Mesh(mergeGeometries(list), material);
      list.forEach((g) => g.dispose());
      mesh.castShadow = mesh.receiveShadow = true;
      group.add(mesh);
    }
    return group;
  }
}

/** Soft lights in a violet room, seen only as reflections. */
function studio(renderer: THREE.WebGLRenderer) {
  const room = new THREE.Scene();
  room.background = new THREE.Color(0x5a3a9a);
  const light = (x: number, y: number, z: number, w: number, h: number, color: number, power: number) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide }));
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    room.add(m);
    return m;
  };
  const lights = [light(0, 9, 3, 10, 7, 0xffffff, 5), light(-9, 3, 4, 4, 10, 0xf0d4ff, 4), light(9, 2, 4, 4, 10, 0xb99aff, 4)];
  const maker = new THREE.PMREMGenerator(renderer), env = maker.fromScene(room, 0.03);
  maker.dispose();
  for (const m of lights) {
    m.geometry.dispose();
    m.material.dispose();
  }
  return env;
}

/** Something drawn on a flat canvas, to hang on a wall or lay on a desk. */
function sign(w: number, h: number, draw: (c: CanvasRenderingContext2D, w: number, h: number, font: (size: number) => string) => void) {
  const board = document.createElement("canvas");
  board.width = w * 200;
  board.height = h * 200;
  const family = getComputedStyle(document.documentElement).getPropertyValue("--font-round") || getComputedStyle(document.body).getPropertyValue("--font-round");
  draw(board.getContext("2d")!, board.width, board.height, (size) => `700 ${size}px ${family || "sans-serif"}`);
  const map = new THREE.CanvasTexture(board);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, transparent: true, toneMapped: false }));
}

function monitor(b: Builder, room: THREE.Group, x: number, y: number, z: number, title: string, figure: string) {
  const turn = 0.35;
  b.box(0.6, 0.07, 0.4, NAVY, x, y, z, 0.03, turn);
  b.box(0.12, 0.4, 0.1, NAVY, x, y, z, 0.03, turn);
  b.box(1.7, 1.12, 0.1, NAVY, x, y + 0.34, z, 0.05, turn);
  const screen = sign(1.56, 0.98, (c, w, h, font) => {
    const fill = (color: string, ...r: [number, number, number, number]) => {
      c.fillStyle = color;
      c.fillRect(...r);
    };
    fill("#fff", 0, 0, w, h);
    fill("#170a2e", 0, 0, w * 0.2, h);
    fill("#5416b5", w * 0.25, h * 0.1, w * 0.7, h * 0.36);
    c.fillStyle = "#fff";
    c.font = font(h * 0.11);
    c.fillText(title, w * 0.29, h * 0.22);
    c.font = font(h * 0.17);
    c.fillText(figure, w * 0.29, h * 0.4);
    [0.5, 0.8, 0.6, 1, 0.75].forEach((v, i) => fill(i % 2 ? "#a45ad0" : "#c9a9ec", w * (0.27 + i * 0.14), h * (0.94 - v * 0.38), w * 0.09, h * v * 0.38));
  });
  screen.position.set(x + Math.sin(turn) * 0.056, y + 0.9, z + Math.cos(turn) * 0.056);
  screen.rotation.y = turn;
  room.add(screen);
}

/** The island, its floor and its two walls. */
function shell(b: Builder, wall: number) {
  b.box(9.4, 0.7, 9.4, VIOLET, 0, -0.9, 0, 0.34);
  b.box(9, 0.24, 9, LILAC, 0, -0.22, 0, 0.12);
  b.box(8.8, 4.7, 0.3, wall, 0, 0, -4.25, 0.15);
  b.box(0.3, 4.7, 8.8, wall, -4.25, 0, 0, 0.15);
}

/** A finished room. `walker` is the pawn that crosses the floor, from `from` to where it stands in the middle of the scroll. */
type Room = { room: THREE.Group; walker: THREE.Group; from: [number, number] };
type Paint = ConstructorParameters<typeof Builder>[0];

function clinic(paint: Paint): Room {
  const b = new Builder(paint), extras = new THREE.Group();
  shell(b, ORCHID);
  b.post(1.9, 0.05, WHITE, 1.4, 0.02, 1.5);
  // Cross on the wall
  b.box(1.5, 0.5, 0.22, WHITE, -2.4, 3.05, -4, 0.1);
  b.box(0.5, 1.5, 0.22, WHITE, -2.4, 2.55, -4, 0.1);
  // Token screen
  b.box(2.7, 1.35, 0.16, NAVY, 1.5, 2.6, -4.02, 0.1);
  const token = sign(2.5, 1.18, (c, w, h, font) => {
    c.fillStyle = "#cbb9e0";
    c.font = font(h * 0.17);
    c.fillText("Now seeing", w * 0.08, h * 0.27);
    c.fillStyle = "#fff";
    c.font = font(h * 0.56);
    c.fillText("T-16", w * 0.07, h * 0.82);
  });
  token.position.set(1.5, 3.28, -3.93);
  extras.add(token);
  // The doctor, at a desk
  b.box(3.6, 0.16, 1.5, WHITE, 1.5, 1.15, -2.1, 0.07);
  b.box(0.22, 1.15, 1.3, PINK, -0.1, 0, -2.1);
  b.box(1.1, 1.15, 1.3, PINK, 2.6, 0, -2.1);
  b.box(0.7, 0.03, 0.9, WHITE, 0.6, 1.31, -1.95, 0.01, 0.25);
  monitor(b, extras, 2.3, 1.31, -2.1, "Today", "24 booked");
  b.pawn(WHITE, 1, -3.2, 1.55);
  // Bed
  b.box(1.6, 0.5, 3.3, VIOLET, -3.1, 0.25, -1.3, 0.12);
  b.box(1.7, 0.34, 3.4, WHITE, -3.1, 0.75, -1.3, 0.16);
  b.box(1.2, 0.26, 0.75, LILAC, -3.1, 1.08, -2.5, 0.13);
  b.box(1.74, 0.1, 1.5, PINK, -3.1, 1.06, -0.55, 0.05);
  // Waiting chairs. The middle one is empty: its patient is on the way to the doctor.
  for (let i = 0; i < 3; i++) {
    const z = 1.55 + i * 1.15;
    b.box(0.95, 0.14, 0.95, VIOLET, -3.3, 0.6, z, 0.07);
    b.box(0.14, 1.1, 0.95, VIOLET, -3.8, 0.7, z, 0.07);
    for (const [x, d] of [[-0.35, -0.35], [0.35, -0.35], [-0.35, 0.35], [0.35, 0.35]]) b.post(0.05, 0.6, NAVY, -3.3 + x, 0, z + d);
    if (i !== 1) b.pawn(i ? ORCHID : DEEP, -3.25, z, 0.98, 0.74);
  }
  b.box(1.1, 0.5, 1.1, VIOLET, -0.9, 0, 3.2, 0.12);
  b.box(0.6, 0.06, 0.45, WHITE, -0.9, 0.5, 3.2, 0.02);
  b.plant(3.75, -3.7, 1.15);
  const patient = new Builder(paint);
  patient.pawn(ORCHID, 0, 0, 1.4);
  const walker = patient.done();
  walker.position.set(1.4, 0, 1.5);
  return { room: b.done().add(extras), walker, from: [-1.7, 2.1] };
}

function shop(paint: Paint): Room {
  const b = new Builder(paint), extras = new THREE.Group();
  shell(b, VIOLET);
  b.post(2.1, 0.05, PINK, 1.4, 0.02, 1.5);
  // Shelves of folded sarees
  const cloth = [PINK, DEEP, WHITE, ORCHID, LILAC];
  [0.9, 2.05, 3.2].forEach((y, row) => {
    b.box(4.5, 0.12, 1, WHITE, -1.7, y, -3.6, 0.05);
    for (let i = 0; i < 4; i++) for (let k = 0; k < 2 + ((i * 2 + row) % 3); k++) b.box(0.86, 0.22, 0.75, cloth[(i + k + row) % 5], -3.3 + i * 1.06, y + 0.13 + k * 0.23, -3.55, 0.1);
  });
  // A rail of kurtis
  for (const z of [-0.6, 3.6]) b.post(0.06, 3, WHITE, -3.2, 0, z);
  b.add(new THREE.CylinderGeometry(0.06, 0.06, 4.2, 20), WHITE, new THREE.Matrix4().makeRotationX(Math.PI / 2).setPosition(-3.2, 3, 1.5));
  const kurti = new THREE.Shape();
  kurti.moveTo(-0.18, 0);
  for (const [x, y] of [[-0.52, -0.1], [-0.82, -0.75], [-0.58, -0.88], [-0.4, -0.55], [-0.58, -2.05], [0.58, -2.05], [0.4, -0.55], [0.58, -0.88], [0.82, -0.75], [0.52, -0.1], [0.18, 0]]) kurti.lineTo(x, y);
  kurti.quadraticCurveTo(0, -0.22, -0.18, 0);
  [PINK, WHITE, DEEP, ORCHID, LILAC, PINK].forEach((color, i) => {
    const cut = new THREE.ExtrudeGeometry(kurti, { depth: 0.1, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.06, bevelSegments: 4 });
    b.add(cut, color, new THREE.Matrix4().makeRotationY(0.22).setPosition(-3.2, 2.82, -0.2 + i * 0.66), 0.5);
  });
  // The shopkeeper, at the counter
  b.box(3.2, 1.35, 1.25, WHITE, 1.9, 0, -1.4, 0.16);
  b.box(3.4, 0.16, 1.45, ORCHID, 1.9, 1.35, -1.4, 0.07);
  monitor(b, extras, 2.8, 1.51, -1.45, "Sales today", "₹48,200");
  b.pawn(WHITE, 1.9, -2.7, 1.55);
  const bill = sign(0.62, 1.15, (c, w, h, font) => {
    c.fillStyle = "#fff";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#170a2e";
    c.font = font(w * 0.2);
    c.fillText("Bill", w * 0.12, h * 0.16);
    c.fillStyle = "#b9a3d6";
    for (let i = 0; i < 4; i++) c.fillRect(w * 0.12, h * (0.25 + i * 0.12), w * 0.76, h * 0.035);
    c.fillStyle = "#5416b5";
    c.font = font(w * 0.21);
    c.fillText("₹7,350", w * 0.12, h * 0.88);
  });
  bill.rotation.set(-Math.PI / 2, 0, 0.3);
  bill.position.set(1.15, 1.53, -1.35);
  extras.add(bill);
  // Name board
  b.box(3, 1.1, 0.16, NAVY, 2.5, 3.2, -4.02, 0.12);
  const name = sign(2.8, 0.95, (c, w, h, font) => {
    c.fillStyle = "#fff";
    c.font = font(h * 0.52);
    c.textAlign = "center";
    c.fillText("Your Shop", w / 2, h * 0.67);
  });
  name.position.set(2.5, 3.75, -3.93);
  extras.add(name);
  // Display table
  b.post(0.95, 0.45, VIOLET, -0.9, 0, 3.1);
  [WHITE, ORCHID, LILAC].forEach((color, i) => b.box(1, 0.24, 0.8, color, -0.9, 0.46 + i * 0.25, 3.1, 0.11));
  b.plant(3.75, -3.7, 1);
  // A customer who has just paid, with a bag
  const customer = new Builder(paint);
  customer.pawn(DEEP, 0, 0, 1.4);
  customer.box(0.75, 0.85, 0.42, PINK, 1.1, 0.05, 0.4, 0.05);
  customer.add(new THREE.TorusGeometry(0.17, 0.035, 10, 24, Math.PI), WHITE, new THREE.Matrix4().setPosition(1.1, 0.9, 0.4));
  const walker = customer.done();
  walker.position.set(1.2, 0, 1.5);
  return { room: b.done().add(extras), walker, from: [0.7, 0.1] };
}

export async function createRoomScene(coarse: boolean): Promise<RoomScene> {
  await document.fonts.ready;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  const density = Math.min(window.devicePixelRatio, coarse ? 2 : 1.5);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.92;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false; // only while a pawn walks: the camera moves, not the room

  const paints = new Map<string, THREE.MeshPhysicalMaterial>();
  const paint = (color: number, roughness: number) => {
    const key = `${color} ${roughness}`;
    if (!paints.has(key)) paints.set(key, new THREE.MeshPhysicalMaterial({ color, roughness, clearcoat: 0.7, clearcoatRoughness: 0.2 }));
    return paints.get(key)!;
  };
  const env = studio(renderer);
  const sets = [clinic(paint), shop(paint)].map(({ room, walker, from }) => {
    const scene = new THREE.Scene();
    scene.environment = env.texture;
    scene.environmentIntensity = 0.75;
    const sun = new THREE.DirectionalLight(0xfff2ff, 2.6);
    sun.position.set(6, 12, 9);
    sun.castShadow = true;
    sun.shadow.mapSize.setScalar(coarse ? 1024 : 2048);
    sun.shadow.radius = coarse ? 4 : 7;
    sun.shadow.normalBias = 0.03;
    Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9 });
    const lamp = new THREE.PointLight(0xc060ff, 40, 12);
    lamp.position.set(-1.5, 4, -1);
    scene.add(room, walker, sun, lamp);
    return { scene, sun, walker, from: new THREE.Vector3(from[0], 0, from[1]), to: walker.position.clone(), walked: NaN };
  });

  const camera = new THREE.PerspectiveCamera(20, 1, 1, 100), centre = new THREE.Vector3(0, 1.05, 0);
  let pixels = 0;
  return {
    resize(size) {
      pixels = Math.max(1, Math.round(size * density));
      renderer.setSize(pixels, pixels, false);
    },
    draw(i, canvas, t) {
      const set = sets[i], walk = ramp(0.14, 0.5, t);
      if (walk !== set.walked) {
        set.walker.position.lerpVectors(set.from, set.to, walk);
        set.walked = walk;
        renderer.shadowMap.needsUpdate = true;
      }
      // Seen a little from one side as it comes in, and from the other as it goes.
      const angle = Math.PI / 4 + (t - 0.5) * 0.5, far = 23 * Math.SQRT2;
      camera.position.set(Math.sin(angle) * far, 20, Math.cos(angle) * far);
      camera.lookAt(centre);
      renderer.render(set.scene, camera);
      if (canvas.width !== pixels) canvas.width = canvas.height = pixels;
      const pen = canvas.getContext("2d")!;
      pen.clearRect(0, 0, pixels, pixels);
      pen.drawImage(renderer.domElement, 0, 0);
    },
    dispose() {
      for (const { scene, sun } of sets) {
        scene.traverse((o) => {
          if (!(o instanceof THREE.Mesh)) return;
          o.geometry.dispose();
          if (o.material instanceof THREE.MeshBasicMaterial) {
            o.material.map?.dispose();
            o.material.dispose();
          }
        });
        sun.dispose();
      }
      paints.forEach((m) => m.dispose());
      env.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
