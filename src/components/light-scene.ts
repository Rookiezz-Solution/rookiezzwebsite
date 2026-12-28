import * as THREE from "three";
import { ramp } from "./scroll-story";

/**
 * "How we work": four glass balls on a wave of light. render(step) goes from 0 (Plan) to 3 (Publish). The light runs
 * along the wave to the ball in hand, and at the end it loops round to the last one while the camera moves in.
 * Every shader mixes its own see-through light, so nothing here needs a blur or a second pass.
 */
export type LightScene = {
  resize: (w: number, h: number) => void;
  /** Returns where each ball is on the canvas, in pixels: centre and radius. */
  render: (step: number, time: number) => { x: number; y: number; r: number }[];
  setTheme: (light: boolean) => void;
  dispose: () => void;
};

const P = (x: number, y: number, z = 0) => new THREE.Vector3(x, y, z);
const mix = (a: number, b: number, x: number) => a + (b - a) * x;
const any = (n: number) => Math.abs(Math.sin(n * 127.1 + 3.7) * 43758.5) % 1; // scattered, but the same every time
const FOV = 28;
const TALL = 2 * Math.tan((FOV * Math.PI) / 360); // height in view at a distance of 1

/** Side by side on wide screens, one under the other on phones. */
const WIDE = {
  at: [P(-4.15, -0.42), P(-1.45, -0.98, 0.5), P(1.25, 0.62, -0.2), P(4.1, 0.2, 0.5)],
  size: 0.66,
  wave: [P(-11, 1.1, -1), P(-7, 0.62, -0.6), P(-5.4, -0.14, -0.3), P(-4.15, -0.72, -0.2), P(-2.8, -1.12, 0.1), P(-1.45, -0.98, 0.3), P(-0.2, -0.2, 0.1), P(1.25, 0.72, -0.4), P(2.6, 0.98, -0.2), P(4.1, 0.35, 0.3), P(5.6, -0.55, 0.3), P(7.4, -1.8, 0.2), P(11, -4, 0)],
  thick: 0.8,
  fade: 0.09,
  loop: [P(-1.45, -0.98, 0.6), P(-1.55, -1.5, 1), P(-0.7, -1.98, 1.6), P(0.9, -2.05, 2), P(2.4, -1.5, 2), P(3.6, -0.55, 1.7), P(4.9, 0.35, 1.1), P(5.6, 1.05, 0.2), P(5.2, 1.65, -0.6), P(4, 1.8, -1.1), P(2.6, 1.45, -1.1), P(1.25, 0.72, -0.5)],
};
const NARROW = {
  at: [P(-1.42, 1.62), P(-0.72, 0.52, 0.3), P(-1.42, -0.58), P(-0.72, -1.68, 0.3)],
  size: 0.41,
  wave: [P(-1.3, 2.72, -0.2), P(-1.5, 1.62, -0.15), P(-1.2, 1), P(-0.72, 0.52, 0.1), P(-0.75, 0), P(-1.42, -0.58, -0.2), P(-1.4, -1.1, -0.1), P(-0.72, -1.68, 0.1), P(-0.1, -2.2, 0.1), P(0.9, -2.75, 0.1), P(2.6, -3.2, 0.1)],
  thick: 0.42,
  fade: 0.16,
  loop: null,
};
/** Where the camera stands at each step on wide screens: across, up, distance, and how far round to the side. */
const VIEWS = [
  [0, -0.35, 17.2, 0],
  [-0.35, -0.4, 16.4, 0],
  [0.35, -0.25, 16.4, 0],
  [1.75, -0.5, 13, -0.26],
];

const SEE_THROUGH = {
  transparent: true,
  depthWrite: false,
  blending: THREE.CustomBlending,
  blendSrc: THREE.OneFactor,
  blendDst: THREE.OneMinusSrcAlphaFactor,
} as const;
const FLAT = "varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }";

