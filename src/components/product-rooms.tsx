"use client";

import { useEffect, useRef } from "react";
import { homeProducts } from "@/content/products";
import type { RoomScene } from "./room-scene";
import { ArrowButton } from "./story-parts";
import "./product-rooms.css";

/**
 * Home page: our own products, each as a small 3D room with the logo's pawn as its people. The rooms turn a little
 * and one pawn walks as the visitor scrolls; nothing is drawn while the page is still. Until the 3D has loaded,
 * without WebGL and with reduced motion, each room is a picture of the same scene (scripts/room-pictures.mjs).
 */
export function ProductRooms() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = root.current!;
    const canvases = Array.from(el.querySelectorAll("canvas"));
    const at = canvases.map(() => ({ top: 0, size: 0, t: NaN, drawn: NaN }));
    let scene: RoomScene | null = null;
    let raf = 0, then = 0, near = false, gone = false, asked = false;

    const frame = () => {
      raf = 0;
      if (!scene || !near || gone) return;
      const now = performance.now(), step = Math.min(60, now - then), high = window.innerHeight;
      then = now;
      let moving = false;
      at.forEach((r, i) => {
        // 0 when the room's top reaches the bottom of the screen, 1 when its bottom leaves at the top.
        const goal = Math.min(1, Math.max(0, (window.scrollY + high - r.top) / (high + r.size)));
        // Follow the scroll with a little glide, so a mouse wheel's steps don't show.
        r.t = Number.isNaN(r.t) || Math.abs(goal - r.t) < 0.0004 ? goal : r.t + (goal - r.t) * (1 - Math.exp(-step / 90));
        if (r.t !== goal) moving = true;
        if (r.t === r.drawn || (r.drawn >= 0 && (goal === 0 || goal === 1) && r.t === goal)) return;
        scene!.draw(i, canvases[i], r.t);
        r.drawn = r.t;
      });
      if (moving) raf = requestAnimationFrame(frame);
    };
    const kick = () => {
      if (!raf && near) raf = requestAnimationFrame(frame);
    };
    // Where the rooms are on the page: read on resize, never while scrolling.
    const measure = () => {
      canvases.forEach((c, i) => {
        const box = c.getBoundingClientRect();
        Object.assign(at[i], { top: box.top + window.scrollY, size: box.height, drawn: NaN });
      });
      scene?.resize(at[0].size);
      kick();
    };
    const load = async () => {
      try {
        const { createRoomScene } = await import("./room-scene");
        const made = await createRoomScene(window.matchMedia("(pointer: coarse)").matches);
        if (gone) return made.dispose();
        scene = made;
        measure();
        requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add("is-live")));
      } catch {
        // No WebGL: the pictures stay.
      }
    };

    const io = new IntersectionObserver(
      ([e]) => {
        near = e.isIntersecting;
        if (near && !asked) {
          asked = true;
          void load();
        }
        kick();
      },
      { rootMargin: "100% 0px" },
    );
    io.observe(el);
    const ro = new ResizeObserver(measure);
    ro.observe(canvases[0]);
    ro.observe(document.body); // something above may have changed height
    window.addEventListener("scroll", kick, { passive: true });
    return () => {
      gone = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("scroll", kick);
      scene?.dispose();
    };
  }, []);

  return (
    <section ref={root} aria-labelledby="products-title" className="rm">
      <h2 id="products-title">{homeProducts.title}</h2>
      {homeProducts.items.map((p) => (
        <article key={p.room} className={`rm-${p.room}`}>
          <div className="rm-room">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/products/${p.room}-room.webp`} alt={p.picture} width={1200} height={1200} loading="lazy" decoding="async" />
            <canvas aria-hidden />
          </div>
          <div className="rm-words">
            <h3>{p.name}</h3>
            <p>{p.body}</p>
            <div className="rm-act">
              <ArrowButton href={p.href}>See {p.name}</ArrowButton>
              <a href={p.app.href} target="_blank" rel="noopener">
                {p.app.label}
              </a>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
