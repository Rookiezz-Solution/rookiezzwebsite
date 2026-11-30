import type { Metadata } from "next";
import { Faq, PageHeader, container, section } from "@/components/blocks";
import { ContactCta, Process } from "@/components/sections";
import Link from "next/link";
import { serviceList } from "@/content/pages";
import { servicesPage } from "@/content/site";

export const metadata: Metadata = {
  title: "Services",
  description: "AI solutions, websites, web and mobile apps, ERP and CRM, branding, SEO, Google and Meta ads, and video production from Rookiezz Solutions in Chennai.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader label="Services" title="Everything your business needs to grow online." intro={servicesPage.intro} />
      <section aria-label="Our services" className={`${section} pt-0`}>
        <ul className={`${container} grid gap-4 sm:grid-cols-2 lg:grid-cols-3`}>
          {serviceList.map((s, i) => (
            <li key={s.slug} data-reveal style={{ "--d": `${50 * (i % 3)}ms` } as React.CSSProperties}>
              <Link
                href={`/services/${s.slug}`}
                className="glass group relative flex h-full flex-col overflow-hidden rounded-3xl p-8 transition-[border-color,transform] duration-200 hover:-translate-y-1 hover:border-brand-soft/50 motion-reduce:hover:translate-y-0"
              >
                <span className="font-display text-2xl font-medium tracking-[-0.02em]">{s.title}</span>
                <span className="mt-3 leading-relaxed text-muted">{s.intro}</span>
                <span className="mt-auto pt-8 text-sm font-medium">
                  Learn more<span className="sr-only"> about {s.title}</span>{" "}
                  <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">&rarr;</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <Process />
      <Faq />
      <ContactCta />
    </>
  );
}
