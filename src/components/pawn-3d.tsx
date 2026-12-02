"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The Rookiezz chess pawn (from the logo) in real 3D, standing on a glowing globe of points.
 * Drag to spin it; it also leans toward the cursor. A still image shows first and Three.js loads later
 * (see below), rendering pauses while it is off screen, and reduced motion stops the idle spin and float.
 */
export function Pawn3D({ className = "" }: { className?: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const host = wrap.current;
    if (!host) return;
    let disposed = false;
    let cleanup = () => {};

    // Speed: a still picture of the pawn shows straight away. Three.js (about 170 KB) only loads
    // once the page has painted and the browser is idle, so it never competes with the headline.
    // On phones and tablets, and with Data Saver on, it waits until someone actually touches the
    // pawn: setting up live 3D froze cheaper phones for a few seconds right as the page opened.
    const whenIdle = (fn: () => void) => {
      const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
      if (w.requestIdleCallback) w.requestIdleCallback(fn, { timeout: 1800 });
      else setTimeout(fn, 600);
    };
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    const onDemand =
      !window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 768px)").matches || !!nav.connection?.saveData;
    const load = new Promise<void>((res) => {
      if (onDemand) {
        host.addEventListener("pointerdown", () => res(), { once: true });
      } else if (document.readyState === "complete") whenIdle(res);
      else window.addEventListener("load", () => whenIdle(res), { once: true });
    });

    load
      .then(() => import("three"))
      .then((THREE) => {
        if (disposed) return;
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
        const canvas = document.createElement("canvas");
        canvas.className = "relative block size-full touch-pan-y cursor-grab active:cursor-grabbing";
        host.appendChild(canvas);

        let renderer: InstanceType<typeof THREE.WebGLRenderer>;
        try {
          renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
        } catch {
          canvas.remove();
          setFailed(true);
          return;
        }
        // Phones get a lighter render: fewer pixels and 30 frames a second, which looks the same at that size.
        const coarse = window.matchMedia("(pointer: coarse)").matches;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, coarse ? 1.25 : 1.5));
        renderer.toneMapping = THREE.ACESFilmicToneMapping;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
        camera.position.set(0, 0.6, 12);

        // Soft studio reflections without loading an HDR file: a gradient "room" baked into an env map.
        const pmrem = new THREE.PMREMGenerator(renderer);
        const room = new THREE.Scene();
        const roomMat = new THREE.MeshBasicMaterial({ side: THREE.BackSide, vertexColors: true });
        const roomGeo = new THREE.SphereGeometry(10, 32, 16);
        const col = new Float32Array(roomGeo.attributes.position.count * 3);
        for (let i = 0; i < roomGeo.attributes.position.count; i++) {
          const y = roomGeo.attributes.position.getY(i) / 10;
          const x = roomGeo.attributes.position.getX(i) / 10;
          const v = Math.max(0, y) * 2.2 + (x > 0.55 ? 1.6 : 0) + 0.08;
          col.set([v * 0.9, v * 0.8, v * 1.05], i * 3);
        }
        roomGeo.setAttribute("color", new THREE.BufferAttribute(col, 3));
        room.add(new THREE.Mesh(roomGeo, roomMat));
        const env = pmrem.fromScene(room, 0.02).texture;
        scene.environment = env;

        // Pawn profile, lathed into a solid. Neck flows into a sphere head.
        const prof = [
          [0, -2.05], [1.35, -2.05], [1.42, -1.95], [1.42, -1.78], [1.3, -1.68], [1.12, -1.6], [1.18, -1.5], [1.1, -1.38],
          [0.82, -1.25], [0.66, -0.9], [0.56, -0.3], [0.5, 0.25], [0.48, 0.55], [0.78, 0.62], [0.82, 0.72], [0.74, 0.8],
          [0.46, 0.86], [0.42, 0.95],
        ].map(([x, y]) => new THREE.Vector2(x, y));
        const pts = new THREE.SplineCurve(prof).getPoints(120);
        const h0 = -Math.acos(0.42 / 0.86);
        for (let i = 1; i <= 48; i++) {
          const t = h0 + (i / 48) * (Math.PI / 2 - h0);
          pts.push(new THREE.Vector2(Math.cos(t) * 0.86, 1.7 + Math.sin(t) * 0.86));
        }
        pts[pts.length - 1].x = 0;
        const pawnGeo = new THREE.LatheGeometry(pts, 128);
        const pawnMat = new THREE.MeshPhysicalMaterial({
          color: 0x9a5cb0, metalness: 0.15, roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.08,
          iridescence: 0.55, iridescenceIOR: 1.4, sheen: 0.6, sheenColor: new THREE.Color(0xe7c4ff),
        });
        const pawn = new THREE.Mesh(pawnGeo, pawnMat);
        const rig = new THREE.Group();
        rig.add(pawn);
        scene.add(rig);

        const ringMat = new THREE.MeshBasicMaterial({ color: 0xc99ae0, transparent: true, opacity: 0.5 });
        const ring = new THREE.Mesh(new THREE.TorusGeometry(2.4, 0.012, 12, 200), ringMat);
        ring.rotation.x = Math.PI / 2.2;
        rig.add(ring);
        const orbGeo = new THREE.SphereGeometry(0.16, 32, 32);
        const orb = new THREE.Mesh(orbGeo, pawnMat);
        rig.add(orb);

        // Globe of points under the pawn, like a planet horizon.
        const N = 2600;
        const gp = new Float32Array(N * 3);
        for (let i = 0; i < N; i++) {
          const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), th = i * 2.399963;
          gp.set([Math.cos(th) * r * 5, y * 5, Math.sin(th) * r * 5], i * 3);
        }
        const globeGeo = new THREE.BufferGeometry();
        globeGeo.setAttribute("position", new THREE.BufferAttribute(gp, 3));
        const globeMat = new THREE.PointsMaterial({ color: 0xc99ae0, size: 0.045, transparent: true, opacity: 0.75, depthWrite: false, blending: THREE.AdditiveBlending });
        // Additive glow vanishes on a light page, so the globe switches to plain darker dots there.
        const applyTheme = () => {
          const light = document.documentElement.dataset.theme === "light";
          globeMat.blending = light ? THREE.NormalBlending : THREE.AdditiveBlending;
          globeMat.color.set(light ? 0x8a4fa0 : 0xc99ae0);
          globeMat.opacity = light ? 0.55 : 0.75;
          globeMat.needsUpdate = true;
          ringMat.color.set(light ? 0x8a4fa0 : 0xc99ae0);
        };
        const themeObs = new MutationObserver(applyTheme);
        themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
        const globe = new THREE.Points(globeGeo, globeMat);
        globe.position.set(0, -7.1, -1.5);
        scene.add(globe);

        applyTheme();
        const key = new THREE.DirectionalLight(0xffffff, 2.2);
        key.position.set(4, 6, 6);
        const rim = new THREE.PointLight(0xc070ff, 60, 20);
        rim.position.set(-4, 2, -3);
        const under = new THREE.PointLight(0x9d5cff, 40, 12);
        under.position.set(0, -3.2, 2);
        scene.add(key, rim, under);

        const fit = () => {
          const w = host.clientWidth, h = host.clientHeight;
          if (!w || !h) return;
          renderer.setSize(w, h, false);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          // Keep the whole pawn in frame whatever the card's shape.
          const s = Math.min(1, camera.aspect / 0.85);
          rig.scale.setScalar(0.78 * s);
          rig.position.y = 0.35;
        };
        const ro = new ResizeObserver(fit);
        ro.observe(host);
        fit();

        let tx = 0, ty = 0, spin = 0.6, vel = 0, dragging = false, lastX = 0, rx = 0, ry = 0;
        const idle = () => (reduce.matches ? 0 : 0.004);
        vel = idle();
        const onMove = (e: PointerEvent) => {
          tx = (e.clientX / window.innerWidth - 0.5) * 2;
          ty = (e.clientY / window.innerHeight - 0.5) * 2;
          if (dragging) {
            vel = (e.clientX - lastX) * 0.006;
            lastX = e.clientX;
          }
        };
        const onDown = (e: PointerEvent) => {
          dragging = true;
          lastX = e.clientX;
        };
        const onUp = () => (dragging = false);
        window.addEventListener("pointermove", onMove, { passive: true });
        canvas.addEventListener("pointerdown", onDown);
        window.addEventListener("pointerup", onUp);

        let visible = true, raf = 0;
        const start = performance.now();
        let skip = false;
        const frame = (now: number) => {
          raf = 0;
          if (!visible) return;
          // Belt and braces: during a fast scroll the observer can report late, so check the position too.
          const box = host.getBoundingClientRect();
          if (box.bottom < -120 || box.top > window.innerHeight + 120) {
            visible = false;
            canvas.style.display = "none";
            return;
          }
          if (coarse && (skip = !skip)) {
            raf = requestAnimationFrame(frame);
            return;
          }
          const t = (now - start) / 1000;
          const still = reduce.matches;
          spin += vel;
          if (!dragging) vel += (idle() - vel) * 0.03;
          rx += (ty * 0.2 - rx) * 0.06;
          ry += (tx * 0.4 - ry) * 0.06;
          pawn.rotation.y = spin + ry;
          rig.rotation.x = rx * 0.5 + 0.04;
          rig.rotation.z = -ry * 0.12;
          pawn.position.y = still ? 0 : Math.sin(t * 1.1) * 0.08;
          const a = still ? 1 : t * 0.7;
          orb.position.set(Math.cos(a) * 2.4, Math.sin(a) * 0.35, Math.sin(a) * 2.2);
          ring.rotation.z = still ? 0 : t * 0.2;
          globe.rotation.y = still ? 0 : t * 0.05;
          renderer.render(scene, camera);
          if (!host.dataset.ready) host.dataset.ready = "true"; // first frame is up: fade the still image out
          raf = requestAnimationFrame(frame);
        };
        // Off screen, the canvas is taken out of the page as well as paused: a live 3D layer still costs the browser
        // work on every scroll frame even when nothing is drawn into it.
        const io = new IntersectionObserver(
          ([e]) => {
            visible = e.isIntersecting;
            canvas.style.display = visible ? "" : "none";
            if (visible && !raf) raf = requestAnimationFrame(frame);
          },
          { rootMargin: "120px 0px" },
        );
        io.observe(host);
        raf = requestAnimationFrame(frame);

        cleanup = () => {
          cancelAnimationFrame(raf);
          io.disconnect();
          ro.disconnect();
          themeObs.disconnect();
          window.removeEventListener("pointermove", onMove);
          window.removeEventListener("pointerup", onUp);
          [pawnGeo, orbGeo, globeGeo, roomGeo, ring.geometry].forEach((g) => g.dispose());
          [pawnMat, ringMat, globeMat, roomMat].forEach((m) => m.dispose());
          env.dispose();
          pmrem.dispose();
          renderer.dispose();
          canvas.remove();
        };
      })
      .catch(() => setFailed(true));

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return (
    <div
      ref={wrap}
      role="img"
      aria-label="The Rookiezz chess pawn in 3D, standing on a glowing globe. Drag to spin it."
      className={`relative ${className}`}
    >
      {/* Still frame of the same scene (one per theme), shown until the live 3D takes over, and kept if WebGL is unavailable. */}
      <div aria-hidden className={`pawn-poster ${failed ? "is-kept" : ""}`} />
    </div>
  );
}
