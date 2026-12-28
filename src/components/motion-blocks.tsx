"use client";

import { useEffect, useRef } from "react";

/**
 * Instrument-style statement: a big paragraph whose words light up one after another as it scrolls
 * through the middle of the screen. Reads fine without JS (all words full strength).
 */
export function LitStatement({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the top of the paragraph reaches 85% down the screen, 1 when its bottom passes 45%.
      const p = (vh * 0.85 - r.top) / (r.height + vh * 0.4);
      el.style.setProperty("--p", Math.min(1, Math.max(0, p)).toFixed(3));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <p ref={ref} className={`lit ${className}`} style={{ "--n": words.length } as React.CSSProperties}>
      {words.map((w, i) => (
        <span key={i}>
          <span className="lw" style={{ "--i": i } as React.CSSProperties}>
            {w}
          </span>{" "}
        </span>
      ))}
    </p>
  );
}

/**
 * Clay's studio-photo strip: staggered pictures drifting slowly sideways, forever.
 * The list is drawn twice so the loop is seamless; the copy is hidden from screen readers.
 */
export function PhotoStrip({ photos }: { photos: { src: string; alt: string }[] }) {
  const sizes = [
    "w-[clamp(240px,28vw,420px)] aspect-square mt-0",
    "w-[clamp(240px,30vw,440px)] aspect-[5/4] mt-[clamp(32px,4vw,64px)]",
    "w-[clamp(220px,26vw,380px)] aspect-[4/5] mt-[clamp(12px,1.5vw,24px)]",
    "w-[clamp(240px,29vw,430px)] aspect-[4/3] mt-[clamp(48px,6vw,96px)]",
  ];
  const row = (copy: boolean) =>
    photos.map((p, i) => (
      <li key={`${copy}-${i}`} aria-hidden={copy || undefined} className={`shrink-0 pr-[clamp(24px,4vw,72px)]`}>
        <div className={`overflow-hidden rounded-[6px] ${sizes[i % sizes.length]}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.src} alt={copy ? "" : p.alt} loading="lazy" className="size-full object-cover object-left-top" />
        </div>
      </li>
    ));
  return (
    <div className="photo-strip">
      <ul className="photo-track items-start">
        {row(false)}
        {row(true)}
      </ul>
    </div>
  );
}
