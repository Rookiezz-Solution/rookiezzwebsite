import type { Metadata } from "next";
import { Faq, PageHeader, container, section } from "@/components/blocks";
import { ContactCta, Process } from "@/components/sections";
import { servicesPage } from "@/content/site";

export const metadata: Metadata = {
  title: "Services",
  description: "CRM and ERP software, AI automation, websites, web apps, mobile apps, branding and digital marketing from Rookiezz Solutions in Chennai.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader label="Services" title="Everything your business needs to grow online." intro={servicesPage.intro} />
      <section aria-label="Our services" className={`${section} pt-0`}>
        <ol className={`${container} divide-y divide-line border-y border-line`}>
          {servicesPage.items.map((s, i) => (
            <li key={s.title} data-reveal className="grid gap-6 py-12 md:grid-cols-[80px_1fr_1fr] md:gap-10">
              <span className="font-display text-sm font-semibold text-brand-soft tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h2 className="font-display text-[clamp(28px,3.2vw,40px)] font-semibold leading-[1.06] tracking-[-0.03em]">
                  {s.title}
                </h2>
                <p className="mt-4 max-w-md leading-relaxed text-muted">{s.body}</p>
              </div>
              <ul className="grid content-start gap-3 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
                {s.points.map((p) => (
                  <li key={p} className="rounded-2xl border border-line bg-surface px-5 py-4 text-sm">
                    {p}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>
      <Process />
      <Faq />
      <ContactCta />
    </>
  );
}
