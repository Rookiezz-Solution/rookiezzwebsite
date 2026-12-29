"use client";

import { useEffect, useRef, useState } from "react";
import { homeProducts } from "@/content/products";
import { GlassBall } from "./glass-ball";
import { followScroll, ramp } from "./scroll-story";
import { ClinicScreen, RetailScreen } from "./product-screens";
import { ArrowButton } from "./story-parts";
import "./product-stage.css";

/** Must match the media query in product-stage.css. */
const PINNED = "(min-width: 900px) and (min-height: 560px) and (prefers-reduced-motion: no-preference)";

/**
 * Home page: our own products, on a tablet above a glowing planet. On larger screens the section sticks and
 * scrolling turns the tablet from one product to the next. Elsewhere the two buttons turn it.
 */
export function ProductStage() {
  const root = useRef<HTMLElement>(null);
  const story = useRef<ReturnType<typeof followScroll>>(null);
  const [on, setOn] = useState(0);

  useEffect(() => {
    const el = root.current!;
    story.current = followScroll({
      root: el,
      stage: el.querySelector<HTMLElement>(".ps-stage")!,
      query: PINNED,
      paint(t) {
        const turn = ramp(0.25, 0.75, t);
        el.style.setProperty("--turn", turn.toFixed(4));
        setOn(turn < 0.5 ? 0 : 1);
      },
      rest: () => el.style.removeProperty("--turn"),
    });
    return () => story.current?.stop();
  }, []);

  const pick = (i: number) => {
    if (story.current?.pinned()) window.scrollTo({ top: story.current.at(i) });
    else setOn(i);
  };

  return (
    <section ref={root} aria-labelledby="products-title" className="ps" data-on={on}>
      <div className="ps-stage">
        <div aria-hidden className="ps-glow" />
        <div aria-hidden className="ps-orb" />
        <div className="ps-copy">
          <GlassBall size={210} corner="tr" out={[72, 80]} radius={32} />
          <GlassBall size={130} corner="bl" out={[46, 50]} radius={32} blue />
          <h2 id="products-title">
            {homeProducts.label}{" "}
            <span aria-hidden>
              / 0{on + 1} of 0{homeProducts.items.length}
            </span>
          </h2>
          <div className="ps-items">
            {homeProducts.items.map((p, i) => (
              <article key={p.name} inert={i !== on} aria-label={p.name}>
                <h3>
                  {p.title[0]} <span>{p.title[1]}</span>
                </h3>
                <p>{p.body}</p>
                <div className="ps-act">
                  <ArrowButton href={p.href}>See {p.name}</ArrowButton>
                  <a href={p.app.href} target="_blank" rel="noopener">
                    {p.app.label}
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
        <div aria-hidden className="ps-tablet">
          <div>
            <ClinicScreen />
            <RetailScreen />
          </div>
        </div>
        <div role="group" aria-label="Choose a product" className="ps-tabs">
          {homeProducts.items.map((p, i) => (
            <button key={p.name} type="button" aria-pressed={i === on} onClick={() => pick(i)}>
              {p.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
