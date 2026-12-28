"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { whatsappLink } from "@/content/chatbot";
import { hero, tagline } from "@/content/site";
import { ramp, show, startStory } from "./scroll-story";
import "./story.css";
import "./hero.css";

const isLight = () => document.documentElement.dataset.theme === "light";

/**
 * Home hero: the headline over a sculpted head, with the services circling it on curved cards.
 * Scrolling turns the cards and moves in, then the next section grows out of a small card (see one-roof.tsx).
 * A still picture of the same scene shows until the 3D is ready, and stays for reduced motion or no WebGL.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = root.current, cv = canvas.current;
    if (!el || !cv) return;
    const [words, cue, badge, ring] = [".hx-words", ".hx-cue", ".hx-badge", ".hx-badge g"].map((s) => el.querySelector<HTMLElement>(s)!);
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let born = 0;

    const story = startStory({
      root: el,
      canvas: cv,
      waitFor: "idle",
      load: async (c, coarse) => {
        const made = await (await import("./hero-scene")).createHeroScene(c, coarse, isLight());
        made.setTheme(isLight()); // in case it was switched while loading
        return made;
      },
      paint(t, _w, _h, scene) {
        const a = 1 - ramp(0.14, 0.3, t);
        show(words, a, (a - 1) * 50);
        show(cue, a);
        show(badge, a);
        ring.style.transform = `rotate(${(t * 260).toFixed(1)}deg)`;
        if (!scene) return;
        // When the 3D arrives every card moves on one place, then they rest until the visitor scrolls.
        born ||= performance.now();
        const age = Math.min(1, (performance.now() - born) / 3200);
        pointer.x += (pointer.tx - pointer.x) * 0.08;
        pointer.y += (pointer.ty - pointer.y) * 0.08;
        const eased = age * age * (3 - 2 * age);
        scene.render(t, eased, pointer.x, pointer.y);
        return age < 1;
      },
    });

    const fine = window.matchMedia("(pointer: fine)").matches;
    const lean = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
      story.kick();
    };
    if (fine) el.addEventListener("pointermove", lean, { passive: true });
    const theme = new MutationObserver(() => story.scene()?.setTheme(isLight(), story.kick));
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => {
      el.removeEventListener("pointermove", lean);
      theme.disconnect();
      story.stop();
    };
  }, []);

  return (
    <section ref={root} id="top" data-keep-menu className="st hx" aria-labelledby="hero-title">
      <div className="st-stage">
        <div aria-hidden className="hx-poster" />
        <canvas ref={canvas} aria-hidden className="st-canvas" />
        <div aria-hidden className="st-grain" />

        <div className="hx-words">
          <h1 id="hero-title">
            {hero.title[0]} <span>{hero.title[1]}</span>
          </h1>
          <p>{hero.sub}</p>
          <div className="hx-go">
            <Link href={hero.primary.href}>
              {hero.primary.label}
              <svg aria-hidden viewBox="0 0 20 20">
                <path d="M4 16 16 4M6 4h10v10" />
              </svg>
            </Link>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hx-ghost">
              <svg aria-hidden viewBox="0 0 24 24">
                <path d="m4 20 1.3-4A8 8 0 1 1 8.2 18.9z" />
              </svg>
              WhatsApp us
            </a>
          </div>
        </div>

        <a href="#services" className="hx-cue">
          <svg aria-hidden viewBox="0 0 52 52">
            <circle cx="26" cy="26" r="25" />
            <path d="M26 17v17M19 28l7 7 7-7" />
          </svg>
          <span>Scroll to enter</span>
        </a>
        <svg role="img" aria-label={tagline} viewBox="0 0 96 96" className="hx-badge">
          <path id="hx-round" d="M10 48a38 38 0 1 1 76 0a38 38 0 1 1-76 0" fill="none" />
          <g>
            <text textLength="232">
              <textPath href="#hx-round">{`${tagline.toUpperCase()} • ROOKIEZZ • `}</textPath>
            </text>
          </g>
          <path d="M48 32a7 7 0 0 0-4.2 12.6h-2.3v2.9h3c0 5-1.6 8.5-4.3 11.5h15.6c-2.7-3-4.3-6.5-4.3-11.5h3v-2.9h-2.3A7 7 0 0 0 48 32zM38.5 60.5h19v4h-19z" />
        </svg>
      </div>
    </section>
  );
}
