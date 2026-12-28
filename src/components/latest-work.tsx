"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { caseStudyDetails } from "@/content/pages";
import { caseStudies, latestWork } from "@/content/site";
import { LooseBall } from "./glass-ball";
import { followScroll } from "./scroll-story";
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
    let travel = 0, leave = 0;
    const swipe = () => {
      if (!story.pinned()) bar.style.transform = `scaleX(${0.08 + 0.92 * (row.scrollLeft / Math.max(1, row.scrollWidth - row.clientWidth))})`;
    };
    const story = followScroll({
      root: el,
      stage: pin,
      query: PINNED,
      measure() {
        row.scrollLeft = 0;
        travel = row.scrollWidth - pin.clientWidth;
        leave = note.offsetLeft - pin.clientWidth * 0.77;
      },
      paint(t) {
        const x = t * travel;
        row.style.transform = `translate3d(${-x}px, 0, 0)`;
        head.style.transform = `translate3d(${-Math.max(0, x - leave)}px, 0, 0)`; // makes way for the closing line
        bar.style.transform = `scaleX(${0.08 + 0.92 * t})`;
      },
      rest() {
        for (const n of [row, head]) n.style.transform = "";
        swipe();
      },
    });
    // Tabbing to a card that is off to the side scrolls the page to where it shows.
    const reveal = (e: FocusEvent) => {
      const card = (e.target as HTMLElement).closest<HTMLElement>(".cs-row li");
      if (!story.pinned() || !card || !(e.target as HTMLElement).matches(":focus-visible")) return;
      const x = Math.min(travel, Math.max(0, card.offsetLeft - (pin.clientWidth - card.offsetWidth) / 2));
      window.scrollTo({ top: story.at(x / travel), behavior: "instant" });
    };
    row.addEventListener("scroll", swipe, { passive: true });
    el.addEventListener("focusin", reveal);
    return () => {
      story.stop();
      row.removeEventListener("scroll", swipe);
      el.removeEventListener("focusin", reveal);
    };
  }, []);

  return (
    <section ref={root} id="case-studies" aria-labelledby="cases-title" className="cs" style={{ "--n": cards.length } as React.CSSProperties}>
      <div className="cs-pin">
        <LooseBall className="cs-ball" blue />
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
