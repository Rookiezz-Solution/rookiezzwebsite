"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { caseStudyDetails } from "@/content/pages";
import { caseStudies, latestWork } from "@/content/site";
import { ArrowButton } from "./story-parts";
import "./latest-work.css";

const cards = latestWork.items.map((item) => {
  const study = caseStudies.find((c) => c.client === item.client)!;
  const slug = caseStudyDetails.find((c) => c.client === item.client)!.slug;
  return { ...item, study, href: `/work/${slug}` };
});

/** Must match the media query in latest-work.css. */
const PINNED = "(min-width: 900px) and (min-height: 560px) and (hover: hover) and (prefers-reduced-motion: no-preference)";

/**
 * Home page: the case studies as one long row. On a computer the section sticks to the screen and scrolling
 * moves the row sideways. On touch screens, and with reduced motion, it is a plain row to swipe.
 */
export function LatestWork() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current!;
    const [pin, head, row, note, bar] = [".cs-pin", ".cs-top", ".cs-row", ".cs-note", ".cs-bar i"].map((s) => el.querySelector<HTMLElement>(s)!);
    const mq = window.matchMedia(PINNED);
    // Measured on resize, never while scrolling.
    let top = 0, span = 0, travel = 0, leave = 0;
    let raf = 0, near = false, then = 0, t = NaN;

    const paint = () => {
      const x = t * travel;
      row.style.transform = `translate3d(${-x}px, 0, 0)`;
      head.style.transform = `translate3d(${-Math.max(0, x - leave)}px, 0, 0)`; // makes way for the closing line
      bar.style.transform = `scaleX(${0.08 + 0.92 * t})`;
    };
    const frame = () => {
      raf = 0;
      const now = performance.now(), step = Math.min(60, now - then);
      then = now;
      const goal = span > 0 ? Math.min(1, Math.max(0, (window.scrollY - top) / span)) : 0;
      // A little glide, so a mouse wheel's steps don't show.
      t = Number.isNaN(t) || Math.abs(goal - t) < 0.0002 ? goal : t + (goal - t) * (1 - Math.exp(-step / 75));
      paint();
      if (t !== goal && near) raf = requestAnimationFrame(frame);
    };
    const kick = () => {
      if (!raf && near && mq.matches) raf = requestAnimationFrame(frame);
    };
    const swipe = () => {
      if (!mq.matches) bar.style.transform = `scaleX(${0.08 + 0.92 * (row.scrollLeft / Math.max(1, row.scrollWidth - row.clientWidth))})`;
    };
    const measure = () => {
      if (mq.matches) {
        row.scrollLeft = 0;
        top = el.getBoundingClientRect().top + window.scrollY;
        span = el.offsetHeight - pin.offsetHeight;
        travel = row.scrollWidth - pin.clientWidth;
        leave = note.offsetLeft - pin.clientWidth * 0.77;
        t = NaN;
        kick();
      } else {
        cancelAnimationFrame(raf);
        raf = 0;
        for (const n of [row, head]) n.style.transform = "";
        swipe();
      }
    };
    // Tabbing to a card that is off to the side scrolls the page to where it shows.
    const reveal = (e: FocusEvent) => {
      const card = (e.target as HTMLElement).closest<HTMLElement>(".cs-row li");
      if (!mq.matches || !card || !(e.target as HTMLElement).matches(":focus-visible")) return;
      const x = Math.min(travel, Math.max(0, card.offsetLeft - (pin.clientWidth - card.offsetWidth) / 2));
      window.scrollTo({ top: top + (x / travel) * span, behavior: "instant" });
    };

    const io = new IntersectionObserver(
      ([e]) => {
        near = e.isIntersecting;
        kick();
      },
      { rootMargin: "50% 0px" },
    );
    io.observe(el);
    const ro = new ResizeObserver(measure);
    ro.observe(pin);
    ro.observe(document.body); // something above may have changed height
    mq.addEventListener("change", measure);
    window.addEventListener("scroll", kick, { passive: true });
    row.addEventListener("scroll", swipe, { passive: true });
    el.addEventListener("focusin", reveal);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      mq.removeEventListener("change", measure);
      window.removeEventListener("scroll", kick);
      row.removeEventListener("scroll", swipe);
      el.removeEventListener("focusin", reveal);
    };
  }, []);

  return (
    <section ref={root} id="case-studies" aria-labelledby="cases-title" className="cs" style={{ "--n": cards.length } as React.CSSProperties}>
      <div className="cs-pin">
        <div className="cs-top">
          <h2 id="cases-title">
            {latestWork.title}
            <sup aria-label={`, ${cards.length} projects`}>{String(cards.length).padStart(2, "0")}</sup>
          </h2>
          <ArrowButton href={latestWork.link.href}>{latestWork.link.label}</ArrowButton>
        </div>
        <ul className="cs-row">
          {cards.map(({ client, name, img, focus, study, href }) => (
            <li key={client}>
              <Link href={href} className="cs-card" aria-label={`${name ?? client}, ${study.type}: ${study.metric} ${study.metricLabel}`}>
                <span className="cs-pic">
                  {img ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={img} alt="" loading="lazy" style={{ objectPosition: focus }} />
                  ) : (
                    <span aria-hidden className="cs-logo" style={{ "--logo": `url(${study.logo})` } as React.CSSProperties} />
                  )}
                  <span aria-hidden className="cs-view">
                    View case study
                  </span>
                </span>
                <span className="cs-text">
                  <span>
                    <strong>{name ?? client}</strong>
                    <b>{study.metric}</b>
                  </span>
                  <span>
                    <small>{study.type}</small>
                    <small>{study.metricLabel}</small>
                  </span>
                </span>
              </Link>
            </li>
          ))}
          <li className="cs-note">
            <p>{latestWork.note.map((part, i) => (i % 2 ? <em key={part}>{part}</em> : part))}</p>
          </li>
        </ul>
        <div aria-hidden className="cs-bar">
          <i />
        </div>
      </div>
    </section>
  );
}
