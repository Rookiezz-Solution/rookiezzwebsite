"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { serviceList } from "@/content/pages";
import { roof } from "@/content/solutions";
import type { RoofScene } from "./one-roof-scene";
import "./one-roof.css";

// One service per piece of the pawn, from the base up to the head.
const services = roof.pieces.map((p) => ({ ...p, intro: serviceList.find((s) => s.slug === p.slug)?.intro.split(". ")[0].replace(/\.$/, "") }));
const APART = 0.7; // the moment in the scroll when all nine pieces are out

/**
 * "All under one roof": scrolling opens a box, lifts out the Rookiezz pawn, takes it apart into nine
 * pieces (one per service, each a link) and puts it back together as one team.
 * Without WebGL, or with reduced motion, it is a still picture with the same words and links.
 */
export function OneRoof() {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const picked = useRef<number | null>(null);
  const wake = useRef(() => {});
  const [active, setActive] = useState<number | null>(null);

  const pick = (i: number | null) => {
    picked.current = i;
    setActive(i);
    wake.current();
  };

  useEffect(() => {
    const el = root.current, cv = canvas.current, lines = svg.current;
    if (!el || !cv || !lines) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return; // the CSS shows the still version

    const stage = cv.parentElement!;
    const q = (s: string) => Array.from(el.querySelectorAll<HTMLElement>(s));
    const labels = q(".or-label"), paths = Array.from(lines.querySelectorAll("path")), dots = Array.from(lines.querySelectorAll("circle"));
    const [open, middle, note, team, facts] = [".or-open", ".or-middle", ".or-note", ".or-team", ".or-facts"].map((s) => q(s)[0]);
    const flow = q(".or-flow")[0];

    let scene: RoofScene | null = null, mod: typeof import("./one-roof-scene") | null = null;
    let raf = 0, near = false, gone = false, loading = false, t = -1, w = 0, h = 0;

    const target = () => {
      const span = el.offsetHeight - stage.offsetHeight;
      return Math.min(1, Math.max(0, -el.getBoundingClientRect().top / span));
    };
    const show = (n: HTMLElement, o: number, dy = 0) => {
      n.style.opacity = o.toFixed(3);
      n.style.translate = `0 ${dy.toFixed(1)}px`;
      n.style.visibility = o < 0.01 && !n.contains(document.activeElement) ? "hidden" : "visible";
    };

    const frame = () => {
      raf = 0;
      if (!scene || !mod || !near) return;
      const { ramp } = mod;
      const goal = target();
      // Follow the scroll with a little glide, so a mouse wheel's steps don't show.
      t = t < 0 || Math.abs(goal - t) < 0.0004 ? goal : t + (goal - t) * 0.14;
      const anchors = scene.render(t, picked.current);

      const a = 1 - ramp(0.1, 0.2, t), b = ramp(0.5, 0.6, t) * (1 - ramp(0.78, 0.83, t));
      show(open, a, (a - 1) * 40);
      show(middle, b, (1 - ramp(0.5, 0.6, t)) * 24);
      show(note, b);
      const c = ramp(0.86, 0.94, t), d = ramp(0.9, 0.97, t);
      show(team, c, (1 - c) * 30);
      show(facts, d, (1 - d) * 20);
      flow.style.transform = `translate3d(${(Math.sin(t * 5) * 60).toFixed(1)}px, ${(-t * 90).toFixed(1)}px, 0) rotate(${(t * 8).toFixed(2)}deg) scale(1.15)`;

      // Labels: rows above and below the pieces on wide screens, columns either side on phones.
      const o = ramp(0.58, 0.66, t) * (1 - ramp(0.77, 0.81, t)), tall = w / h < 1;
      stage.classList.toggle("is-apart", o > 0.5);
      lines.style.opacity = o.toFixed(3);
      if (o > 0) {
        anchors.forEach(({ x, y }, i) => {
          const l = labels[i], odd = i % 2 === 1, half = l.offsetWidth / 2;
          let lx: number, ly: number, x1: number, y1: number;
          if (tall) {
            lx = odd ? w - 12 - half : 12 + half;
            ly = y;
            x1 = odd ? lx - half : lx + half;
            y1 = ly;
            if (odd ? x > x1 : x < x1) x = x1;
          } else {
            lx = Math.min(w - half - 16, Math.max(half + 16, x));
            ly = h * (odd ? (i % 4 === 1 ? 0.89 : 0.83) : i % 4 === 0 ? 0.3 : 0.355);
            x1 = lx;
            y1 = ly + (odd ? -20 : 20);
            y += odd ? 6 : -6;
          }
          l.style.left = `${lx.toFixed(1)}px`;
          l.style.top = `${ly.toFixed(1)}px`;
          paths[i].setAttribute("d", `M${x1.toFixed(1)} ${y1.toFixed(1)}L${x.toFixed(1)} ${y.toFixed(1)}`);
          dots[i].setAttribute("cx", x.toFixed(1));
          dots[i].setAttribute("cy", y.toFixed(1));
        });
      }
      labels.forEach((l) => (l.style.opacity = o.toFixed(3)));

      if (t !== goal || settling-- > 0) raf = requestAnimationFrame(frame);
    };
    let settling = 0;
    const kick = () => {
      settling = 40; // long enough for a highlighted piece to finish glowing
      if (!raf && near) raf = requestAnimationFrame(frame);
    };
    wake.current = kick;

    const size = () => {
      w = stage.clientWidth;
      h = stage.clientHeight;
      scene?.resize(w, h);
      kick();
    };
    const load = async () => {
      loading = true;
      try {
        mod = await import("./one-roof-scene");
        if (gone) return;
        scene = mod.createRoofScene(cv, window.matchMedia("(pointer: coarse)").matches);
        size();
        el.classList.add("is-live");
      } catch {
        el.classList.add("is-still"); // no WebGL: keep the picture, drop the long scroll
      }
    };

    // The 3D code loads when the visitor is about a screen and a half away, and rests when the section is off screen.
    const io = new IntersectionObserver(
      ([e]) => {
        near = e.isIntersecting;
        if (near && !loading) void load();
        kick();
      },
      { rootMargin: "150% 0px" },
    );
    io.observe(el);
    const ro = new ResizeObserver(size);
    ro.observe(stage);
    window.addEventListener("scroll", kick, { passive: true });

    return () => {
      gone = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("scroll", kick);
      wake.current = () => {};
      scene?.dispose();
    };
  }, []);

  // Keyboard users: scroll to the moment the pieces are out, so the focused label is on screen.
  const focus = (i: number) => {
    const el = root.current;
    if (el?.classList.contains("is-live") && !el.querySelector(".is-apart")) {
      const top = el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top + APART * (el.offsetHeight - window.innerHeight), behavior: "instant" as ScrollBehavior });
    }
    pick(i);
  };
  const on = active !== null ? services[active] : null;

  return (
    <section ref={root} id="services" aria-labelledby="roof-title" className="or">
      <div className="or-stage">
        <div aria-hidden className="or-flow">
          <i />
          <i />
          <i />
          <i />
        </div>
        <div aria-hidden className="or-grain" />
        <div aria-hidden className="or-poster" />
        <canvas ref={canvas} aria-hidden className="or-canvas" />
        <svg ref={svg} aria-hidden className="or-lines">
          {services.map((s) => (
            <g key={s.slug}>
              <path />
              <circle r="3" />
            </g>
          ))}
        </svg>

        <div className="or-open">
          <p className="or-eye">{roof.label}</p>
          <h2 id="roof-title">{roof.title}</h2>
        </div>

        <p className="or-middle or-head">{roof.apartTitle}</p>
        <p className="or-note" aria-live="polite">
          {on ? `${on.intro}.` : roof.apartNote}
        </p>
        <ul className="or-labels">
          {services.map((s, i) => (
            <li key={s.slug}>
              <Link
                href={`/services/${s.slug}`}
                className="or-label"
                onPointerEnter={() => pick(i)}
                onPointerLeave={() => pick(null)}
                onFocus={() => focus(i)}
                onBlur={() => pick(null)}
              >
                {s.name}
              </Link>
            </li>
          ))}
        </ul>

        <p className="or-team">
          <span>One</span> <span>team.</span>
        </p>
        <div className="or-facts">
          {roof.facts.map((f) => (
            <div key={f.label} className="or-fact">
              <p>{f.label}</p>
              <p>{f.body}</p>
            </div>
          ))}
          <Link href="/contact" className="or-btn">
            Start a project
            <span aria-hidden>
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 16 16 4M6 4h10v10" />
              </svg>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
