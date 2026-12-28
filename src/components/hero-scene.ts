import * as THREE from "three";
import { ramp, type Gate } from "./scroll-story";

/**
 * The 3D half of the home hero: a sculpted head that turns to look, two rings of curved service cards around it, over
 * flowing colour. Nothing runs by itself: render(t, drift) draws one moment, t going from 0 to 1 with the scroll.
 * The page's still pictures (hero-light/dark.webp) are this scene at t = 0 with no drift.
 */
export type HeroScene = {
  resize: (w: number, h: number) => void;
  /** Swaps to the other theme's head and colours, then calls `done` so it can be redrawn. */
  setTheme: (light: boolean, done?: () => void) => void;
  /**
   * `drift` is how many cards the rings have moved on by themselves, `px`/`py` (-1 to 1) is where the head looks.
   * Returns where on the screen the gate card is, for the next section to grow out of.
   */
  render: (t: number, drift: number, px: number, py: number) => Gate;
  dispose: () => void;
};

const TAU = Math.PI * 2;
const VIEW = 6.98; // world units from top to bottom of the screen at the start
const RADIUS = 3.05;
const CARD = { w: 1.72, h: 1.075, corner: 0.139 };
/**
 * Five cards a ring: the nine services from hero-cards.webp (3 by 3), then the gate, which grows into the next section.
 * The rings are half a step apart, so with the gate in front there is a gap above it and the face shows.
 */
const RINGS = [
  { y: 0.62, from: 0, count: 5, start: 0.63 },
  { y: -0.72, from: 5, count: 5, start: 1.258 + TAU / 5 },
];
const GATE = 9;
/** The moment in the scroll when the gate reaches the front. The next section takes over from there. */
const GATE_AT = 0.33;
/** How far the rings have turned when the gate is in front. */
const GATE_FRONT = 1.258;
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

const FLOW = /* glsl */ `
  varying vec2 vUv;
  uniform float t, light, wide;
  float ss(float a, float b, float x) { return smoothstep(a, b, x); }
  float line(float d, float at, float w) { float x = (d - at) / w; return exp(-x * x); }
  void main() {
    vec2 p = vUv;
    p.x = 0.889 + (p.x - 0.5) * 1.778 * wide; // narrow screens show the middle part, not a squeezed whole
    float d1 = 0.60 + 0.27 * sin(p.x * 3.1 + 4.5 + t) + 0.10 * sin(p.x * 5.3 - 1.0 + t * 1.3) - p.y;
    float d2 = 0.33 + 0.30 * sin(p.x * 2.5 + 0.15 - t * 0.7) + 0.05 * sin(p.x * 6.0 + t) - p.y;
    vec3 base = mix(vec3(0.040, 0.016, 0.085), vec3(0.965, 0.935, 0.990), light);
    vec3 violet = mix(vec3(0.40, 0.13, 0.62), vec3(0.80, 0.64, 0.94), light);
    vec3 orchid = mix(vec3(0.62, 0.27, 0.78), vec3(0.88, 0.66, 0.95), light);
    vec3 indigo = mix(vec3(0.27, 0.07, 0.62), vec3(0.62, 0.46, 0.93), light);
    vec3 edge = mix(vec3(0.93, 0.80, 0.98), vec3(1.0), light);
    vec3 c = mix(base, violet, ss(-0.03, 0.16, d1));
    c = mix(c, edge, 0.62 * line(d1, 0.035, 0.055));
    c = mix(c, mix(indigo, orchid, ss(0.0, 1.7, p.x)), ss(0.10, 0.48, d1) * 0.8);
    c = mix(c, edge, 0.30 * line(d2, 0.02, 0.07) * ss(0.0, 0.3, d1));
    c = mix(c, indigo * mix(0.75, 1.12, light), ss(0.05, 0.4, d2) * 0.75);
    c *= mix(mix(0.38, 1.0, ss(-0.05, 0.4, p.y)) * mix(1.0, 0.75, ss(0.5, 1.1, p.y)), 1.0, light);
    gl_FragColor = vec4(c, 1.0);
  }`;

