"use client";

import { useEffect, useRef } from "react";
import { websites, websitesLaunched } from "@/content/site";
import { siteShot, siteThumb } from "@/content/solutions";
import { GlassBall } from "./glass-ball";
import { followScroll } from "./scroll-story";
import { ArrowButton } from "./story-parts";
import "./card-tunnel.css";

/** Must match the media query in card-tunnel.css. */
const MOVING = "(prefers-reduced-motion: no-preference)";

/*
 * The flight, in the units of a 1440 x 900 screen (390 x 844 on upright screens). measure() scales it to the real one.
 * Each spot is where a website passes: x and y from the centre, and how far it turns towards you. They keep clear of the headline.
 */
const WIDE = [[-1080, -330, 30], [1020, 330, -30], [-960, 390, 30], [1080, -390, -30], [-330, -720, 10], [1200, 20, -32], [-1200, 20, 32], [370, 730, -10]];
const TALL = [[-150, -600, 12], [170, 580, -12], [-180, 640, 12], [160, -660, -12]];
const GAP = 300; // depth between two websites
const FAR = 1500; // where they appear
const NEAR = 430; // where they have passed you
const START = 300;
const LAST = (websites.length - 1) * GAP + 200; // the last one is leaving the screen

const clamp = (v: number) => Math.min(1, Math.max(0, v));

/**
 * The websites we built fly past the headline as you scroll. Every one is a real link, in reading order;
 * focusing it with the keyboard brings it up close. With reduced motion it's a plain grid.
 */
export function CardTunnel({ more = { label: "See all our work", href: "/work" } }: { more?: { label: string; href: string } }) {
  const root = useRef<HTMLElement>(null);
  const story = useRef<ReturnType<typeof followScroll>>(null);

  useEffect(() => {
    const el = root.current!;
    const stage = el.querySelector<HTMLElement>(".tw-stage")!;
    const cards = Array.from(el.querySelectorAll<HTMLElement>(".tw-cards li"));
    const rays = Array.from(el.querySelectorAll<SVGElement>(".tw-rays"));
    let k = 1, spots = WIDE;

    story.current = followScroll({
      root: el,
      stage,
      query: MOVING,
      measure() {
        const w = stage.clientWidth, h = stage.clientHeight, tall = h > w;
        spots = tall ? TALL : WIDE;
        k = tall ? Math.min(w / 390, h / 760) : Math.min(w / 1440, h / 760);
        el.classList.toggle("is-tall", tall);
        el.style.setProperty("--k", k.toFixed(4));
      },
      paint(t) {
        const cam = START + t * (LAST - START);
        cards.forEach((c, i) => {
          const z = cam - i * GAP - 100;
          const o = clamp((z + FAR) / 380) * clamp((NEAR - z) / 160) * clamp((1 - t) / 0.05);
          // Faded out rather than hidden, so the keyboard can still reach every link.
          c.style.opacity = o.toFixed(3);
          c.style.pointerEvents = o < 0.3 ? "none" : "auto";
          if (!o) return;
          const [x, y, turn] = spots[i % spots.length];
          c.style.transform = `translate3d(${(x * k).toFixed(1)}px, ${(y * k).toFixed(1)}px, ${(z * k).toFixed(1)}px) rotateY(${turn}deg)`;
        });
        // Two sets of light streaks rush outwards in turn.
        rays.forEach((r, i) => {
          const f = (cam / 1700 + i / 2) % 1;
          r.style.transform = `scale(${(0.7 + f * 1.1).toFixed(3)})`;
          r.style.opacity = Math.sin(f * Math.PI).toFixed(3);
        });
        el.classList.toggle("is-end", t > 0.93);
      },
      rest() {
        cards.forEach((c) => c.removeAttribute("style"));
        rays.forEach((r) => r.removeAttribute("style"));
      },
    });
    return () => story.current?.stop();
  }, []);

  // Keyboard users: bring the focused website up close. A click has already got it in front of them.
  const focus = (e: React.FocusEvent<HTMLElement>, i: number) => {
    if (!story.current?.pinned() || !e.currentTarget.matches(":focus-visible")) return;
    window.scrollTo({ top: story.current.at(clamp((i * GAP - 250 - START) / (LAST - START))), behavior: "instant" });
  };

  return (
    <section ref={root} aria-labelledby="websites-title" className="tw">
      <div className="tw-stage">
        <div aria-hidden className="tw-glow" />
        <Rays seed={7} />
        <Rays seed={23} />
        <div className="tw-head">
          <GlassBall size={280} corner="tl" out={[62, 74]} radius={40} />
          <GlassBall size={200} corner="br" out={[70, 60]} radius={40} blue />
          <p className="tw-eye">Websites we&rsquo;ve launched</p>
          <h2 id="websites-title">
            {websitesLaunched} websites <span>launched.</span>
          </h2>
          <p className="tw-hint">Scroll through a few.</p>
        </div>
        <ul className="tw-cards">
          {websites.map((s, i) => (
            <li key={s.name} style={{ zIndex: websites.length - i }}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" onFocus={(e) => focus(e, i)}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={siteThumb(s.name)}
                  srcSet={`${siteThumb(s.name)} 600w, ${siteShot(s.name)} 1100w`}
                  sizes="(min-width: 900px) 620px, 200px"
                  alt=""
                  width={1100}
                  height={688}
                  loading="lazy"
                  decoding="async"
                />
                <span>
                  {s.name}
                  <span className="sr-only"> (opens in a new tab)</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <div
          className="tw-more"
          onFocus={(e) => {
            if (story.current?.pinned() && e.target.matches(":focus-visible")) window.scrollTo({ top: story.current.at(1), behavior: "instant" });
          }}
        >
          <ArrowButton href={more.href}>{more.label}</ArrowButton>
        </div>
      </div>
    </section>
  );
}

/** Light streaks pointing away from the centre. The same seed always draws the same set. */
function Rays({ seed }: { seed: number }) {
  let state = seed * 16807;
  const next = () => (state = (state * 16807) % 2147483647) / 2147483647;
  const paths = ["", "", ""];
  for (let i = 0; i < 84; i++) {
    const angle = next() * Math.PI * 2, from = 170 + next() * 480, to = from * (1.04 + next() * 0.07);
    const point = (r: number) => `${(500 + Math.cos(angle) * r).toFixed(1)} ${(500 + Math.sin(angle) * r).toFixed(1)}`;
    paths[i % 3] += `M${point(from)}L${point(to)}`;
  }
  return (
    <svg aria-hidden className="tw-rays" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" strokeLinecap="round">
      {paths.map((d, i) => (
        <path key={i} d={d} strokeWidth={0.7 + i * 0.4} opacity={0.25 + i * 0.2} />
      ))}
    </svg>
  );
}
