import * as THREE from "three";

/** The rocket in the middle of the hero's rings: "Ignite the Growth". Glossy violet, lit by its own photo studio. */
export type Rocket = {
  group: THREE.Group;
  /** `time` is in seconds, `lift` how far it has taken off (0 to 1), `lookX`/`lookY` (-1 to 1) where the pointer is. */
  pose: (time: number, lift: number, lookX: number, lookY: number) => void;
  setTheme: (light: boolean) => void;
  dispose: () => void;
  /** Its insides, for the "How we work" section, which takes it apart (launch-scene.ts). `tilt` holds the ship, the flame and the sparks. */
  tilt: THREE.Group;
  ship: THREE.Group;
  parts: Record<"nose" | "upperRing" | "hull" | "pane" | "frame" | "letter" | "lowerRing" | "engine", THREE.Mesh> & { fins: THREE.Mesh[] };
  fire: { flame: THREE.Mesh; sparks: THREE.Points; set: (time: number, power: number, length: number) => void };
};

/** Soft light panels in a dark violet room, seen only as reflections. */
function studio(renderer: THREE.WebGLRenderer) {
  const room = new THREE.Scene();
  room.background = new THREE.Color(0x1a0a3c);
  const panel = (x: number, y: number, z: number, w: number, h: number, color: number, power: number) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide }),
    );
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    room.add(m);
  };
  panel(0, 9, 3, 9, 5, 0xffffff, 6);
  panel(-9, 2, 3, 3, 11, 0xe3b4ff, 8);
  panel(9, 1, 1, 3, 11, 0x9a6dff, 9);
  panel(0, 1, -9, 14, 8, 0xd98cff, 4);
  panel(3, -8, 4, 9, 4, 0x7a2be0, 3);
  panel(-4, 4, 9, 2.5, 5, 0xffffff, 3.5);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(room, 0.02);
  pmrem.dispose();
  room.traverse((o) => {
    if (o instanceof THREE.Mesh) {
      o.geometry.dispose();
      (o.material as THREE.Material).dispose();
    }
  });
  return env;
}

/** The scene's pictures pass their colours straight through, so these materials do their own tone mapping. */
function glossy(env: THREE.Texture, options: THREE.MeshPhysicalMaterialParameters) {
  const m = new THREE.MeshPhysicalMaterial({ roughness: 0.16, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.04, envMap: env, ...options });
  m.onBeforeCompile = (s) => {
    s.fragmentShader = s.fragmentShader.replace(
      "#include <colorspace_fragment>",
      `vec3 k = gl_FragColor.rgb * 0.95;
       k = clamp((k * (2.51 * k + 0.03)) / (k * (2.43 * k + 0.59) + 0.14), 0.0, 1.0);
       gl_FragColor.rgb = pow(k, vec3(1.0 / 2.2));`,
    );
  };
  return m;
}

/** The R of the Rookiezz logo, in the logo picture's own pixels (512 by 512). */
export function letterOutline() {
  const s = new THREE.Shape();
  s.moveTo(47, 33);
  s.lineTo(318, 33);
  s.bezierCurveTo(398, 33, 457, 98, 457, 180);
  s.bezierCurveTo(457, 250, 416, 302, 355, 322);
  s.lineTo(463, 479);
  s.lineTo(366, 479);
  s.quadraticCurveTo(359, 479, 354, 472);
  s.lineTo(196, 247);
  s.lineTo(285, 247);
  s.bezierCurveTo(330, 247, 358, 221, 358, 183);
  s.bezierCurveTo(358, 145, 330, 118, 285, 118);
  s.lineTo(114, 118);
  s.quadraticCurveTo(107, 118, 103, 112);
  return s.getPoints(18);
}

