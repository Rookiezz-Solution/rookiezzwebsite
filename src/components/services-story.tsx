"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { process, servicesStory } from "@/content/site";
import { followScroll, ramp, show, startStory } from "./scroll-story";
import { ArrowButton } from "./story-parts";
import "./services-story.css";

/** Must match the media query in services-story.css. */
const PINNED = "(min-width: 900px) and (min-height: 560px) and (prefers-reduced-motion: no-preference)";
const count = servicesStory.items.length;
const two = (n: number) => String(n).padStart(2, "0");

const Arrow = ({ down }: { down?: boolean }) => (
  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
    <path d={down ? "M10 3v14M4 11l6 6 6-6" : "M4 16 16 4M6 4h10v10"} />
  </svg>
);

/** The headline beside a chess pawn that turns, and can be dragged round. */
export function ServicesOpening() {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = root.current!, cv = canvas.current!;
    let turn = 0, speed = 0.25, held = false, last = 0;
    const story = startStory({
      root: el,
      canvas: cv,
      waitFor: "idle",
      load: async (c, coarse) => (await import("./chess-scene")).createChessScene(c, coarse),
      paint(_t, _w, _h, scene) {
        if (!scene) return;
        const now = performance.now(), step = Math.min(0.05, (now - last) / 1000);
        last = now;
        if (!held) {
          speed += (0.25 - speed) * (1 - Math.exp(-step * 1.6)); // a spin dies down to a slow turn
          turn += speed * step;
        }
        scene.render(0, turn, Math.sin(now / 1900) * 0.05);
        return el.getBoundingClientRect().bottom > 0;
      },
    });
    let x = 0, at = 0;
    const down = (e: PointerEvent) => {
      held = true;
      x = e.clientX;
      at = performance.now();
      speed = 0;
      cv.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!held) return;
      const by = (e.clientX - x) / 110, now = performance.now();
      turn += by;
      speed = Math.max(-9, Math.min(9, by / Math.max(0.008, (now - at) / 1000)));
      x = e.clientX;
      at = now;
      story.kick();
    };
    const up = () => {
      if (performance.now() - at > 90) speed = 0; // held still before letting go
      held = false;
      story.kick();
    };
    cv.addEventListener("pointerdown", down);
    cv.addEventListener("pointermove", move);
    cv.addEventListener("pointerup", up);
    cv.addEventListener("pointercancel", up);
    return () => {
      cv.removeEventListener("pointerdown", down);
      cv.removeEventListener("pointermove", move);
      cv.removeEventListener("pointerup", up);
      cv.removeEventListener("pointercancel", up);
      story.stop();
    };
  }, []);

  const [a, b, c] = servicesStory.title;
  return (
    <section ref={root} aria-labelledby="services-title" className="sv-open">
      <p className="sv-label">
        Services<sup>({count})</sup>
      </p>
      <h1 id="services-title">
        <b>{a}</b> <span>{b}</span> <span>{c}</span>
      </h1>
      <div aria-hidden className="sv-pawn">
        <canvas ref={canvas} />
        <p>
          <svg viewBox="0 0 24 12">
            <path d="M5 1 1 6l4 5M19 1l4 5-4 5M1 6h22" />
          </svg>
          Drag to turn
        </p>
      </div>
      <nav aria-label="Jump to a service" className="sv-jumps">
        {servicesStory.jumps.map((j, i) => (
          <a key={j.slug} href={`#${j.slug}`} className={i ? undefined : "st-btn"}>
            {j.label}
            <span aria-hidden>
              <Arrow down />
            </span>
          </a>
        ))}
      </nav>
    </section>
  );
}

