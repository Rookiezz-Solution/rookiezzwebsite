import * as THREE from "three";
import { createRocket } from "./hero-rocket";

/**
 * The end of the home page: northern lights that keep moving, and the hero's rocket coming in to land.
 * The ice, the glow on it and the still versions are pictures (public/closing), drawn by the same formulas.
 */
export type LandingScene = {
  /** Sizes in CSS pixels. `tall` is the rocket's height, `base` where it stands, both from closing.css. */
  resize: (box: { w: number; skyH: number; sceneH: number; horizon: number; zoom: number; tall: number; base: number; phone: boolean }) => void;
  /** `clock` drives the lights, `t` the landing; both in seconds. Returns how lit the snow and the window are, 0 to 1. */
  render: (clock: number, t: number) => { snow: number; flame: number; window: number };
  setTheme: (light: boolean) => void;
  dispose: () => void;
};

/** When the landing starts, touches down, and has nothing left to move. */
const START = 0.3, DOWN = 3.1;
export const LANDED = DOWN + 3.4;

/** The rocket's own picture: 868 by 1400 with a margin round it for the lean and the flame. */
const VIEW = { w: 1268, h: 2500, left: -200, top: -60 };
/** In that picture the ship is this tall, with this middle and top. */
const SHIP = { tall: 1334, middle: 421.5, top: 42 };

const clamp = (x: number) => Math.min(1, Math.max(0, x));
const ease = (a: number, b: number, t: number) => {
  const x = clamp((t - a) / (b - a));
  return x * x * (3 - 2 * x);
};

