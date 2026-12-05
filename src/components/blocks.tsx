import Link from "next/link";
import { caseStudyDetails } from "@/content/pages";
import { caseStudies, faq, googleReviews, stats, whyUs } from "@/content/site";
import { Button, Eyebrow, SectionHeading } from "./ui";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;
export const container = "mx-auto max-w-[1280px] px-6";
export const section = "py-[clamp(56px,6.5vw,96px)]";

/** Top of every inner page: label, big headline, one line of intro. */
export function PageHeader({ label, title, intro }: { label: string; title: string; intro: string }) {
  return (
    <section className="relative overflow-hidden pb-[clamp(36px,4.5vw,64px)] pt-[clamp(108px,11vw,148px)]">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[520px] w-[1100px] -translate-x-1/2 bg-[radial-gradient(50%_60%_at_50%_0%,rgb(168_112_184/0.22),transparent_70%)]"
      />
      <div className={container}>
        <div data-reveal>
          <Eyebrow>{label}</Eyebrow>
        </div>
        <h1
          data-reveal
          style={d(70)}
          className="mt-7 max-w-4xl font-display text-[clamp(42px,6.4vw,84px)] font-medium leading-[1.02] tracking-[-0.035em] text-balance"
        >
          {title}
        </h1>
        <p data-reveal style={d(140)} className="mt-6 max-w-2xl text-lg leading-relaxed text-muted text-pretty">
          {intro}
        </p>
      </div>
    </section>
  );
}

