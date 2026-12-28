"use client";

import { useEffect, useRef, useState } from "react";
import { process, processDetail } from "@/content/site";
import type { LightScene } from "./light-scene";
import { ramp, startStory } from "./scroll-story";
import "./light-steps.css";

/** Where in the scroll each step stands still. */
const REST = [0, 0.36, 0.64, 0.96];
const isLight = () => document.documentElement.dataset.theme === "light";

/**
 * Home page, "How we work": four glass balls on a wave of light, one for each step. As the visitor scrolls, the light
 * reaches them in turn and the panel below tells what happens there. The names are buttons that go to their step.
 * With reduced motion, or without WebGL, it is four cards.
 */
export function LightSteps() {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [on, setOn] = useState(0);

  useEffect(() => {
    const el = root.current!;
    const names = Array.from(el.querySelectorAll<HTMLElement>(".hw-names button"));
    const numbers = Array.from(el.querySelectorAll<HTMLElement>(".hw-names i"));
    const story = startStory<LightScene>({
      root: el,
      canvas: canvas.current!,
      sticky: el.querySelector<HTMLElement>(".hw-stage")!,
      load: async (c, coarse) => (await import("./light-scene")).createLightScene(c, coarse, isLight()),
      paint(t, w, h, scene) {
        const at = ramp(0.1, 0.33, t) + ramp(0.39, 0.61, t) + ramp(0.67, 0.93, t);
        setOn(Math.round(at));
        if (!scene) return;
        const narrow = window.innerWidth < 900, closing = narrow ? 0 : ramp(2.2, 2.6, at);
        const fit = narrow ? Math.min(1, h / 330) : Math.min(1.15, w / 1440, h / 860);
        scene.render(at, performance.now() / 1000).forEach((spot, i) => {
          const near = Math.max(0, 1 - Math.abs(at - i)), size = fit * (0.76 + 0.24 * near);
          const x = narrow ? spot.x + (h / 450) * (i % 2 ? 80 : 86) : spot.x, y = narrow ? spot.y : spot.y + spot.r * 2.02;
          numbers[i].style.transform = `translate3d(${spot.x.toFixed(1)}px, ${spot.y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${(spot.r / 60).toFixed(3)})`;
          names[i].style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) ${narrow ? "translateY(-50%)" : "translateX(-50%)"} scale(${size.toFixed(3)})`;
          // The camera moves in on the last step, and the first two names would end up behind the panel.
          names[i].style.opacity = i < 2 ? (1 - closing).toFixed(3) : "1";
          names[i].style.pointerEvents = i < 2 && closing > 0.5 ? "none" : "auto";
        });
        const box = el.getBoundingClientRect();
        return box.top < window.innerHeight && box.bottom > 0; // the light keeps flowing while it is on screen
      },
    });
    const theme = new MutationObserver(() => {
      story.scene()?.setTheme(isLight());
      story.kick();
    });
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => {
      theme.disconnect();
      story.stop();
    };
  }, []);

  const go = (i: number) => {
    const el = root.current!, stage = el.querySelector<HTMLElement>(".hw-stage")!;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + REST[i] * (el.offsetHeight - stage.offsetHeight) });
  };

  return (
    <section ref={root} id="process" aria-labelledby="process-title" className="hw">
      <div className="hw-stage">
        <div aria-hidden className="hw-grid" />
        <div className="hw-copy">
          <h2 id="process-title">How we work</h2>
          <p>Four steps, every project.</p>
        </div>
        <div className="hw-art">
          <canvas ref={canvas} aria-hidden />
          <div role="group" aria-label="Go to a step" className="hw-names">
            {process.map((p, i) => (
              <div key={p.title}>
                <i aria-hidden>{i + 1}</i>
                <button type="button" aria-current={i === on ? "step" : undefined} onClick={() => go(i)}>
                  {p.title} <small>{processDetail[i].sub}</small>
                </button>
              </div>
            ))}
          </div>
        </div>
        <div className="hw-steps">
          {process.map((p, i) => (
            <article key={p.title} className={i === on ? "is-on" : undefined}>
              <span aria-hidden className="hw-ball">
                {i + 1}
              </span>
              <h3>
                {p.title} <small>{processDetail[i].sub}</small>
              </h3>
              <p>{p.body}</p>
              <ul>
                {processDetail[i].points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