/** The nine services. On larger screens the section sticks and their pictures slide through one window. */
export function ServicesList() {
  const root = useRef<HTMLElement>(null);
  const story = useRef<ReturnType<typeof followScroll>>(null);
  const [on, setOn] = useState(0);
  // Service i stands still in the middle of its share of the scroll.
  const moment = (i: number) => i / (count - 1);

  useEffect(() => {
    const el = root.current!;
    const cards = Array.from(el.querySelectorAll<HTMLElement>("article")).map((a) => ({
      text: Array.from(a.querySelectorAll<HTMLElement>(".sv-text")),
      frame: a.querySelector<HTMLElement>(".sv-frame")!,
      picture: a.querySelector<HTMLElement>("img")!,
      more: a.querySelector<HTMLElement>(".st-btn")!,
    }));
    const pieces = cards.flatMap((c) => [...c.text, c.frame, c.picture, c.more]);
    story.current = followScroll({
      root: el,
      stage: el.querySelector<HTMLElement>(".sv-stage")!,
      query: PINNED,
      paint(t) {
        const x = t * (count - 1), from = Math.min(count - 2, Math.floor(x));
        const at = from + ramp(0.22, 0.78, x - from); // rests on each service, then slides to the next
        cards.forEach((c, i) => {
          const off = i - at, o = Math.max(0, 1 - Math.abs(off) * 2.6);
          c.frame.style.visibility = Math.abs(off) < 1 ? "visible" : "hidden";
          c.picture.style.transform = `translate3d(0, ${(off * 104).toFixed(2)}%, 0)`;
          for (const n of c.text) {
            n.style.opacity = o.toFixed(3);
            n.style.transform = `translate3d(0, ${(off * 60).toFixed(1)}px, 0)`;
          }
          // Faded out rather than hidden, so the keyboard can still reach every link.
          c.more.style.opacity = o.toFixed(3);
          c.more.style.pointerEvents = o < 0.5 ? "none" : "auto";
        });
        setOn(Math.round(at));
      },
      rest: () => pieces.forEach((n) => n.removeAttribute("style")),
    });

    // Links such as #branding: the browser can't tell the services apart while they share one screen.
    const go = (behavior: ScrollBehavior) => {
      const i = servicesStory.items.findIndex((s) => `#${s.slug}` === window.location.hash);
      if (i >= 0 && story.current?.pinned()) window.scrollTo({ top: story.current.at(moment(i)), behavior });
    };
    const click = (e: MouseEvent) => {
      const link = (e.target as Element).closest?.<HTMLAnchorElement>("a[href^='#']");
      const i = servicesStory.items.findIndex((s) => `#${s.slug}` === link?.getAttribute("href"));
      if (i < 0 || !story.current?.pinned()) return;
      e.preventDefault();
      history.pushState(null, "", link!.hash);
      go("smooth");
    };
    const first = setTimeout(() => go("instant"), 60);
    document.addEventListener("click", click);
    return () => {
      clearTimeout(first);
      document.removeEventListener("click", click);
      story.current?.stop();
    };
  }, []);

  return (
    <section ref={root} aria-label="Our services" className="sv-list">
      <div className="sv-stage">
        <div aria-hidden className="sv-ticks">
          {servicesStory.items.map((s, i) => (
            <i key={s.slug} className={i === on ? "is-on" : undefined} />
          ))}
        </div>
        {servicesStory.items.map((s, i) => {
          const words = (
            <>
              <small>
                Services / {two(i + 1)} of {two(count)}
              </small>
              <strong>
                {s.title[0]} <span>{s.title[1]}</span>
              </strong>
              <em>{s.tags.join(" / ")}</em>
            </>
          );
          return (
            <article key={s.slug} id={s.slug} aria-labelledby={`${s.slug}-title`}>
              <h2 id={`${s.slug}-title`} className="sv-text">
                {words}
              </h2>
              <div className="sv-frame">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/services/${s.slug}.webp`}
                  srcSet={`/services/${s.slug}-sm.webp 800w, /services/${s.slug}.webp 1600w`}
                  sizes="(min-width: 900px) 63vw, 100vw"
                  alt=""
                  width={1600}
                  height={844}
                  loading={i ? "lazy" : "eager"}
                  decoding="async"
                />
                {/* The same words again in white, seen only where they cross the picture. */}
                <div aria-hidden className="sv-text">
                  {words}
                </div>
              </div>
              <span
                className="sv-go"
                onFocus={(e) => {
                  if (story.current?.pinned() && e.target.matches(":focus-visible")) window.scrollTo({ top: story.current.at(moment(i)), behavior: "instant" });
                }}
              >
                <ArrowButton href={`/services/${s.slug}`}>
                  Explore service<span className="sr-only">: {s.title.join(" ")}</span>
                </ArrowButton>
              </span>
            </article>
          );
        })}
      </div>
    </section>
  );
}

/** How we work: four steps, and a pawn that becomes a queen on the way. */
export function ServicesSteps() {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = root.current!;
    const steps = Array.from(el.querySelectorAll<HTMLElement>("li"));
    const story = startStory({
      root: el,
      canvas: canvas.current!,
      sticky: el.querySelector<HTMLElement>(".sv-board")!,
      load: async (c, coarse) => (await import("./chess-scene")).createChessScene(c, coarse),
      paint(t, _w, _h, scene) {
        const at = ramp(0.14, 0.32, t) + ramp(0.41, 0.59, t) + ramp(0.68, 0.86, t);
        steps.forEach((s, i) => show(s, Math.max(0, 1 - Math.abs(at - i) * 2.6), (i - at) * 60));
        if (!scene) return;
        const now = performance.now() / 1000;
        scene.render(at, at * Math.PI * 2 + Math.sin(now * 0.5) * 0.35, Math.sin(now * 0.7) * 0.05);
        const box = el.getBoundingClientRect();
        return box.top < window.innerHeight && box.bottom > 0; // sways while it is on screen
      },
    });
    return () => story.stop();
  }, []);

  return (
    <section ref={root} aria-label="How we work" className="sv-steps">
      <div className="sv-board">
        <div aria-hidden className="sv-piece">
          <canvas ref={canvas} />
        </div>
        <ol>
          {process.map((p, i) => (
            <li key={p.title}>
              <small>
                How we work / {two(i + 1)} of {two(process.length)}
              </small>
              <h2>{p.title}</h2>
              <p>{p.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function ServicesTalk() {
  return (
    <section aria-label="Contact" className="sv-talk">
      <Link href="/contact">
        Let&rsquo;s talk
        <span aria-hidden>
          <Arrow />
        </span>
      </Link>
    </section>
  );
}