/** A card bent round the ring, with its slice of the shared picture. */
function bentCard(slot: number) {
  const g = new THREE.PlaneGeometry(CARD.w, CARD.h, 24, 1);
  const pos = g.attributes.position, uv = g.attributes.uv;
  const local = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), a = x / RADIUS;
    local.set([x, pos.getY(i)], i * 2);
    pos.setXYZ(i, Math.sin(a) * RADIUS, pos.getY(i), Math.cos(a) * RADIUS - RADIUS);
    if (slot !== GATE) uv.setXY(i, ((slot % 3) + uv.getX(i)) / 3, 1 - (Math.floor(slot / 3) + 1 - uv.getY(i)) / 3);
  }
  g.setAttribute("local", new THREE.BufferAttribute(local, 2));
  return g;
}

/**
 * The head, as a closed shape the picture is wrapped round. hero-head.bin holds HEAD.rows rings of HEAD.cols points,
 * each x, y, depth and the picture position, in picture pixels (1100 by 1150).
 */
const HEAD = { rows: 88, cols: 96, x: 555, y: 560 };
function headShape(raw: Int16Array, unit: number) {
  const n = HEAD.rows * HEAD.cols, pos = new Float32Array(n * 3), uv = new Float32Array(n * 2), index: number[] = [];
  for (let i = 0; i < n; i++) {
    const [x, y, z, u, v] = raw.subarray(i * 5, i * 5 + 5);
    pos.set([(x - HEAD.x) * unit, (HEAD.y - y) * unit, z * unit], i * 3);
    uv.set([u / 1100, 1 - v / 1150], i * 2);
  }
  for (let r = 0; r < HEAD.rows - 1; r++)
    for (let c = 0; c < HEAD.cols; c++) {
      const a = r * HEAD.cols + c, b = r * HEAD.cols + ((c + 1) % HEAD.cols);
      index.push(a, a + HEAD.cols, b, b, a + HEAD.cols, b + HEAD.cols);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  g.setIndex(index);
  return g;
}

/** Card front: the picture, cut to rounded corners with a fine pale edge. The back is a faint tint. */
const CARD_SHADER = {
  vertexShader: /* glsl */ `
    attribute vec2 local;
    varying vec2 vUv, vLocal;
    void main() {
      vUv = uv;
      vLocal = local;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`,
  fragmentShader: /* glsl */ `
    uniform sampler2D map;
    uniform float alpha;
    varying vec2 vUv, vLocal;
    void main() {
      vec2 q = abs(vLocal) - vec2(${CARD.w / 2}, ${CARD.h / 2}) + ${CARD.corner};
      float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - ${CARD.corner};
      float aa = fwidth(d);
      float inside = 1.0 - smoothstep(-aa, 0.0, d);
      if (gl_FrontFacing) {
        float rim = smoothstep(-0.014 - aa, -0.014, d);
        gl_FragColor = vec4(mix(texture2D(map, vUv).rgb, vec3(1.0), rim * 0.55), inside * alpha);
      } else {
        gl_FragColor = vec4(0.54, 0.31, 0.75, inside * alpha * 0.26);
      }
    }`,
};

export async function createHeroScene(canvas: HTMLCanvasElement, coarse: boolean, light: boolean): Promise<HeroScene> {
  const loader = new THREE.TextureLoader();
  const picture = async (url: string) => {
    const t = await loader.loadAsync(url);
    t.anisotropy = 8;
    return t; // colours pass straight through, so the canvas matches the still pictures exactly
  };
  const heads: Partial<Record<"light" | "dark", Promise<THREE.Texture>>> = {};
  const head = (l: boolean) => {
    const k = l ? "light" : "dark";
    return (heads[k] ??= picture(`/brand/hero-head-${k}.webp`));
  };

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, coarse ? 1.75 : 2));
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 60);
  const flow = new THREE.ShaderMaterial({
    depthTest: false,
    depthWrite: false,
    uniforms: { t: { value: 0 }, light: { value: light ? 1 : 0 }, wide: { value: 1 } },
    vertexShader: "varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 1.0, 1.0); }",
    fragmentShader: FLOW,
  });
  const backdrop = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), flow);
  backdrop.frustumCulled = false;
  backdrop.renderOrder = -10;
  scene.add(backdrop);

  const [face, sheet, gatePicture, shape] = await Promise.all([
    head(light),
    picture("/brand/hero-cards.webp"),
    picture("/brand/hero-gate.webp"),
    fetch("/brand/hero-head.bin").then((r) => {
      if (!r.ok) throw new Error("hero head missing");
      return r.arrayBuffer();
    }),
  ]);

  const world = new THREE.Group();
  scene.add(world);
  // The jumper is a flat cut-out picture; the head stands in its collar and turns.
  const px = VIEW / 810, unit = 0.405 * px, size = { w: 1100 * unit, h: 1150 * unit };
  const crown = VIEW / 2 - 434 * px; // the top of the head, just under the buttons
  const bust = new THREE.Group();
  const skin = new THREE.MeshBasicMaterial({ map: face, side: THREE.DoubleSide });
  const skull = new THREE.Mesh(headShape(new Int16Array(shape), unit), skin);
  skull.position.set((HEAD.x - 550) * unit, (575 - HEAD.y) * unit, 0);
  const cloth = new THREE.ShaderMaterial({
    transparent: true,
    depthTest: false,
    uniforms: { map: { value: face } },
    vertexShader: "varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    // Only what is below the curved top edge of the collar.
    fragmentShader: /* glsl */ `
      uniform sampler2D map;
      varying vec2 vUv;
      void main() {
        vec2 p = vec2(vUv.x * 1100.0, (1.0 - vUv.y) * 1150.0);
        float q = (p.x - 531.0) / 117.0;
        vec4 c = texture2D(map, vUv);
        gl_FragColor = vec4(c.rgb, c.a * smoothstep(-1.0, 1.0, p.y - 674.0 - 13.0 * (1.0 - q * q)));
      }`,
  });
  const jumper = new THREE.Mesh(new THREE.PlaneGeometry(size.w, size.h), cloth);
  jumper.renderOrder = 1;
  bust.add(skull, jumper);
  scene.add(bust);

  const rings = new THREE.Group();
  rings.rotation.set(0.13, 0, -0.07);
  world.add(rings);
  const cards = RINGS.flatMap((r) =>
    Array.from({ length: r.count }, (_, i) => {
      const slot = r.from + i, uniforms = { map: { value: slot === GATE ? gatePicture : sheet }, alpha: { value: 1 } };
      const m = new THREE.ShaderMaterial({ ...CARD_SHADER, uniforms, transparent: true, side: THREE.DoubleSide });
      const mesh = new THREE.Mesh(bentCard(slot), m);
      rings.add(mesh);
      return { mesh, gate: slot === GATE, alpha: uniforms.alpha, angle: (i / r.count) * TAU + r.start, y: r.y };
    }),
  );
  const orbits = RINGS.map((r, i) => {
    const pts = Array.from({ length: 180 }, (_, k) => new THREE.Vector3(Math.sin((k / 180) * TAU) * RADIUS, r.y, Math.cos((k / 180) * TAU) * RADIUS));
    const m = new THREE.LineBasicMaterial({ transparent: true });
    const line = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts), m);
    rings.add(line);
    return { m, strength: i ? 0.25 : 0.4 };
  });
  const tint = (l: boolean) => orbits.forEach((o) => o.m.color.set(l ? 0x7f3aa1 : 0xf0dcff));
  tint(light);

  const gate = cards.find((c) => c.gate)!.mesh, corner = new THREE.Vector3();
  const onScreen = (x: number) => {
    corner.set(Math.sin(x / RADIUS) * RADIUS, 0, Math.cos(x / RADIUS) * RADIUS - RADIUS);
    gate.localToWorld(corner).project(camera);
    return { x: ((corner.x + 1) / 2) * view.w, y: ((1 - corner.y) / 2) * view.h };
  };

  let dead = false, wanted = light;
  const view = { w: 1, h: 1 };
  return {
    resize(w, h) {
      view.w = w;
      view.h = h;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      flow.uniforms.wide.value = w < h ? 0.5 : 1;
      // Narrow screens: pull the rings in around the head.
      const k = w / h < 0.7 ? 0.56 : w / h < 1 ? mix(0.56, 1, (w / h - 0.7) / 0.3) : 1;
      rings.scale.setScalar(0.93 * k);
      rings.position.y = mix(-1.95, -1.62, (k - 0.56) / 0.44);
    },
    setTheme(l, done) {
      wanted = l;
      void head(l).then((map) => {
        if (dead || wanted !== l) return;
        skin.map = map;
        cloth.uniforms.map.value = map;
        flow.uniforms.light.value = l ? 1 : 0;
        tint(l);
        done?.();
      });
    },
    render(t, drift, lookX, lookY) {
      const near = ramp(0.16, 0.5, t), fade = 1 - ramp(0.5, 0.66, t);
      flow.uniforms.t.value = t * 2.2 + drift * 0.35;
      // The rings move on one card at a time, resting where no card is in front of the face,
      // until the scroll takes over and brings the gate round to the front by the shorter way.
      const step = Math.floor(drift), from = GATE_FRONT + ((step - 1 + ramp(0.5, 1, drift - step)) * TAU) / 5;
      const turn = mix(from, GATE_FRONT + Math.round((from - GATE_FRONT) / TAU) * TAU, ramp(0, GATE_AT, t));
      for (const c of cards) {
        const a = c.angle - turn;
        c.mesh.position.set(Math.sin(a) * RADIUS, c.y, Math.cos(a) * RADIUS);
        c.mesh.rotation.y = a;
        c.mesh.renderOrder = Math.cos(a) > 0 ? 5 + Math.cos(a) : -2 + Math.cos(a); // behind or in front of the head
        c.alpha.value = c.gate ? 1 : fade;
      }
      orbits.forEach((o) => (o.m.opacity = o.strength * fade));
      world.rotation.set(lookY * 0.03, lookX * 0.07, 0);
      // The picture was taken with the face turned a little to the right, so straight ahead is a little to the left.
      skull.rotation.set(THREE.MathUtils.clamp(lookY - 0.3, -1, 0.7) * 0.24, -0.22 + lookX * (lookX < 0 ? 0.6 : 0.78), 0, "YXZ");
      bust.position.set((550 - 533) * unit + lookX * 0.03, crown - size.h / 2 + 20 * unit, 0);
      const y = mix(0, -1.35, near);
      camera.position.set(0, y, mix(14, 10.6, near));
      camera.lookAt(0, y, 0);
      renderer.render(scene, camera);
      const l = onScreen(-CARD.w / 2), r = onScreen(CARD.w / 2), m = onScreen(0);
      return { x: m.x, y: m.y, w: Math.hypot(r.x - l.x, r.y - l.y), tilt: Math.atan2(r.y - l.y, r.x - l.x) };
    },
    dispose() {
      dead = true;
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh || o instanceof THREE.Line) {
          o.geometry.dispose();
          (o.material as THREE.Material).dispose();
        }
      });
      sheet.dispose();
      gatePicture.dispose();
      Object.values(heads).forEach((p) => void p.then((x) => x.dispose()));
      renderer.dispose();
    },
  };
}
