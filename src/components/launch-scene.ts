import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { createRocket, letterOutline } from "./hero-rocket";
import { ramp } from "./scroll-story";

/**
 * The hero's rocket, being made. render(step) goes from 0 (a line drawing) to 1 (loose parts), 2 (put together)
 * and 3 (lift-off), and in between it changes from one to the next. Nothing runs by itself.
 */
export type LaunchScene = {
  resize: (w: number, h: number) => void;
  render: (step: number, time: number) => void;
  setTheme: (light: boolean) => void;
  dispose: () => void;
};

const mix = (a: number, b: number, x: number) => a + (b - a) * x;
/** Canvas shape the poses are framed for. Narrower ones step back so the sides still fit. */
const SHAPE = 1300 / 1500;
const TAU = Math.PI * 2;

/** How the rocket stands at each step: lean back, lean sideways, turn, camera distance and height. */
const POSES = [
  [0.12, 0, 0.42, 8.2, -0.1],
  [0.1, -0.12, 0.5, 11.6, -0.18],
  [0.06, 0, -0.12 + TAU, 8.2, -0.1], // a full turn while it comes together
  [0, -0.42, -0.12 + TAU, 10.4, -0.75],
];

/** The rocket as a drawing: bold outlines, and a fine grid over the hull. */
function drawing(rocket: ReturnType<typeof createRocket>) {
  const { parts, ship } = rocket;
  const lathes = [parts.hull, parts.nose, parts.engine], rings = [parts.upperRing, parts.lowerRing, parts.frame];
  const fine: THREE.Vector3[] = [], bold: THREE.BufferGeometry[] = [], sides: THREE.BufferGeometry[] = [], fill: THREE.BufferGeometry[] = [];
  const plain = (g: THREE.BufferGeometry) => {
    const flat = g.index ? g.toNonIndexed() : g.clone();
    for (const name of Object.keys(flat.attributes)) if (name !== "position") flat.deleteAttribute(name);
    return flat;
  };
  const tube = (points: THREE.Vector3[], thick = 0.0065) => {
    const path = new THREE.CurvePath<THREE.Vector3>();
    for (let i = 1; i < points.length; i++) if (points[i].distanceTo(points[i - 1]) > 1e-5) path.add(new THREE.LineCurve3(points[i - 1], points[i]));
    const round = new THREE.TubeGeometry(path, points.length * 2, thick, 5), flat = plain(round);
    round.dispose();
    return flat;
  };
  const circle = (radius: number, put: (x: number, y: number) => THREE.Vector3) =>
    Array.from({ length: 73 }, (_, i) => put(Math.sin((i / 72) * TAU) * radius, Math.cos((i / 72) * TAU) * radius));
  const chain = (points: THREE.Vector3[]) => points.slice(1).forEach((p, i) => fine.push(points[i], p));

  ship.updateMatrixWorld(true);
  for (const m of [...lathes, ...rings, parts.letter, ...parts.fins]) {
    m.updateMatrix();
    fill.push(plain(m.geometry).applyMatrix4(m.matrix));
  }
  for (const m of lathes) {
    const line = (m.geometry as THREE.LatheGeometry).parameters.points, gap = m === parts.engine ? 1 : 6;
    for (let i = 0; i < 16; i++) chain(line.map((p) => new THREE.Vector3(Math.sin((i / 16) * TAU) * p.x, p.y, Math.cos((i / 16) * TAU) * p.x)));
    for (let i = 0; i < line.length; i += gap) {
      const ring = circle(line[i].x, (x, z) => new THREE.Vector3(x, line[i].y, z));
      if ((i === 0 || i >= line.length - gap) && line[i].x > 0.02) bold.push(tube(ring));
      else chain(ring);
    }
    for (const side of [-1, 1]) sides.push(tube(line.map((p) => new THREE.Vector3(side * p.x, p.y, 0))));
  }
  for (const m of rings) {
    const { radius, tube: thick } = (m.geometry as THREE.TorusGeometry).parameters;
    for (const r of [radius - thick, radius + thick]) bold.push(tube(circle(r, (x, y) => new THREE.Vector3(x, y, 0))).applyMatrix4(m.matrix));
  }
  const letter = letterOutline().map((p) => new THREE.Vector3((p.x - 256) / 446, (256 - p.y) / 446, 0.04));
  bold.push(tube([...letter, letter[0]], 0.0155).applyMatrix4(parts.letter.matrix));
  for (const m of parts.fins) {
    const shape = (m.geometry as THREE.ExtrudeGeometry).parameters.shapes as THREE.Shape;
    const edge = shape.getPoints(24).map((p) => new THREE.Vector3(p.x, p.y, 0));
    bold.push(tube([...edge, edge[0]]).applyMatrix4(m.matrix));
  }
  const join = (list: THREE.BufferGeometry[]) => {
    const one = mergeGeometries(list);
    list.forEach((g) => g.dispose());
    return one;
  };
  return { fine: new THREE.BufferGeometry().setFromPoints(fine), bold: join(bold), sides: join(sides), fill: join(fill) };
}

