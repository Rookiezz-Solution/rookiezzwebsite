import type { Metadata } from "next";
import { PageHeader, container, section } from "@/components/blocks";
import { ContactCta, Process } from "@/components/sections";
import { processDetail } from "@/content/site";
import { WhyUs } from "@/components/why-us";

export const metadata: Metadata = {
  title: "How we work",
  description: "Plan, prepare, produce, publish: the four-stage process Rookiezz Solutions follows on every project.",
};

export default function Page() {
  return (
    <>
      <PageHeader
        label="How we work"
        title="Clear steps. No surprises."
        intro="Every project follows the same four stages, with milestones you approve before we move on."
      />
      <Process />
      <section aria-label="Stage details" className={`${section} pt-0`}>
        <ol className={`${container} grid gap-4 md:grid-cols-2 lg:grid-cols-4`}>
          {processDetail.map((p, i) => (
            <li key={p.title} data-reveal className="glass rounded-3xl p-7">
              <span className="text-sm text-brand-soft">Stage {i + 1}</span>
              <h2 className="mt-2 font-display text-2xl font-medium tracking-[-0.02em]">{p.title}</h2>
              <p className="text-muted">{p.sub}</p>
              <ul className="mt-6 grid gap-2 text-sm">
                {p.points.map((pt) => (
                  <li key={pt} className="rounded-xl border border-hair bg-tint px-3 py-2.5">
                    {pt}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>
      <WhyUs />
      <ContactCta />
    </>
  );
}