export function Stats() {
  return (
    <section aria-label="Rookiezz in numbers" className="border-y border-line/70">
      <dl className={`${container} grid grid-cols-2 gap-y-10 py-12 md:grid-cols-4`}>
        {stats.map((s, i) => (
          <div key={s.label} data-reveal style={d(60 * i)} className="md:border-l md:border-line md:pl-8 md:first:border-0 md:first:pl-0">
            <dt className="sr-only">{s.label}</dt>
            <dd>
              <span className="block font-display text-[clamp(36px,4.4vw,56px)] font-medium leading-none tracking-[-0.035em] tabular-nums">
                {s.value}
              </span>
              <span className="mt-3 block text-sm text-muted">{s.label}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export const glowItem =
  "group glass rounded-2xl px-5 transition-[background,border-color,box-shadow] duration-300 open:border-brand-soft/35 open:bg-[radial-gradient(120%_90%_at_50%_120%,rgb(168_112_184/0.45),transparent_70%),linear-gradient(180deg,rgb(255_255_255/0.06),rgb(255_255_255/0.02))] open:shadow-[0_30px_80px_-30px_rgb(168_112_184/0.6)]";
export const glowSummary =
  "flex cursor-pointer list-none items-center justify-between gap-6 py-4 font-display text-lg font-medium tracking-[-0.01em] [&::-webkit-details-marker]:hidden";

export function PlusMinus() {
  return (
    <span aria-hidden className="relative grid size-8 shrink-0 place-items-center rounded-full border border-hair-strong text-muted">
      <span className="absolute h-px w-3 bg-current" />
      <span className="absolute h-3 w-px bg-current transition-transform duration-200 group-open:scale-y-0 motion-reduce:transition-none" />
    </span>
  );
}

export function WhyUs() {
  return (
    <section aria-labelledby="why-title" className={section}>
      <div className={`${container} grid items-center gap-10 lg:gap-14 lg:grid-cols-[1fr_1.1fr]`}>
        <div>
          <SectionHeading
            id="why-title"
            label="Why Rookiezz"
            title="The people who plan it are the people who build it."
          />
          <div className="mt-10 grid gap-3">
            {whyUs.map((w, i) => (
              <details key={w.title} name="why" open={i === 0} className={glowItem}>
                <summary className={glowSummary}>
                  {w.title}
                  <PlusMinus />
                </summary>
                <p className="max-w-xl pb-5 leading-relaxed text-ink/80">{w.body}</p>
              </details>
            ))}
          </div>
        </div>
        <div aria-hidden className="relative hidden h-[520px] [perspective:1400px] lg:block">
          <div className="absolute inset-0 [transform:rotateY(-14deg)_rotateX(6deg)] [transform-style:preserve-3d]">
            <div className="glass absolute inset-x-0 top-10 rounded-3xl p-6">
              <div className="flex gap-1.5">
                <i className="size-2.5 rounded-full bg-hair-strong" />
                <i className="size-2.5 rounded-full bg-hair-strong" />
                <i className="size-2.5 rounded-full bg-hair-strong" />
              </div>
              <div className="mt-5 grid grid-cols-[1.2fr_1fr] gap-4">
                <div className="rounded-2xl border border-hair bg-tint p-4 font-mono text-[12px] leading-6 text-muted">
                  <p><span className="text-brand-soft">POST</span> /api/orders</p>
                  <p>{"{"} &quot;store&quot;: &quot;k2v&quot;,</p>
                  <p>&nbsp;&nbsp;&quot;items&quot;: 3,</p>
                  <p>&nbsp;&nbsp;&quot;status&quot;: <span className="text-brand-soft">&quot;paid&quot;</span> {"}"}</p>
                  <p className="text-[#7fdcaa] in-data-[theme=light]:text-[#1f7a50]">200 OK &middot; 84 ms</p>
                </div>
                <div className="rounded-2xl border border-hair bg-tint p-4">
                  <p className="text-xs text-muted">Orders this week</p>
                  <div className="mt-4 flex h-28 items-end gap-2">
                    {[30, 52, 41, 68, 60, 92, 75].map((h, i) => (
                      <span key={i} className={`flex-1 rounded-t-md ${i === 5 ? "bg-brand-soft shadow-[0_0_20px_#c99ae0]" : "bg-tint-strong"}`} style={{ height: `${h}%` }} />
                    ))}
                  </div>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-3 text-xs text-muted">
                {[["Uptime", "99.9%"], ["Response", "84 ms"], ["Support", "Same day"]].map(([k, v]) => (
                  <div key={k} className="rounded-xl border border-hair bg-tint p-3">
                    {k}
                    <b className="mt-1 block font-display text-lg font-medium text-ink">{v}</b>
                  </div>
                ))}
              </div>
            </div>
            <div className="absolute -left-8 bottom-6 grid size-16 place-items-center rounded-2xl bg-[linear-gradient(145deg,#c99ae0,#7d48a0_60%,#4e2f5c)] text-white shadow-[0_18px_40px_-12px_rgb(168_112_184/0.7)] [transform:translateZ(80px)]">
              <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z" /><path d="m8.5 12 2.5 2.5 4.5-5" /></svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CaseStudies({ limit, showLink = true }: { limit?: number; showLink?: boolean }) {
  const items = limit ? caseStudies.slice(0, limit) : caseStudies;
  return (
    <section id="case-studies" aria-labelledby="cases-title" className={section}>
      <div className={container}>
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading
            id="cases-title"
            label="Case studies"
            title="Real results, from city halls to seafood shops."
          />
          {showLink && (
            <div data-reveal>
              <Button href="/work" variant="ghost">
                See all our work
              </Button>
            </div>
          )}
        </div>
        <ul className="mt-10 grid gap-4 lg:grid-cols-3">
          {items.map((c, i) => (
            <li key={c.client} data-reveal style={d(70 * (i % 3))}>
              <article className="flex h-full flex-col rounded-3xl glass p-8">
                <p className="text-[13px] font-medium text-brand-soft">{c.type}</p>
                <h3 className="mt-3 font-display text-2xl font-medium tracking-[-0.02em]">{c.client}</h3>
                <p className="mt-8 font-display text-[56px] font-medium leading-none tracking-[-0.04em] text-brand-soft tabular-nums">
                  {c.metric}
                </p>
                <p className="mt-2 text-sm text-muted">{c.metricLabel}</p>
                <p className="mt-6 leading-relaxed text-muted">{c.body}</p>
                <ul className="mt-6 space-y-2 text-sm">
                  {c.points.map((p) => (
                    <li key={p} className="flex gap-2.5">
                      <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-brand" />
                      {p}
                    </li>
                  ))}
                </ul>
                {c.quote && (
                  <blockquote className="mt-auto border-t border-line pt-6 font-display text-[17px] font-medium leading-snug tracking-[-0.01em]">
                    <span className="mt-6 block">&ldquo;{c.quote}&rdquo;</span>
                  </blockquote>
                )}
                <Link
                  href={`/work/${caseStudyDetails.find((x) => x.client === c.client)?.slug}`}
                  className={`${c.quote ? "mt-6" : "mt-auto pt-6"} inline-flex items-center gap-1.5 self-start text-sm font-medium transition-colors hover:text-brand-soft`}
                >
                  Read the story<span className="sr-only">: {c.client}</span> <span aria-hidden>&rarr;</span>
                </Link>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function GoogleReviews() {
  return (
    <section aria-labelledby="reviews-title" className={`${section} pt-0`}>
      <div className={container}>
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading id="reviews-title" label="Google reviews" title="Rated 4.9 by our clients." />
          <p data-reveal className="text-muted">
            <span className="font-display text-3xl font-semibold text-ink">{googleReviews.rating}</span> from{" "}
            {googleReviews.count} reviews on Google
          </p>
        </div>
        <ul className="mt-10 grid gap-4 md:grid-cols-2">
          {googleReviews.items.map((r, i) => (
            <li key={r.name} data-reveal style={d(60 * (i % 2))}>
              <figure className="h-full rounded-3xl glass p-7">
                <p aria-label="5 out of 5 stars" className="tracking-[0.2em] text-brand-soft">
                  ★★★★★
                </p>
                <blockquote className="mt-4 leading-relaxed text-ink/90">&ldquo;{r.text}&rdquo;</blockquote>
                <figcaption className="mt-6">
                  <span className="block font-medium">{r.name}</span>
                  <span className="block text-sm text-muted">{r.role}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section aria-labelledby="faq-title" className={section}>
      <div className={`${container} grid gap-10 lg:gap-14 lg:grid-cols-[1fr_1.4fr]`}>
        <SectionHeading id="faq-title" label="FAQ" title="Questions we hear a lot." />
        <div className="grid gap-3">
          {faq.map((f) => (
            <details key={f.q} name="faq" className={glowItem}>
              <summary className={glowSummary}>
                {f.q}
                <PlusMinus />
              </summary>
              <p className="max-w-2xl pb-5 leading-relaxed text-ink/80">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
