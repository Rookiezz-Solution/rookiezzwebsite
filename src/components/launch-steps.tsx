"use client";

import { useEffect, useRef, useState } from "react";
import { process, processDetail } from "@/content/site";
import type { LaunchScene } from "./launch-scene";
import { ramp, startStory } from "./scroll-story";
import "./launch-steps.css";

/** Where in the scroll each step stands still, and where one hands over to the next. */
const REST = [0, 0.37, 0.65, 0.96];
const EDGES = [0, 0.22, 0.51, 0.8, 1];
const isLight = () => document.documentElement.dataset.theme === "light";

/**
 * Home page, "How we work": the hero's rocket goes from a drawing, to loose parts, to finished, to lift-off as the
 * visitor scrolls through the four steps. With reduced motion, or without WebGL, it is four cards with pictures.
 */
export function LaunchSteps() {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [on, setOn] = useState(0);

  useEffect(() => {
    const el = root.current!;
    const steps = Array.from(el.querySelectorAll<HTMLElement>("article"));
    const bars = Array.from(el.querySelectorAll<HTMLElement>(".hw-nav i"));
    const story = startStory<LaunchScene>({
      root: el,
      canvas: canvas.current!,
      sticky: el.querySelector<HTMLElement>(".hw-stage")!,
      load: async (c, coarse) => (await import("./launch-scene")).createLaunchScene(c, coarse, isLight()),
      paint(t, _w, _h, scene) {
        const at = ramp(0.1, 0.34, t) + ramp(0.4, 0.62, t) + ramp(0.68, 0.92, t);
        // Faded rather than hidden, so screen readers can read all four.
        steps.forEach((s, i) => (s.style.opacity = Math.max(0, 1 - Math.abs(at - i) * 2.05).toFixed(3)));
        bars.forEach((b, i) => (b.style.transform = `scaleX(${Math.min(1, Math.max(0, (t - EDGES[i]) / (EDGES[i + 1] - EDGES[i]))).toFixed(4)})`));
        setOn(Math.round(at));
        if (!scene) return;
        scene.render(at, performance.now() / 1000);
        const box = el.getBoundingClientRect();
        return box.top < window.innerHeight && box.bottom > 0; // it sways while it is on screen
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
        <div className="hw-copy">
          <p>How we work</p>
          <h2 id="process-title">
            Four steps, <span>every project.</span>
          </h2>
        </div>
        <div role="group" aria-label="Go to a step" className="hw-nav">
          {process.map((p, i) => (
            <button key={p.title} type="button" aria-current={i === on ? "step" : undefined} onClick={() => go(i)}>
              <span aria-hidden>
                <i />
              </span>
              {i + 1}. {p.title}
            </button>
          ))}
        </div>
        <div aria-hidden className="hw-art">
          <div>
            <canvas ref={canvas} />
          </div>
        </div>
        <div className="hw-steps">
          {process.map((p, i) => (
            <article key={p.title} data-step={i}>
              <div className="hw-still" aria-hidden />
              <div className="hw-card">
                <h3>
                  {p.title} <small>Step {i + 1} of {process.length}</small>
                </h3>
                <strong>{processDetail[i].sub}</strong>
                <p>{p.body}</p>
              </div>
              <ul>
                {processDetail[i].points.map((point) => (
                  <li key={point}>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
