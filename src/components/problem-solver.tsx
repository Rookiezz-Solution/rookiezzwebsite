"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { appIcons, problems, type Problem } from "@/content/solutions";
import { TiltShot } from "./tilt-shot";

/**
 * "How we solve your business problems": pick the problem that sounds like you,
 * see how we fix it, which services do the work, and real work that proves it.
 * A proper tab list: arrow keys move between problems.
 */
export function ProblemSolver() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const p = problems[active];

  const onKey = (e: React.KeyboardEvent) => {
    const n = problems.length;
    let next = -1;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (active + 1) % n;
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (active - 1 + n) % n;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = n - 1;
    if (next < 0) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section aria-labelledby="solve-title" className="py-[clamp(56px,6.5vw,96px)]">
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="max-w-3xl">
          <p data-reveal className="text-sm font-medium text-brand-soft">
            How we solve your business problems
          </p>
          <h2 id="solve-title" data-reveal className="mt-3 font-display text-[clamp(34px,4.6vw,56px)] font-medium leading-[1.05] tracking-[-0.03em] text-balance">
            Tell us what&rsquo;s holding you back. We&rsquo;ll show you the fix.
          </h2>
          <p data-reveal className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
            Pick the problem that sounds most like your business.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(280px,0.8fr)_1.6fr] lg:gap-10">
          <div
            role="tablist"
            aria-label="Business problems"
            aria-orientation="vertical"
            onKeyDown={onKey}
            className="-mx-6 flex snap-x gap-2 overflow-x-auto px-6 pb-2 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0"
          >
            {problems.map((q, i) => {
              const on = i === active;
              return (
                <button
                  key={q.id}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  role="tab"
                  id={`tab-${q.id}`}
                  aria-selected={on}
                  aria-controls="solve-panel"
                  tabIndex={on ? 0 : -1}
                  onClick={() => setActive(i)}
                  className={`group relative shrink-0 snap-start rounded-2xl border px-4 py-3 text-left text-[15px] transition-[background,border-color,color] duration-200 lg:px-5 lg:py-4 ${
                    on
                      ? "border-brand-soft/40 bg-[radial-gradient(120%_120%_at_0%_50%,rgb(168_112_184/0.28),transparent_70%)] text-ink"
                      : "border-hair text-muted hover:border-hair-strong hover:text-ink"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span
                      aria-hidden
                      className={`grid size-6 shrink-0 place-items-center rounded-full text-[11px] tabular-nums transition-colors ${
                        on ? "bg-brand text-[#12081a]" : "bg-tint text-muted"
                      }`}
                    >
                      {i + 1}
                    </span>
                    <span className="whitespace-nowrap lg:whitespace-normal">{q.problem}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div id="solve-panel" role="tabpanel" aria-labelledby={`tab-${p.id}`} className="glass relative overflow-hidden rounded-[28px] p-6 sm:p-8">
            <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-[radial-gradient(70%_100%_at_50%_100%,rgb(168_112_184/0.3),transparent)]" />
            <div key={p.id} className="pane-in relative grid gap-8 xl:grid-cols-[1fr_1.15fr] xl:items-center">
              <div>
                <p className="text-sm text-muted">{p.pain}</p>
                <h3 className="mt-4 font-display text-2xl font-medium tracking-[-0.02em]">How we fix it</h3>
                <ol className="mt-4 grid gap-3">
                  {p.fix.map((f, i) => (
                    <li key={f} className="flex gap-3 leading-relaxed" style={{ animationDelay: `${80 + i * 70}ms` }}>
                      <svg aria-hidden viewBox="0 0 16 16" className="mt-1 size-4 shrink-0 text-brand-soft">
                        <path d="m3.5 8.5 3 3 6-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ol>
                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Services that do this">
                  {p.services.map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={`/services/${s.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-hair-strong bg-tint px-3.5 py-1.5 text-sm transition-colors hover:border-brand-soft/60 hover:text-brand-soft"
                      >
                        {s.label} <span aria-hidden>&rarr;</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                {p.result && (
                  <p className="mt-7 flex items-baseline gap-3 border-t border-hair pt-5">
                    <span className="font-display text-4xl font-medium tracking-[-0.03em] text-brand-soft">{p.result.value}</span>
                    {p.result.href ? (
                      <Link href={p.result.href} className="text-sm text-muted underline-offset-4 hover:text-ink hover:underline">
                        {p.result.label}
                      </Link>
                    ) : (
                      <span className="text-sm text-muted">{p.result.label}</span>
                    )}
                  </p>
                )}
              </div>
              <Visual p={p} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Visual({ p }: { p: Problem }) {
  if (p.image)
    return (
      <figure>
        <TiltShot src={p.image.src} alt={p.image.alt} label={p.image.url?.replace(/^https?:\/\/|\/$/g, "")} href={p.image.url} whole={!p.image.url} />
        <figcaption className="mt-3 text-[13px] text-muted">Real work: {p.image.caption}</figcaption>
      </figure>
    );
  if (p.mock === "apps")
    return (
      <figure>
        <div className="grid grid-cols-2 gap-3">
          {appIcons.map((a, i) => (
            <div key={a.name} className="glass flex items-center gap-3 rounded-2xl p-3" style={{ rotate: `${[-2, 1.5, 1, -1.5][i]}deg` }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={a.src} alt="" width={56} height={56} loading="lazy" className="size-14 rounded-2xl shadow-[0_10px_24px_-10px_rgb(0_0_0/0.5)]" />
              <span className="text-sm font-medium leading-tight">{a.name}</span>
            </div>
          ))}
        </div>
        <figcaption className="mt-3 text-[13px] text-muted">Real work: four apps live on Google Play</figcaption>
      </figure>
    );
  return (
    <figure aria-label="Example: a chatbot answering a customer" className="glass rounded-2xl p-4 text-sm">
      <div className="flex items-center gap-2 border-b border-hair pb-3 text-[13px] text-muted">
        <span aria-hidden className="size-2 rounded-full bg-[#3ecf8e]" /> Shop assistant, online now
      </div>
      <div className="mt-4 grid gap-2.5">
        <p className="max-w-[80%] justify-self-end rounded-2xl rounded-br-md bg-brand px-3.5 py-2 text-[#12081a]">Do you deliver to Navalur on Sunday?</p>
        <p className="max-w-[85%] rounded-2xl rounded-bl-md bg-tint px-3.5 py-2">Yes! Sunday slots are 9 am to 1 pm. Shall I book one for you?</p>
        <p className="max-w-[80%] justify-self-end rounded-2xl rounded-br-md bg-brand px-3.5 py-2 text-[#12081a]">11 am please</p>
        <p className="max-w-[85%] rounded-2xl rounded-bl-md bg-tint px-3.5 py-2">Booked for 11 am Sunday. You&rsquo;ll get a WhatsApp reminder. 👍</p>
      </div>
      <figcaption className="mt-4 text-[13px] text-muted">An example of the kind of assistant we build</figcaption>
    </figure>
  );
}