export async function createLaunchScene(canvas: HTMLCanvasElement, coarse: boolean, light: boolean): Promise<LaunchScene> {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, coarse ? 2 : 1.5));
  renderer.localClippingEnabled = true;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(24, 1, 0.1, 50);
  const rocket = createRocket(renderer, coarse, light), { parts, tilt, ship, fire } = rocket;
  scene.add(rocket.group);

  // Between the drawing and the parts, a level rises through the rocket: solid below it, still a drawing above.
  const below = new THREE.Plane(new THREE.Vector3(0, -1, 0), 0), above = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const solid = [...ship.children] as THREE.Mesh[];
  for (const m of new Set(solid.map((s) => s.material as THREE.Material))) m.clippingPlanes = [below];

  const lines = drawing(rocket), plan = new THREE.Group();
  const paper = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, clippingPlanes: [above] });
  const pencil = new THREE.LineBasicMaterial({ transparent: true, depthWrite: false, clippingPlanes: [above] });
  const ink = new THREE.MeshBasicMaterial({ clippingPlanes: [above] });
  const sides = new THREE.Mesh(lines.sides, ink);
  plan.add(new THREE.Mesh(lines.fill, paper), new THREE.LineSegments(lines.fine, pencil), new THREE.Mesh(lines.bold, ink), sides);
  ship.add(plan);

  const setTheme = (l: boolean) => {
    rocket.setTheme(l);
    // On a see-through canvas the flame needs its fuller version in both themes.
    ((fire.flame as THREE.Mesh).material as THREE.ShaderMaterial).uniforms.light.value = 1;
    ink.color.set(l ? 0x5416b5 : 0xe4c8f7);
    pencil.color.copy(ink.color);
    pencil.opacity = l ? 0.34 : 0.3;
    paper.color.set(l ? 0xffffff : 0x7f3aa1);
    paper.opacity = l ? 0.16 : 0.1;
  };
  setTheme(light);

  // Where each part goes when the rocket comes apart.
  const moves: [THREE.Mesh, THREE.Vector3, THREE.Vector3][] = [
    [parts.nose, 0, 0.78, 0],
    [parts.upperRing, 0, 0.42, 0],
    [parts.pane, 0, 0, 0.62],
    [parts.frame, 0, 0, 0.36],
    [parts.letter, 0, 0, 0.5],
    [parts.lowerRing, 0, -0.5, 0],
    [parts.engine, 0, -1, 0],
    ...parts.fins.map((f) => [f, Math.cos(f.rotation.y) * 0.62, -0.12, -Math.sin(f.rotation.y) * 0.62] as [THREE.Mesh, number, number, number]),
  ].map(([m, x, y, z]) => [m as THREE.Mesh, (m as THREE.Mesh).position.clone(), new THREE.Vector3(x as number, y as number, z as number)]);

  let back = 1;
  return {
    resize(w, h) {
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      back = Math.max(1, SHAPE / camera.aspect);
      camera.updateProjectionMatrix();
    },
    render(step, time) {
      const i = Math.min(2, Math.floor(step)), x = step - i;
      const [lean, side, turn, far, high] = POSES[i].map((v, k) => mix(v, POSES[i + 1][k], x));
      const calm = 1 - Math.max(0, step - 2) * 0.5;
      tilt.rotation.set(lean, 0, side + Math.sin(time * 0.7) * 0.012);
      tilt.position.y = Math.sin(time * 1.1) * 0.03;
      ship.rotation.y = turn + Math.sin(time * 0.5) * 0.12 * calm;
      sides.rotation.y = -ship.rotation.y; // the outline is always the edge you see

      const made = ramp(0, 0.6, step), level = made < 1 ? mix(-1.45, 1.75, made) : 9; // out of the way before the parts move
      below.constant = level;
      above.constant = -level;
      plan.visible = made < 1;
      for (const m of solid) m.visible = made > 0;

      const apart = ramp(0.6, 1, step) * (1 - ramp(1, 1.85, step));
      for (const [m, home, by] of moves) m.position.copy(home).addScaledVector(by, apart);

      const burn = ramp(2.1, 2.6, step);
      fire.set(time, burn, (0.5 + 0.85 * burn) * (1 + Math.sin(time * 13) * 0.04));
      if (burn) tilt.position.y += Math.sin(time * 31) * 0.005 * burn;

      camera.position.set(0, high, far * back);
      camera.lookAt(0, high, 0);
      renderer.render(scene, camera);
    },
    setTheme,
    dispose() {
      rocket.dispose(); // also clears the drawing, which hangs on the ship
      pencil.dispose();
      lines.fine.dispose();
      renderer.dispose();
    },
  };
}
