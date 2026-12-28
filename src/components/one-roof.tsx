"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { serviceList } from "@/content/pages";
import { roof } from "@/content/solutions";
import { drift, ramp, show, startStory } from "./scroll-story";
import { ArrowButton, Flow } from "./story-parts";
import "./one-roof.css";

// One service per piece of the pawn, from the base up to the head.
const services = roof.pieces.map((p) => ({ ...p, intro: serviceList.find((s) => s.slug === p.slug)?.intro.split(". ")[0].replace(/\.$/, "") }));
const APART = 0.7; // the moment in the scroll when all nine pieces are out

/** How far the section reaches up underneath the hero, less one screen: its stage is stuck, but still a card. */
const leadOf = (el: HTMLElement) => {
  const hero = el.previousElementSibling;
  if (!hero?.classList.contains("hx")) return 0;
  return Math.max(0, hero.getBoundingClientRect().bottom - el.getBoundingClientRect().top - window.innerHeight);
};

/**
 * "All under one roof": scrolling opens a box, lifts out the Rookiezz pawn, takes it apart into nine
 * pieces (one per service, each a link) and puts it back together as one team.
 * It starts underneath the hero: its stage first shows as a small card there, then grows to fill the screen.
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
    const stage = cv.parentElement!;
    const one = (s: string) => el.querySelector<HTMLElement>(s)!;
    const labels = Array.from(el.querySelectorAll<HTMLElement>(".or-label"));
    const paths = Array.from(lines.querySelectorAll("path")), dots = Array.from(lines.querySelectorAll("circle"));
    const [open, middle, note, team, facts, flow] = [".or-open", ".or-middle", ".or-note", ".or-team", ".or-facts", ".st-flow"].map(one);

    const story = startStory({
      root: el,
      canvas: cv,
      load: async (c, coarse) => (await import("./one-roof-scene")).createRoofScene(c, coarse),
      waitFor: "scroll", // heavier than the hero, and out of sight until then
      lead: () => leadOf(el),
      paint(t, w, h, scene, enter) {
        const anchors = scene?.render(t, picked.current);
        // The entrance: a small tilted card low on the hero, growing to the full screen.
        if (enter < 1) {
          const seen = ramp(0, 0.24, enter), grow = ramp(0.3, 0.97, enter), small = w / h < 1 ? 0.42 : 0.25;
          const scale = small * (0.6 + 0.4 * seen) * (1 - grow) + grow;
          stage.style.transform = `translate(${(w * 0.0125 * (1 - grow)).toFixed(1)}px, ${(h * 0.3 * (1 - grow)).toFixed(1)}px) rotate(${(-1.6 * (1 - grow)).toFixed(2)}deg) scale(${scale.toFixed(4)})`;
          stage.style.borderRadius = `${((24 * (1 - ramp(0.8, 1, grow))) / scale).toFixed(1)}px`;
          stage.style.boxShadow = `0 0 0 ${(2.5 / scale).toFixed(1)}px rgb(255 255 255 / ${(0.95 * (1 - ramp(0.9, 1, grow))).toFixed(2)})`;
          stage.style.opacity = seen.toFixed(3);
          stage.style.pointerEvents = "none";
        } else if (stage.style.transform || !stage.style.opacity) {
          for (const p of ["transform", "border-radius", "box-shadow", "pointer-events"]) stage.style.removeProperty(p);
          stage.style.opacity = "1";
        }
        const a = 1 - ramp(0.1, 0.2, t), bIn = ramp(0.5, 0.6, t), b = bIn * (1 - ramp(0.78, 0.83, t));
        show(open, a, (a - 1) * 40);
        show(middle, b, (1 - bIn) * 24);
        show(note, b);
        const c = ramp(0.86, 0.94, t), d = ramp(0.9, 0.97, t);
        show(team, c, (1 - c) * 30);
        show(facts, d, (1 - d) * 20);
        drift(flow, t);

        // Labels: rows above and below the pieces on wide screens, columns either side on phones.
        const o = anchors ? ramp(0.58, 0.66, t) * (1 - ramp(0.77, 0.81, t)) : 0, tall = w / h < 1;
        stage.classList.toggle("is-apart", o > 0.5);
        lines.style.opacity = o.toFixed(3);
        labels.forEach((l) => (l.style.opacity = o.toFixed(3)));
        if (o === 0) return;
        anchors?.forEach(({ x, y }, i) => {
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
      },
    });
    wake.current = story.kick;
    return () => {
      wake.current = () => {};
      story.stop();
    };
  }, []);

  // Keyboard users: scroll to the moment the pieces are out, so the focused label is on screen.
  const focus = (i: number) => {
    const el = root.current;
    if (el?.classList.contains("is-live") && !el.querySelector(".is-apart")) {
      const top = el.getBoundingClientRect().top + window.scrollY;
      const lead = leadOf(el);
      window.scrollTo({ top: top + lead + APART * (el.offsetHeight - window.innerHeight - lead), behavior: "instant" as ScrollBehavior });
    }
    pick(i);
  };
  const on = active !== null ? services[active] : null;

  return (
    <section ref={root} id="services" aria-labelledby="roof-title" className="st or">
      <div className="st-stage">
        <Flow />
        <div aria-hidden className="or-poster" />
        <canvas ref={canvas} aria-hidden className="st-canvas" />
        <svg ref={svg} aria-hidden className="or-lines">
          {services.map((s) => (
            <g key={s.slug}>
              <path />
              <circle r="3" />
            </g>
          ))}
        </svg>

        <div className="or-open">
          <p className="st-eye">{roof.label}</p>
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
            <div key={f.label} className="st-fact">
              <p>{f.label}</p>
              <p>{f.body}</p>
            </div>
          ))}
          <ArrowButton href="/contact" className="or-btn">
            Start a project
          </ArrowButton>
        </div>
      </div>
    </section>
  );
}
