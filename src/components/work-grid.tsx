"use client";

import Link from "next/link";
import { useState } from "react";

export type WorkItem = {
  client: string;
  category: string;
  type: string;
  metric: string;
  metricLabel: string;
  slug: string;
  img?: { src: string; alt: string };
  /** White mask in public/clients/logos, tinted with the card's text colour. */
  logo?: string;
  tint: string;
};

const lightTints = new Set(["#c79fdc", "#efe4f8"]);

/**
 * Instrument-style "Recent work": a row of filter pills, then big rounded cards with a title and a #tag.
 * Hovering one card fades the others back; changing the filter lets the cards rise in again one by one.
 */
export function WorkGrid({ items, limit, cols = 4 }: { items: WorkItem[]; limit?: number; cols?: 3 | 4 }) {
  const cats = ["All", ...Array.from(new Set(items.map((i) => i.category)))];
  const [cat, setCat] = useState("All");
  const shown = items.filter((i) => cat === "All" || i.category === cat).slice(0, limit ?? items.length);

  return (
    <div>
      <div role="group" aria-label="Filter case studies" className="flex flex-wrap items-center gap-2">
        {cats.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={cat === c}
            onClick={() => setCat(c)}
            className="pill-btn"
          >
            {c}
          </button>
        ))}
      </div>

      <ul key={cat} className={`work-row mt-8 grid gap-x-3 gap-y-10 sm:grid-cols-2 ${cols === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
        {shown.map((c, i) => {
          const light = lightTints.has(c.tint);
          return (
            <li key={c.slug} className="work-pop" style={{ "--i": i } as React.CSSProperties}>
              <Link href={`/work/${c.slug}`} className="work-card group block">
                <div data-img className="work-media relative aspect-square overflow-hidden rounded-[20px]">
                  {c.img ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={c.img.src} alt="" loading="lazy" className="size-full object-cover object-left-top" />
                  ) : (
                    <div
                      className="work-fill flex size-full flex-col justify-between p-[clamp(20px,2.2vw,32px)]"
                      style={{ background: c.tint, color: light ? "#1b1430" : "#f3f1f8" }}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <p className="max-w-[16ch] font-display text-[clamp(18px,1.6vw,22px)] font-medium leading-tight tracking-[-0.02em]">
                          {c.type}
                        </p>
                        {c.logo && (
                          <span
                            aria-hidden
                            className="work-logo client-logo"
                            style={{ "--logo": `url(${c.logo})` } as React.CSSProperties}
                          />
                        )}
                      </div>
                      <p>
                        <span className="block font-display text-[clamp(48px,5vw,76px)] font-medium leading-none tracking-[-0.05em] tabular-nums">
                          {c.metric}
                        </span>
                        <span className="mt-2 block opacity-75">{c.metricLabel}</span>
                      </p>
                    </div>
                  )}
                  <span aria-hidden className="work-cursor rounded-full">
                    View case study
                  </span>
                </div>
                <h3 className="mt-5 font-display text-[clamp(20px,1.8vw,26px)] font-medium tracking-[-0.02em]">{c.client}</h3>
                <p className="mt-2 text-[13px] uppercase tracking-[0.14em] text-muted">
                  #{c.category.toLowerCase()}
                  <span className="sr-only">. {c.metric} {c.metricLabel}.</span>
                </p>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
