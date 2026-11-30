"use client";

import { useEffect, useRef } from "react";
import { hero } from "@/content/site";
import { Button, Eyebrow } from "./ui";
import "./hero.css";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;
const bars = [40, 55, 48, 66, 72, 94, 80];

export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    // Entrance
    root.classList.add("hx-armed");
    let raf = requestAnimationFrame(() => {
      raf = requestAnimationFrame(() => root.classList.add("hx-ready"));
    });

    // Scroll drift: cards rise at different speeds, like a slow camera move.
    const cards = Array.from(root.querySelectorAll<HTMLElement>("[data-depth]"));
    let visible = true;
    let ticking = false;
    const update = () => {
      ticking = false;
      if (reduce.matches || !visible) return;
      const progress = Math.max(0, -root.getBoundingClientRect().top);
      for (const c of cards) c.style.translate = `0 ${(-progress * Number(c.dataset.depth)).toFixed(1)}px`;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) onScroll();
    });
    io.observe(root);
    window.addEventListener("scroll", onScroll, { passive: true });
    const onReduce = () => {
      if (reduce.matches) cards.forEach((c) => (c.style.translate = ""));
      else onScroll();
    };
    reduce.addEventListener("change", onReduce);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      reduce.removeEventListener("change", onReduce);
    };
  }, []);

  return (
    <section ref={ref} id="top" className="hx-hero" aria-labelledby="hero-title">
      <div className="hx-glow" aria-hidden />
      <div className="hx-wrap">
        <div>
          <div data-in style={delay(0)}>
            <Eyebrow>{hero.eyebrow}</Eyebrow>
          </div>
          <h1 id="hero-title" className={`hx-title text-balance`}>
            {hero.title.map((line, i) => (
              <span key={line} className="hx-line" data-in style={delay(80 + i * 70)}>
                {line}
              </span>
            ))}
          </h1>
          <p data-in style={delay(240)} className="mb-10 max-w-[480px] text-lg leading-relaxed text-muted text-pretty">
            {hero.sub}
          </p>
          <div data-in style={delay(320)} className="flex flex-wrap gap-3">
            <Button href={hero.primary.href} className="max-sm:flex-1">
              {hero.primary.label}
            </Button>
            <Button href={hero.secondary.href} variant="ghost" className="max-sm:flex-1">
              {hero.secondary.label}
            </Button>
          </div>
        </div>

        {/* Example dashboard. Hidden from screen readers because it is illustration, not real data. */}
        <div className="hx-stage" aria-hidden>
          <div className="hx-tilt">
            <div className={`hx-card hx-c1`} data-in data-depth="0.06" style={delay(300)}>
              <div className="hx-k">Monthly revenue</div>
              <div className="hx-v">
                ₹48.2L<small>+18.4%</small>
              </div>
              <div className="hx-bars">
                {bars.map((h, i) => (
                  <span key={i} className={`hx-bar ${i === 5 ? "hx-on" : ""}`} style={{ height: `${h}%`, ...delay(300) }} />
                ))}
              </div>
            </div>
            <div className={`hx-card hx-c2`} data-in data-depth="0.14" style={delay(380)}>
              <div className="hx-k">Orders synced</div>
              {["Sales → Inventory", "Invoices → Accounting", "CRM → Email"].map((r) => (
                <div key={r} className="hx-row">
                  <span>{r}</span>
                  <i className="hx-dot" />
                </div>
              ))}
            </div>
            <div className={`hx-card hx-c3`} data-in data-depth="0.22" style={delay(460)}>
              <div className="hx-k">Hours saved / week</div>
              <div className="hx-v">126</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
