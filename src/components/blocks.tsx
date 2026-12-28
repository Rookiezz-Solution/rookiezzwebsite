import Link from "next/link";
import { caseStudyDetails } from "@/content/pages";
import { caseStudies, faq, stats, whyUs } from "@/content/site";
import { caseStudyImage } from "@/content/solutions";
import { Eyebrow, SectionHeading, SplitWords, TextLink } from "./ui";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;
export const container = "mx-auto max-w-[1280px] px-6";
export const section = "py-[clamp(56px,6.5vw,96px)]";

/** Top of every inner page, Clay-style: a small label, a big left-aligned headline that rises in word by
 * word, one line of intro, and optionally a short list of related pages with counts on the right. */
export function PageHeader({
  label,
  title,
  intro,
  aside,
}: {
  label: string;
  title: string;
  intro: string;
  aside?: readonly { label: string; href?: string; count?: number }[];
}) {
  return (
    <section className="pb-[clamp(40px,5vw,72px)] pt-[clamp(124px,12vw,176px)]">
      <div className={`${container} grid gap-10 lg:grid-cols-[1fr_auto] lg:items-start`}>
        <div>
          <div data-reveal>
            <Eyebrow>{label}</Eyebrow>
          </div>
          <h1
            data-words
            className="mt-5 max-w-5xl font-display text-[clamp(44px,7vw,104px)] font-medium leading-[0.98] tracking-[-0.035em] text-balance"
          >
            <SplitWords text={title} />
          </h1>
          <p data-reveal style={d(200)} className="mt-8 max-w-2xl text-[clamp(18px,1.5vw,21px)] leading-relaxed text-muted text-pretty">
            {intro}
          </p>
        </div>
        {aside && (
          <nav aria-label="In this section" data-reveal style={d(240)} className="lg:pt-12">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-lg lg:block lg:space-y-1.5">
              {aside.map((a) => (
                <li key={a.label}>
                  {a.href ? (
                    <a href={a.href} className="text-muted transition-colors hover:text-ink">
                      {a.label}
                      {a.count != null && <sup className="ml-1 text-[11px]">{a.count}</sup>}
                    </a>
                  ) : (
                    <span className="text-ink">
                      {a.label}
                      {a.count != null && <sup className="ml-1 text-[11px]">{a.count}</sup>}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </section>
  );
}

export function Stats() {
  return (
    <section aria-label="Rookiezz in numbers" className="stats-bar border-y border-line/70">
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

/** Clay-style accordion: flat rows on hairlines, big type, a chevron that turns when open. */
export const glowItem = "acc-item group border-b border-hair first:border-t";
export const glowSummary =
  "flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-display text-[clamp(20px,2vw,26px)] font-medium leading-snug tracking-[-0.02em] transition-colors hover:text-brand-soft [&::-webkit-details-marker]:hidden";

export function PlusMinus() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 20 20"
      className="size-5 shrink-0 text-muted transition-transform duration-300 ease-out-soft group-open:rotate-180 motion-reduce:transition-none"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <path d="m5 7.5 5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function WhyUs() {
  return (
    <section aria-labelledby="why-title" className={section}>
      <div className={`${container} grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20`}>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            id="why-title"
            label="Why Rookiezz"
            title="The people who plan it are the people who build it."
          />
        </div>
        <div data-reveal>
          {whyUs.map((w, i) => (
            <details key={w.title} name="why" open={i === 0} className={glowItem}>
              <summary className={glowSummary}>
                {w.title}
                <PlusMinus />
              </summary>
              <p className="max-w-xl pb-7 text-lg leading-relaxed text-muted">{w.body}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Tints for case studies that have no screenshot yet: shades of the one brand purple. */
const workTints = ["#2a1a36", "#c9a8dc", "#4e2f5c", "#e9def2", "#1d1428"];

export function CaseStudies({ limit, showLink = true }: { limit?: number; showLink?: boolean }) {
  const items = limit ? caseStudies.slice(0, limit) : caseStudies;
  return (
    <section id="case-studies" aria-labelledby="cases-title" className={`${section} ${showLink ? "" : "pt-0"}`}>
      <div className={container}>
        {showLink ? (
          <div className="mb-14 flex flex-wrap items-end justify-between gap-8">
            <SectionHeading id="cases-title" label="Case studies" title="Real results, from city halls to seafood shops." />
            <div data-reveal className="pb-2">
              <TextLink href="/work">Explore all work</TextLink>
            </div>
          </div>
        ) : (
          <h2 id="cases-title" className="sr-only">
            Case studies
          </h2>
        )}
        <ul className="grid gap-x-[clamp(32px,6vw,96px)] gap-y-16 md:grid-cols-2 md:gap-y-24">
          {items.map((c, i) => {
            const slug = caseStudyDetails.find((x) => x.client === c.client)?.slug;
            const img = slug ? caseStudyImage[slug] : undefined;
            const tint = workTints[i % workTints.length];
            const lightTint = tint === "#c9a8dc" || tint === "#e9def2";
            return (
              <li key={c.client} data-reveal className={i % 2 === 1 ? "md:mt-32" : ""}>
                <Link href={`/work/${slug}`} className="work-card group relative block">
                  <div className={`work-media relative overflow-hidden rounded-3xl ${i % 4 === 0 || i % 4 === 3 ? "aspect-[4/5]" : "aspect-[4/3]"}`}>
                    {img ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={img.src} alt="" loading="lazy" className="size-full object-cover object-top" />
                    ) : (
                      <div
                        className="work-fill flex size-full flex-col justify-between p-[clamp(24px,3vw,40px)]"
                        style={{ background: tint, color: lightTint ? "#1b1430" : "#f3f1f8" }}
                      >
                        <p className="max-w-[16ch] font-display text-[clamp(22px,2.4vw,32px)] font-medium leading-tight tracking-[-0.02em]">
                          {c.type}
                        </p>
                        <p>
                          <span className="block font-display text-[clamp(72px,10vw,140px)] font-medium leading-none tracking-[-0.05em] tabular-nums">
                            {c.metric}
                          </span>
                          <span className="mt-2 block text-lg opacity-75">{c.metricLabel}</span>
                        </p>
                      </div>
                    )}
                    <span aria-hidden className="work-cursor rounded-full">
                      View case study
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-[clamp(24px,2.4vw,32px)] font-medium tracking-[-0.025em]">{c.client}</h3>
                  <p className="mt-2 max-w-lg text-lg leading-relaxed text-muted">
                    {c.metric} {c.metricLabel}. {c.body.split(". ")[0].replace(/\.$/, "")}.
                  </p>
                  <p className="work-tags mt-3 text-[15px] text-muted">
                    {[c.type, ...c.points.slice(0, 2)].join("  \u00b7  ")}
                  </p>
                </Link>
              </li>
            );
          })}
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
        <div data-reveal>
          {faq.map((f) => (
            <details key={f.q} name="faq" className={glowItem}>
              <summary className={glowSummary}>
                {f.q}
                <PlusMinus />
              </summary>
              <p className="max-w-2xl pb-7 text-lg leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
