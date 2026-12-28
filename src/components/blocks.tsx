import { caseStudyDetails } from "@/content/pages";
import { WorkGrid, type WorkItem } from "@/components/work-grid";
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
const workTints = ["#0f083b", "#c79fdc", "#5416b5", "#efe4f8", "#1a0d47"];

const workItems: WorkItem[] = caseStudies.map((c, i) => {
  const slug = caseStudyDetails.find((x) => x.client === c.client)?.slug ?? "";
  return { ...c, slug, img: caseStudyImage[slug], tint: workTints[i % workTints.length] };
});

export function CaseStudies({ limit, showLink = true }: { limit?: number; showLink?: boolean }) {
  return (
    <section id="case-studies" aria-labelledby="cases-title" className={`${section} ${showLink ? "" : "pt-0"}`}>
      <div className={container}>
        {showLink ? (
          <div className="mb-14 flex flex-wrap items-end justify-between gap-8">
            <SectionHeading id="cases-title" label="Case studies" title="Real results, from city halls to jewellery stores." />
            <div data-reveal className="pb-2">
              <TextLink href="/work">Explore all work</TextLink>
            </div>
          </div>
        ) : (
          <h2 id="cases-title" className="sr-only">
            Case studies
          </h2>
        )}
        <div data-reveal>
          <WorkGrid items={workItems} limit={limit} cols={limit ? 4 : 3} />
        </div>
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
