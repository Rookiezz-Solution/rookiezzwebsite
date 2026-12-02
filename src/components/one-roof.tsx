"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { serviceList } from "@/content/pages";
import { roofCompare } from "@/content/solutions";
import "./one-roof.css";

const short: Record<string, string> = {
  "ai-solutions": "AI & automation",
  "website-development": "Websites",
  "web-app-development": "Web apps",
  "mobile-app-development": "Mobile apps",
  "custom-software": "ERP & CRM",
  branding: "Branding",
  seo: "SEO",
  "google-meta-ads": "Google & Meta ads",
  "video-production": "Video",
};

const icon: Record<string, string> = {
  "ai-solutions": "M12 3v3M12 18v3M3 12h3M18 12h3M7 7l2 2M15 15l2 2M17 7l-2 2M9 15l-2 2M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z",
  "website-development": "M3 6h18v12H3zM3 9h18M6 7.5h.01M8 7.5h.01",
  "web-app-development": "M4 5h7v6H4zM13 5h7v4h-7zM13 11h7v8h-7zM4 13h7v6H4z",
  "mobile-app-development": "M8 3h8v18H8zM11 18h2",
  "custom-software": "M4 6h16M4 12h16M4 18h10M17 16l2 2 3-4",
  branding: "M12 3l2.5 5.5L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-.5z",
  seo: "M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM15.5 15.5 20 20",
  "google-meta-ads": "M4 10v4h3l5 4V6L7 10zM16 9a4 4 0 0 1 0 6",
  "video-production": "M3 7h12v10H3zM15 10l6-3v10l-6-3",
};

// Where each service floats when it's handled by separate vendors (x, y in % of the stage, and a tilt).
const scattered = [
  [-30, -36, -8],
  [32, -38, 6],
  [38, -8, -5],
  [36, 38, 9],
  [4, 44, -4],
  [-30, 34, 7],
  [-38, 0, -9],
  [-4, -45, 4],
  [20, 22, -6],
];

/**
 * "All under one roof": nine services start scattered, like separate vendors, then click into one
 * ring around Rookiezz as the section scrolls into view. The switch lets visitors flip between the two.
 * Hover or focus a service to read what it covers; every service links to its page.
 */
export function OneRoof() {
  const stage = useRef<HTMLDivElement>(null);
  const [together, setTogether] = useState(true);
  const [hover, setHover] = useState<number | null>(null);
  const touched = useRef(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = stage.current;
    if (!el || !("IntersectionObserver" in window)) return;
    // Start apart only if the section is still below the fold, then come together on arrival.
    if (el.getBoundingClientRect().top < window.innerHeight * 0.6) return;
    const apart = requestAnimationFrame(() => setTogether(false));
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !touched.current) {
          setTimeout(() => !touched.current && setTogether(true), 450);
          io.disconnect();
        }
      },
      { threshold: 0.55 },
    );
    io.observe(el);
    return () => {
      cancelAnimationFrame(apart);
      io.disconnect();
    };
  }, []);

  const flip = (v: boolean) => {
    touched.current = true;
    setTogether(v);
  };
  const n = serviceList.length;
  const focus = hover !== null ? serviceList[hover] : null;

  return (
    <section id="services" aria-labelledby="roof-title" className="relative overflow-hidden py-[clamp(56px,6.5vw,96px)]">
      <div className="mx-auto grid max-w-[1280px] items-center gap-12 px-6 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <p data-reveal className="text-sm font-medium text-brand-soft">
            All under one roof
          </p>
          <h2 id="roof-title" data-reveal className="mt-3 font-display text-[clamp(34px,4.6vw,56px)] font-medium leading-[1.05] tracking-[-0.03em] text-balance">
            Every service your business needs. One team.
          </h2>
          <p data-reveal className="mt-5 max-w-lg text-lg leading-relaxed text-muted">
            {together ? roofCompare.together : roofCompare.apartNote}
          </p>

          <div data-reveal role="radiogroup" aria-label="Compare" className="mt-8 inline-flex rounded-full border border-hair bg-tint p-1 text-sm">
            {[
              { v: false, label: "Separate vendors" },
              { v: true, label: "With Rookiezz" },
            ].map((o) => (
              <button
                key={o.label}
                type="button"
                role="radio"
                aria-checked={together === o.v}
                onClick={() => flip(o.v)}
                className={`rounded-full px-4 py-2 transition-[background,color] duration-200 ${
                  together === o.v ? (o.v ? "bg-brand text-[#12081a]" : "bg-card text-ink shadow-sm") : "text-muted hover:text-ink"
                }`}
              >
                {o.label}
              </button>
            ))}
          </div>

          <ul className="mt-8 grid gap-2 text-[15px]" aria-label={together ? "What you get with one team" : "Who you'd be managing"}>
            {(together
              ? ["One project manager who knows your whole business", "Website, software, apps and ads that share the same data", "One contract, one invoice, one support number"]
              : roofCompare.apart
            ).map((t) => (
              <li key={t} className="pane-in flex items-center gap-3 text-muted">
                <span aria-hidden className={`size-1.5 shrink-0 rounded-full ${together ? "bg-brand-soft shadow-[0_0_8px_#c99ae0]" : "bg-hair-strong"}`} />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div ref={stage} className={`rf-stage ${together ? "is-together" : "is-apart"}`}>
          <svg aria-hidden viewBox="-50 -50 100 100" className="rf-lines">
            <circle r="39" className="rf-ring" />
            {serviceList.map((s, i) => {
              const a = (i / n) * Math.PI * 2 - Math.PI / 2;
              return <line key={s.slug} x1="0" y1="0" x2={(Math.cos(a) * 39).toFixed(2)} y2={(Math.sin(a) * 39).toFixed(2)} className={hover === i ? "on" : ""} />;
            })}
          </svg>

          <div className="rf-core" aria-live="polite">
            {focus ? (
              <>
                <span className="rf-core-title">{focus.title}</span>
                <span className="rf-core-body">{focus.intro.split(". ")[0]}.</span>
              </>
            ) : together ? (
              <>
                <span className="rf-core-kicker">Rookiezz</span>
                <span className="rf-core-title">9 services, one team</span>
                <span className="rf-core-body">Pick one to see what it covers.</span>
              </>
            ) : (
              <>
                <span className="rf-core-kicker">You</span>
                <span className="rf-core-title">Stuck in the middle</span>
                <span className="rf-core-body">Chasing five vendors who don&rsquo;t talk to each other.</span>
              </>
            )}
          </div>

          <ul className="rf-nodes">
            {serviceList.map((s, i) => {
              const a = (i / n) * Math.PI * 2 - Math.PI / 2;
              const [sx, sy, sr] = scattered[i % scattered.length];
              return (
                <li
                  key={s.slug}
                  className="rf-node"
                  style={
                    {
                      "--tx": `${(Math.cos(a) * 39).toFixed(2)}`,
                      "--ty": `${(Math.sin(a) * 39).toFixed(2)}`,
                      "--sx": sx,
                      "--sy": sy,
                      "--sr": `${sr}deg`,
                      "--i": i,
                    } as React.CSSProperties
                  }
                >
                  <Link
                    href={`/services/${s.slug}`}
                    onPointerEnter={() => setHover(i)}
                    onPointerLeave={() => setHover(null)}
                    onFocus={() => setHover(i)}
                    onBlur={() => setHover(null)}
                    className="rf-chip"
                  >
                    <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                      <path d={icon[s.slug]} />
                    </svg>
                    <span>{short[s.slug] ?? s.title}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
