import type { Metadata } from "next";
import { PageHeader, Stats, WhyUs, container, section } from "@/components/blocks";
import { ContactCta } from "@/components/sections";
import { SectionHeading } from "@/components/ui";
import { about } from "@/content/site";

export const metadata: Metadata = {
  title: "About us",
  description: "Rookiezz Solutions is an MSME and GST registered IT company in Chennai building websites, apps and custom software since 2024.",
};

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export default function AboutPage() {
  return (
    <>
      <PageHeader label="About us" title="From college freelancers to your technology partner." intro={about.intro} />
      <Stats />

      <section aria-labelledby="story-title" className={section}>
        <div className={`${container} grid gap-14 lg:grid-cols-[1fr_1.3fr]`}>
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading id="story-title" label="Our story" title="Ignite the growth." />
            {about.body.map((p, i) => (
              <p key={i} data-reveal style={d(120 + i * 60)} className="mt-5 max-w-md leading-relaxed text-muted">
                {p}
              </p>
            ))}
          </div>
          <ol className="relative">
            <span aria-hidden className="absolute bottom-6 left-[7px] top-2 w-px bg-gradient-to-b from-brand via-line to-line" />
            {about.timeline.map((t, i) => (
              <li key={t.title} data-reveal style={d(70 * i)} className="relative pb-12 pl-10 last:pb-0">
                <span
                  aria-hidden
                  className={`absolute left-0 top-1.5 size-[15px] rounded-full border-2 ${i === about.timeline.length - 1 ? "border-brand bg-brand" : "border-line bg-bg"}`}
                />
                <p className="text-sm text-brand-soft tabular-nums">{t.date}</p>
                <h3 className="mt-1 font-display text-2xl font-semibold tracking-[-0.02em]">{t.title}</h3>
                <p className="mt-2 max-w-lg leading-relaxed text-muted">{t.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="leaders-title" className={`${section} pt-0`}>
        <div className={container}>
          <SectionHeading id="leaders-title" label="Leadership" title="The team behind Rookiezz." />
          <ul className="mt-14 grid gap-4 sm:grid-cols-3">
            {about.leaders.map((l, i) => (
              <li key={l.name} data-reveal style={d(60 * i)} className="rounded-3xl border border-line bg-surface p-7">
                <span
                  aria-hidden
                  className="grid size-14 place-items-center rounded-full bg-raised font-display text-xl font-semibold text-brand-soft"
                >
                  {l.name.charAt(0)}
                </span>
                <p className="mt-6 font-display text-xl font-semibold tracking-[-0.02em]">{l.name}</p>
                <p className="mt-1 text-muted">{l.role}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <WhyUs />
      <ContactCta />
    </>
  );
}