/** A band of light along a curve: a white core, a coloured glow, and fine threads that weave around it. */
function band(points: THREE.Vector3[], thick: number, fade: number, light: THREE.IUniform, taper: boolean) {
  const curve = new THREE.CatmullRomCurve3(points, false, "centripetal"), n = 420, line = curve.getSpacedPoints(n);
  const pos: number[] = [], uv: number[] = [], index: number[] = [];
  line.forEach((p, i) => {
    const along = line[Math.min(n, i + 1)].clone().sub(line[Math.max(0, i - 1)]), across = P(-along.y, along.x).normalize();
    const half = thick * (taper ? Math.min(1, 0.3 + (i / n) * 8) : 1);
    for (const s of [-1, 1]) {
      pos.push(p.x + across.x * half * s, p.y + across.y * half * s, p.z);
      uv.push(i / n, s);
    }
    if (i < n) index.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(index);
  const uniforms = { light, time: { value: 0 }, tip: { value: 0 }, dim: { value: 0 }, span: { value: curve.getLength() }, fade: { value: fade } };
  const m = new THREE.ShaderMaterial({
    ...SEE_THROUGH,
    side: THREE.DoubleSide,
    uniforms,
    vertexShader: FLAT,
    fragmentShader: /* glsl */ `
      varying vec2 vUv;
      uniform float light, time, tip, dim, span, fade;
      float hash(float n) { return fract(sin(n * 127.1) * 43758.5); }
      void main() {
        float u = vUv.x, v = vUv.y;
        float on = mix(dim, 1.0, smoothstep(tip + 0.015, tip - 0.03, u)); // lit up to the tip, faint after it
        float ends = smoothstep(0.0, fade, u) * smoothstep(1.0, 1.0 - fade, u);
        if (on * ends < 0.004) discard;
        float core = exp(-pow(v * 21.0, 2.0)), body = exp(-pow(v * 7.5, 2.0)), glow = exp(-pow(v * 2.3, 2.0)) * smoothstep(1.0, 0.7, abs(v));
        float threads = 0.0;
        for (int i = 0; i < 9; i++) {
          float k = float(i), at = (hash(k) - 0.5) * 0.62 * (0.55 + 0.6 * sin(u * span * (1.2 + hash(k + 3.0) * 1.4) + k * 2.0 - time * 0.5));
          threads += exp(-pow((v - at) * 46.0, 2.0)) * (0.35 + 0.65 * hash(k + 9.0));
        }
        float runner = exp(-pow((fract(u * 1.5 - time * 0.16) - 0.5) * 16.0, 2.0)); // a brighter stretch that travels
        vec3 cool = mix(vec3(0.42, 0.16, 1.0), vec3(0.36, 0.10, 0.86), light), warm = mix(vec3(0.80, 0.32, 1.0), vec3(0.62, 0.20, 0.82), light);
        vec3 c = mix(cool, warm, 0.5 + 0.5 * sin(u * span * 0.9 + 0.6 - time * 0.3));
        float head = exp(-pow((u - tip) * 38.0, 2.0)) * body * step(tip, 1.0);
        vec3 night = c * (body * (0.95 + runner * 0.35) + glow * (0.42 + runner * 0.2) + threads * 0.75) + vec3(1.0, 0.93, 1.0) * (core * 0.8 + head * 0.9);
        float a = min(1.0, max(night.r, max(night.g, night.b)));
        float b = clamp(body * 0.85 + glow * 0.24 + threads * 0.5, 0.0, 1.0);
        vec3 day = mix(min(vec3(b), c * (body * 0.8 + glow * 0.2 + threads * 0.5)), vec3(b), clamp(core * 0.75 + head * 0.5, 0.0, 1.0));
        gl_FragColor = vec4(mix(min(night, a), day, light), mix(a, b, light)) * on * ends;
      }`,
  });
  return { mesh: new THREE.Mesh(g, m), curve, uniforms };
}

/** Clear violet glass: a bright rim, and the window and lamps of a photo studio reflected in it. */
function glass(light: THREE.IUniform, hue: number, body: number) {
  return new THREE.ShaderMaterial({
    ...SEE_THROUGH,
    uniforms: { light, hue: { value: hue }, body: { value: body }, glow: { value: 0 } },
    vertexShader: "varying vec3 n, p; void main() { vec4 q = modelViewMatrix * vec4(position, 1.0); p = q.xyz; n = normalize(normalMatrix * normal); gl_Position = projectionMatrix * q; }",
    fragmentShader: /* glsl */ `
      varying vec3 n, p;
      uniform float light, hue, body, glow;
      float lamp(vec3 d, vec3 to, vec3 up, vec2 size) {
        vec3 k = normalize(to), r = normalize(cross(up, k)), t = cross(k, r);
        float f = dot(d, k);
        vec2 q = abs(vec2(dot(d, r), dot(d, t)) / max(f, 0.001));
        return step(0.0, f) * smoothstep(size.x + 0.12, size.x - 0.05, q.x) * smoothstep(size.y + 0.12, size.y - 0.05, q.y);
      }
      void main() {
        vec3 N = normalize(n), I = normalize(p), d = reflect(I, N);
        float rim = pow(1.0 - abs(dot(N, -I)), 2.6), up = 0.5 + 0.5 * N.y;
        vec3 a = mix(vec3(0.42, 0.20, 1.0), vec3(0.80, 0.34, 1.0), hue), b = mix(vec3(0.80, 0.62, 1.0), vec3(1.0, 0.74, 1.0), hue);
        vec3 deep = mix(vec3(0.10, 0.03, 0.34), vec3(0.78, 0.66, 0.98), light);
        vec3 sheen = 0.5 + 0.5 * cos(6.283 * (vec3(0.1, 0.43, 0.72) + rim * 1.1 + N.x * 0.25));
        vec3 c = deep * (0.65 + 0.35 * up) * body + a * pow(1.0 - up, 2.0) * 0.55 * (body + 0.1);
        c += mix(a, b, 0.55) * rim * mix(1.1, 0.35, light) + sheen * rim * (1.0 - rim) * mix(0.55, 0.35, light);
        float alpha = body + rim * 0.8;
        c = mix(c, mix(c, a * 0.72 * alpha, rim * 0.75), light);
        float shine = lamp(d, vec3(-0.55, 0.95, 0.55), vec3(0, 1, 0), vec2(0.34, 0.2)) * 0.95
          + lamp(d, vec3(-1.0, 0.0, -0.25), vec3(0, 1, 0), vec2(0.28, 0.9)) * 0.5
          + lamp(d, vec3(1.0, -0.1, -0.3), vec3(0, 1, 0), vec2(0.26, 0.8)) * 0.45
          + lamp(d, vec3(0.35, -1.0, 0.35), vec3(0, 0, 1), vec2(0.6, 0.24)) * 0.3;
        shine = min(shine, 1.0);
        c = c * (1.0 - shine * 0.6) + vec3(1.0, 0.96, 1.0) * shine + mix(b, a, light) * glow * (0.07 + 0.6 * rim) * (1.0 - light * 0.6);
        gl_FragColor = vec4(c, clamp(alpha * (1.0 - shine * 0.6) + shine, 0.0, 1.0));
      }`,
  });
}

function halo(light: THREE.IUniform) {
  const m = new THREE.ShaderMaterial({
    ...SEE_THROUGH,
    uniforms: { light, power: { value: 0 } },
    vertexShader: FLAT,
    fragmentShader: /* glsl */ `
      varying vec2 vUv;
      uniform float light, power;
      void main() {
        float d = length(vUv * 2.0 - 1.0), a = max(0.0, exp(-d * d * 5.0) - 0.0067) * power;
        gl_FragColor = vec4(mix(vec3(0.62, 0.28, 1.0), vec3(0.52, 0.18, 0.92), light) * a, a * mix(0.35, 1.0, light));
      }`,
  });
  return new THREE.Mesh(new THREE.PlaneGeometry(1, 1), m);
}

/** One ball with what circles it: orbits with small balls, or broken rings with splinters. */
function ball(i: number, size: number, light: THREE.IUniform, wire: THREE.Material) {
  const group = new THREE.Group(), spin = new THREE.Group(), turning: { o: THREE.Object3D; speed: number }[] = [];
  const hue = [0.15, 0.8, 0.25, 0.9][i], skin = glass(light, hue, 0.36), back = halo(light);
  const add = (to: THREE.Object3D, g: THREE.BufferGeometry, m: THREE.Material, order: number) => {
    const mesh = new THREE.Mesh(g, m);
    mesh.renderOrder = order;
    to.add(mesh);
    return mesh;
  };
  back.scale.setScalar(size * 6);
  back.renderOrder = -2;
  group.add(back, spin);
  add(group, new THREE.SphereGeometry(size, 72, 48), skin, 3);
  if (i === 0 || i === 3) {
    const bead = glass(light, 0.6, 0.8);
    for (let k = 0; k < (i ? 4 : 3); k++) {
      const orbit = new THREE.Group(), wheel = new THREE.Group(), r = size * (1.5 + k * 0.12);
      orbit.rotation.set(1.15 + k * 0.35, (k - 1) * 0.95, k * 0.7);
      add(orbit, new THREE.TorusGeometry(r, 0.0085, 8, 160), wire, 4);
      add(wheel, new THREE.SphereGeometry(size * (0.11 + 0.045 * ((k * 7) % 3)), 24, 18), bead, 5).position.x = r;
      wheel.rotation.z = k * 2.1 + 0.6;
      turning.push({ o: wheel, speed: (k % 2 ? -1 : 1) * (0.35 + k * 0.07) });
      orbit.add(wheel);
      spin.add(orbit);
    }
  } else {
    const ring = new THREE.Group(), wheel = new THREE.Group(), piece = glass(light, hue, 0.42), splinter = glass(light, 0.5, 0.5);
    ring.rotation.set(-0.22, i === 1 ? 0.3 : -0.25, 0.35);
    for (let k = 0; k < 5; k++) {
      const from = (k / 5) * Math.PI * 2 + 0.14, to = from + (Math.PI * 2) / 5 - 0.3;
      const shape = new THREE.Shape().absarc(0, 0, size * 1.62, from, to, false).absarc(0, 0, size * 1.38, to, from, true);
      const g = new THREE.ExtrudeGeometry(shape, { depth: size * 0.16, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 3, curveSegments: 24 });
      g.translate(0, 0, -size * 0.08);
      add(wheel, g, piece, 4);
    }
    turning.push({ o: wheel, speed: i === 1 ? 0.16 : -0.16 });
    ring.add(wheel);
    spin.add(ring);
    add(spin, new THREE.TorusGeometry(size * 1.22, 0.0085, 8, 160), wire, 4).rotation.set(1.25, 0.3, 0);
    for (let k = 0; k < 4; k++) {
      const a = k * 1.2 - 0.7, bit = add(spin, new THREE.TetrahedronGeometry(size * (0.17 + 0.05 * (k % 2))), splinter, 4);
      bit.position.set(Math.cos(a) * size * 2.02, Math.sin(a) * size * 1.95, 0.2 * (k % 3));
      bit.rotation.set(k, k * 2, k * 0.6);
      turning.push({ o: bit, speed: 0.3 });
    }
  }
  return { group, spin, back, skin, turning: turning.map((t) => ({ ...t, from: t.o.rotation.z })) };
}

function sparks(curve: THREE.Curve<THREE.Vector3>, count: number, light: THREE.IUniform) {
  const pos: number[] = [], seed: number[] = [];
  for (let i = 0; i < count; i++) {
    const p = curve.getPointAt(0.08 + 0.84 * any(i));
    pos.push(p.x + (any(i + 77) - 0.5) * 0.6, p.y + any(i + 500) ** 2 * 0.9 * (any(i + 900) > 0.5 ? 1 : -1), p.z + any(i + 33) - 0.5);
    seed.push(any(i + 11));
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("seed", new THREE.Float32BufferAttribute(seed, 1));
  const uniforms = { light, time: { value: 0 }, grain: { value: 1 } };
  const m = new THREE.ShaderMaterial({
    ...SEE_THROUGH,
    uniforms,
    vertexShader: /* glsl */ `
      attribute float seed;
      varying float bright;
      uniform float time, grain;
      void main() {
        bright = (0.35 + 0.5 * seed) * (0.6 + 0.4 * sin(time * (0.6 + seed) + seed * 40.0));
        vec3 p = position + vec3(sin(time * 0.3 + seed * 20.0), cos(time * 0.23 + seed * 31.0), 0.0) * 0.08;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        gl_PointSize = grain * (1.5 + seed * seed * seed * 5.0);
      }`,
    fragmentShader: /* glsl */ `
      varying float bright;
      uniform float light;
      void main() {
        float a = smoothstep(0.5, 0.08, length(gl_PointCoord - 0.5)) * bright;
        gl_FragColor = vec4(mix(vec3(0.93, 0.80, 1.0), vec3(0.42, 0.12, 0.80), light) * a, a);
      }`,
  });
  const points = new THREE.Points(g, m);
  points.renderOrder = 2;
  return { points, uniforms };
}

/** Everything for one screen shape. */
function build(narrow: boolean, light: THREE.IUniform) {
  const plan = narrow ? NARROW : WIDE, world = new THREE.Group();
  const wire = new THREE.ShaderMaterial({
    ...SEE_THROUGH,
    uniforms: { light },
    vertexShader: "varying vec3 p; void main() { p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    fragmentShader: /* glsl */ `
      varying vec3 p;
      uniform float light;
      void main() {
        float s = 0.45 + 0.55 * sin(atan(p.y, p.x) * 2.0 + 0.7), a = mix(0.35, 1.0, s);
        gl_FragColor = vec4(mix(mix(vec3(0.66, 0.46, 1.0), vec3(1.0, 0.86, 1.0), s), mix(vec3(0.33, 0.09, 0.71), vec3(0.56, 0.24, 0.80), s), light) * a, a * 0.9);
      }`,
  });
  const wave = band(plan.wave, plan.thick, plan.fade, light, false), loop = plan.loop && band(plan.loop, 0.62, 0.05, light, true);
  wave.mesh.renderOrder = -1;
  world.add(wave.mesh);
  if (loop) {
    loop.mesh.renderOrder = 6;
    world.add(loop.mesh);
  }
  const balls = plan.at.map((at, i) => {
    const b = ball(i, plan.size, light, wire);
    b.group.position.copy(at);
    world.add(b.group);
    return b;
  });
  const dust = sparks(wave.curve, narrow ? 90 : 200, light);
  world.add(dust.points);
  // How far along the wave each ball is.
  const along = wave.curve.getSpacedPoints(600);
  const stops = plan.at.map((at) => along.reduce((best, p, i) => (p.distanceToSquared(at) < along[best].distanceToSquared(at) ? i : best), 0) / 600);
  return { narrow, plan, world, wave, loop, balls, dust, stops };
}

export async function createLightScene(canvas: HTMLCanvasElement, coarse: boolean, isLight: boolean): Promise<LightScene> {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  const sharp = Math.min(window.devicePixelRatio, coarse ? 2 : 1.5);
  renderer.setPixelRatio(sharp);
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace; // the shaders give screen colours
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 80), light = { value: isLight ? 1 : 0 };
  let set: ReturnType<typeof build> | null = null, w = 1, h = 1;
  const centre = P(0, 0), edge = P(0, 0), up = P(0, 0);

  const clear = () => {
    set?.world.traverse((o) => {
      if (o instanceof THREE.Mesh || o instanceof THREE.Points) {
        o.geometry.dispose();
        (o.material as THREE.Material).dispose();
      }
    });
    if (set) scene.remove(set.world);
  };

  return {
    resize(width, height) {
      [w, h] = [width, height];
      const narrow = window.innerWidth < 900;
      if (set?.narrow !== narrow) {
        clear();
        set = build(narrow, light);
        scene.add(set.world);
      }
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      set.dust.uniforms.grain.value = sharp * (narrow ? 0.9 : 1.2);
    },
    render(step, time) {
      if (!set) return [];
      const i = Math.min(2, Math.floor(step)), part = step - i, { stops, plan } = set;
      let x: number, y: number, far: number, round = 0;
      if (set.narrow) {
        far = 10.4;
        x = -1.07 + far * TALL * camera.aspect * 0.26; // the balls stay near the left edge, the words go beside them
        y = 0;
      } else {
        [x, y, far, round] = VIEWS[i].map((v, k) => mix(v, VIEWS[i + 1][k], part));
        far *= Math.max(1, 1.6 / camera.aspect); // squarer screens step back, so all four still fit
        // Shorter screens: the panel below takes a bigger share, so everything moves up a little.
        y -= Math.max(0, 860 - h) * 0.0022;
      }
      camera.position.set(x + Math.sin(round) * far, y + (round ? 0.05 * far * (round / -0.26) : 0), Math.cos(round) * far);
      camera.lookAt(x, y, 0);
      camera.updateMatrixWorld();

      set.wave.uniforms.time.value = set.dust.uniforms.time.value = time;
      set.wave.uniforms.dim.value = light.value ? 0.3 : 0.26;
      set.wave.uniforms.tip.value = i < 2 ? mix(stops[i], stops[i + 1], part) : mix(stops[2], 1.1, ramp(0, 0.75, part));
      if (set.loop) {
        const drawn = ramp(2.25, 3, step);
        set.loop.mesh.visible = drawn > 0;
        set.loop.uniforms.tip.value = drawn * 1.06;
        set.loop.uniforms.time.value = time;
      }

      up.set(0, 1, 0).applyQuaternion(camera.quaternion);
      const narrow = set.narrow;
      const spots = set.balls.map((b, k) => {
        const on = Math.max(0, 1 - Math.abs(step - k)), past = Math.min(1, Math.max(0, step - k));
        const size = mix(0.9 + past * 0.04, narrow ? 1.16 : 1.22, on);
        b.group.scale.setScalar(size);
        b.skin.uniforms.glow.value = Math.max(on, past * 0.35);
        (b.back.material as THREE.ShaderMaterial).uniforms.power.value = mix(0.08 + past * 0.12, light.value ? 0.5 : 0.62, on);
        b.back.quaternion.copy(camera.quaternion);
        b.spin.rotation.z = 0.15 * k + step * 0.3;
        for (const t of b.turning) t.o.rotation.z = t.from + time * t.speed;
        centre.copy(b.group.position);
        edge.copy(centre).addScaledVector(up, plan.size * size);
        centre.project(camera);
        edge.project(camera);
        return { x: ((centre.x + 1) / 2) * w, y: ((1 - centre.y) / 2) * h, r: (Math.abs(edge.y - centre.y) / 2) * h };
      });
      renderer.render(scene, camera);
      return spots;
    },
    setTheme(l) {
      light.value = l ? 1 : 0;
    },
    dispose() {
      clear();
      renderer.dispose();
    },
  };
}