/** The letter, puffed up like the logo: the further from its edge, the thicker. One unit tall, centred. */
function letterShape(cells: number) {
  const line = letterOutline(), n = line.length, size = 446, puff = 46;
  const pos: number[] = [], normal: number[] = [], index: number[] = [], at = new Map<number, [number, number]>();
  const deep = (x: number, y: number) => {
    let best = Infinity, bx = 0, by = 0, inside = false;
    for (let i = 0, j = n - 1; i < n; j = i++) {
      const a = line[j], b = line[i], dx = b.x - a.x, dy = b.y - a.y;
      const u = Math.max(0, Math.min(1, ((x - a.x) * dx + (y - a.y) * dy) / (dx * dx + dy * dy || 1)));
      const px = a.x + u * dx, py = a.y + u * dy, d = (x - px) ** 2 + (y - py) ** 2;
      if (d < best) [best, bx, by] = [d, px, py];
      if (a.y > y !== b.y > y && x < a.x + (dx * (y - a.y)) / dy) inside = !inside;
    }
    return { d: Math.sqrt(best), bx, by, inside };
  };
  const step = size / cells, field = Array.from({ length: (cells + 1) ** 2 }, (_, i) => deep(32 + (i % (cells + 1)) * step, 32 + Math.floor(i / (cells + 1)) * step));
  const point = (i: number): [number, number] => {
    const known = at.get(i);
    if (known) return known;
    const f = field[i], edge = !f.inside || f.d < step * 0.35; // points by the edge move onto it, so the outline is clean
    const x = edge ? f.bx : 32 + (i % (cells + 1)) * step, y = edge ? f.by : 32 + Math.floor(i / (cells + 1)) * step;
    const u = edge ? 0 : Math.min(1, f.d / 43), z = puff * Math.sqrt(1 - (1 - u) ** 2);
    // Which way the surface faces, worked out from the shape, so the shine is smooth however coarse the points are.
    const col = 32 + (i % (cells + 1)) * step, row = 32 + Math.floor(i / (cells + 1)) * step, out = (f.inside ? -1 : 1) / (f.d || 1);
    const flat = 1 - u, up = Math.sqrt(1 - flat * flat), nx = (col - f.bx) * out * flat, ny = -(row - f.by) * out * flat;
    const put = (s: number) => {
      normal.push(nx, ny, s * up);
      return pos.push((x - 256) / size, (256 - y) / size, (s * z) / size) / 3 - 1;
    };
    const front = put(1), pair: [number, number] = [front, edge ? front : put(-1)];
    at.set(i, pair);
    return pair;
  };
  for (let r = 0; r < cells; r++)
    for (let c = 0; c < cells; c++) {
      const a = r * (cells + 1) + c, q = [a, a + 1, a + cells + 2, a + cells + 1];
      if (!q.some((i) => field[i].inside && field[i].d >= step * 0.35)) continue;
      const [A, B, C, D] = q.map(point);
      index.push(A[0], D[0], B[0], B[0], D[0], C[0], A[1], B[1], D[1], B[1], C[1], D[1]);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(normal, 3));
  g.setIndex(index);
  return g;
}

const lights = (group: THREE.Group) => {
  for (const [x, y, z, color, power] of [[4, 6, 7, 0xffffff, 1.8], [-6, 3, 2, 0xe08cff, 2.5], [6, -2, -4, 0x9a6dff, 4]]) {
    const l = new THREE.DirectionalLight(color, power);
    l.position.set(x, y, z);
    group.add(l);
  }
};

function finish(group: THREE.Group, env: THREE.WebGLRenderTarget) {
  return () => {
    group.traverse((o) => {
      if (o instanceof THREE.Mesh || o instanceof THREE.Points) {
        o.geometry.dispose();
        (o.material as THREE.Material).dispose();
      }
    });
    env.dispose();
  };
}

