"use client";

import { useEffect, useRef } from "react";
import { googleReviews, hero } from "@/content/site";
import { Pawn3D } from "./pawn-3d";
import { Button, Eyebrow } from "./ui";
import "./hero.css";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

/**
 * Home hero: centred headline, then a "control room" of glass cards floating around the 3D pawn.
 * Cards drift with the cursor at different depths. The cards are illustration, so they are hidden
 * from screen readers; the pawn has its own label.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    root.classList.add("hx-armed");
    let raf = requestAnimationFrame(() => {
      raf = requestAnimationFrame(() => root.classList.add("hx-ready"));
    });

    const cards = Array.from(root.querySelectorAll<HTMLElement>("[data-depth]"));
    let tx = 0, ty = 0, cx = 0, cy = 0, loop = 0;
    const step = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      for (const c of cards) {
        const d = Number(c.dataset.depth);
        c.style.translate = `${(cx * d).toFixed(2)}px ${(cy * d).toFixed(2)}px`;
      }
      loop = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.1 ? requestAnimationFrame(step) : 0;
    };
    const onMove = (e: PointerEvent) => {
      // Spotlight on whichever glass card is under the cursor.
      const card = (e.target as HTMLElement).closest<HTMLElement>(".glass-spot");
      if (card) {
        const b = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - b.left}px`);
        card.style.setProperty("--my", `${e.clientY - b.top}px`);
      }
      if (reduce.matches || e.pointerType !== "mouse") return;
      tx = (e.clientX / window.innerWidth - 0.5) * -2;
      ty = (e.clientY / window.innerHeight - 0.5) * -2;
      if (!loop) loop = requestAnimationFrame(step);
    };
    root.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(loop);
      root.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <section ref={ref} id="top" className="hx-hero" aria-labelledby="hero-title">
      <div className="hx-copy">
        <div data-in style={delay(0)}>
          <Eyebrow>{hero.eyebrow}</Eyebrow>
        </div>
        <h1 id="hero-title" className="hx-title">
          {hero.title.map((line, i) => (
            <span key={line} className="hx-line" data-in style={delay(80 + i * 80)}>
              {line}
            </span>
          ))}
        </h1>
        <p data-in style={delay(260)} className="hx-sub">
          {hero.sub}
        </p>
        <div data-in style={delay(340)} className="hx-cta">
          <Button href={hero.primary.href}>{hero.primary.label}</Button>
          <Button href={hero.secondary.href} variant="ghost">
            {hero.secondary.label}
          </Button>
        </div>
      </div>

      <div className="hx-room">
        {/* Left wing */}
        <div className="hx-col hx-left" aria-hidden>
          <div className="hx-row">
            <div className="glass glass-spot hx-card hx-score" data-in data-depth="10" style={delay(420)}>
              <b>98</b>
              <span>Speed score</span>
              <div className="hx-stack">
                {Array.from({ length: 9 }, (_, i) => (
                  <i key={i} />
                ))}
              </div>
            </div>
            <div className="glass glass-spot hx-card hx-flow" data-in data-depth="16" style={delay(460)}>
              <h3>Website launch</h3>
              <div className="hx-flow-grid">
                <ul>
                  {["Design", "Build", "Test", "Go live"].map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                <span className="hx-pill">Live</span>
              </div>
            </div>
          </div>
          <div className="hx-tile hx-t1" data-in data-depth="26" style={delay(520)}>
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M7 18a5 5 0 0 1-.6-9.96A6 6 0 0 1 17.8 9 4.5 4.5 0 0 1 17.5 18H7Z" />
            </svg>
          </div>
          <div className="hx-row">
            <div className="glass glass-spot hx-card hx-track" data-in data-depth="12" style={delay(560)}>
              <h3>Project tracker</h3>
              {[
                ["Overdue", 3],
                ["In progress", 14],
                ["Done", 83],
              ].map(([k, v]) => (
                <div key={k} className="hx-bar">
                  <span>{k}</span>
                  <span>{v}%</span>
                  <i style={{ width: `${v}%` }} />
                </div>
              ))}
            </div>
            <div className="glass glass-spot hx-card hx-dial" data-in data-depth="20" style={delay(600)}>
              <svg viewBox="0 0 100 100">
                {Array.from({ length: 48 }, (_, i) => (
                  <line
                    key={i}
                    x1="50"
                    y1="6"
                    x2="50"
                    y2={i % 4 === 0 ? 15 : 12}
                    transform={`rotate(${i * 7.5} 50 50)`}
                    stroke={i < 47 ? "#c99ae0" : "#3a3150"}
                    strokeOpacity={i < 47 ? 0.35 + (i / 48) * 0.65 : 1}
                  />
                ))}
              </svg>
              <b>{googleReviews.rating.toFixed(1)}</b>
              <span>Google rating</span>
            </div>
          </div>
        </div>

        {/* Centre: the pawn */}
        <div className="glass hx-card hx-centre" data-in data-depth="6" style={delay(380)}>
          <h3 aria-hidden>Software built around your business</h3>
          <Pawn3D className="hx-pawn" />
          <p className="hx-drag" aria-hidden>
            Drag to spin
          </p>
        </div>

        {/* Right wing */}
        <div className="hx-col hx-right" aria-hidden>
          <div className="hx-row">
            <div className="hx-tile hx-t2" data-in data-depth="24" style={delay(500)}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="12" cy="12" r="9" />
                <path d="M3 12h18M12 3c2.8 3 2.8 15 0 18M12 3c-2.8 3-2.8 15 0 18" />
              </svg>
            </div>
            <div className="glass glass-spot hx-card hx-chart" data-in data-depth="14" style={delay(540)}>
              <span className="hx-pill sm">+38% leads</span>
              <svg viewBox="0 0 160 80" preserveAspectRatio="none">
                <path d="M0 72 C20 70 30 58 50 60 S80 40 100 44 S130 18 160 8" fill="none" stroke="#c99ae0" strokeWidth="2" />
                <path d="M0 72 C20 70 30 58 50 60 S80 40 100 44 S130 18 160 8 V80 H0Z" fill="url(#hxg)" />
                <defs>
                  <linearGradient id="hxg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#a870b8" stopOpacity=".4" />
                    <stop offset="1" stopColor="#a870b8" stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
          <div className="glass glass-spot hx-card hx-secure" data-in data-depth="10" style={delay(580)}>
            <h3>Secure by default</h3>
            <svg viewBox="0 0 64 72" className="hx-shield">
              <path d="M32 3 6 13v18c0 18 11 31 26 38 15-7 26-20 26-38V13L32 3Z" fill="url(#hxs)" stroke="rgb(255 255 255 / .15)" />
              <path d="m21 36 8 8 15-16" fill="none" stroke="#c99ae0" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
              <defs>
                <linearGradient id="hxs" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#3a2a55" />
                  <stop offset="1" stopColor="#1a1428" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <div className="hx-row">
            <div className="hx-tile hx-t3" data-in data-depth="28" style={delay(620)}>
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M6 2h8l6 6v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm7 1.5V9h5.5M9.5 13 7.5 15l2 2m5-4 2 2-2 2" stroke="#2a1740" strokeWidth="1.4" fill="currentColor" />
              </svg>
            </div>
            <div className="glass glass-spot hx-card hx-feed" data-in data-depth="16" style={delay(660)}>
              {[
                ["New WhatsApp lead", "just now"],
                ["Invoice paid", "2 min ago"],
                ["Stock synced", "5 min ago"],
              ].map(([k, v]) => (
                <div key={k}>
                  <i />
                  <span>
                    {k}
                    <small>{v}</small>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
