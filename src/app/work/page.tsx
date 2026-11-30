import type { Metadata } from "next";
import { CaseStudies, PageHeader, container, section } from "@/components/blocks";
import { ContactCta } from "@/components/sections";
import { SectionHeading } from "@/components/ui";
import { apps, websites } from "@/content/site";

export const metadata: Metadata = {
  title: "Our work",
  description: "Case studies, websites and mobile apps built by Rookiezz Solutions for government, retail, healthcare, real estate and more.",
};

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export default function WorkPage() {
  return (
    <>
      <PageHeader
        label="Our work"
        title="Built with passion. Delivered with precision."
        intro="Government platforms, online stores, delivery apps and websites for businesses across India and abroad."
      />
      <CaseStudies showLink={false} />

      <section aria-labelledby="sites-title" className={`${section} pt-0`}>
        <div className={container}>
          <SectionHeading id="sites-title" label="Websites" title="Live sites we've launched." />
          <ul className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {websites.map((w, i) => (
              <li key={w.url} data-reveal style={d(40 * (i % 4))} className="bg-bg">
                <a
                  href={w.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col p-6 transition-colors duration-200 hover:bg-surface"
                >
                  <span className="text-xs font-medium uppercase tracking-[0.08em] text-muted">{w.sector}</span>
                  <span className="mt-4 font-display text-lg font-semibold tracking-[-0.01em]">
                    {w.name}
                    <span aria-hidden className="ml-1.5 inline-block text-brand-soft transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none">
                      ↗
                    </span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </span>
                  <span className="mt-2 text-sm leading-relaxed text-muted">{w.body}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="apps-title" className={`${section} pt-0`}>
        <div className={container}>
          <SectionHeading id="apps-title" label="Mobile apps" title="From concept to Play Store." />
          <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {apps.map((a, i) => (
              <li key={a.url} data-reveal style={d(60 * i)}>
                <a
                  href={a.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-full flex-col rounded-3xl border border-line bg-surface p-7 transition-[transform,border-color] duration-200 hover:-translate-y-1 hover:border-[#3d3346] motion-reduce:hover:translate-y-0"
                >
                  <span className="text-xs font-medium uppercase tracking-[0.08em] text-brand-soft">Android</span>
                  <span className="mt-4 font-display text-xl font-semibold tracking-[-0.02em]">{a.name}</span>
                  <span className="mt-2 text-sm leading-relaxed text-muted">{a.body}</span>
                  <span className="mt-6 text-sm text-ink">
                    View on Google Play <span aria-hidden>↗</span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <ContactCta />
    </>
  );
}