/** Fire: a soft additive cone that flickers, white by the engine and orchid at the tip. */
function fire(length: number, width: number) {
  const uniforms = { time: { value: 0 }, light: { value: 0 }, power: { value: 1 } };
  const m = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.CustomBlending,
    blendSrc: THREE.OneFactor,
    blendDst: THREE.OneMinusSrcAlphaFactor,
    vertexShader: "varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    fragmentShader: /* glsl */ `
      varying vec2 vUv;
      uniform float time, light, power;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
      }
      void main() {
        float down = 1.0 - vUv.y;
        float n = noise(vec2(vUv.x * 5.0, down * 4.0 - time * 5.0)) * 0.6 + noise(vec2(vUv.x * 11.0, down * 9.0 - time * 9.0)) * 0.4;
        float x = abs(vUv.x - 0.5) * 2.0 + (n - 0.5) * 0.55 * down;
        float wide = mix(0.36, 0.62, smoothstep(0.0, 0.3, down)) * (1.0 - pow(down, 1.7) * 0.92);
        float body = smoothstep(wide, wide * 0.25, x) * smoothstep(1.0, 0.45, down + (n - 0.5) * 0.35);
        float core = smoothstep(wide * 0.62, 0.0, x) * smoothstep(0.62, 0.0, down);
        vec3 c = mix(vec3(0.36, 0.10, 0.80), vec3(0.88, 0.42, 1.0), body);
        c = mix(c, vec3(1.0, 0.95, 1.0), core);
        float halo = exp(-pow((vUv.x - 0.5) * 3.6, 2.0)) * exp(-pow(down * 1.9 - 0.35, 2.0)) * 0.75 * smoothstep(0.0, 0.16, down) * smoothstep(0.0, 0.12, vUv.x) * smoothstep(1.0, 0.88, vUv.x) * smoothstep(1.0, 0.8, down);
        float a = clamp(body, 0.0, 1.0) * power;
        gl_FragColor = vec4(c * a + vec3(0.62, 0.25, 0.95) * halo * power * (1.0 - a), a * mix(0.75, 1.0, light) + halo * light * 0.6 * (1.0 - a));
      }`,
  });
  const g = new THREE.PlaneGeometry(width, length);
  g.translate(0, -length / 2, 0);
  return { mesh: new THREE.Mesh(g, m), uniforms };
}

/** Sparks that fall away from the engine and fade. */
function sparks(count: number, reach: number, spread: number) {
  const seed = new Float32Array(count * 3);
  // Scattered, but the same every time. (Evenly stepped numbers line up into dotted rows after a while.)
  const any = (n: number) => Math.abs(Math.sin(n * 127.1 + 311.7) * 43758.5453) % 1;
  for (let i = 0; i < count; i++) seed.set([any(i * 3) * 2 - 1, any(i * 3 + 1), any(i * 3 + 2)], i * 3);
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(seed, 3));
  const uniforms = { time: { value: 0 }, light: { value: 0 }, scale: { value: 1 }, power: { value: 1 } };
  const m = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    vertexShader: /* glsl */ `
      uniform float time, scale;
      varying float vLife;
      void main() {
        float life = fract(position.y + time * (0.25 + position.z * 0.35));
        vLife = life;
        vec3 p = vec3(position.x * (0.12 + life * ${spread.toFixed(2)}), -life * ${reach.toFixed(2)}, (position.z - 0.5) * life * ${spread.toFixed(2)});
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        gl_PointSize = scale * (1.5 + position.z * 3.5) * (1.0 - life * 0.6);
      }`,
    fragmentShader: /* glsl */ `
      uniform float light, power;
      varying float vLife;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        float a = smoothstep(0.5, 0.1, d) * smoothstep(0.0, 0.08, vLife) * (1.0 - vLife) * power;
        gl_FragColor = vec4(mix(vec3(1.0, 0.86, 1.0), vec3(0.50, 0.16, 0.86), light), a);
      }`,
  });
  const p = new THREE.Points(g, m);
  p.frustumCulled = false;
  return { points: p, uniforms };
}

export function createRocket(renderer: THREE.WebGLRenderer, coarse: boolean, light: boolean): Rocket {
  const env = studio(renderer), group = new THREE.Group(), ship = new THREE.Group(), seg = coarse ? 48 : 80;
  const hull = glossy(env.texture, { color: 0xd9c4f2, roughness: 0.2 });
  const violet = glossy(env.texture, { color: 0x5a14c8 });
  const orchid = glossy(env.texture, { color: 0x8a3fb4 });
  const metal = glossy(env.texture, { color: 0x8f78b8, metalness: 1, roughness: 0.28 });
  const glass = glossy(env.texture, { color: 0x140838, roughness: 0.05 });
  const lathe = (pts: number[][], mat: THREE.Material, smooth = true) => {
    const line = pts.map(([x, y]) => new THREE.Vector2(x, y));
    const m = new THREE.Mesh(new THREE.LatheGeometry(smooth ? new THREE.SplineCurve(line).getPoints(60) : line, seg), mat);
    ship.add(m);
    return m;
  };
  const wide = (y: number) => 0.5 * Math.sqrt(Math.max(0, 1 - Math.pow(Math.abs(y - 0.05) / (y > 0.05 ? 1.62 : 2.3), 2.1)));
  const part = (a: number, b: number, grow = 0) => Array.from({ length: 40 }, (_, i) => a + ((b - a) * i) / 39).map((y) => [Math.max(0, wide(y) + grow), y]);
  const body = lathe(part(-1.02, 0.86), hull, false);
  const nose = lathe(part(0.88, 1.67), orchid, false);
  const [upperRing, lowerRing] = [0.87, -0.72].map((y) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(wide(y) + 0.004, 0.022, 14, seg), metal);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = y;
    ship.add(ring);
    return ring;
  });
  const engine = lathe([[0.22, -0.98], [0.27, -1.08], [0.34, -1.3], [0.31, -1.3], [0.24, -1.1], [0.16, -1.0]], metal, false);

  // Window
  const pane = new THREE.Mesh(new THREE.SphereGeometry(0.2, 40, 24), glass);
  pane.scale.z = 0.4;
  pane.position.set(0, 0.42, wide(0.42) - 0.035);
  const frame = new THREE.Mesh(new THREE.TorusGeometry(0.215, 0.05, 20, 60), violet);
  frame.position.set(0, 0.42, wide(0.42) - 0.01);
  for (const m of [pane, frame]) m.rotation.x = -0.09;
  // The logo's R on the hull
  const r = new THREE.Mesh(letterShape(56), violet);
  r.scale.set(0.42, 0.42, 0.5);
  r.position.set(0, -0.26, wide(-0.26) - 0.02);
  ship.add(pane, frame, r);

  // Fins
  const f = new THREE.Shape();
  f.moveTo(0, 0.62);
  f.bezierCurveTo(0.34, 0.42, 0.56, 0.1, 0.56, -0.5);
  f.quadraticCurveTo(0.55, -0.62, 0.46, -0.52);
  f.bezierCurveTo(0.36, -0.36, 0.2, -0.3, 0, -0.28);
  const fin = new THREE.ExtrudeGeometry(f, { depth: 0.05, bevelSize: 0.035, bevelThickness: 0.035, bevelSegments: 6, curveSegments: 24 });
  fin.translate(0, 0, -0.025);
  const fins = [0, 1, 2, 3].map((a) => {
    const m = new THREE.Mesh(fin, orchid);
    const angle = (a * Math.PI) / 2 + Math.PI / 4;
    m.position.set(Math.cos(angle) * 0.36, -0.72, -Math.sin(angle) * 0.36);
    m.rotation.y = angle;
    ship.add(m);
    return m;
  });

  const flame = fire(2.4, 2.6), trail = sparks(coarse ? 40 : 90, 2.6, 0.9);
  flame.mesh.position.y = trail.points.position.y = -1.2;
  flame.mesh.renderOrder = 0.4;
  trail.points.renderOrder = 0.5;
  const tilt = new THREE.Group();
  tilt.add(ship, flame.mesh, trail.points);
  tilt.scale.setScalar(0.84);
  group.add(tilt);
  lights(group);
  const setTheme = (l: boolean) => {
    flame.uniforms.light.value = trail.uniforms.light.value = l ? 1 : 0;
  };
  setTheme(light);
  trail.uniforms.scale.value = coarse ? 3 : 2.4;
  return {
    group,
    pose(time, lift, lookX, lookY) {
      ship.rotation.y = lookX * 0.55 + Math.sin(time * 0.6) * 0.18;
      tilt.rotation.set(lookY * 0.1, 0, (-0.2 - lookX * 0.14) * (1 - lift));
      tilt.position.set(0, Math.sin(time * 1.3) * 0.035 + Math.sin(time * 31) * 0.004, 0);
      flame.uniforms.time.value = trail.uniforms.time.value = time;
      flame.mesh.scale.y = 1 + Math.sin(time * 13) * 0.05 + lift;
    },
    setTheme,
    dispose: finish(group, env),
    tilt,
    ship,
    parts: { nose, upperRing, hull: body, pane, frame, letter: r, lowerRing, engine, fins },
    fire: {
      flame: flame.mesh,
      sparks: trail.points,
      set(time, power, length) {
        flame.uniforms.time.value = trail.uniforms.time.value = time;
        flame.uniforms.power.value = trail.uniforms.power.value = power;
        flame.mesh.scale.y = length;
        flame.mesh.visible = trail.points.visible = power > 0.01;
      },
    },
  };
}