const lights = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform vec2 size;
  uniform float time, light, sceneH, horizon, zoom;
  float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
  }
  // Three curtains of light: a bright lower edge, rays rising from it, fading from orchid to violet.
  vec3 curtains(vec2 a) {
    vec3 c = vec3(0);
    for (int i = 0; i < 3; i++) {
      float f = float(i), x = a.x * (1.0 + 0.13 * f) + f * 1.7;
      float edge = 0.125 + 0.05 * f + 0.05 * sin(x * 2.6 + f * 2.0 + time * 0.21) + 0.035 * sin(x * 5.3 + 1.0 + f - time * 0.27)
        + 0.055 * (noise(vec2(x * 3.0, f * 9.0)) - 0.5) + (i == 1 ? -0.07 * a.x : 0.05 * a.x);
      float d = a.y - edge, above = max(d, 0.0);
      float ray = 0.35 + 0.65 * noise(vec2(x * 34.0 + d * 2.0 + time * 0.35, f * 3.0 + time * 0.22));
      ray *= 0.55 + 0.6 * noise(vec2(x * 95.0 + d * 3.0 - time * 0.5, f + time * 0.3));
      float slow = smoothstep(0.15, 0.75, noise(vec2(x * 2.1 + f * 4.0 + time * 0.16, f * 7.0 + 2.0 + time * 0.1)));
      float below = exp(min(d, 0.0) * (24.0 + 26.0 * noise(vec2(x * 4.0, f * 5.0 + 9.0))));
      float power = exp(-above * (6.6 + 2.0 * f)) * below * mix(ray, 1.0, exp(-above * 16.0) * 0.4) * (0.3 + 0.95 * slow) * (1.0 - 0.2 * f);
      float t = clamp(d * 3.4, 0.0, 1.0);
      c += power * mix(mix(vec3(0.84, 0.44, 1.0), vec3(0.62, 0.24, 0.86), smoothstep(0.0, 0.22, t)), vec3(0.30, 0.09, 0.78), smoothstep(0.2, 0.9, t));
    }
    return c;
  }
  void main() {
    vec2 px = vec2((vUv.x - 0.5) * size.x, (1.0 - vUv.y) * size.y);
    vec2 a = vec2(px.x, horizon - px.y) / sceneH * zoom;
    float e = clamp(a.y * 1.35, 0.0, 1.0);
    vec3 glow = curtains(a), c;
    if (light < 0.5) {
      c = mix(vec3(0.165, 0.075, 0.40), vec3(0.045, 0.022, 0.15), smoothstep(0.0, 0.55, e));
      c = mix(c, vec3(0.035, 0.016, 0.09), smoothstep(0.5, 1.0, e));
      c += vec3(0.20, 0.06, 0.27) * exp(-length((a - vec2(-0.75, 0.62)) * vec2(1.1, 1.5)) * 2.2) + glow * 1.08;
      vec2 g = a * 170.0, id = floor(g);
      float r = hash(id);
      float star = smoothstep(0.975, 1.0, r) * smoothstep(0.36, 0.0, length(fract(g) - 0.5 - (vec2(hash(id + 3.0), hash(id + 8.0)) - 0.5) * 0.5));
      c += star * (0.72 + 0.28 * sin(time * 1.7 + r * 900.0)) * vec3(0.99, 0.94, 1.1) * smoothstep(0.02, 0.25, a.y);
      c = 1.0 - exp(-c * 1.25);
    } else {
      c = mix(vec3(0.985, 0.90, 0.985), vec3(0.80, 0.74, 0.97), smoothstep(0.0, 0.5, e));
      c = mix(c, vec3(0.74, 0.66, 0.95), smoothstep(0.45, 1.0, e));
      c = mix(c, vec3(0.76, 0.42, 0.95), clamp(glow.r * 0.85, 0.0, 0.8));
      c = mix(c, vec3(0.66, 0.50, 0.98), clamp((glow.b - glow.r) * 0.5, 0.0, 0.35));
    }
    float top = smoothstep(0.0, 0.13, px.y / sceneH); // melts into the section above
    gl_FragColor = vec4(c * top, top);
  }`;

export function createLandingScene(sky: HTMLCanvasElement, ship: HTMLCanvasElement, snow: HTMLCanvasElement, coarse: boolean, light: boolean): LandingScene {
  // The lights
  const back = new THREE.WebGLRenderer({ canvas: sky, alpha: true, antialias: false, powerPreference: "low-power" });
  const uniforms = {
    size: { value: new THREE.Vector2(1, 1) },
    time: { value: 0 },
    light: { value: light ? 1 : 0 },
    sceneH: { value: 1 },
    horizon: { value: 0 },
    zoom: { value: 1 },
  };
  const paint = new THREE.ShaderMaterial({
    uniforms,
    fragmentShader: lights,
    vertexShader: "varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",
    toneMapped: false,
    depthTest: false,
  });
  const sheet = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), paint), wall = new THREE.Scene(), flat = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  wall.add(sheet);

  // The rocket
  let front: THREE.WebGLRenderer;
  try {
    front = new THREE.WebGLRenderer({ canvas: ship, alpha: true, antialias: true });
  } catch (e) {
    back.dispose();
    throw e;
  }
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(15, 868 / 1400, 0.1, 60);
  camera.setViewOffset(868, 1400, VIEW.left, VIEW.top, VIEW.w, VIEW.h);
  camera.position.set(0, -0.35, 10.2);
  camera.lookAt(0, 0.13, 0);
  const rocket = createRocket(front, coarse, light), pane = new THREE.MeshBasicMaterial();
  const dark = rocket.parts.pane.material as THREE.Material;
  rocket.parts.pane.material = pane;
  dark.dispose();
  scene.add(rocket.group);

  // Puffs of snow
  const ctx = snow.getContext("2d")!, puff = document.createElement("canvas");
  puff.width = puff.height = 128;
  const setTheme = (l: boolean) => {
    uniforms.light.value = l ? 1 : 0;
    rocket.setTheme(l);
    // On a see-through canvas the flame needs its fuller version in both themes.
    (rocket.fire.flame.material as THREE.ShaderMaterial).uniforms.light.value = 1;
    const p = puff.getContext("2d")!, g = p.createRadialGradient(64, 64, 0, 64, 64, 64), rgb = l ? "255 252 255" : "214 176 255";
    [0.5, 0.2, 0].forEach((a, i) => g.addColorStop([0, 0.45, 1][i], `rgb(${rgb} / ${a})`));
    p.clearRect(0, 0, 128, 128);
    p.fillStyle = g;
    p.fillRect(0, 0, 128, 128);
    lit = l;
  };
  let lit = light;
  setTheme(light);

  const any = (n: number) => Math.abs(Math.sin(n * 127.1 + 311.7) * 43758.5453) % 1;
  const dpr = Math.min(window.devicePixelRatio, 2);
  let tall = 1, phone = false, wide = 0, high = 0;

  const blow = (t: number) => {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, wide, high);
    const ground = high * 0.8;
    for (let i = 0; i < 90; i++) {
      const born = DOWN - 0.75 + any(i) * 1.05, age = (t - born) / (1.1 + any(i + 90) * 1.3);
      if (age <= 0 || age >= 1) continue;
      const far = 1 - (1 - age) ** 3, x = (0.12 + far * (0.25 + any(i + 30) * 0.5)) * tall * (i % 2 ? 1 : -1);
      const r = tall * (0.1 + 0.34 * far) * (0.6 + any(i + 60) * 0.7);
      ctx.globalAlpha = Math.sin(Math.PI * age ** 0.55) * (lit ? 0.8 : 0.5);
      ctx.drawImage(puff, wide / 2 + x - r / 2, ground - r * 0.42 - far * tall * 0.07 * any(i + 12), r, r * 0.62);
    }
  };

  return {
    resize(box) {
      ({ tall, phone } = box);
      back.setPixelRatio(coarse ? 1 : Math.min(0.8, 1500 / box.w)); // soft light needs few pixels
      back.setSize(box.w, box.skyH, false);
      uniforms.size.value.set(box.w, box.skyH);
      uniforms.sceneH.value = box.sceneH;
      uniforms.horizon.value = box.horizon;
      uniforms.zoom.value = box.zoom;

      const q = tall / SHIP.tall, w = VIEW.w * q, h = VIEW.h * q, middle = (SHIP.middle - VIEW.left) * q;
      front.setPixelRatio(dpr);
      front.setSize(w, h, false);
      ship.style.width = `${w}px`;
      ship.style.height = `${h}px`;
      ship.style.marginLeft = `${-middle}px`;
      ship.style.top = `${box.base - tall - (SHIP.top - VIEW.top) * q}px`;
      ship.style.transformOrigin = `${middle}px ${(SHIP.top - VIEW.top + SHIP.tall / 2) * q}px`;

      wide = snow.clientWidth;
      high = snow.clientHeight;
      snow.width = wide * dpr;
      snow.height = high * dpr;
    },
    render(clock, t) {
      uniforms.time.value = clock * 1.5 + 4;
      back.render(wall, flat);

      const p = clamp((t - START) / (DOWN - START)), up = (1 - p) ** 2.3 * 1000;
      const near = 1 - ease(0, 330, up), burn = 1 - ease(DOWN - 0.12, DOWN + 0.55, t), on = ease(DOWN + 0.45, DOWN + 1.05, t);
      if (t <= LANDED) {
        // It comes in from the right, clear of the headline, and straightens up over its spot.
        const aside = (phone ? 330 : 175) * ease(phone ? 0 : 40, phone ? 520 : 330, up) * (1 + up / 2600), lean = (phone ? 15 : 9) * ease(10, 420, up);
        ship.style.transform = `translate(${(aside + Math.sin(t * 2.1) * 3 * (1 - p)).toFixed(2)}px, ${(-up).toFixed(2)}px) rotate(${lean.toFixed(3)}deg)`;
        rocket.ship.rotation.y = -0.34 - 1.5 * (1 - p) ** 1.6;
        rocket.fire.set(t, burn, (0.95 - 0.45 * near) * (1 + Math.sin(t * 13) * 0.05) * (0.35 + 0.65 * burn));
        pane.color.setRGB(0.1 + 0.9 * on, 0.05 + 0.92 * on, 0.24 + 0.76 * on);
        front.render(scene, camera);
        blow(t);
      }
      const breath = 0.9 + 0.1 * Math.sin(clock * 2.2);
      const snowLit = Math.max(p > 0 ? near * burn : 0, ease(DOWN + 0.2, DOWN + 1, t) * breath);
      return { snow: snowLit, flame: near * burn, window: on * breath };
    },
    setTheme(l) {
      setTheme(l);
    },
    dispose() {
      rocket.dispose();
      pane.dispose();
      sheet.geometry.dispose();
      paint.dispose();
      back.dispose();
      front.dispose();
    },
  };
}
