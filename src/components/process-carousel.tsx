"use client";

import { useRef, useState } from "react";
import { LooseBall } from "./glass-ball";
import { process, processDetail } from "@/content/site";

/**
 * "How we work": the four stages as cards fanned out in 3D. The active card faces you and glows;
 * its neighbours swing back on either side. Change stage with the arrows, the dots, the keyboard
 * arrows, by swiping, or by clicking a side card.
 */
export function Process() {
  const [active, setActive] = useState(1);
  const start = useRef<number | null>(null);
  const n = process.length;
  const go = (i: number) => setActive(Math.max(0, Math.min(n - 1, i)));

  return (
    <section id="process" aria-labelledby="process-title" className="relative overflow-hidden py-[clamp(56px,6.5vw,96px)]">
      <LooseBall className="process-ball-1" blue />
      <LooseBall className="process-ball-2" />
      <div className="mx-auto max-w-[1280px] px-6 text-center">
        <p data-reveal className="text-sm font-medium text-brand-soft">
          How we work
        </p>
        <h2 id="process-title" data-reveal className="mt-3 font-display text-[clamp(34px,4.6vw,56px)] font-medium leading-[1.05] tracking-[-0.03em]">
          Four steps, every project.
        </h2>
        <p data-reveal className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-muted">
          Plan, prepare, produce, publish. Clear milestones, so you always know what happens next.
        </p>
      </div>

      <div
        role="group"
        aria-roledescription="carousel"
        aria-label="Our four project stages"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(active + 1);
          if (e.key === "ArrowLeft") go(active - 1);
        }}
        onPointerDown={(e) => (start.current = e.clientX)}
        onPointerUp={(e) => {
          if (start.current === null) return;
          const dx = e.clientX - start.current;
          start.current = null;
          if (Math.abs(dx) > 40) go(active + (dx < 0 ? 1 : -1));
        }}
        className="relative mx-auto mt-10 h-[500px] max-w-[1100px] touch-pan-y select-none [perspective:1600px] focus-visible:outline-offset-8"
      >
        {process.map((p, i) => {
          const off = i - active;
          const abs = Math.abs(off);
          const detail = processDetail[i];
          return (
            <article
              key={p.title}
              aria-hidden={off !== 0}
              aria-label={`Step ${i + 1} of ${n}: ${p.title}`}
              onClick={() => off !== 0 && go(i)}
              className={`glass !bg-card/90 absolute left-1/2 top-0 flex h-[460px] w-[min(340px,78vw)] flex-col overflow-hidden rounded-[28px] p-7 text-left transition-[transform,opacity,box-shadow,border-color] duration-700 ease-out-soft motion-reduce:transition-none ${
                off === 0
                  ? "border-brand-soft/40 shadow-[0_0_0_1px_rgb(201_154_224/0.15),0_40px_120px_-30px_rgb(127_58_161/0.75)]"
                  : "cursor-pointer"
              }`}
              style={{
                transform: `translateX(-50%) translateX(${off * 82}%) translateZ(${-abs * 220}px) rotateY(${off * -34}deg)`,
                opacity: abs > 1 ? 0 : abs === 1 ? 0.55 : 1,
                visibility: abs > 1 ? "hidden" : "visible",
                zIndex: 10 - abs,
              }}
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[linear-gradient(145deg,#7f3aa1,#5416b5)] font-display text-base font-medium text-white shadow-[0_10px_30px_-8px_rgb(127_58_161/0.8)]">
                {i + 1}
              </span>
              <h3 className="mt-6 font-display text-2xl font-medium tracking-[-0.02em]">{p.title}</h3>
              <p className="text-sm text-brand-soft">{detail.sub}</p>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{p.body}</p>
              <ul className="mt-auto grid gap-2">
                {detail.points.map((pt) => (
                  <li key={pt} className="flex items-center gap-3 rounded-xl border border-hair bg-tint px-3 py-2.5 text-sm">
                    <span aria-hidden className="size-1.5 rounded-full bg-brand-soft shadow-[0_0_8px_#c99ae0]" />
                    {pt}
                  </li>
                ))}
              </ul>
              {off === 0 && (
                <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-[radial-gradient(80%_100%_at_50%_100%,rgb(127_58_161/0.4),transparent)]" />
              )}
            </article>
          );
        })}
      </div>

      <div className="mt-6 flex items-center justify-center gap-4">
        <button type="button" onClick={() => go(active - 1)} disabled={active === 0} className="glass grid size-11 place-items-center rounded-full disabled:opacity-40" aria-label="Previous step">
          <svg aria-hidden viewBox="0 0 16 16" className="size-4"><path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
        </button>
        <div className="flex gap-2">
          {process.map((p, i) => (
            <button
              key={p.title}
              type="button"
              onClick={() => go(i)}
              aria-label={`Show step ${i + 1}: ${p.title}`}
              aria-current={i === active ? "step" : undefined}
              className={`h-2 rounded-full transition-[width,background-color] duration-300 ${i === active ? "w-8 bg-brand-soft" : "w-2 bg-hair-strong"}`}
            />
          ))}
        </div>
        <button type="button" onClick={() => go(active + 1)} disabled={active === n - 1} className="glass grid size-11 place-items-center rounded-full disabled:opacity-40" aria-label="Next step">
          <svg aria-hidden viewBox="0 0 16 16" className="size-4"><path d="m6 3 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
        </button>
      </div>
      <p className="sr-only" aria-live="polite">
        Step {active + 1} of {n}: {process[active].title}
      </p>
    </section>
  );
}
