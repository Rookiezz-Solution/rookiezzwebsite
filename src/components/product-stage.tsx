"use client";

import { useEffect, useRef, useState } from "react";
import { homeProducts } from "@/content/products";
import { followScroll, ramp } from "./scroll-story";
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

/* Drawn pictures of the two apps. The names and numbers on them are made up. */

function Head({ icon, name, today }: { icon: string; name: string; today: string }) {
  return (
    <div className="ps-head">
      <i>{icon}</i>
      {name}
      <small>{today}</small>
    </div>
  );
}

function Totals({ items }: { items: [string, string][] }) {
  return (
    <div className="ps-totals">
      {items.map(([label, value]) => (
        <div key={label}>
          {label}
          <b>{value}</b>
        </div>
      ))}
    </div>
  );
}

function ClinicScreen() {
  const queue = [
    ["T-07", "Priya S.", "Fever, 3 days", "With doctor"],
    ["T-08", "Arun K.", "BP review", "Waiting"],
    ["T-09", "Meena R.", "Sugar follow-up", "Waiting"],
    ["T-10", "Walk-in", "New patient", "Checked in"],
  ];
  return (
    <div className="ps-screen">
      <Head icon="+" name="Clinic Management" today="Today · 14 booked" />
      <Totals items={[["Waiting", "3"], ["Seen", "9"], ["Collected", "₹6,450"]]} />
      {queue.map(([token, name, reason, state]) => (
        <div key={token} className="ps-row">
          <i>{token}</i>
          <span>
            {name}
            <small>{reason}</small>
          </span>
          <u>{state}</u>
        </div>
      ))}
    </div>
  );
}

function RetailScreen() {
  const week = [46, 62, 54, 78, 70, 100, 84];
  const low = [["Silk saree", "2 left"], ["Cotton kurti, M", "4 left"], ["Blouse piece", "5 left"], ["Dupatta", "3 left"]];
  return (
    <div className="ps-screen">
      <Head icon="₹" name="Retail ERP" today="Today · 38 bills" />
      <Totals items={[["Sales", "₹48,200"], ["Profit", "₹12,900"], ["Low stock", "6 items"]]} />
      <div className="ps-panels">
        <div>
          Sales this week
          <div className="ps-bars">
            {week.map((h, i) => (
              <i key={i} style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
        <div>
          Reorder next
          {low.map(([item, left]) => (
            <p key={item}>
              {item} <b>{left}</b>
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
