import type { Metadata } from "next";
import { CaseStudies, PageHeader, container, section } from "@/components/blocks";
import { ContactCta } from "@/components/sections";
import Link from "next/link";
import { CardTunnel } from "@/components/card-tunnel";
import { apps, caseStudies, websites } from "@/content/site";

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
        aside={[
          { label: "Case studies", count: caseStudies.length },
          { label: "Websites", href: "/work/websites", count: websites.length },
          { label: "Mobile apps", href: "/work/apps", count: apps.length },
          { label: "Testimonials", href: "/testimonials" },
        ]}
      />
      <CaseStudies />

      <section aria-label="More of our work" className={`${section} pt-0`}>
        <ul className={`${container} grid gap-10 md:grid-cols-3`}>
          {[
            { href: "/work/websites", title: "Websites gallery", body: `${websites.length} live sites across fuel, food, fashion, healthcare, real estate and more.` },
            { href: "/work/apps", title: "Mobile apps", body: `${apps.length} Android apps for delivery, stores and delivery partners, live on Google Play.` },
            { href: "/testimonials", title: "Testimonials", body: "What our clients say, in their own words." },
          ].map((c, i) => (
            <li key={c.href} data-reveal style={d(60 * i)}>
              <Link href={c.href} className="group flex h-full flex-col border-t border-hair-strong pt-6">
                <span className="font-display text-[clamp(24px,2.4vw,32px)] font-medium tracking-[-0.025em] transition-colors group-hover:text-brand-soft">{c.title}</span>
                <span className="mt-3 text-lg leading-relaxed text-muted">{c.body}</span>
                <span aria-hidden className="mt-auto pt-8 text-xl transition-transform group-hover:translate-x-1">&rarr;</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <CardTunnel more={{ label: "See all websites", href: "/work/websites" }} />
      <ContactCta />
    </>
  );
}
