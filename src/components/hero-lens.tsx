"use client";

import { useEffect, useRef } from "react";

const SIZE = 144;

/** How far each point of the lens looks towards its middle, as the red and green of a picture: strongest near the rim. */
function bend() {
  const c = document.createElement("canvas");
  c.width = c.height = SIZE;
  const g = c.getContext("2d")!, img = g.createImageData(SIZE, SIZE);
  for (let i = 0; i < SIZE * SIZE; i++) {
    const x = ((i % SIZE) + 0.5) / SIZE - 0.5, y = (Math.floor(i / SIZE) + 0.5) / SIZE - 0.5;
    const pull = Math.min(1, Math.hypot(x, y) * 2) ** 4;
    img.data.set([128 - x * pull * 254, 128 - y * pull * 254, 128, 255], i * 4);
  }
  g.putImageData(img, 0, 0);
  return c.toDataURL();
}

/**
 * A round glass lens that follows the cursor over the hero and bends what is behind it.
 * Only with a mouse or trackpad. Browsers that can't bend the page show a clear ring.
 */
export function HeroLens() {
  const lens = useRef<HTMLDivElement>(null);
  const map = useRef<SVGFEImageElement>(null);

  useEffect(() => {
    const el = lens.current, hero = el?.closest<HTMLElement>(".hx");
    if (!el || !hero) return;
    if (!window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    map.current?.setAttribute("href", bend());
    const at = { x: 0, y: 0, tx: 0, ty: 0 };
    let raf = 0, shown = false;
    const frame = () => {
      at.x += (at.tx - at.x) * 0.2;
      at.y += (at.ty - at.y) * 0.2;
      el.style.translate = `${(at.x - SIZE / 2).toFixed(1)}px ${(at.y - SIZE / 2).toFixed(1)}px`;
      raf = Math.hypot(at.tx - at.x, at.ty - at.y) > 0.2 ? requestAnimationFrame(frame) : 0;
    };
    const move = (e: PointerEvent) => {
      at.tx = e.clientX;
      at.ty = e.clientY;
      if (!shown) {
        shown = true;
        at.x = at.tx;
        at.y = at.ty;
        el.style.opacity = "1";
      }
      raf ||= requestAnimationFrame(frame);
    };
    const leave = () => {
      shown = false;
      el.style.opacity = "0";
    };
    hero.addEventListener("pointermove", move, { passive: true });
    hero.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <>
      <svg aria-hidden width="0" height="0" className="absolute">
        <filter id="hx-bend" x="0" y="0" width={SIZE} height={SIZE} filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feImage ref={map} x="0" y="0" width={SIZE} height={SIZE} result="bend" />
          <feDisplacementMap in="SourceGraphic" in2="bend" scale="30" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <div ref={lens} aria-hidden className="hx-lens" />
    </>
  );
}
