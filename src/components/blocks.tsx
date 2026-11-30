import { caseStudies, faq, googleReviews, stats, whyUs } from "@/content/site";
import { Button, Eyebrow, SectionHeading } from "./ui";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;
export const container = "mx-auto max-w-[1280px] px-6";
export const section = "py-[clamp(88px,11vw,152px)]";

/** Top of every inner page: label, big headline, one line of intro. */
export function PageHeader({ label, title, intro }: { label: string; title: string; intro: string }) {
  return (
    <section className="relative overflow-hidden pb-[clamp(56px,7vw,96px)] pt-[clamp(136px,15vw,192px)]">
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
          className="mt-7 max-w-4xl font-display text-[clamp(42px,6.4vw,84px)] font-semibold leading-[1.02] tracking-[-0.035em] text-balance"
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
              <span className="block font-display text-[clamp(36px,4.4vw,56px)] font-semibold leading-none tracking-[-0.035em] tabular-nums">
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

export function WhyUs() {
  return (
    <section aria-labelledby="why-title" className={section}>
      <div className={`${container} grid gap-14 lg:grid-cols-[1fr_1.4fr]`}>
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            id="why-title"
            label="Why Rookiezz"
            title="The people who plan it are the people who build it."
            intro="A small, senior team with government-grade standards and a habit of staying on after launch."
          />
        </div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {whyUs.map((w, i) => (
            <li key={w.title} data-reveal style={d(50 * (i % 2))} className="rounded-3xl border border-line bg-surface p-7">
              <p className="font-display text-sm font-semibold text-brand-soft tabular-nums">0{i + 1}</p>
              <h3 className="mt-5 font-display text-xl font-semibold tracking-[-0.02em]">{w.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{w.body}</p>
            </li>
          ))}
        </ul>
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
        <ul className="mt-14 grid gap-4 lg:grid-cols-3">
          {items.map((c, i) => (
            <li key={c.client} data-reveal style={d(70 * (i % 3))}>
              <article className="flex h-full flex-col rounded-3xl border border-line bg-surface p-8">
                <p className="text-xs font-medium uppercase tracking-[0.08em] text-brand-soft">{c.type}</p>
                <h3 className="mt-3 font-display text-2xl font-semibold tracking-[-0.02em]">{c.client}</h3>
                <p className="mt-8 font-display text-[56px] font-semibold leading-none tracking-[-0.04em] text-brand-soft tabular-nums">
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
        <ul className="mt-14 grid gap-4 md:grid-cols-2">
          {googleReviews.items.map((r, i) => (
            <li key={r.name} data-reveal style={d(60 * (i % 2))}>
              <figure className="h-full rounded-3xl border border-line bg-surface p-7">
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
      <div className={`${container} grid gap-14 lg:grid-cols-[1fr_1.4fr]`}>
        <SectionHeading id="faq-title" label="FAQ" title="Questions we hear a lot." />
        <div className="divide-y divide-line border-y border-line">
          {faq.map((f) => (
            <details key={f.q} className="group py-2">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 font-display text-lg font-semibold tracking-[-0.01em] [&::-webkit-details-marker]:hidden">
                {f.q}
                <span
                  aria-hidden
                  className="grid size-8 shrink-0 place-items-center rounded-full border border-line text-muted transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none"
                >
                  +
                </span>
              </summary>
              <p className="max-w-2xl pb-5 leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
